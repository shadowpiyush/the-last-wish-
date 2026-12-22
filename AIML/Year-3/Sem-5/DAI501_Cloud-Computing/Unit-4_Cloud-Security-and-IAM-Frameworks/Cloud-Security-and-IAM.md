# Cloud Security and IAM Frameworks

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `DAI501` — Cloud Computing
> - **Unit:** Unit 4 — Cloud Security and IAM Frameworks
> - **Topic:** Shared responsibility, RBAC/ABAC, OAuth2/OIDC, KMS, Zero Trust
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Securing cloud workloads requires clearly demarcating who defends each layer. Under the **Shared Responsibility Model**, the cloud provider secures security *of* the cloud (physical data centers, power, hypervisors, core network fabric), while the customer secures security *in* the cloud (IAM policies, data classification, encryption usage, guest OS patches on IaaS, and application code).

**Authorization Models:** **RBAC** (Role-Based Access Control) grants permissions to named roles (e.g., `MLReader`, `BillingAdmin`) assigned to identities—simple to audit, though prone to role explosion. **ABAC** (Attribute-Based Access Control) evaluates dynamic rules across subject, resource, action, and environment attributes (e.g., `user.dept == resource.dept && env.region == "in-west"`), scaling cleanly across multi-team estates.

**Delegated Auth — OAuth 2.0 vs. OpenID Connect (OIDC):** **OAuth 2.0** handles *authorization* by issuing scoped **access tokens** so a client can act on a user's behalf without sharing passwords. **OIDC** layers *authentication* atop OAuth 2.0 by adding a signed **ID Token** (JWT) proving who logged in.

```mermaid
sequenceDiagram
    participant U as User / Client
    participant IdP as Authorization Server (OIDC)
    participant API as Resource Server (Cloud API)
    U->>IdP: 1. Auth Request + PKCE Challenge
    IdP-->>U: 2. Authorization Code (after login)
    U->>IdP: 3. Exchange Code + Verifier
    IdP-->>U: 4. ID Token (JWT) + Scoped Access Token
    U->>API: 5. HTTPS Call (Bearer Access Token)
    API-->>U: 6. Verify signature/scope & return data
```

**KMS & Envelope Encryption:** Key Management Services (KMS) isolate root keys inside Hardware Security Modules (HSMs). Rather than sending gigabytes to KMS, **envelope encryption** generates a local Data Encryption Key (DEK) to encrypt data, encrypts the DEK with a KMS-managed Key Encryption Key (KEK), and stores the wrapped DEK alongside ciphertext.

**Zero Trust Architecture (NIST SP 800-207):** Replaces static perimeter castles ("inside = trusted") with three core mandates: verify explicitly on every request, enforce least-privilege access with short-lived tokens, and assume breach via micro-segmentation and continuous telemetry.

## 2. Standard Formulas, Architectures & Code

- **Least-Privilege Blast Radius:** If principal $p$ can access $s_p$ secrets out of $S$ total resources, exposure fraction is $B(p) = \frac{s_p}{S}$. Minimizing policy wildcards (`*`) drives $B(p) \to \min$.
- **Envelope Cipher Structure:** Storing object $M$ produces tuple:
  $$C = \bigl(\text{Enc}_{\text{DEK}}(M),\; \text{Enc}_{\text{KEK}}(\text{DEK}),\; \text{IV}\bigr)$$

**Original Least-Privilege ABAC Policy Snippet (JSON):**

```json
{
  "effect": "allow",
  "actions": ["object:read"],
  "resources": ["bucket://ml-features/${principal.team}/*"],
  "conditions": {
    "string_equals": {
      "request.tls_version": "1.3"
    },
    "ip_in_cidr": ["10.20.0.0/16"]
  }
}
```

## 3. Original Worked Examples & Practice Questions

**Solved Example 1 (OAuth vs. OIDC Misuse):** A backend API validates only that a JWT exists in the `Authorization` header without verifying `iss`, `aud`, or `exp`, and uses an ID token to call downstream microservices. Identify two flaws.
*Solution:* First, skipping signature, issuer (`iss`), audience (`aud`), and expiry (`exp`) checks permits forged or replayed tokens. Second, ID tokens prove authentication to the *client*; downstream APIs must receive scoped **access tokens** whose `aud` matches the target resource server.

**Solved Example 2 (Key Rotation with Envelope Encryption):** A 100 TB object lake rotates its KEK annually. Explain why envelope encryption makes rotation fast.
*Solution:* Only the tiny wrapped DEKs need re-encryption with the new KEK; the 100 TB of bulk ciphertext remains untouched, reducing rotation time from days to seconds/minutes without downtime.

**Practice Questions:**
1. Assign patch responsibility for OS kernels, TLS certificates, and physical server locks across IaaS, PaaS, and SaaS.
2. Convert a rigid RBAC rule set of 24 role-region combinations into a single concise ABAC policy.
3. Why does OAuth 2.0 public-client flow require PKCE (Proof Key for Code Exchange)?
4. List three controls required to migrate a legacy flat-VPC application toward Zero Trust.

## 4. Quick Revision Summary

- **Shared responsibility:** Provider secures hardware/hypervisor; customer secures data, identities, and app configs.
- **Auth split:** OAuth 2.0 = delegated *authorization* (access token); OIDC = *authentication* (ID token).
- **KMS:** HSM-backed KEK wraps per-object DEK for scalable envelope encryption.
- **Pitfall 1:** Embedding long-lived static access keys inside container images or Git repositories instead of short-lived federated tokens.
- **Pitfall 2:** Confusing network firewall placement (VPN/VPC) with Zero Trust—compromised internal hosts must still be denied laterally.

## 5. References & Further Reading

- NIST Zero Trust Architecture & Cybersecurity Standards: https://www.nist.gov
- NPTEL Cloud Security & Cryptography: https://nptel.ac.in
- Kubernetes RBAC & Security Concepts: https://kubernetes.io
- MIT OpenCourseWare Computer Systems Security: https://ocw.mit.edu
