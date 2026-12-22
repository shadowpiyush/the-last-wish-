# Cyber Security (`DCS302` / `DCS811`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 4, Semester 8
> - **Subject:** `DCS811` — Open Elective-I (NPTEL/MOOC/SWAYAM - Cyber Security)
> - **Unit:** Comprehensive Core Primer
> - **Topic:** CIA Triad, Cryptography, TLS, OWASP Top 10, Firewalls, and IDS
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Cyber security protects digital assets against unauthorized access, tampering, and disruption using the **CIA Triad**: **Confidentiality** (preventing disclosure via encryption and access control), **Integrity** (detecting alteration via hashes and signatures), and **Availability** (maintaining uptime against DoS/DDoS and ransomware). Defense-in-depth layers network perimeter controls, transport encryption, secure application coding, and intrusion monitoring.

```mermaid
flowchart LR
    Client["Client Browser"] --> FW["Firewall / WAF"]
    FW -->|"TLS 1.3 Tunnel"| App["Web & API Server"]
    FW -.->|"Mirrored Traffic"| IDS["IDS / IPS Sensor"]
    App --> Auth["AuthN / AuthZ + RBAC"]
    App --> DB["Encrypted Database"]
```

| Security Mechanism | Primary CIA Goal | Typical Implementation |
| :--- | :--- | :--- |
| AES-256-GCM | Confidentiality + Integrity | Fast symmetric bulk data encryption |
| RSA / ECDHE | Key Exchange & Auth | Asymmetric handshake & signatures |
| SHA-256 / HMAC | Integrity | Digest verification, password salting via Argon2 |
| Stateful Firewall | Availability & Perimeter | Filters flows by IP, port, TCP state |
| IDS vs. IPS | Detection / Prevention | Alert-only (IDS) vs. inline blocking (IPS) |

Symmetric ciphers share one secret key for high-speed bulk encryption; asymmetric ciphers use mathematically linked public/private key pairs to solve key distribution and enable digital signatures. **TLS 1.3** combines both: ECDHE establishes ephemeral session keys (providing forward secrecy), certificates authenticate the server via a trusted CA chain, and AEAD ciphers (AES-GCM or ChaCha20-Poly1305) protect records.

Application security addresses the **OWASP Top 10**, including Broken Access Control (missing ownership checks), Cryptographic Failures (plaintext secrets, weak hashes), Injection (SQL/OS command injection), Insecure Design, Security Misconfiguration, Vulnerable Components, and SSRF.

## 2. Standard Formulas, Algorithms & Code

Textbook RSA uses two distinct primes $p, q$ with modulus $n = pq$ and Euler's totient $\phi(n) = (p-1)(q-1)$:

$$ed \equiv 1 \pmod{\phi(n)}, \qquad c \equiv m^e \pmod{n}, \qquad m \equiv c^d \pmod{n}$$

Diffie–Hellman key exchange over prime $p$ and generator $g$ derives shared secret $K$:

$$A = g^a \bmod p, \quad B = g^b \bmod p, \quad K = B^a \bmod p = A^b \bmod p$$

```python
# Parameterized query prevents SQL Injection (OWASP A03)
def fetch_user(conn, email: str):
    cur = conn.cursor()
    cur.execute("SELECT id, role FROM users WHERE email = %s", (email,))
    return cur.fetchone()
```

Note that passwords must never be encrypted reversibly or stored with raw SHA-256; use slow memory-hard password hashes (Argon2id, bcrypt, or scrypt) with a unique per-user salt.

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: RSA Key Generation
**Problem:** Given $p = 11$, $q = 17$, and $e = 7$, compute $n$, $\phi(n)$, and private exponent $d$. Encrypt $m = 5$.

**Solution:**
- $n = 11 \times 17 = 187$, $\phi(n) = 10 \times 16 = 160$.
- Find $d$ with $7d \equiv 1 \pmod{160}$: $7 \times 23 = 161 \equiv 1 \pmod{160}$, so $d = 23$.
- Ciphertext: $c = 5^7 \bmod 187$. Since $5^2=25$, $5^4=625 \equiv 64$, $5^7 = 64 \times 25 \times 5 = 8000 \equiv 146 \pmod{187}$.

### Worked Example 2: Diffie–Hellman Exchange
**Problem:** Let $p = 23$, $g = 5$, Alice picks $a = 6$, Bob picks $b = 15$. Find the shared secret.

**Solution:**
- $A = 5^6 \bmod 23 = 15625 \bmod 23 = 8$.
- $B = 5^{15} \bmod 23 = 19$.
- Shared key: $K = B^a \bmod 23 = 19^6 \bmod 23 = 2$ (matches $8^{15} \bmod 23 = 2$).

### Practice Questions
1. Explain why ECB mode leaks image patterns while GCM provides both confidentiality and tamper detection.
2. Distinguish between IDOR (Insecure Direct Object Reference), SQL injection, and reflected XSS with one mitigation each.
3. Why does TLS 1.3 remove static RSA key transport in favor of ephemeral Diffie–Hellman (`ECDHE`)?
4. Compare signature-based and anomaly-based IDS in terms of zero-day detection and false-positive rate.

## 4. Quick Revision Summary

- **Never roll custom crypto**; use vetted AEAD suites (AES-GCM, ChaCha20-Poly1305) and TLS 1.3.
- **Authentication vs. Authorization:** proving identity (AuthN) is distinct from checking resource permission (AuthZ).
- **Signature trap:** sign the *hash* of a message with the sender's *private* key; verify with the sender's *public* key.
- **Network trap:** a packet-filtering firewall alone cannot stop application-layer SQL injection over port 443; pair it with a WAF and parameterized queries.
- **Salting pitfall:** a salt stops rainbow-table reuse across identical passwords, not brute force against a fast hash.

## 5. References & Further Reading

- OWASP Top Ten Web Application Security Risks: https://owasp.org/www-project-top-ten/
- MIT OpenCourseWare — Computer Systems Security (6.858): https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/
- NPTEL — Cryptography and Network Security: https://nptel.ac.in/courses/106105162
- MDN Web Docs — Web Security & TLS: https://developer.mozilla.org/en-US/docs/Web/Security
