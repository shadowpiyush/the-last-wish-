# Serverless Architecture & Cloud Native Design

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `DAI501` — Cloud Computing
> - **Unit:** Unit 5 — Serverless Architecture and Cloud Native Design
> - **Topic:** FaaS, cold starts, event-driven, 12-factor app, CI/CD, observability
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

**Serverless** eliminates explicit server sizing and idle capacity billing by abstracting execution behind managed platforms. Its centerpiece is **Function-as-a-Service (FaaS)**, where stateless functions wake on triggers (HTTP calls, object uploads, queue messages), scale automatically to concurrency demand, and bill solely for execution duration and memory allocated—dropping to zero cost when idle.

**Cold Starts vs. Warm Starts:** On a *warm start*, an existing microVM/container handles the invocation immediately. On a **cold start**, the platform allocates a sandbox, boots the runtime, downloads code, and runs global initialization—adding tens to thousands of milliseconds. Heavy runtimes (JVM), large dependencies, and VPC attachment overhead amplify cold-start tail latency; snapshotting, smaller artifacts, and provisioned concurrency mitigate it.

**Event-Driven Architecture (EDA):** Producers emit immutable events onto durable brokers (queues for competing consumers, pub/sub topics for fan-out), decoupling sender availability from downstream processing speed and enabling retries with Dead-Letter Queues (DLQs).

```mermaid
flowchart LR
    UP["Object Upload Event"] --> BUS["Event Bus / Queue"]
    BUS --> F1["FaaS: Thumbnail Gen"]
    BUS --> F2["FaaS: Metadata Indexer"]
    F1 -->|"3 Failed Retries"| DLQ["Dead-Letter Queue"]
    F1 & F2 --> OBS["Observability: Logs, Metrics, Traces"]
```

**The Twelve-Factor App:** Core methodology for portable cloud-native services: (1) single codebase tracked in Git, (2) explicit dependencies, (3) config in environment variables, (4) backing services as attached resources, (5) strict build/release/run separation, (6) stateless share-nothing processes, (7) port binding, (8) concurrency via process scaling, (9) disposability (fast start, graceful stop), (10) dev/prod parity, (11) logs as event streams, and (12) one-off admin tasks.

**CI/CD & Observability:** Automated pipelines validate every commit through build, unit/contract tests, vulnerability scans, and progressive delivery (canary or blue-green rollouts). **Observability** integrates three pillars: **Logs** (discrete timestamped records), **Metrics** (aggregated time-series counters/histograms like P99 latency), and **Distributed Traces** (end-to-end causal spans across microservices).

## 2. Standard Formulas, Architectures & Code

- **Expected FaaS Monthly Cost:** With $N$ invocations, average runtime $t$ (seconds), allocated memory $M$ (GB), per-GB-second rate $c_m$, and per-request rate $c_r$:
  $$\text{Cost} = N \cdot c_r + \bigl(N \cdot t \cdot M\bigr) \cdot c_m$$
- **Average Invocation Latency with Cold-Start Rate $p_c$:**
  $$L_{\text{avg}} = (1 - p_c)\,L_{\text{warm}} + p_c\,(L_{\text{cold}} + L_{\text{warm}})$$

**Original Idempotent FaaS Event Handler (Python):**

```python
import json, logging

log = logging.getLogger(__name__)
PROCESSED = set()  # Production: store event_id in external DB with TTL

def handler(event, context):
    for rec in event.get("records", []):
        eid = rec["event_id"]
        if eid in PROCESSED:
            continue
        payload = json.loads(rec["body"])
        log.info(json.dumps({"event_id": eid, "job": payload.get("job_id")}))
        PROCESSED.add(eid)
    return {"status": "ok"}
```

## 3. Original Worked Examples & Practice Questions

**Solved Example 1 (Serverless Cost Comparison):** A job runs $10^7$ times/month, taking $0.1\text{ s}$ with $0.5\text{ GB}$ RAM. Given $c_r = \$0.20 / 10^6$ requests and $c_m = \$0.000016 / \text{GB-s}$, compute monthly bill.
*Solution:* Request charge $= 10 \times 0.20 = \$2.00$. Compute GB-seconds $= 10^7 \times 0.1 \times 0.5 = 500{,}000\text{ GB-s}$, costing $500{,}000 \times 0.000016 = \$8.00$. Total $= \$10.00$/month (ignoring free tiers).

**Solved Example 2 (Cold Start Impact):** If $L_{\text{warm}} = 40\text{ ms}$, $L_{\text{cold}} = 600\text{ ms}$, and $p_c = 0.05$, find $L_{\text{avg}}$.
*Solution:* $L_{\text{avg}} = 0.95(40) + 0.05(640) = 38 + 32 = 70\text{ ms}$. Even a 5% cold-start rate nearly doubles average latency and dominates P99 SLA targets.

**Practice Questions:**
1. Identify which 12-Factor rules are violated by storing uploaded user avatars on a container's local disk and hardcoding DB passwords in source code.
2. Contrast blue-green deployment against canary deployment for risk reduction and rollback speed.
3. Why must asynchronous event-driven FaaS handlers be designed as idempotent?
4. Map a checkout outage investigation across metrics, traces, and structured logs.

## 4. Quick Revision Summary

- **FaaS sweet spot:** Spiky, event-driven, stateless tasks; poor fit for steady 24/7 GPU loops or long stateful sockets.
- **12-Factor highlights:** Env config, stateless processes, fast startup/shutdown, stdout log streams, dev/prod parity.
- **Observability trio:** Metrics spot *that* it broke; traces show *where* it slowed; logs explain *why*.
- **Pitfall 1:** Caching mutable state only in process globals—container recycling drops data silently.
- **Pitfall 2:** Omitting a Dead-Letter Queue allows a single poison-pill message to retry endlessly and spike bills.

## 5. References & Further Reading

- The Twelve-Factor App Methodology: https://12factor.net
- Kubernetes Documentation (Jobs, Health Probes & CI/CD): https://kubernetes.io
- Python Logging & Runtime Docs: https://docs.python.org
- NPTEL Cloud Computing & Modern Architectures: https://nptel.ac.in
