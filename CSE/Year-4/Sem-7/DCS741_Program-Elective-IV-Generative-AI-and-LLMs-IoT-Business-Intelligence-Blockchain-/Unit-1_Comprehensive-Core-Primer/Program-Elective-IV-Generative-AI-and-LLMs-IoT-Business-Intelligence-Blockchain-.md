# CSE / AIML Electives & Capstones Guide

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (`CSE`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DCS741` — Program Elective-IV (Generative AI & LLMs / IoT / Business Intelligence / Blockchain / Distributed Systems / Agentic AI)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Soft Computing, SQA, Crypto, Blockchain, Distributed Systems, GenAI, RL, Economics & Project Milestones
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Upper-year B.Tech electives specialize core foundations into modern engineering tracks, paired with management literacy (`HSMC401` Engineering Economics / Management) and multi-semester capstone deliverables (`DCS691` Mini Project, `DCS795`/`DCS786` Seminar & Major Project I, `DCS891` Major Project II / Thesis).

```mermaid
flowchart LR
    Core["Y1-Y2 Core CS & Math"] --> E1["Tracks: Soft Comp / GenAI / RL"]
    Core --> E2["Tracks: SQA / Crypto / Blockchain"]
    Core --> E3["Tracks: Distributed Systems"]
    HSMC["HSMC401 Cost, ROI & Ethics"] --> Cap["Capstones (DCS691 -> 795/786 -> 891)"]
    E1 --> Cap
    E2 --> Cap
    E3 --> Cap
```

| Elective / Course | Core Mental Model | High-Yield Exam Concepts |
| :--- | :--- | :--- |
| Soft Computing (`DCS611`/`621`) | Approximate reasoning under imprecision | Fuzzy sets/Mamdani, GA selection/crossover, ANN |
| SQA (Software Quality) | Defect prevention & measurable quality | ISO 25010, defect density, FMEA, CI gates |
| Cryptography & Blockchain | Trustless integrity & consensus | Merkle trees, PoW/PoS, BFT, smart contracts |
| Distributed Systems (`DCS741`) | Fault tolerance across unreliable networks | CAP theorem, Raft/Paxos, vector clocks |
| Generative AI | Probabilistic synthesis at scale | Transformers, attention, diffusion, RAG |
| Reinforcement Learning | Trial-and-error sequential control | Policy gradients, PPO, exploration vs. exploitation |
| `HSMC401` (Econ/Mgmt) | Resource allocation & feasibility | NPV, IRR, break-even, depreciation |

## 2. Standard Formulas, Algorithms & Code

**Engineering Economics (`HSMC401`)** Net Present Value for cash flows $CF_t$ and discount rate $r$, plus **Fuzzy Membership** complement/union/intersection:

$$\text{NPV} = \sum_{t=0}^{T} \frac{CF_t}{(1 + r)^t}, \qquad \mu_{A \cup B}(x) = \max(\mu_A(x), \mu_B(x)), \quad \mu_{\bar{A}}(x) = 1 - \mu_A(x)$$

**CAP Theorem** (distributed stores under network partition `P`): choose either strong **Consistency (`CP`)** (reject/block stale reads) or high **Availability (`AP`)** (serve potentially stale local state).

```text
// Capstone Project Execution Lifecycle (DCS691 -> DCS795/786 -> DCS891)
1. DCS691 (Mini Project) : Problem scoping, baseline prototype, Git CI & demo.
2. DCS795 / DCS786       : Literature review (20+ papers), dataset/architecture,
                           ethics check, ablation plan & interim defense.
3. DCS891 (Major II)     : Full implementation, quantitative benchmarks vs.
                           baselines, error analysis, reproducible repo & thesis.
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: NPV Feasibility Check (`HSMC401`)
**Problem:** A server upgrade costs ₹1,00,000 upfront and saves ₹60,000/year for 2 years at discount rate $r = 10\%$. Should it proceed?

**Solution:**
- $\text{NPV} = -100000 + \frac{60000}{1.1} + \frac{60000}{1.21} = -100000 + 54545.45 + 49586.78 = +4132.23$.
- Since $\text{NPV} > 0$, the investment adds net value and **should proceed**.

### Worked Example 2: Distributed Consensus Quorum
**Problem:** A Raft cluster has $n = 5$ nodes. How many votes form a majority quorum, and how many crash failures can it tolerate?

**Solution:**
- Majority quorum $= \lfloor 5/2 \rfloor + 1 = 3$ nodes.
- Tolerable simultaneous crashes $= n - \text{quorum} = 2$ nodes (using $2f + 1$ formula: $f = 2$).

### Practice Questions
1. Compare **fuzzy logic** against crisp probability: explain why $\mu_{\text{tall}}(178\text{ cm}) = 0.7$ measures *degree of truth* rather than likelihood.
2. Explain how **Merkle trees** allow light blockchain clients to verify transaction inclusion in $O(\log n)$ hashes.
3. In a GenAI capstone using **RAG** (Retrieval-Augmented Generation), contrast embedding-based recall against hallucination metrics during evaluation.
4. For your `DCS891` thesis defense, list three measurable baseline comparisons and one statistical significance test proving your system improves upon prior work.

## 4. Quick Revision Summary

- **CAP trap:** networks *will* partition—you trade **C vs. A during P**, not "pick any two forever."
- **Byzantine vs. crash faults:** Raft/Paxos tolerate $f$ crash faults with $2f+1$ nodes; BFT consensus tolerates $f$ malicious faults with $3f+1$ nodes.
- **GenAI safety:** evaluate prompt injection, data leakage, and grounded citation fidelity before shipping LLM demos.
- **SQA metric pitfall:** high code coverage catches untested paths, not missing business requirements.
- **Capstone pitfall:** never present only a UI screenshot—show reproducible scripts, ablation tables, latency/cost bounds, and failure cases.

## 5. References & Further Reading

- MIT OpenCourseWare — Distributed Systems (6.824): https://ocw.mit.edu/courses/6-824-distributed-computer-systems-engineering-spring-2006/
- NPTEL — Soft Computing / Machine Learning & Economics: https://nptel.ac.in/courses/106105173
- arXiv — Machine Learning & Computation (`cs.LG` / `cs.CL`): https://arxiv.org/list/cs.LG/recent
- OWASP — Top 10 for Large Language Model Applications: https://owasp.org/www-project-top-10-for-large-language-model-applications/
