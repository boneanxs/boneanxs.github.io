---
title: "How Hive Translates Queries into MapReduce: An Initial Exploration of Optimization"
description: "Explore how Hive interacts with Hadoop, how common operators translate into MapReduce jobs, and ways to optimize Hive SQL."
pubDate: 2019-08-21
category: "Big Data"
tags: ["Database", "MapReduce"]
---

As the saying goes, a craftsman must sharpen his tools before he can do good work. In my view, improving Hive performance requires understanding how Hive SQL is translated into MapReduce jobs. Simply reusing a parameter template without understanding how the settings work or when they apply can miss the point. Worse, it can increase cluster load and waste queue resources, making performance worse rather than better.

This article starts with the translation from Hive to MapReduce, then shares my thoughts and steps for optimizing HQL.

## Sharpening the tools

### How Hive interacts with Hadoop

For analysts who use Hive day to day, there are four main things to understand about how Hive and Hadoop interact:

![How Hive interacts with Hadoop](./images/hive-hadoop-architecture.png)

1. Hive uses a client-server model. We connect to HiveServer through Beeline or Hue, and the server parses and compiles the SQL.
2. During compilation, the job repeatedly interacts with HMS (Hive Metastore) to obtain metadata such as column information and HDFS locations, and with HDFS to obtain the actual data. Once compiled, the job is submitted to YARN for execution. Sometimes it may run in local mode, using the resources of the machine hosting HiveServer (as with MapJoin). Once complete, the results return to HiveServer and then to the calling UI.
3. Based on the first point, Beeline and Hue can be thought of as connection tools responsible only for submitting SQL. If a problem occurs after submission, start investigating on the HiveServer machine, not the machine that submitted the job.
4. Based on the second point, investigate compilation problems on HiveServer, execution problems in HDFS and YARN, and problems after execution on HiveServer or in the calling UI, such as Beeline or Hue.

The architecture provides a basic mental model for identifying which component a problem may belong to and where to start investigating. Day-to-day optimization also requires a closer look at how common HQL operators translate into MapReduce jobs.

### How common operators translate into MapReduce

The operators used most often are `JOIN`, `GROUP BY`, and `DISTINCT`. Other operators can be understood by analogy. Their translation into MapReduce can broadly be divided into three steps: reading and filtering data, sorting, and combining the results.

#### 1. JOIN

For example:

```sql
SELECT user.name, rom.version
FROM user JOIN rom
```

![JOIN translated into MapReduce](./images/join-to-mapreduce.png)

In the Map phase, the data is initially tagged. The Sort phase filters and sorts it according to those tags, and the Reduce phase combines the results.

#### 2. GROUP BY

The corresponding HQL is:

```sql
SELECT count(*), user.name, user.region
FROM user
GROUP BY region, name;
```

![GROUP BY translated into MapReduce](./images/group-by-to-mapreduce.png)

To make the general case easier to understand, this example groups by two columns. Grouping by one column is simpler and can be worked out by analogy.

The process looks more complicated than JOIN, but it still begins with tagging in the Map phase. The difference is that two values are used as the key. The data is then filtered and sorted in the Sort phase and combined in the Reduce phase.

#### 3. DISTINCT

The HQL is:

```sql
SELECT user.region, count(DISTINCT user.id) AS num
FROM user
GROUP BY region;
```

![DISTINCT translated into MapReduce](./images/distinct-to-mapreduce.png)

The translation of `DISTINCT` is slightly different. Deduplicating `id` requires retaining it in the Reduce phase, so an additional `pk` (partition key) column is used to store the Shuffle key. Deduplication is performed by comparing key values. There is no need to hash them here: the last key value can be used for comparison. Other operations, such as `AVG`, are similar.

#### 4. DISTINCT on multiple columns

For example:

```sql
SELECT user.region,
       count(DISTINCT user.id) AS id_num,
       count(DISTINCT user.name) AS name_num
FROM user
GROUP BY region;
```

There are two ways to translate this:

1. As with a single `DISTINCT`, add both `id` and `name` to the key. Since there are two values, the Reduce phase can no longer compare the last key value alone; it must hash the keys for comparison.
2. Handle the values in the Map phase: assign each column a number and combine that number with its values to form keys, then compare them in the Reduce phase. For example, assign `id` the number 1 and `name` the number 2, and map each row to `<group by value, column number, column value>`. Reduce can then compare the last key value as it does for a single `DISTINCT`, avoiding hashing and reducing computation time. The trade-off is that Map generates `m*n` rows, where `m` is the original number of rows and `n` is the number of DISTINCT columns, increasing the amount of Shuffle data.

![Multiple DISTINCT operations translated into MapReduce](./images/multi-distinct-to-mapreduce.png)

## How should we chop the wood?

There may be only one way to sharpen an axe, but chopping wood is different: different trees call for different cuts, angles, and stances.

Likewise, we need to use the principles above to identify which stages are most likely to take time, then look for general optimization approaches for each. Here are several potentially expensive stages.

### 1. Computation time in the Map and Reduce phases

Computation time in these phases depends mainly on the amount of data and the time taken by the bottleneck node.

If the input is large but there are very few Map and Reduce tasks, average execution time per node increases, making the entire job take longer. A node may even run out of memory because it has too much data to process. In this case, try adjusting the following parameters to increase the number of Map and Reduce tasks and improve parallelism:

- Map count: `mapreduce.input.fileinputformat.split.maxsize`
- Reduce count: `hive.exec.reducers.max`, `hive.exec.reducers.bytes.per.reducer`

The time taken by a bottleneck node is often a symptom of data skew. Skew commonly occurs in the Reduce phase: when partition keys are unevenly distributed, different Reduce nodes receive very different amounts of data. Addressing it requires splitting the unevenly distributed partition keys.

Hive's built-in skew optimization parameters first scan the table for skewed values, then process those values using MapJoin. MapJoin has no Reduce phase, so this kind of skew does not occur. Finally, the original computation and MapJoin results are combined using `UNION`:

```text
hive.optimize.skewjoin
hive.skewjoin.key
hive.skewjoin.mapjoin.map.tasks
hive.skewjoin.mapjoin.min.split
```

These built-in settings may not work in every situation. If they do not, try converting the job to a MapJoin, processing skewed values separately, or using randomization and `DISTRIBUTE BY` to split uneven partition keys.

### 2. Aggregating and transferring data during Shuffle

The Shuffle phase must access the intermediate results written to disk by all Map tasks and distribute them to Reduce tasks by partition key. To reduce Shuffle time, consider reducing the number of Map tasks whose results must be accessed and reducing the amount of Shuffle data.

The number of Map tasks can be adjusted with `mapreduce.input.fileinputformat.split.maxsize`. This needs to be considered alongside the computation time discussed above to find an appropriate value.

To reduce data volume, avoid unnecessary columns when writing SQL and enable intermediate-result compression:

```text
mapreduce.map.output.compress
mapreduce.map.output.compress.codec
```

Compression reduces disk and network I/O but adds computation on the Reduce side. Whether it helps should be determined through repeated testing on the actual workload.

### 3. Job creation and scheduling

Scheduling and running MapReduce jobs on YARN also takes time. Compiling a Hive SQL query can produce multiple MapReduce jobs, with the number often related to operators such as `JOIN`, `GROUP BY`, and `ORDER BY`. To reduce the number of jobs, first see whether the HQL can use fewer operators. If the HQL cannot be optimized further, check whether it has a suitable correlation relationship and try setting:

```text
hive.optimize.correlation
```

Correlation is a broad topic; see the [Hive Correlation Optimizer](https://cwiki.apache.org/confluence/display/Hive/Correlation+Optimizer) for details.

## Day-to-day operational guidelines

The sections above describe areas to consider when optimizing, but they do not provide concrete values or a universal parameter template to copy. In fact, a universal template is hard to establish: jobs differ in their data, data volumes, and SQL. Optimization requires repeatedly adjusting and running each job with these factors in mind. Using other parameters also depends on the same principles and experience gained over time.

Here are some guidelines I've drawn from day-to-day operations.

### 1. Prefer MapJoin when appropriate

Use MapJoin where possible. Make sure the small table is not too large, or HiveServer may run out of memory and affect other users' jobs.

The number of JOIN key values should not be too high either. MapJoin can generate multiple files based on those key values. For example, a MapJoin with 10,000 Map tasks and 10 JOIN key values could generate `10,000 × 10 = 100,000` files on HDFS during execution, placing a significant burden on HDFS.

### 2. Start with the default parameters

Try submitting the job with default parameters first. If they cause problems, adjust them incrementally, for example by doubling or halving a value and then trying further changes.

### 3. Parameter changes affect one another

Parameter adjustments interact. For example, reducing the number of Map tasks reduces parallelism, but can also reduce data aggregation time.

Focus on the biggest costs first: determine whether the Map, Shuffle, or Reduce phase takes the most time, and prioritize the phase that accounts for the largest share. For example, if Shuffle time is short, it may be reasonable to increase the number of Map tasks.

### 4. Handling OOM

When a job runs out of memory, first determine whether it happened in the Map or Reduce phase, then adjust the corresponding side. Avoid increasing both at once. First try increasing the number of Map or Reduce tasks and see whether that resolves the problem. If a substantial increase still does not help, try increasing memory.

### 5. Consider table design for the long term

Think ahead when designing tables. If skewed values are known from the start, specify them using `SKEW BY` to reduce the likelihood of skew in downstream jobs that read the table.

Partition levels should also be chosen sensibly, ideally according to access patterns, typically by date. Avoid making them too deep, such as more than three levels or even five levels.

Consider bucketing and, where possible, using ORC. During compilation, ORC files can provide statistics that help HiveServer optimize the physical plan.

### 6. Avoid excessive jobs and files

Consider compression and avoid generating too many files when running jobs. For example, pay attention to `hive.merge.mapredfiles` to help reduce cluster pressure.

## References

1. [Meituan Technical Team: How Hive SQL Is Compiled](http://tech.meituan.com/2014/02/12/hive-sql-to-mapreduce.html)
2. [Hive Correlation Optimizer](https://cwiki.apache.org/confluence/display/Hive/Correlation+Optimizer)
