---
title: "Hive转MR过程--初窥&优化探索"
description: "从 Hive 与 Hadoop 的交互架构出发，梳理常见算子转化为 MapReduce 的过程，并总结 Hive SQL 的优化思路。"
pubDate: 2019-08-21
category: "大数据"
tags: ["数据库", "MapReduce"]
---

俗话说，工欲善其事，必先利其器。在我看来，想要更好地提升 Hive 执行效率，就需要理解 Hive SQL 是如何转化为 MapReduce 作业的。简单复用一套参数模板，却不深究参数的实现机理和适用场景，很可能会舍本逐末，甚至无故增加集群负载、浪费队列资源，最终带来负优化。

因此，本文从 Hive 转 MR 的过程开始，聊一聊我对优化 HQL 语句的想法与步骤。

## 先磨一磨刀

### Hive 与 Hadoop 的交互架构

对于日常使用 Hive 工具的分析师来说，理解 Hive 与 Hadoop 的交互架构，主要抓住以下四点：

![Hive 与 Hadoop 的交互架构](./images/hive-hadoop-architecture.png)


1. Hive 是 client-server 模式。我们日常通过 Beeline、Hue 连接 HiveServer，由服务端解析和编译 SQL。
2. 任务编译过程中会不断与 HMS（Hive Metastore）交互以获取元数据（如数据列信息、HDFS 地址），并与 HDFS 交互以获取实际数据。编译完成后，任务会提交到 YARN 执行；有时也可能运行在 local 模式，使用 HiveServer 所在机器的计算资源（如 MapJoin）。任务完成后，结果返回 HiveServer，最后再返回调用 UI。
3. 基于第一点，Beeline、Hue 都可以理解为连接工具，只负责提交 SQL。数据提交后出现问题，应该从 HiveServer 所在的机器开始排查，而不是提交任务的机器。
4. 基于第二点，编译阶段出现问题时在 HiveServer 上排查；执行阶段在 HDFS、YARN 上排查；执行完成后则在 HiveServer 或调用 UI（如 Beeline、Hue 等客户端）排查。

架构提供了基本概念，帮助我们判断问题可能出在哪个组件上，也提供了简单的排查思路。日常优化则需要进一步了解 HQL 中常见算子如何转化为 MR 作业。

### 常用算子如何转化为 MR

日常最常用的操作算子主要有 `JOIN`、`GROUP BY` 和 `DISTINCT`。其他算子也可以类比。每种算子的 MR 转化过程，大致可以归纳为三个步骤：数据读入（read）和筛选（filter）、排序（sort）、整合（summary）。

#### 1. JOIN

例如：

```sql
SELECT user.name, rom.version
FROM user JOIN rom
```

![JOIN 转化为 MapReduce](./images/join-to-mapreduce.png)

在 Map 阶段，数据会被做初始化标记；Sort 阶段根据标记进行筛选和排序；最后由 Reduce 阶段整合。

#### 2. GROUP BY

对应的 HQL 语句如下：

```sql
SELECT count(*), user.name, user.region
FROM user
GROUP BY region, name;
```

![GROUP BY 转化为 MapReduce](./images/group-by-to-mapreduce.png)

这里为了更容易理解一般情况，按两列进行 `GROUP BY`；只按一列分组会更简单，可以类比得出。

这个过程看起来比 JOIN 复杂，但本质上仍是在 Map 阶段做初始化标记，只不过将两个值作为 key；接着在 Sort 阶段筛选、排序，最后在 Reduce 阶段整合。

#### 3. DISTINCT

HQL 语句：

```sql
SELECT user.region, count(DISTINCT user.id) AS num
FROM user
GROUP BY region;
```

![DISTINCT 转化为 MapReduce](./images/distinct-to-mapreduce.png)

`DISTINCT` 的转化与前面略有不同。对 `id` 做去重时，需要在 Reduce 阶段保留 `id`，因此会新增一列 `pk`（partition key）来存储 Shuffle 的 key。通过比较 key 值（这里不需要转 hash，可以取 key 的 last key 值进行比较）来完成去重。其他操作，如 `AVG`，也类似。

#### 4. 多列 DISTINCT

例如：

```sql
SELECT user.region,
       count(DISTINCT user.id) AS id_num,
       count(DISTINCT user.name) AS name_num
FROM user
GROUP BY region;
```

转化可以有两种方法：

1. 和单列 `DISTINCT` 一样，把 `id` 和 `name` 加入 key。由于有两个值，Reduce 阶段不能再通过 last key 值比较，只能将 key 转化为 hash 后比较。
2. 在 Map 阶段操作：根据每列所属的列编号，把每列的值组合成 key；在 Reduce 阶段做同样的比较。例如，将 `id` 列编号为 1，`name` 列编号为 2，在 Map 阶段把每行映射为 `<group by 值, 编号列, 列对应值>`。这样 Reduce 阶段仍可以像单列 `DISTINCT` 一样比较 last key 值，免去转 hash 的操作、减少 Reduce 计算时间；但 Map 阶段会生成 `m*n` 行数据（`m` 为初始行数，`n` 为 DISTINCT 列数），增加 Shuffle 数据量。

![多列 DISTINCT 转化为 MapReduce](./images/multi-distinct-to-mapreduce.png)

## 该怎么砍柴？

磨刀的手法说来说去也就一种，但砍柴却不一样：不同的树有不同的砍法，横劈还是竖切、角度和姿势如何，都不一样。

因此，我们要从上述原理中总结哪些阶段最有可能耗时，再针对不同阶段寻找通用的优化思路。下面是几种可能消耗时间的阶段。

### 1. Map、Reduce 阶段的计算时间

这两个阶段的计算时间主要与数据量和瓶颈节点的计算时间有关。

如果输入数据量很大，但 Map 数量、Reduce 数量很少，节点平均执行时间就会拉长，导致任务总执行时间变长，甚至可能因单个节点处理的数据量过大而 OOM。这种情况下，可以尝试通过参数增加 Map 和 Reduce 数量、提高并行度：

- Map 数量：`mapreduce.input.fileinputformat.split.maxsize`
- Reduce 数量：`hive.exec.reducers.max`、`hive.exec.reducers.bytes.per.reducer`

瓶颈节点的计算时间，通常就是所说的数据倾斜。数据倾斜常见于 Reduce 阶段：由于 partition key 分布不均匀，不同 Reduce 节点收到的数据量差异很大。因此，要解决数据倾斜，需要拆分不均匀的 partition key 值。

Hive 自带的 skew 优化参数会先遍历表、取出 skew 值，再通过 MapJoin 计算这些值（MapJoin 没有 Reduce 阶段，因此不会出现这种倾斜），最后将原来的计算结果与 MapJoin 结果通过 `UNION` 整合：

```text
hive.optimize.skewjoin
hive.skewjoin.key
hive.skewjoin.mapjoin.map.tasks
hive.skewjoin.mapjoin.min.split
```

但 Hive 自带参数在很多情况下可能失效。此时可以尝试将任务转化为 MapJoin、单独计算倾斜值，或设置随机数算法并通过 `DISTRIBUTE BY` 拆分不均匀的 partition key。

### 2. Shuffle 阶段的数据聚合与传输

Shuffle 阶段需要访问所有 Map 落盘的中间结果，并根据 partition key 将中间结果分发给不同的 Reduce。因此，要减少 Shuffle 阶段的耗时，可以从减少需要访问的 Map 数量、减少 Shuffle 数据量入手。

减少访问的 Map 数量可以通过 `mapreduce.input.fileinputformat.split.maxsize` 调整。不过，这需要和上文的计算时间一并考虑，找到合适的参数值。

减少数据量，可以在 SQL 编写时避免引入不必要的列，并启用中间结果压缩：

```text
mapreduce.map.output.compress
mapreduce.map.output.compress.codec
```

启用中间结果压缩会减少磁盘和网络 I/O，但也会增加 Reduce 端的计算时间，是否启用需要结合实际反复尝试。

### 3. Job 的生成与调度

YARN 调度并运行 MR 任务也会消耗时间。一个 Hive SQL 编译完成后可能生成多个 MR 任务，任务数量通常与 `JOIN`、`GROUP BY`、`ORDER BY` 等算子有关。要减少 MR 任务，先检查 HQL 是否可以减少算子；如果 HQL 已无法优化，再看看是否符合 correlation 关系，并尝试设置：

```text
hive.optimize.correlation
```

Correlation 是比较大的主题，详细内容可参考 [Hive Correlation Optimizer](https://cwiki.apache.org/confluence/display/Hive/Correlation+Optimizer)。

## 日常运维规则

上面列举了一些优化时可以考虑的方面，但可能没有一个具体数据或通用参数模板可直接套用。确实很难归纳出通用模板：不同任务的数据、数据量和 SQL 写法都不一样。优化任务只能根据上述方面反复调试、执行，再调试、再执行。更多参数的使用也离不开这些基本原理和日常积累。

下面是我根据日常运维总结的一些规则。

### 1. 优先考虑 MapJoin

能用 MapJoin 时尽量使用。需要注意小表不能太大，否则可能导致 HiveServer OOM，影响其他人的任务。

另外，JOIN key 的数量也不宜过多。MapJoin 会根据 key 值生成多个文件：例如一次 MapJoin 有 1 万个 Map、JOIN key 有 10 个，计算过程中可能在 HDFS 上生成 `1 万 × 10 = 10 万` 个文件，对 HDFS 造成较大影响。

### 2. 在默认参数基础上调整

尽量先使用默认参数提交任务；默认参数有问题时，再逐步调整，例如先放大或缩小一倍，再尝试两倍。

### 3. 参数调整会相互影响

参数调整会相互影响。例如减少 Map 数量会降低并行度，但也可能减少数据聚合时间。

优化时要抓大去小：先查看当前任务是 Map、Shuffle 还是 Reduce 阶段耗时较长，优先优化耗时占比高的部分。例如 Shuffle 时间很短，就可以适当增加 Map 数量。

### 4. 处理 OOM

任务 OOM 后，先判断是 Map 阶段还是 Reduce 阶段 OOM，再做对应调整，切忌两边一起增加。可以先增加 Map 或 Reduce 数量，检查问题是否解决；如果大幅增加数量后仍无法解决，再尝试增加内存。

### 5. 长远考虑表设计

表在设计阶段就应有长远考虑。如果一开始就知道倾斜值，可以通过 `SKEW BY` 指定，降低下游任务以这张表为输入时出现数据倾斜的概率。

Partition 层级也要合理，尽量按访问频次设置（通常是日期），不要设置得太深（如超过 3 层，甚至达到 5 层）。

此外，还可以考虑使用 bucket，并尽量使用 ORC 格式。ORC 文件在 HiveServer 编译过程中可以提供统计信息，帮助 HiveServer 做物理计划优化。

### 6. 避免任务和文件过多

任务执行时可以考虑压缩，并避免生成过多文件，例如关注 `hive.merge.mapredfiles`，以缓解集群压力。

## 参考资料

1. [美团技术团队：Hive SQL 的编译过程](http://tech.meituan.com/2014/02/12/hive-sql-to-mapreduce.html)
2. [Hive Correlation Optimizer](https://cwiki.apache.org/confluence/display/Hive/Correlation+Optimizer)
