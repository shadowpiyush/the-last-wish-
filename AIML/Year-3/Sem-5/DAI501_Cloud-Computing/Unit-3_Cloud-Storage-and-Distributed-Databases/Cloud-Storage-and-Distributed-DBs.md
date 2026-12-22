# Cloud Storage & Distributed Databases

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `DAI501` — Cloud Computing
> - **Unit:** Unit 3 — Cloud Storage and Distributed Databases
> - **Topic:** Object/block/file, replication/sharding, consistent hashing, SQL vs NoSQL
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Cloud storage architectures expose data through three primary abstractions tailored to latency, mutability, and access patterns:

| Attribute | Block Storage | File Storage | Object Storage |
| --- | --- | --- | --- |
| Data Unit | Fixed-size raw sectors/blocks | Hierarchical dirs & files | Immutable blob + metadata + key |
| Interface | OS disk device (NVMe/iSCSI) | POSIX (NFS, SMB) | HTTP REST (`GET`/`PUT`/`DELETE`) |
| Latency | Sub-millisecond to low ms | Low ms | Tens of ms (higher throughput) |
| Primary Use | Databases, VM boot volumes | Shared home dirs, CMS assets | ML datasets, backups, media lakes |

**Replication vs. Sharding:** **Replication** duplicates identical data across multiple nodes for fault tolerance and read scaling (leader-follower, multi-leader, or leaderless quorum). **Sharding (partitioning)** splits a dataset across nodes so no single machine holds all keys—essential for write scaling and large storage footprints.

**Consistent Hashing:** Naive modulo routing (`hash(k) % N`) reshuffles nearly every key whenever node count $N$ changes. Consistent hashing maps both nodes and keys onto a circular ring $[0, 2^m - 1]$. Each key walks clockwise to the first node. Adding or removing a node moves only the adjacent arc—roughly $K/N$ keys. **Virtual nodes (vnodes)** place multiple tokens per physical host to eliminate hot spots and balance heterogeneous hardware.

```mermaid
flowchart LR
    K1["Key A -> h=12"] --> N1["Node 1 (pos 30)"]
    K2["Key B -> h=95"] --> N2["Node 2 (pos 140)"]
    K3["Key C -> h=205"] --> N3["Node 3 (pos 220)"]
    N3 -.->|"Wraps around ring (mod 256)"| N1
```

**SQL vs. NoSQL:** Relational **SQL** engines enforce normalized schemas, joins, and ACID transactions (ideal for financial ledgers and complex queries). **NoSQL** stores relax joins or strict serializability to achieve horizontal scale across four families: **Key-Value** (caches), **Document** (JSON records), **Wide-Column** (time-series/telemetry), and **Graph** (social/knowledge networks).

## 2. Standard Formulas, Architectures & Code

- **Quorum Overlap Condition (Dynamo-style leaderless):** With $N$ replicas, write quorum $W$, and read quorum $R$, strong overlap guaranteeing at least one fresh replica in every read requires:
  $$W + R > N$$
  Write availability tolerates up to $N - W$ failed nodes; read availability tolerates up to $N - R$.
- **Consistent Hashing Relocation Fraction:** Adding one node to an $N$-node ring remaps approximately $\frac{1}{N+1}$ of all keys (compared to $\frac{N}{N+1}$ under modulo hashing).

**Original Python Consistent Hashing Ring Snippet:**

```python
import bisect, hashlib

class HashRing:
    def __init__(self, nodes, vnodes=64):
        self.ring, self.positions = {}, []
        for node in nodes:
            for v in range(vnodes):
                h = int(hashlib.sha256(f"{node}#{v}".encode()).hexdigest()[:8], 16)
                self.ring[h] = node
                bisect.insort(self.positions, h)

    def get_node(self, key: str) -> str:
        h = int(hashlib.sha256(key.encode()).hexdigest()[:8], 16)
        idx = bisect.bisect_left(self.positions, h) % len(self.positions)
        return self.ring[self.positions[idx]]
```

## 3. Original Worked Examples & Practice Questions

**Solved Example 1 (Quorum Tuning):** A distributed telemetry store sets $N = 5$ replicas. Design $(W, R)$ for ultra-fast writes that still intersect every read with fresh data.
*Solution:* Choose $W = 2$ and $R = 4$. Then $W + R = 6 > 5$, ensuring at least one overlapping replica per read while writes finish after just 2 acknowledgments (tolerating 3 down replicas during ingestion).

**Solved Example 2 (Key Migration Cost):** A cluster holds $K = 1{,}000{,}000$ cached images across $N = 4$ servers, and you add a 5th server. Estimate moved keys under modulo hashing vs. consistent hashing.
*Solution:* Consistent hashing moves roughly $K / 5 = 200{,}000$ keys. Naive `hash(k) % 5` remaps almost all keys ($\approx 800{,}000$), causing a cache stampede.

**Practice Questions:**
1. Why is object storage unsuitable as the live data directory for a high-IOPS PostgreSQL database?
2. Explain how virtual nodes reduce data skew on a consistent hash ring when one physical machine has twice the RAM.
3. Compare leader-follower replication against multi-leader replication with respect to write-conflict resolution.
4. Select an appropriate NoSQL family for: (a) clickstream sessions, (b) smart-meter time-series, and (c) fraud-ring traversal.

## 4. Quick Revision Summary

- **Storage tiers:** Block = raw disks (low latency), File = POSIX shared trees, Object = REST blobs (massive scale).
- **Quorum rule:** $W + R > N$ yields intersecting read/write sets; write-heavy sets favor smaller $W$, larger $R$.
- **Hashing:** Consistent hashing moves only $\sim K/N$ keys on topology change; add vnodes for balance.
- **Pitfall 1:** Confusing replication (copies for durability/reads) with sharding (splits for capacity/writes).
- **Pitfall 2:** Assuming $W + R > N$ alone ensures linearizability—clock skew and hinted handoff require vector clocks or version checks.

## 5. References & Further Reading

- MIT OpenCourseWare Distributed Systems & Storage: https://ocw.mit.edu
- Python Standard Library (`hashlib`, `bisect`): https://docs.python.org
- Computer Networks: A Systems Approach: https://book.systemsapproach.org
- NPTEL Cloud Computing Databases: https://nptel.ac.in
