# Data Science and Big Data Analytics (`DCS404`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `DCS404` — Data Science and Big Data Analytics
> - **Unit:** Comprehensive Core Primer
> - **Topic:** EDA, Hypothesis Testing, HDFS/MapReduce, Spark, and Streaming
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Data science transforms raw, noisy records into testable insights and deployed models through **Exploratory Data Analysis (EDA)** (summary statistics, distributions, missing-value imputation, outlier detection), **statistical inference**, and scalable distributed computation.

When datasets surpass a single machine's memory or disk bandwidth (characterized by the **5 Vs**: Volume, Velocity, Variety, Veracity, Value), Big Data ecosystems partition storage and push computation to data locality. **HDFS** splits multi-gigabyte files into replicated blocks (typically 128 MB, replication factor 3). **MapReduce** executes fault-tolerant disk-backed batch jobs, whereas **Apache Spark** executes directed acyclic graph (DAG) stages largely in memory using RDDs and DataFrames for dramatic speedups.

```mermaid
flowchart LR
    Src["Sources (DB, Logs, IoT)"] --> Ing["Kafka / Stream Ingest"]
    Ing --> Store["HDFS / Data Lake (Parquet)"]
    Store --> Batch["Spark Batch / MapReduce"]
    Ing --> Stream["Spark Structured Streaming / Flink"]
    Batch --> Viz["EDA, BI & ML Models"]
    Stream --> Viz
```

| Dimension | Hadoop MapReduce | Apache Spark |
| :--- | :--- | :--- |
| Execution model | Two-stage Map -> Shuffle -> Reduce | General DAG with lazy evaluation |
| Intermediate state | Flushed to HDFS between stages | Kept in RAM (spills if full) |
| Workload fit | Large single-pass batch ETL | Iterative ML, SQL, streaming |
| API abstraction | Low-level Java key-value mappers | DataFrames, Spark SQL, Python/Scala |

## 2. Standard Formulas, Algorithms & Code

A two-sided one-sample $z$-test statistic (known population $\sigma$) and **Bayes' rule** for probabilistic inference:

$$z = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}, \qquad P(H \mid D) = \frac{P(D \mid H)\,P(H)}{P(D)}$$

**Interquartile Range (IQR)** fence rule for flagging outliers:

$$\text{Lower} = Q_1 - 1.5 \cdot (Q_3 - Q_1), \qquad \text{Upper} = Q_3 + 1.5 \cdot (Q_3 - Q_1)$$

```python
# Classic Spark DataFrame word count (lazy transformations + action)
from pyspark.sql import functions as F

counts = (
    spark.read.text("hdfs:///logs/app.log")
    .select(F.explode(F.split("value", r"\s+")).alias("word"))
    .groupBy("word")
    .count()
    .orderBy(F.desc("count"))
)
counts.show(10)  # action triggers DAG execution
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: One-Sample Hypothesis Test
**Problem:** A server claim states mean latency $\mu_0 = 200$ ms ($\sigma = 40$ ms). A sample of $n = 64$ requests yields $\bar{x} = 212$ ms. Test at $\alpha = 0.05$ (two-sided, critical $|z| = 1.96$).

**Solution:**
- Standard error: $\sigma / \sqrt{n} = 40 / 8 = 5$ ms.
- Test statistic: $z = (212 - 200) / 5 = 2.40$.
- Since $|2.40| > 1.96$, **reject $H_0$**; observed latency differs significantly from 200 ms.

### Worked Example 2: MapReduce Word Count Shuffle
**Problem:** Input split 1 is `"cat dog cat"`; split 2 is `"dog bird"`. Trace Map, Shuffle/Sort, and Reduce outputs.

**Solution:**
- Map 1 emits `(cat,1), (dog,1), (cat,1)`; Map 2 emits `(dog,1), (bird,1)`.
- Shuffle groups by key: `bird -> [1]`, `cat -> [1,1]`, `dog -> [1,1]`.
- Reduce sums lists: `(bird,1), (cat,2), (dog,2)`.

### Practice Questions
1. Explain the difference between Type I error ($\alpha$), Type II error ($\beta$), and statistical power ($1 - \beta$).
2. Why are **narrow transformations** (`map`, `filter`) faster in Spark than **wide transformations** (`groupByKey`, `join`)?
3. Compare tumbling windows, sliding windows, and session windows in stream processing; define **watermarks**.
4. Why does columnar Parquet storage with compression outperform row-based CSV for analytical `SUM`/`AVG` queries?

## 4. Quick Revision Summary

- **p-value trap:** a p-value is *not* the probability that $H_0$ is true; it is $P(\text{data as extreme or more} \mid H_0)$.
- **Correlation vs. causation:** high Pearson $r$ captures only linear association and never establishes causal direction.
- **Shuffle bottleneck:** minimizing cross-node shuffles (e.g., `reduceByKey` combiner over `groupByKey`) is the top Spark tuning lever.
- **Skew pitfall:** hot partition keys stall one straggler reducer; mitigate with key salting.
- **Data leakage:** compute scalers, imputers, and target encodings *after* splitting train and test sets.

## 5. References & Further Reading

- OpenStax — Introductory Statistics: https://openstax.org/details/books/introductory-statistics
- NPTEL — Introduction to Data Analytics / Big Data: https://nptel.ac.in/courses/106106179
- MIT OpenCourseWare — Introduction to Computational Thinking and Data Science (6.0002): https://ocw.mit.edu/courses/6-0002-introduction-to-computational-thinking-and-data-science-fall-2016/
- arXiv — MapReduce & Distributed Streaming Papers: https://arxiv.org/list/cs.DC/recent
