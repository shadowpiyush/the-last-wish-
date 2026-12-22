# IoT Security, Privacy and Industrial Applications

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 6
> - **Subject:** `DAI601` — Internet of Things
> - **Unit:** Unit 5 — IoT Security Privacy and Industrial Applications
> - **Topic:** Attack surface, TLS/DTLS, secure boot, OTA, smart grid/agri/healthcare
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

IoT devices combine physical accessibility, long deployment lifespans, and tight CPU/memory budgets—dramatically expanding the **attack surface**:
- **Hardware/Physical:** Exposed UART/JTAG debug ports, unencrypted flash chips, side-channel power tampering.
- **Network/Transport:** Unsecured wireless beacons, replay/spoofing, botnets exploiting default factory credentials.
- **Firmware/Cloud:** Unsigned updates, hardcoded API keys, broken tenant isolation in companion apps.

**Transport Encryption — TLS vs. DTLS:** **TLS** secures TCP-based protocols (MQTT, HTTP) using authenticated certificates and AEAD ciphers (e.g., AES-GCM, ChaCha20-Poly1305). **DTLS** brings equivalent guarantees to **UDP**-based protocols (CoAP), adding explicit sequence numbers, epoch counters, and handshake retransmission timers to tolerate packet loss and reordering.

**Hardware Root of Trust & Secure Boot:** Secure boot enforces an unbroken **chain of trust** from immutable on-chip Boot ROM. Each stage verifies the cryptographic signature of the next stage against a public-key hash burned into eFuses/OTP memory before jumping to execute it—blocking tampered firmware on startup.

```mermaid
flowchart LR
    ROM["Immutable Boot ROM"] -->|"Verify Sig (eFuse Key)"| BL["Signed Bootloader"]
    BL -->|"Verify Sig + Version"| FW["Active Firmware Slot A"]
    OTA["Signed OTA Package"] -->|"Download & Hash Check"| SLB["Inactive Slot B"]
    SLB -->|"Boot & Self-Test Pass"| SW["Commit Slot B (else Rollback to A)"]
```

**Safe OTA (Over-the-Air) Updates:** Use **A/B dual-bank flash partitions** so devices download signed firmware into Slot B while running Slot A, reboot into Slot B, and automatically **roll back** if a watchdog fails or cloud connectivity drops. Enforce monotonic **anti-rollback counters** to stop attackers from downgrading to vulnerable old firmware.

**Industrial Applications & Privacy:**
- **Smart Grid:** Automated demand response, phasor monitoring, fault isolation; privacy risk reveals occupancy from load profiles.
- **Precision Agriculture:** Soil-moisture-driven drip irrigation and livestock health collars cutting water and chemical waste.
- **Connected Healthcare:** Wearable ECG/glucose monitors enabling remote triage; requires end-to-end encryption, strict consent, and data minimization to protect sensitive patient biometrics.

## 2. Standard Formulas, Architectures & Code

- **Signature Verification Integrity:** Accepting firmware image $F$ with signature $\sigma$ and vendor public key $K_{\text{pub}}$ requires:
  $$\text{Verify}_{K_{\text{pub}}}(\text{SHA-256}(F),\; \sigma) = \text{true} \quad \land \quad v_{\text{new}} \ge v_{\text{min}}$$
- **Dual-Bank Flash Requirement:** Supporting safe A/B OTA with rollback needs total app-flash capacity $S_{\text{flash}} \ge 2 \cdot S_{\text{fw}} + S_{\text{boot}} + S_{\text{nvs}}$.

**Original Signed OTA Manifest Schema (JSON):**

```json
{
  "firmware_version": "2.4.1",
  "min_rollback_epoch": 5,
  "sha256": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
  "signature_alg": "ECDSA-P256-SHA256",
  "signature_b64": "MEUCIQDx...<base64_sig>",
  "download_url": "https://ota.example.org/fw/v2.4.1.bin"
}
```

## 3. Original Worked Examples & Practice Questions

**Solved Example 1 (Flash Partition Budget):** An IoT valve controller has 4 MB flash. Bootloader takes 64 KB, config/NVS takes 192 KB, and compiled firmware is 1.6 MB. Can it run A/B atomic OTA?
*Solution:* Usable app space $= 4096 - 64 - 192 = 3840\text{ KB}$. Two firmware slots need $2 \times 1638.4 = 3276.8\text{ KB}$ ($\approx 3.2\text{ MB}$). Yes—563 KB of growth headroom remains before requiring compression or delta updates.

**Solved Example 2 (Downgrade Attack Defense):** An attacker intercepts traffic and replays an authentic, vendor-signed v1.8 firmware containing a known buffer overflow. Secure boot validates the signature. What stops installation?
*Solution:* A hardware-enforced **anti-rollback version counter** (eFuse/monotonic counter). Because `1.8 < min_rollback_epoch`, the bootloader rejects the legitimate-but-obsolete binary.

**Practice Questions:**
1. Why can a standard TLS 1.3 handshake not simply run unmodified over raw UDP?
2. List three ways smart-meter data minimization protects household privacy while preserving grid balancing.
3. Explain the difference between *encrypting* firmware at rest versus *signing* firmware for secure boot.
4. Identify the top security risk and one concrete mitigation for a deployed fleet of wearable insulin pumps.

## 4. Quick Revision Summary

- **Defense layers:** Disable debug ports + TLS/DTLS in transit + Secure Boot (chain of trust) + Signed A/B OTA.
- **Anti-rollback:** Signatures alone cannot block old valid images—enforce monotonic version counters.
- **Privacy:** Minimize telemetry granularity, anonymize identifiers, and obtain explicit consent.
- **Pitfall 1:** Sharing one hardcoded symmetric secret across all 100,000 units—one extracted chip compromises the entire fleet.
- **Pitfall 2:** Using single-bank in-place OTA—a power loss mid-flash permanently bricks remote field nodes.

## 5. References & Further Reading

- NIST IoT Cybersecurity & Device Standards: https://www.nist.gov
- MQTT Security & TLS Recommendations: https://mqtt.org
- NPTEL IoT Security & Industrial Applications: https://nptel.ac.in
- MIT OpenCourseWare Computer Systems Security: https://ocw.mit.edu
