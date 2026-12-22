# Principles of Cloud Architecture

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `DAI501` — Cloud Computing
> - **Unit:** Unit 1 — Principles of Cloud Architecture
> - **Topic:** NIST model, IaaS/PaaS/SaaS, deployment models, CAP theorem, elasticity
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Cloud computing delivers pooled, configurable computing capacity over networks with minimal operator intervention. Rather than provisioning fixed peak hardware, teams consume compute, storage, and networking dynamically. The NIST reference definition organizes cloud computing around **five essential characteristics**: on-demand self-service, broad network access, resource pooling, rapid elasticity, and measured service.

**Service models** divide operational control between provider and tenant:

| Layer | IaaS | PaaS | SaaS |
| --- | --- | --- | --- |
| Application & Data | Tenant | Tenant | Provider |
| Runtime & Middleware | Tenant | Provider | Provider |
| OS & Virtualization | Provider (virt.) / Tenant (OS) | Provider | Provider |
| Physical Compute, Storage, Net | Provider | Provider | Provider |
| Typical Workload | Custom clusters, legacy lift | APIs, web backends | Email, CRM, analytics |

**Deployment models** determine boundary ownership: **Public** clouds share multi-tenant infrastructure across customers; **Private** clouds isolate infrastructure for a single organization; **Community** clouds serve groups with shared compliance rules; and **Hybrid** clouds link private estates with public capacity for bursting or data residency.

**Elasticity vs. Scalability:** Scalability denotes whether a system can absorb growing load by adding capacity (vertical scaling upgrades node specs; horizontal scaling adds nodes). Elasticity measures how automatically and accurately provisioned capacity tracks fluctuating demand over time—both scaling out during spikes and shrinking during lulls.

```mermaid
flowchart TD
    D["Distributed Cloud Store"] --> P["Partition Tolerance (P)"]
    P -->|"Network Split Occurs"| C1["Choose Consistency (CP): Reject/block stale writes"]
    P -->|"Network Split Occurs"| A1["Choose Availability (AP): Serve every node, reconcile later"]
    D -.->|"Single-site / no partition"| CA["CA (theoretical under WAN failure)"]
```

Under the **CAP theorem**, a distributed data store experiencing a network partition (**P**) cannot simultaneously guarantee strict **Consistency** (**C**—every read sees the latest write) and full **Availability** (**A**—every non-failing node responds).

## 2. Standard Formulas, Architectures & Code

- **Elasticity Efficiency (Over/Under-provisioning ratio):** If $P(t)$ is provisioned capacity and $D(t)$ is actual demand over interval $[0, T]$:
  $$U = \frac{\int_0^T \min(P(t), D(t))\,dt}{\int_0^T P(t)\,dt}, \qquad \text{Wait/Drop} = \int_0^T \max(0, D(t) - P(t))\,dt$$
- **Series Availability:** For $n$ independent critical components with availabilities $a_i$, $A_{\text{series}} = \prod_{i=1}^{n} a_i$. For $k$ redundant parallel replicas, $A_{\text{parallel}} = 1 - \prod_{j=1}^{k}(1 - a_j)$.

**Original Autoscaling Policy Snippet (YAML):**

```yaml
autoscaler:
  workload: inference-gateway
  min_replicas: 2
  max_replicas: 16
  metrics:
    - name: cpu_utilization_pct
      target: 65
  cooldown_seconds:
    scale_out: 30
    scale_in: 180
```

## 3. Original Worked Examples & Practice Questions

**Solved Example 1 (Availability Math):** An API runs behind two redundant load balancers ($a = 0.99$ each) feeding a single managed database ($a = 0.995$). Compute overall availability.
*Solution:* Parallel LB availability is $1 - (1 - 0.99)^2 = 1 - 0.0001 = 0.9999$. Combined series availability with the DB is $0.9999 \times 0.995 = 0.9949005 \approx 99.49\%$.

**Solved Example 2 (CAP Trade-off):** A global banking ledger and a shopping-cart cache both suffer a cross-region link failure. Which property should each prioritize?
*Solution:* The ledger must choose **CP** to prevent double-spending or divergent balances, blocking writes on the minority side until quorum returns. The cart cache can choose **AP**, accepting local updates and merging items upon recovery.

**Practice Questions:**
1. Distinguish rapid elasticity from static horizontal scaling with an e-commerce traffic scenario.
2. Contrast tenant management responsibilities when migrating a Flask service from IaaS VMs to PaaS.
3. Explain why a hybrid deployment suits regulated healthcare ML pipelines better than pure public cloud.
4. Calculate total monthly uptime budget (in minutes) allowed by a 99.95% SLA across a 30-day month.

## 4. Quick Revision Summary

- **NIST 5 characteristics:** On-demand self-service, broad network access, pooling, elasticity, measured service.
- **Models:** IaaS (infrastructure), PaaS (managed runtime), SaaS (complete application); Public, Private, Community, Hybrid.
- **Pitfall 1:** Treating scalability and elasticity as synonyms—a manually resized cluster is scalable, not elastic.
- **Pitfall 2:** Claiming a WAN-spanning system is "CA"—partitions are inevitable on real networks, so designs trade off CP vs. AP.
- **Pitfall 3:** Forgetting asymmetric cooldowns (fast scale-out, slow scale-in) causes thrashing during bursty loads.

## 5. References & Further Reading

- NIST Cloud Computing Definition: https://www.nist.gov
- NPTEL Cloud Computing Courses: https://nptel.ac.in
- MIT OpenCourseWare Distributed Systems: https://ocw.mit.edu
- Computer Networks: A Systems Approach: https://book.systemsapproach.org
