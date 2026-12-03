---
title: "Rethinking Database Systems for the Agent Era"
description: "When the main users of a database shift from people and applications to agents, what new requirements emerge, and how do they change system design?"
pubDate: 2026-11-20
category: "Thoughts"
tags: ["Database", "Agent", "Data Infrastructure"]
---

For decades, databases have had two main kinds of users: people who write SQL, and applications that run fixed queries. Much of database design is a set of trade-offs made around these two: for people, there are interactive clients, error messages, documentation and BI tools; for applications, there are connection pools, prepared statements, indexes and stable execution plans.

Now a third kind of user has arrived: the agent. It reads schemas, writes SQL, looks at the results, and rewrites the SQL. More and more queries are no longer written by humans directly, but generated and executed by agents. At SXSW in March 2026, Cloudflare CEO Matthew Prince [predicted](https://techcrunch.com/2026/03/19/online-bot-traffic-will-exceed-human-traffic-by-2027-cloudflare-ceo-says) that bot traffic on the internet will exceed human traffic by 2027 — before generative AI, bots accounted for only about 20%. He gave an example: a person shopping for a digital camera might visit 5 websites, while an agent doing the same task on their behalf will often visit 1,000 times as many. Databases are likely to go through the same shift: requests issued by agents will vastly outnumber those from humans. So what should a database look like in the AI era? It's a question worth thinking through carefully.

Looking at the database products marketed under the AI banner today, many are incremental tweaks on historical designs. If we started over and dropped the legacy baggage, **what would a database for the agent era need, reasoning from first principles?**

## 1. What kind of client is an agent?

To derive requirements, we first need a clear picture of the user. Let's compare the three kinds of clients side by side:

| | Human | Application | Agent |
|---|---|---|---|
| Business context | Rich, much of it tacit | Hard-coded | Almost none; acquired on the fly |
| Query pattern | Exploratory, low volume | Fixed, high volume | Exploratory, high volume |
| Error rate | Moderate; notices mistakes | Low; tested before release | Higher, and the errors "look right" |
| Cost per call | High (human time) | Very low | Low; massively parallelizable |
| Trust | Has an identity and accountability | Code is reviewed | Untrusted by default |
| Information bandwidth | Screen and eyes | Memory | Context window, measured in tokens |

The picture is clear: an agent combines traits of the other two. It explores like a person, yet is cheap and parallel like a program. At the same time, it lacks context more than either, and is more error-prone than either. This leads to several categories of requirements.

## 2. What agents need

### 1. Findable & understandable: metadata is a retrieval problem

"Findable" and "understandable" are essentially the same problem: how does an agent find the right table, and confirm that its columns mean what it expects?

A mid-sized data platform often has tens of thousands of tables. People find tables through experience, by asking colleagues, through tribal knowledge, and through documentation scattered everywhere. Agents can hardly get at any of that; their only reliable source is the metadata service.

So the first requirement is: **tables must be findable**. That's not just about adding comments to tables and columns — it means building metadata as a retrieval system.

Is that retrieval system just RAG, then? Suppose a user says, "I need last month's user visit count." An agent will roughly do the following:

- **Rewrite the search terms**: break down the business terms and add synonyms and abbreviations, e.g. "user visits last month page view pv uv visit log";
- **Search broadly to get candidate tables**: say it returns `dwd_user_visit_log_di` (the official table, updated daily), `tmp_visit_0312` (someone's temporary table), and `ads_user_active_stat` (an aggregate table);
- **Inspect the candidates' semantics**: call describe to get the columns, the partition column (`dt`), comments, metric definitions and a few sample rows;
- **Validate with probe queries**: e.g. run `count(*)` or look at a column's distribution to confirm the partition format and data volume.

If validation doesn't check out, the whole process starts over.

So simply plugging the metadata system into RAG is not a great idea. For one thing, RAG struggles to express relationships between tables; for another, there's a missing layer of mapping from the user's business semantics to concrete tables. Without that mapping, the agent can only keep doing broad searches.

I'm not sure whether such a metadata service already exists in the industry, but intuitively, the one we need should be able to:

1. **Clarify the request**: if a user asks about "visits", first pin down that it means UV, then look up which tables carry UV. If this step lands directly, it greatly reduces the cost of repeated probing;
2. **Narrow the scope**: combine signals such as user permissions, relevance, query frequency and similar past queries so the agent starts with a much smaller candidate set;
3. **Define things clearly**: establish clear naming conventions to reduce ambiguity. Table lifecycles will most likely be managed by agents in the future, so standards can be set up front to make table and column names self-explanatory and retrieval more efficient;
4. **Update itself**: get better with use. The statistics and mappings used for retrieval are updated automatically as they're used, or actively maintained by agents.

Such a metadata service looks a bit like a knowledge base combined with Unity Catalog — but merged into one, which makes managing, linking and updating much easier. Turning it around: couldn't knowledge itself be viewed as a kind of catalog?

An LLM Wiki might also become a new way to organize metadata. Intuitively it would help: agents can maintain relationships between tables and update semantic mappings, and a well-organized structure is easier to index.

My take: **in the agent era, the ceiling on accuracy is set mainly by the semantic layer.**

### 2. Cheap to try: probing workloads

People think things through before writing SQL; agents tend to "just try it": look at a few sample rows, count the rows, check a column's distribution, try several formulations at once. This creates a new workload shape:

- **High fan-out**: a single agent may not issue many concurrent queries, but the number of agents times the probe queries per agent adds up fast;
- **Bursty**: probing is concentrated at the start of a task, then goes completely quiet;
- **Highly repetitive**: different agents, or different rounds of the same agent, often ask nearly identical questions;
- **Varying precision needs**: during probing you only need to know "roughly how many", not the exact count.

The corresponding requirements: sampling and approximate queries become first-class citizens; result caching and deduplication of repeated queries; quotas and admission control per agent or per task, so one runaway agent can't saturate the cluster; elastic scaling on demand, down to zero when idle. The separation of storage and compute that the database world has long talked about becomes even more important here.

Precision deserves a closer look. In the probing phase we may need new SQL syntax that lets agents make quick judgments based on slightly stale statistics. Probe queries should also get a faster execution path — Databricks' Lakebase architecture and its LTAP approach are good references here.

### 3. Latency

Intuitively, agents need low latency. Traditional Spark jobs spend a long time just starting processes, so during development and exploration, a long-running Spark service becomes important.

Beyond that, we should also pay attention to:

- **Round trips**: how many tool calls an agent needs to understand a table. Getting the schema, comments, samples and statistics in a single call beats making every individual call blazing fast;
- **Metadata query latency**: every task goes through it, and it's called the most often;
- **Tail latency**: if one query hangs for minutes, the whole agent task hangs with it, so reliable timeouts and cancellation are needed;
- **Environment setup time**: creating a new database or a new branch should ideally take seconds.

### 4. Safe to fail: branches and sandboxes

Agents will make mistakes — that's the premise, not the exception. Since mistakes can't be prevented, they need to be cheap.

- **Copy-on-write branches**: each agent task branches off main and can modify freely at near-zero cost;
- **Time travel**: query any historical version, and roll back to any historical version;
- **Data diff and merge**: when a task finishes, diff the branch against main, and merge after review by a human or by rules;
- **Dry runs and reversible DDL**: see the blast radius first, then decide whether to execute.

This is essentially bringing the git workflow to data. The good news is that these capabilities are already emerging: databases like Neon make branching a basic primitive; among lakehouse formats, Iceberg and Paimon both support snapshots, tags and branches; and catalogs like Nessie provide git-style version control across tables. Agents will turn these from "nice to have" into "must have".

### 5. Readable in full: the context window is the new bandwidth

When an agent looks at results, they take up its context window. Every row is tokens, and it crowds out the agent's memory of the task itself.

So the way results are returned needs a redesign:

- **Truncate by default and return a summary**: total row count, per-column distributions, null ratios, min/max and so on (this goes beyond the database itself and is more a job for the harness);
- **Estimate before executing**: roughly how much data will be scanned and how many rows returned;
- **Expand the schema in layers**: start with a one-line description of the table, expand the columns when needed, and only provide samples when needed after that.

### 6. Understandable: feedback designed for LLMs

Agents work in an "execute, observe, correct" loop, and the quality of what the database returns directly determines how fast that loop converges.

- **Error messages should guide the next step**: `column not found` is worse than `column "order_time" not found, did you mean "order_ts"?`;
- **Execution plans and cost estimates should be structured and readable**: so the agent can spot "this query will do a full scan of 3 years of data" before running it;
- **Warnings should be returned too**: e.g. if the row count grows 50× after a join, the join key was very likely wrong.

In the past, this information mainly served DBAs troubleshooting problems; now it's the input for agents' self-correction. Statistics and the CBO therefore matter more and more: being able to give the agent accurate feedback before execution is the key.

### 7. Governable: callers are untrusted by default; operations must be auditable and reproducible

This is a familiar point, so I won't belabor it here.

### 8. New forms of data

Everything above concerns agents as queriers. In the agent era, there will be more and more multimodal data, and growing demand for multimodal queries and hybrid retrieval. New databases need to support these queries well; Lance and PostgreSQL already offer good examples.

## 3. Implications for database system design

Taken together, these requirements point system architecture in a few directions:

**Metadata moves from a supporting role to the lead.** Catalogs used to serve mainly the engine, storing schemas and locations. Now they must carry semantics, statistics, quality, lineage and usage information, and serve retrieval directly to agents. The metadata system may become as important as — or even more important than — the query engine itself.

**The storage layer must support versioning natively.** Branches, snapshots, time travel and diffs all rely on multi-version storage. Lakehouse architectures, with separated storage and compute plus immutable files, have a natural advantage here: copy-on-write is cheap.

**The compute layer must handle probing workloads cheaply.** Elastic scaling, pay-per-use billing, sampling and approximate computation, result caching. The per-unit efficiency gains of vectorized engines are amplified further under massive volumes of probe queries.

**The interface layer: SQL is still the best language.** LLMs have seen a huge amount of standard SQL in training; the more obscure and proprietary the dialect, the lower the generation accuracy. Rather than inventing "a new query language for agents", the more realistic approach is to use a tool protocol like MCP for discovery, governance and permissions, and standard SQL for expressing queries. For database vendors, **the value of standard SQL compatibility actually goes up in the agent era.**

**Governance shifts from after-the-fact auditing to up-front guardrails.** People make mistakes infrequently, so after-the-fact auditing can serve as the safety net; agents make far more calls with a higher error rate, so problems must be stopped before execution.

## Closing thoughts

To sum up what the agent era asks of databases in one line: **findable, understandable, cheap to try, safe to fail, governable, explainable.**

Of these, "cheap to try" and "safe to fail" are mostly engineering problems, and the technical paths are fairly clear — elastic compute and multi-version storage, for instance. "Governable" and "explainable" are governance problems: existing permission, audit and lineage systems need to be reorganized with agents in mind. The hardest and most underestimated are "findable" and "understandable": they're not only technical problems but organizational ones, requiring the business knowledge scattered across people's heads to be distilled into a machine-readable semantic layer that keeps itself fresh.

The future is already here. Let's see where it goes.
