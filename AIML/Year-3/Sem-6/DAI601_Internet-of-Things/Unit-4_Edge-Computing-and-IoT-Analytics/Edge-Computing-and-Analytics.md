# Edge Computing and IoT Analytics

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DAI601` — Internet of Things
> - **Unit:** Unit 4 — Edge Computing and IoT Analytics
> - **Topic:** Cloud vs fog vs edge, stream processing, TinyML, latency/bandwidth tradeoffs
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Shipping every raw sensor frame to a central cloud region wastes WAN bandwidth, breaks under intermittent links, and exceeds real-time safety deadlines. Modern IoT stacks distribute compute across a **three-tier continuum**:

| Tier | Physical Location | Latency | Compute/Storage | Typical Workload |
| --- | --- | --- | --- | --- |
| **Edge** | On-device MCU / sensor node | Sub-ms to ~5 ms | KB–MB RAM, milliwatts | Filtering, anomaly trigger, TinyML |
| **Fog** | Local gateway / plant server | 5–50 ms | GB RAM, local disk | Protocol bridge, multi-sensor fusion |
| **Cloud** | Regional data center | 50–300+ ms | Virtually elastic | Fleet training, historical BI lakes |

```mermaid
flowchart LR
    E["Edge Node: Filter + TinyML"] -->|"Only events / summaries"| F["Fog Gateway: Windowing + Rules"]
    F -->|"Compressed batches"| C["Cloud Lake: Retraining + Fleet Dashboards"]
    C -.->|"Quantized Model Update"| E
```

**Stream Processing:** Unlike batch analytics over static files, stream engines evaluate unbounded event sequences continuously. Key abstractions include **tumbling windows** (non-overlapping fixed intervals, e.g., 10 s averages), **sliding windows** (overlapping rolling alerts), and **watermarks** (thresholds handling late-arriving out-of-order packets).

**TinyML:** Deploys compressed neural networks onto microcontrollers running in kilobytes of RAM and milliwatt envelopes (e.g., wake-word detection, bearing fault vibration classifiers). Standard compression steps include **INT8 post-training quantization** (cutting weights $4\times$ versus FP32), structured **pruning**, and **knowledge distillation**.

**Latency vs. Bandwidth Trade-off:** Pushing inference to the edge slashes response latency and raw egress costs (sending anomalies rather than continuous video/audio), at the price of stricter thermal/memory budgets and harder fleet-wide model updates.

## 2. Standard Formulas, Architectures & Code

- **End-to-End Inference Latency:**
  $$L_{\text{total}} = L_{\text{capture}} + L_{\text{tx}} + L_{\text{queue}} + L_{\text{compute}}$$
  Edge execution removes $L_{\text{tx}}$ across WAN hops and shields $L_{\text{total}}$ from cloud congestion.
- **Model Quantization Compression:** Replacing $B_{\text{orig}}$-bit weights with $B_{\text{q}}$-bit weights scales storage by $\frac{B_{\text{q}}}{B_{\text{orig}}}$. Converting FP32 (32-bit) to INT8 (8-bit) shrinks parameter memory by $4\times$.
- **Bandwidth Reduction Factor:** If an edge filter forwards fraction $r$ of raw stream bitrate $R$, egress savings equal $1 - r$.

**Original Sliding-Window Anomaly Filter (Python):**

```python
from collections import deque

class EdgeZScoreFilter:
    def __init__(self, window=20, threshold=3.0):
        self.buf, self.thr = deque(maxlen=window), threshold

    def process(self, x: float) -> bool:
        if len(self.buf) == self.buf.maxlen:
            mean = sum(self.buf) / len(self.buf)
            var = sum((v - mean) ** 2 for v in self.buf) / len(self.buf)
            std = max(var ** 0.5, 1e-6)
            is_alert = abs(x - mean) / std > self.thr
        else:
            is_alert = False
        self.buf.append(x)
        return is_alert
```

## 3. Original Worked Examples & Practice Questions

**Solved Example 1 (Egress Cost & Bandwidth Saving):** A factory operates 50 cameras generating 4 Mbps each continuously to the cloud. Adding a fog box filters locally and uploads only 10-second clips averaging 3% of the day. Compare daily WAN upload volume.
*Solution:* Raw cloud stream: $50 \times 4\text{ Mbps} = 200\text{ Mbps} = 25\text{ MB/s} \implies 25 \times 86{,}400 = 2.16\text{ TB/day}$. With 3% forwarding, volume drops to $2.16 \times 0.03 = 64.8\text{ GB/day}$ (a 97% bandwidth reduction).

**Solved Example 2 (TinyML SRAM Fit):** A vibration CNN has 120,000 parameters. Will it fit inside an MCU with 256 KB SRAM (leaving 140 KB for model weights) using FP32 vs. INT8?
*Solution:* In FP32 (4 B/param): $120{,}000 \times 4 = 480\text{ KB}$ (exceeds limit). In INT8 (1 B/param): $120\text{ KB}$ (fits comfortably within the 140 KB budget, though runtime activation buffers must also be accounted for).

**Practice Questions:**
1. Contrast fog computing and edge computing using a smart-hospital ICU telemetry example.
2. Differentiate tumbling windows, sliding windows, and session windows in stream processing.
3. Explain why cloud-only inference is unsafe for autonomous emergency braking or arc-fault circuit interrupters.
4. Besides model weights, what two extra memory consumers must fit inside RAM during TinyML inference?

## 4. Quick Revision Summary

- **Continuum:** Edge (on-device, sub-ms), Fog (local LAN gateway, tens of ms), Cloud (elastic history/retraining).
- **Stream ops:** Tumbling = disjoint windows; sliding = overlapping windows; watermark = late-data boundary.
- **TinyML:** INT8 quantization shrinks FP32 weights $4\times$ with minimal accuracy drop when calibrated.
- **Pitfall 1:** Sizing TinyML strictly by model weight bytes while overlooking peak tensor activation arena RAM.
- **Pitfall 2:** Dropping raw edge data permanently without periodic sampling creates model drift with zero retraining data.

## 5. References & Further Reading

- MIT OpenCourseWare Machine Learning & Embedded Systems: https://ocw.mit.edu
- NPTEL Edge Computing & IoT Analytics: https://nptel.ac.in
- Python Standard Library (`collections.deque`): https://docs.python.org
- Computer Networks: A Systems Approach (Edge/Latency): https://book.systemsapproach.org
