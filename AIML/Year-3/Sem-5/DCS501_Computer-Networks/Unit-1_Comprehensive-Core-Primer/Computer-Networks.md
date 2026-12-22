# Computer Networks (`DCS501`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `DCS501` — Computer Networks
> - **Unit:** Comprehensive Core Primer
> - **Topic:** OSI/TCP-IP, Framing, ARQ, CIDR, Routing, TCP Congestion, and DNS/HTTP/TLS
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Computer networks move bits reliably across heterogeneous links by stacking modular protocol layers. The 7-layer **OSI model** separates concerns conceptually; the 4-layer **TCP/IP stack** (Link, Internet, Transport, Application) powers the real Internet. Each layer encapsulates upper-layer payloads with its own header (and trailer at Link layer).

**Link layer** handles framing, CRC error detection, MAC addressing, and Automatic Repeat reQuest (**ARQ**: Stop-and-Wait, Go-Back-N, Selective Repeat). **Network layer** delivers packets globally via **CIDR** IPv4/IPv6 addressing and routing (distance-vector RIP, link-state OSPF, path-vector BGP). **Transport layer** offers end-to-end process delivery: stateless UDP vs. reliable, ordered, congestion-controlled **TCP**. **Application layer** builds DNS resolution, HTTP/2–3, SMTP, and TLS-secured APIs.

```mermaid
flowchart TB
    App["Application (HTTP, DNS, TLS)"] --> Trans["Transport (TCP / UDP)"]
    Trans --> Net["Network (IPv4/IPv6, OSPF, BGP)"]
    Net --> Link["Data Link (Ethernet, Wi-Fi, ARQ, CRC)"]
    Link --> Phy["Physical (Fiber, Radio, Copper)"]
```

| Protocol | Layer | Key Guarantee / Role | Typical Port |
| :--- | :--- | :--- | :--- |
| DNS | Application | Maps hostnames to IP records | 53 (UDP/TCP) |
| HTTP / HTTPS | Application | Web request-response over TLS | 80 / 443 |
| TCP | Transport | Reliable byte stream + flow/congestion | — |
| UDP | Transport | Connectionless low-latency datagrams | — |
| IP + ICMP | Network | Best-effort routing + diagnostics | — |

## 2. Standard Formulas, Algorithms & Code

Link utilization efficiency for **Stop-and-Wait ARQ** with transmission delay $T_t = L / R$ and propagation delay $T_p = d / v$:

$$\eta = \frac{1}{1 + 2a}, \qquad a = \frac{T_p}{T_t}$$

Sliding-window protocols achieve $\eta = \min\!\left(1, \frac{W}{1 + 2a}\right)$ where optimal window size satisfies $W \ge 1 + 2a$. With $k$-bit sequence numbers, Go-Back-N allows max sender window $2^k - 1$, while Selective Repeat allows $2^{k-1}$.

```text
// TCP Congestion Control State Transitions (AIMD)
Slow Start     : cwnd doubles every RTT until cwnd >= ssthresh.
Cong. Avoid.   : cwnd += 1 MSS per RTT (linear additive increase).
3 Dup ACKs     : Fast Retransmit -> ssthresh = cwnd/2, cwnd = ssthresh (Reno).
Timeout        : ssthresh = cwnd/2, cwnd = 1 MSS -> re-enter Slow Start.
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: CIDR Subnetting
**Problem:** Split `192.168.10.0/24` into 4 equal subnets. List prefix length, usable hosts per subnet, and the second subnet's range.

**Solution:**
- Borrow 2 bits: new prefix is `/26` (mask `255.255.255.192`), block size $2^6 = 64$.
- Usable hosts per subnet: $64 - 2 = 62$ (excluding network & broadcast).
- Second subnet: network `192.168.10.64`, usable `192.168.10.65`–`192.168.10.126`, broadcast `192.168.10.127`.

### Worked Example 2: Stop-and-Wait Efficiency
**Problem:** A 1 Mbps link spans 2000 km ($v = 2 \times 10^8$ m/s) sending 1000-byte frames. Find efficiency $\eta$.

**Solution:**
- $T_t = 8000\text{ bits} / 10^6\text{ bps} = 8\text{ ms}$; $T_p = (2 \times 10^6) / (2 \times 10^8) = 10\text{ ms}$.
- $a = T_p / T_t = 10 / 8 = 1.25$.
- $\eta = 1 / (1 + 2.5) = 1 / 3.5 \approx 28.6\%$.

### Practice Questions
1. Explain the difference between **flow control** (receiver `rwnd`) and **congestion control** (network `cwnd`) in TCP.
2. Perform binary polynomial division to compute CRC remainder for data `1011001` with generator `1011`.
3. Why does DNS typically use UDP for queries yet fall back to TCP for zone transfers or responses exceeding 512 bytes (without EDNS)?
4. Compare Dijkstra-based OSPF (link-state) vs. Bellman–Ford-based RIP (distance-vector) on count-to-infinity behavior.

## 4. Quick Revision Summary

- **TCP 3-way handshake:** `SYN` -> `SYN-ACK` -> `ACK`; teardown uses four-way `FIN` exchange plus `TIME_WAIT` ($2\text{MSL}$).
- **Longest Prefix Match:** routers always forward packets using the most specific matching CIDR route entry.
- **GBN vs. SR trap:** Selective Repeat avoids resending already-received out-of-order frames, but halves the max window to $2^{k-1}$ to prevent wrap-around ambiguity.
- **ARP scope:** resolves IPv4 to MAC only within a single Layer-2 broadcast domain (routers do not forward ARP broadcasts).
- **HTTP/3 shift:** runs over QUIC (UDP-based) to eliminate TCP head-of-line blocking across multiplexed streams.

## 5. References & Further Reading

- Computer Networks: A Systems Approach (Open Textbook): https://book.systemsapproach.org/
- NPTEL — Computer Networks and Internet Protocol: https://nptel.ac.in/courses/106105183
- MDN Web Docs — HTTP & Networking Overview: https://developer.mozilla.org/en-US/docs/Web/HTTP
