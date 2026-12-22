# IoT Fundamentals and Architecture

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DAI601` — Internet of Things
> - **Unit:** Unit 1 — IoT Fundamentals and Architecture
> - **Topic:** Perception/network/middleware/app layers, M2M vs IoT, digital twins
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

The **Internet of Things (IoT)** connects uniquely identifiable physical objects embedded with sensors, actuators, compute, and transceivers so they can exchange telemetry and execute closed-loop actions over IP and gateway-bridged networks.

A classic **four-layer IoT reference architecture** separates physical sensing from business value:

```mermaid
flowchart BT
    L1["1. Perception Layer: Sensors, Actuators, RFID"] --> L2["2. Network Layer: BLE, Zigbee, LoRaWAN, Cellular, Gateways"]
    L2 --> L3["3. Middleware Layer: Brokers, Device Registry, Rules, Storage"]
    L3 --> L4["4. Application Layer: Dashboards, Alerts, Predictive Models"]
```

- **Perception Layer:** Converts physical phenomena (heat, strain, light) into electrical signals and translates commands into actuation (valves, relays).
- **Network Layer:** Transports packets reliably across constrained wireless hops and IP backhauls via gateways.
- **Middleware (Service) Layer:** Authenticates devices, normalizes heterogeneous schemas, routes pub/sub messages, persists time-series data, and runs analytics.
- **Application Layer:** Delivers domain workflows—predictive maintenance, cold-chain compliance, smart lighting.

**M2M vs. IoT:** Traditional Machine-to-Machine (M2M) links point-to-point hardware assets over closed cellular or serial lines using proprietary protocols and siloed apps. IoT generalizes connectivity onto open IP/standard messaging stacks, integrates cloud analytics and multi-app APIs, and scales to heterogeneous fleets.

| Feature | M2M | IoT |
| --- | --- | --- |
| Connectivity | Point-to-point, often proprietary | Open IP / gateway-brokered mesh & cloud |
| Scope | Isolated device pair / vertical silo | Cross-domain ecosystem & shared APIs |
| Data Usage | Direct status or trigger | Aggregated analytics, ML, & automation |

**Digital Twins:** A digital twin is a continuously synchronized virtual replica of a physical asset (e.g., wind turbine or battery pack). Live telemetry updates twin state, enabling physics/ML simulations, "what-if" anomaly testing, and safe parameter tuning before issuing commands back to the physical system.

## 2. Standard Formulas, Architectures & Code

- **Telemetry Ingestion Bitrate:** For $N$ nodes sampling $b$ bits per message (payload + protocol overhead) every $T$ seconds:
  $$R_{\text{agg}} = \frac{N \cdot b}{T}\;\text{bps}$$
- **Battery Life Estimate:** Given usable capacity $C_{\text{mAh}}$, sleep current $I_s$, active current $I_a$, and active duty cycle $d = \frac{t_{\text{active}}}{T}$:
  $$L_{\text{hours}} \approx \frac{C_{\text{mAh}}}{d \cdot I_a + (1 - d)\,I_s}$$

**Original Digital Twin State Shadow Schema (JSON):**

```json
{
  "device_id": "pump-bay-04",
  "timestamp_utc": "2026-12-22T09:15:00Z",
  "reported": {
    "rpm": 1480,
    "bearing_temp_c": 62.4,
    "vibration_mm_s": 2.1
  },
  "desired": {
    "target_rpm": 1400,
    "mode": "eco"
  },
  "health_status": "normal"
}
```

## 3. Original Worked Examples & Practice Questions

**Solved Example 1 (Fleet Battery Life):** A soil node runs on a 2000 mAh battery. It sleeps at $20\;\mu\text{A}$ ($0.02\text{ mA}$) and wakes for $2\text{ s}$ every $600\text{ s}$ drawing $40\text{ mA}$. Estimate ideal runtime.
*Solution:* Duty cycle $d = 2/600 = 0.00333$. Average current $I_{\text{avg}} = 0.00333(40) + 0.99667(0.02) = 0.1333 + 0.0199 = 0.1532\text{ mA}$. Runtime $\approx 2000 / 0.1532 \approx 13{,}055\text{ hours} \approx 1.49\text{ years}$ (before self-discharge/temperature derating).

**Solved Example 2 (Ingestion Bandwidth):** A campus deploys 5,000 sensors, each publishing 200 bytes (including headers) every 30 s. Find average aggregate throughput.
*Solution:* $b = 200 \times 8 = 1{,}600\text{ bits}$. $R_{\text{agg}} = \frac{5000 \times 1600}{30} \approx 266.7\text{ kbps}$ ($\approx 0.27\text{ Mbps}$)—tiny on average, though synchronized boot storms require burst headroom.

**Practice Questions:**
1. Map a smart-parking barrier system across all four IoT architectural layers.
2. Why does a static CAD 3D model *not* qualify as a digital twin?
3. Explain why keeping `desired` and `reported` state separately inside a twin shadow helps intermittent devices.
4. Give two concrete operational differences separating legacy M2M fleet trackers from modern IoT platforms.

## 4. Quick Revision Summary

- **4 Layers:** Perception -> Network -> Middleware -> Application.
- **M2M vs. IoT:** Siloed point-to-point hardware vs. interoperable, cloud-integrated IP ecosystems.
- **Digital Twin:** Bidirectional, live-synced model pairing telemetry with simulation and control.
- **Pitfall 1:** Sizing broker bandwidth solely for average throughput while ignoring synchronized reconnect storms after power outages.
- **Pitfall 2:** Neglecting battery self-discharge and cold-weather derating (often cutting ideal calculations by 20–30%).

## 5. References & Further Reading

- NPTEL Introduction to Internet of Things: https://nptel.ac.in
- NIST Cyber-Physical Systems & IoT Guidance: https://www.nist.gov
- MQTT Standard Specification: https://mqtt.org
- Computer Networks: A Systems Approach: https://book.systemsapproach.org
