# Mobile Computing (`DCS702`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (`CSE`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DCS702` — Mobile Computing
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Cellular Frequency Reuse, Handoff, GSM/4G/5G, Mobile IP, MANETs, and Pervasive Computing
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Mobile computing enables continuous computation and communication while devices move across wireless coverage areas. Because radio spectrum is scarce, **cellular networks** divide geography into hexagonal cells reusing identical frequency channels at safe reuse distances to bound **co-channel interference**. As a mobile node (MN) crosses cell boundaries, **handoff (handover)** transfers active voice/data sessions cleanly (`hard` break-before-make vs. `soft` make-before-break).

Network generations evolved from circuit-switched **2G GSM** (TDMA/FDMA, SIM/HLR/VLR) through packetized **4G LTE** (all-IP OFDMA, eNodeB, EPC) to **5G NR** (massive MIMO, beamforming, network slicing, ultra-low latency). At Layer 3, **Mobile IP** preserves reachability without changing the host's permanent Home Address via a **Home Agent (HA)**, **Foreign Agent (FA)**, and **Care-of Address (CoA)**. Infrastructure-less **MANETs** route multi-hop packets between mobile peers using protocols like AODV and DSR, supporting **pervasive (ubiquitous) computing** environments.

```mermaid
flowchart LR
    MN["Mobile Node (MN)"] -->|"Care-of Address"| FA["Foreign Agent (FA)"]
    CN["Correspondent Node"] -->|"Home IP"| HA["Home Agent (HA)"]
    HA -->|"IP-in-IP Tunnel"| FA
    FA --> MN
    MN -.->|"Direct Route (Route Opt.)"| CN
```

| Generation | Access Scheme | Core Type | Peak Order / Key Feature |
| :--- | :--- | :--- | :--- |
| 2G GSM | FDMA + TDMA | Circuit + GPRS | Voice/SMS, SIM authentication |
| 3G UMTS | WCDMA | Hybrid circuit/packet | Mobile broadband (~Mbps) |
| 4G LTE | OFDMA / SC-FDMA | All-IP (EPC) | High throughput, low latency |
| 5G NR | Flexible OFDMA + MIMO | Service-Based Core | eMBB, URLLC (<5 ms), mMTC IoT |

## 2. Standard Formulas, Algorithms & Code

In a hexagonal cellular grid with shift integers $(i, j)$, the **cluster size** $N$ and **frequency reuse distance** $D$ (cell radius $R$) are:

$$N = i^2 + ij + j^2, \qquad \frac{D}{R} = \sqrt{3N}$$

The worst-case **Signal-to-Interference Ratio (SIR)** approximation with $i_0 = 6$ first-tier co-channel interferers and path-loss exponent $\gamma$ (typically $3$–$4$):

$$\frac{S}{I} \approx \frac{1}{i_0}\left(\frac{D}{R}\right)^{\gamma} = \frac{(\sqrt{3N})^{\gamma}}{6}$$

```text
// Mobile IP Triangle Routing vs. Classic TCP Limitation
1. CN sends to MN's Home Address -> intercepted by HA.
2. HA encapsulates & tunnels packet to MN's Care-of Address (FA).
3. MN replies directly to CN (triangle asymmetry).
Note: Wireless packet loss != congestion; standard TCP misinterprets loss
      and halves cwnd unnecessarily (mitigated by Snoop / Split-TCP).
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Cellular Cluster Size & Capacity
**Problem:** A system has 336 channels divided into clusters of $N = 7$ cells (shift $i=2, j=1$). If a city requires 168 cells, find channels/cell and total system capacity.

**Solution:**
- Verify cluster size: $N = 2^2 + 2(1) + 1^2 = 7$.
- Channels per cell: $k = 336 / 7 = 48$ channels/cell.
- Total clusters: $M = 168 / 7 = 24$ $\Rightarrow$ system capacity $= M \times 336 = 8064$ simultaneous channels.

### Worked Example 2: Reuse Ratio & SIR
**Problem:** Using $N = 7$ and path-loss exponent $\gamma = 4$ with 6 first-tier interferers, compute $S/I$ in dB.

**Solution:**
- $D/R = \sqrt{3 \times 7} = \sqrt{21} \approx 4.58$.
- $S/I = (\sqrt{21})^4 / 6 = 441 / 6 = 73.5$.
- In dB: $10 \log_{10}(73.5) \approx 18.7\text{ dB}$.

### Practice Questions
1. Explain the role of HLR, VLR, AuC, and EIR databases during GSM mobile-terminated call setup and authentication.
2. Contrast **proactive** (DSDV, OLSR) vs. **reactive** (AODV, DSR) MANET routing protocols on battery and control overhead.
3. Explain the **hidden terminal** and **exposed terminal** problems in wireless MAC and how IEEE 802.11 RTS/CTS addresses them.
4. Define the three core properties of **pervasive computing** (context awareness, calm/invisible interaction, device heterogeneity) with an IoT campus example.

## 4. Quick Revision Summary

- **Valid cluster sizes:** only values satisfying $N = i^2 + ij + j^2$ work for symmetric hex grids ($N \in \{1, 3, 4, 7, 9, 12, \dots\}$; $N=5$ is *invalid*).
- **Cell splitting vs. sectoring:** splitting shrinks cell radius $R$ to boost capacity; sectoring uses directional antennas ($120^\circ/60^\circ$) to cut $i_0$ interferers and raise SIR.
- **Mobile IP trap:** **triangular routing** increases latency and HA load; route optimization caches CoA bindings directly at CNs.
- **Hysteresis in handoff:** avoids rapid **ping-pong** switching between two towers of similar signal strength.
- **Wireless TCP pitfall:** high bit-error rates and temporary handoff blackouts trigger unnecessary TCP slow-start drops.

## 5. References & Further Reading

- NPTEL — Mobile Computing / Wireless Networks: https://nptel.ac.in/courses/106106167
- Computer Networks: A Systems Approach — Wireless & Mobility: https://book.systemsapproach.org/
- arXiv — Networking and Internet Architecture (`cs.NI`): https://arxiv.org/list/cs.NI/recent
