# Networking & IoT Communication Protocols

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DAI601` — Internet of Things
> - **Unit:** Unit 3 — Networking and IoT Protocols
> - **Topic:** BLE, Zigbee, LoRaWAN, NB-IoT, MQTT, CoAP, HTTP/WebSocket
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

IoT networks split into two complementary tiers: **link/access technologies** (radio range, power, topology) and **application-layer messaging protocols** (payload overhead, delivery semantics).

**Radio Access Comparison:**

| Technology | Typical Range | Throughput | Topology | Power | Best Fit |
| --- | --- | --- | --- | --- | --- |
| **BLE** | 10–100 m | ~1–2 Mbps | Star / Mesh | Very low | Wearables, beacons |
| **Zigbee** | 10–100 m/hop | 250 kbps | Self-healing Mesh | Low | Smart-home bulbs/locks |
| **LoRaWAN** | 2–15 km | 0.3–50 kbps | Star-of-stars | Ultra-low | Farms, utility meters |
| **NB-IoT** | 1–10+ km | ~20–250 kbps | Licensed Cellular | Low (PSM/eDRX) | Deep indoor/urban meters |

**Application Messaging Protocols:**
- **MQTT** (over TCP): Brokered publish/subscribe ideal for constrained telemetry. Supports tiny 2-byte fixed headers, Last Will & Testament (LWT), retained messages, and three QoS tiers (**QoS 0**: at most once; **QoS 1**: at least once; **QoS 2**: exactly once via 4-step handshake).
- **CoAP** (over UDP): Lightweight RESTful request/response (`GET`, `PUT`, `POST`, `DELETE`) mimicking HTTP semantics for ultra-constrained devices, adding optional confirmable messages (`CON`) and Observe subscriptions.
- **HTTP/REST & WebSocket:** HTTP provides universal web interoperability but incurs verbose text headers and stateless polling overhead. WebSocket upgrades one HTTP handshake into a persistent full-duplex TCP channel for low-latency dashboards.

```mermaid
flowchart LR
    S["Field Sensors (LoRaWAN / BLE)"] --> GW["Gateway"]
    GW -->|"MQTT over TLS (QoS 1)"| BR["MQTT Broker"]
    BR -->|"Sub: factory/+/temp"| ING["Time-Series Ingest"]
    BR -->|"Sub: factory/alert"| WS["WebSocket Push -> Browser UI"]
```

## 2. Standard Formulas, Architectures & Code

- **Free-Space Path Loss (FSPL):** Radio attenuation over distance $d$ (km) and carrier frequency $f$ (MHz):
  $$\text{FSPL (dB)} = 20\log_{10}(d) + 20\log_{10}(f) + 32.44$$
  Lower sub-GHz bands (LoRaWAN 868/915 MHz) suffer lower path loss than 2.4 GHz (BLE/Zigbee), extending coverage.
- **Protocol Efficiency Ratio:** $\eta = \frac{L_{\text{payload}}}{L_{\text{payload}} + L_{\text{header}}}$. For a 20-byte reading, MQTT (~2–5 B header) achieves far higher $\eta$ than HTTP (~200+ B headers).

**Original Python MQTT Publisher Snippet (`paho-mqtt` pattern):**

```python
import json, ssl
import paho.mqtt.client as mqtt

client = mqtt.Client(client_id="node-lab-07")
client.tls_set(cert_reqs=ssl.CERT_REQUIRED)
client.will_set("lab/07/status", payload="offline", qos=1, retain=True)
client.connect("broker.example.org", 8883, keepalive=60)

reading = json.dumps({"temp_c": 24.6, "hum_pct": 51})
client.publish("lab/07/telemetry", reading, qos=1)
client.loop_start()
```

## 3. Original Worked Examples & Practice Questions

**Solved Example 1 (Header Overhead Comparison):** A sensor sends 10-byte readings. Compare payload efficiency between MQTT (4-byte app header + 20-byte TCP + 20-byte IP = 44 B overhead) and HTTP/1.1 (180-byte app header + 40 B TCP/IP = 220 B overhead).
*Solution:* MQTT: $\eta = \frac{10}{10 + 44} = 18.5\%$. HTTP: $\eta = \frac{10}{10 + 220} = 4.3\%$. Over cellular metered links, HTTP consumes more than $4\times$ the radio airtime for identical sensor data.

**Solved Example 2 (Choosing MQTT QoS):** Compare QoS 0, QoS 1, and QoS 2 for (a) high-frequency drone attitude logs, (b) door-open security alerts, and (c) prepaid meter billing decrements.
*Solution:* (a) **QoS 0** avoids stalls because the next packet arrives milliseconds later. (b) **QoS 1** ensures delivery; receivers deduplicate harmless repeats. (c) **QoS 2** prevents double-charging via its 4-way handshake (`PUBLISH`->`PUBREC`->`PUBREL`->`PUBCOMP`).

**Practice Questions:**
1. Why do LoRaWAN networks forbid continuous video streaming even when signal strength is high?
2. Contrast CoAP over UDP with MQTT over TCP in terms of connection state and NAT traversal.
3. Explain the practical purpose of MQTT's Last Will & Testament (LWT) message during sudden power loss.
4. Select between BLE, Zigbee, LoRaWAN, and NB-IoT for tracking underground water-main valves across a city.

## 4. Quick Revision Summary

- **Radio trade-off triangle:** Range vs. Bandwidth vs. Battery Life (pick two).
- **MQTT:** TCP pub/sub, brokered, tiny header, QoS 0/1/2, LWT & retained flags.
- **CoAP vs. HTTP:** CoAP adapts REST to UDP/constrained nodes; WebSocket maintains full-duplex browser streams.
- **Pitfall 1:** Using MQTT QoS 2 everywhere wastes battery and latency when idempotent QoS 1 suffices.
- **Pitfall 2:** Running unencrypted MQTT on port `1883` over public internet exposes credentials and payloads—use TLS on `8883`.

## 5. References & Further Reading

- MQTT Official Specification & Docs: https://mqtt.org
- Computer Networks: A Systems Approach: https://book.systemsapproach.org
- NPTEL IoT Communication Protocols: https://nptel.ac.in
- Python `ssl` & Networking Docs: https://docs.python.org
