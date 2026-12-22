# Virtualization & Hypervisor Technologies

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `DAI501` — Cloud Computing
> - **Unit:** Unit 2 — Virtualization and Hypervisor Technologies
> - **Topic:** Type 1 vs 2, VM vs containers, cgroups/namespaces, Kubernetes basics
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Virtualization decouples software environments from physical silicon by interposing a translation layer called a **hypervisor** (Virtual Machine Monitor, VMM). Cloud providers rely on virtualization to isolate mutually untrusted tenants, bin-pack workloads onto shared servers, and migrate live instances during hardware maintenance.

- **Type 1 (Bare-Metal) Hypervisor:** Boots directly atop physical hardware (e.g., KVM/Linux hypervisor mode, Xen, ESXi). Offers lower overhead, stronger isolation, and deterministic scheduling—standard for data centers.
- **Type 2 (Hosted) Hypervisor:** Runs as a process inside a conventional host OS (e.g., VirtualBox, desktop hypervisors). Convenient for development laptops, but inherits host OS scheduling jitter and extra context-switching latency.

| Dimension | Virtual Machines (VMs) | Containers |
| --- | --- | --- |
| Virtualization Target | Hardware (full guest OS per VM) | OS Kernel (shared host kernel) |
| Isolation Boundary | CPU rings / hardware extensions (VT-x) | Linux namespaces + cgroups + seccomp |
| Boot Time | Tens of seconds | Milliseconds to ~1 second |
| Footprint | Gigabytes (kernel + rootfs) | Tens of megabytes (app + libs) |
| Multi-tenant Strength | Strong (separate kernels) | Moderate (shared kernel surface) |

**Linux Kernel Primitives for Containers:** **Namespaces** partition *visibility*—each container sees its own PID tree (`pid`), network stack (`net`), mount table (`mnt`), IPC objects (`ipc`), hostname (`uts`), and UID mapping (`user`). **Control groups (cgroups)** enforce *resource limits and accounting* for CPU shares, memory ceilings, and block I/O.

**Kubernetes Basics:** Kubernetes orchestrates containers across node clusters. A **Control Plane** (`kube-apiserver`, `etcd`, `kube-scheduler`, `kube-controller-manager`) tracks desired state; **Worker Nodes** execute `kubelet` and a container runtime. The smallest deployable unit is a **Pod** (one or more co-located containers sharing network and storage).

```mermaid
flowchart LR
    API["kube-apiserver"] <--> ETCD["etcd (State)"]
    SCH["kube-scheduler"] --> API
    CTL["controller-manager"] --> API
    API <--> K1["Node 1: kubelet"]
    K1 --> P1["Pod A (App + Sidecar)"]
    API <--> K2["Node 2: kubelet"]
    K2 --> P2["Pod B (Replica)"]
```

## 2. Standard Formulas, Architectures & Code

- **Overcommit / Consolidation Ratio:** With $M$ physical cores and $N$ VMs requesting $v_i$ vCPUs, the CPU overcommit ratio is $R = \frac{\sum_{i=1}^N v_i}{M}$. Keeping peak combined utilization below $1.0 \times M$ avoids severe CPU ready-time contention.
- **Effective Throughput Under Overhead:** If virtualization introduces fractional CPU tax $\alpha$, usable capacity drops to $C_{\text{eff}} = C_{\text{raw}}(1 - \alpha)$.

**Original Kubernetes Deployment Snippet (YAML):**

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: sentiment-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: sentiment-api
  template:
    metadata:
      labels:
        app: sentiment-api
    spec:
      containers:
        - name: web
          image: registry.local/sentiment:1.4
          resources:
            requests:
              cpu: "250m"
              memory: "256Mi"
            limits:
              cpu: "500m"
              memory: "512Mi"
```

## 3. Original Worked Examples & Practice Questions

**Solved Example 1 (Bin-Packing Density):** A server provides 64 GiB usable RAM (4 GiB reserved for host). Each VM needs 2 GiB guest OS overhead plus 2 GiB app memory. Each container uses 0.5 GiB app memory with zero extra guest OS. Compare max instances.
*Solution:* Available RAM is $64 - 4 = 60\text{ GiB}$. VMs fit $\lfloor 60 / 4 \rfloor = 15$ instances. Containers fit $\lfloor 60 / 0.5 \rfloor = 120$ instances—an $8\times$ density gain.

**Solved Example 2 (Kubernetes Requests vs. Limits):** A container specifies `memory.request: 256Mi` and `memory.limit: 512Mi`. What happens if it allocates 600 MiB?
*Solution:* The scheduler uses `256Mi` for placement. Exceeding `512Mi` triggers the kernel OOM killer inside that cgroup, terminating the container; `kubelet` restarts it according to the Pod's `restartPolicy`.

**Practice Questions:**
1. Explain why hardware-assisted virtualization (VT-x/AMD-V) outperforms pure binary translation for unmodified guest OSes.
2. Map each of the six core Linux namespaces (`pid`, `net`, `mnt`, `ipc`, `uts`, `user`) to an isolation guarantee.
3. Why might a cloud provider run untrusted serverless containers *inside* lightweight microVMs rather than directly on a shared host kernel?
4. Compare the roles of `kube-scheduler` and `kubelet` when a new Deployment is applied.

## 4. Quick Revision Summary

- **Hypervisors:** Type 1 (bare-metal, production); Type 2 (hosted, desktop/dev).
- **Container formula:** Namespaces isolate *what you see*; cgroups cap *what you consume*.
- **Kubernetes hierarchy:** Cluster -> Nodes -> Pods -> Containers (managed declaratively via Deployments and Services).
- **Pitfall 1:** Assuming containers are lightweight VMs—they share a single OS kernel, so kernel exploits can cross boundaries.
- **Pitfall 2:** Setting memory `requests` too low causes noisy-neighbor node exhaustion and cascading evictions.

## 5. References & Further Reading

- Kubernetes Official Documentation: https://kubernetes.io
- NPTEL Cloud Computing & Virtualization: https://nptel.ac.in
- MIT OpenCourseWare Operating System Engineering: https://ocw.mit.edu
- NIST Special Guidelines on Server Virtualization: https://www.nist.gov
