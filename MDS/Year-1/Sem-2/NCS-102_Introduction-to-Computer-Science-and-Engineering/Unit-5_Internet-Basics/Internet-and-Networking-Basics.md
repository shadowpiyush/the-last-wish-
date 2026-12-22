# Internet Basics and Computer Networking

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCS-102` — Introduction to Computer Science & Engineering
> - **Unit:** Unit 5 — Internet Basics
> - **Topic:** Internet Basics (LAN/MAN/WAN, Packet Switching, TCP/IP vs OSI Models, IPv4/IPv6, DNS, DHCP, Routers/Switches, Email & Cybersecurity Hygiene)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

The **Internet** is a global "network of networks" connecting billions of devices through **packet switching**: instead of reserving one dedicated wire per call (circuit switching), messages are chopped into labeled **packets** that route dynamically across shared fiber links and reassemble reliably at the destination.

```mermaid
flowchart TB
    L4["Application Layer<br/>(HTTP/HTTPS, DNS, SMTP, SSH)"] --- L3["Transport Layer<br/>(TCP: reliable | UDP: fast)"]
    L3 --- L2["Internet / Network Layer<br/>(IPv4 / IPv6, Routing)"]
    L2 --- L1["Link / Physical Layer<br/>(Ethernet, Wi-Fi, Fiber Optics)"]
```

### Network Scale & Core Devices
- **LAN** (room/campus), **MAN** (city), **WAN** (country/global internet).
- **Switch (Layer 2):** Forwards frames strictly to the target **MAC address** inside a LAN.
- **Router (Layer 3):** Connects distinct IP networks and chooses optimal paths across subnets.
- **DNS (Domain Name System):** The internet's phonebook translating human names (`hbtu.ac.in`) into routable IP addresses.
- **DHCP:** Automatically leases temporary IP address, subnet mask, gateway, and DNS server to joining laptops/phones.

### TCP vs UDP Comparison

| Feature | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented (**3-way handshake**: SYN → SYN-ACK → ACK) | Connectionless |
| Reliability | Guaranteed, ordered, retransmits lost packets | Best-effort (no retransmission) |
| Overhead | Higher header & latency | Tiny header, ultra-low latency |
| Typical Uses | Web (HTTPS), Email (SMTP), File transfer, SSH | Video calls, gaming, live streaming, DNS lookups |

### IPv4 vs IPv6
- **IPv4:** 32-bit dotted decimal (e.g., `192.168.1.10`) — ~4.3 billion addresses (exhausted, mitigated by **NAT**!).
- **IPv6:** 128-bit hexadecimal (e.g., `2001:db8::1`) — $3.4\times 10^{38}$ addresses, built-in routing efficiency & IPsec support.

---

## 2. Original Worked Example & Practice Questions

### Worked Example 1 — Tracing What Happens When You Type `https://example.edu`
1. **DNS Query** resolves `example.edu` → IP address (e.g., `93.184.216.34`).
2. **TCP 3-Way Handshake** opens reliable socket on port **`443`**.
3. **TLS Handshake** verifies server certificate and negotiates encrypted symmetric keys.
4. **HTTP/2 GET Request** asks for `/` → server streams HTML/CSS/JS response packets back across routers.
5. Browser parses DOM/CSSOM and renders the page!

### Practice Questions (Exam-Style)
1. Map all **7 OSI layers** against the **4-layer TCP/IP model** and list one protocol per layer.
2. Explain the difference between a **public IP**, a **private IP** (e.g., `192.168.x.x`), and a **MAC address**.
3. Describe three essential cybersecurity practices for university students (MFA, phishing verification, HTTPS padlock & software updates).

---

## 3. Quick Revision Summary

- **Well-known Ports:** HTTP `80`, HTTPS `443`, SSH `22`, DNS `53`, SMTP `25/587`.
- **MAC vs IP:** MAC = hardware interface address (local hop); IP = logical routable network address (end-to-end).
- **Common Exam Pitfalls:**
  - Claiming HTTPS prevents phishing (HTTPS encrypts *transit*, it does NOT guarantee a look-alike scam domain is trustworthy!).
  - Confusing *switches* (MAC forwarding inside LAN) with *routers* (IP forwarding across networks).

---

## 4. References & Further Reading

1. **Peterson & Davie** — *Computer Networks: A Systems Approach* (Open Access). Official URL: https://book.systemsapproach.org/
2. **OpenStax (Rice University)** — *Foundations of Information Systems* (Networking & Security). Official URL: https://openstax.org/details/books/foundations-information-systems
3. **NPTEL / SWAYAM** — *Computer Networks and Internet Protocol*. Official URL: https://nptel.ac.in/
