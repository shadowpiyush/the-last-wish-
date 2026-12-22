# Web Technology (`DIT501`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 3, Semester 5
> - **Subject:** `DIT501` — Web Technology
> - **Unit:** Comprehensive Core Primer
> - **Topic:** HTML5/CSS3, JS/DOM, REST APIs, Auth/JWT/CORS, SSR vs. SPA, and Performance
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Modern web applications combine semantic **HTML5** document structure, responsive **CSS3** layout (Flexbox, Grid, media queries), and event-driven **JavaScript** manipulating the Document Object Model (**DOM**) asynchronously via the event loop, Promises, and `fetch`.

Backends expose stateless **REST APIs** over HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) returning JSON and accurate status codes (`200`, `201`, `400`, `401`, `403`, `404`, `500`). Browsers enforce the **Same-Origin Policy (SOP)** (scheme + host + port), relaxing cross-origin requests only when servers explicitly permit them via **CORS** headers. Authentication relies on opaque `HttpOnly` session cookies or signed **JWT** tokens.

```mermaid
flowchart LR
    Browser["Browser (HTML5 + CSS3 + JS DOM)"] -->|"HTTPS + CORS / Cookie or JWT"| CDN["CDN / Reverse Proxy"]
    CDN --> App["API / SSR Server"]
    App --> Auth["AuthN / AuthZ Middleware"]
    App --> DB["Database / Cache"]
```

| Rendering Mode | Initial Load (LCP / SEO) | Interactivity After Load | Best Use Case |
| :--- | :--- | :--- | :--- |
| CSR / SPA | Slower TTFB-to-paint; weak raw SEO | Instant client-side routing | Authenticated dashboards |
| SSR | Fast HTML paint; strong SEO | Hydrates JS after load | E-commerce, content apps |
| SSG / ISR | Instant CDN-cached HTML | Optional hydration | Docs, blogs, study hubs |

## 2. Standard Formulas, Algorithms & Code

A **JSON Web Token (JWT)** contains three Base64URL-encoded segments: `header.payload.signature`, signed via HMAC (`HS256`) or RSA/ECDSA (`RS256`/`ES256`).

Core Web Vitals quantify real-user web performance:
- **LCP** (Largest Contentful Paint) $\le 2.5\text{ s}$ — main content load speed.
- **INP** (Interaction to Next Paint) $\le 200\text{ ms}$ — input responsiveness.
- **CLS** (Cumulative Layout Shift) $\le 0.1$ — visual stability.

```javascript
// Safe async DOM fetch with error & status handling
async function loadCourse(code) {
  const res = await fetch(`/api/courses/${encodeURIComponent(code)}`, {
    headers: { Accept: "application/json" },
    credentials: "include", // sends HttpOnly session cookie
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const titleEl = document.getElementById("course-title");
  titleEl.textContent = data.title; // textContent prevents DOM XSS
}
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: HTTP Idempotency & Status Codes
**Problem:** Classify `GET`, `POST`, `PUT`, and `DELETE` by **safe** and **idempotent** properties and explain why retry logic cares.

**Solution:**
- `GET`: safe & idempotent (read-only).
- `PUT` / `DELETE`: not safe, **idempotent** (repeating yields the same final server state).
- `POST`: neither safe nor idempotent (repeating may create duplicate orders unless an `Idempotency-Key` header is sent).

### Worked Example 2: Fixing a CORS Preflight Failure
**Problem:** `https://app.example.edu` sends a `PUT` request with `Authorization` header to `https://api.example.edu` and fails in the browser. Why?

**Solution:**
- Cross-origin `PUT` with custom headers triggers an `OPTIONS` **preflight** request.
- Server must respond `204` with `Access-Control-Allow-Origin: https://app.example.edu`, `Access-Control-Allow-Methods: PUT, OPTIONS`, and `Access-Control-Allow-Headers: Authorization, Content-Type`.

### Practice Questions
1. Explain the JavaScript event loop execution order between synchronous code, **microtasks** (`Promise.then`), and **macrotasks** (`setTimeout`).
2. Compare storing JWTs in `localStorage` vs. `HttpOnly; Secure; SameSite=Lax` cookies against XSS and CSRF attacks.
3. Explain CSS specificity ranking (`!important`, inline, ID, class/pseudo-class, element) with a concrete selector tie-break.
4. List four concrete optimizations to reduce LCP and CLS on an image-heavy study portal.

## 4. Quick Revision Summary

- **JWT trap:** the payload is Base64URL-*encoded*, **not encrypted**—never put passwords or secrets inside a JWT payload.
- **CORS trap:** CORS is enforced by *browsers*, not `curl` or server-to-server scripts; it never replaces server-side authorization.
- **XSS defense:** prefer `textContent` over `innerHTML`, sanitize untrusted HTML, and deploy a strict Content Security Policy (CSP).
- **Caching:** use `Cache-Control: immutable` on content-hashed static bundles and `ETag` revalidation for dynamic JSON.
- **Accessibility:** use semantic tags (`<nav>`, `<main>`, `<button>`) rather than clickable `<div>`s so keyboard and screen-reader users work seamlessly.

## 5. References & Further Reading

- MDN Web Docs — HTML, CSS, JavaScript, CORS & HTTP: https://developer.mozilla.org/en-US/docs/Web
- MDN Web Docs — Web Performance & Core Web Vitals: https://developer.mozilla.org/en-US/docs/Web/Performance
- OWASP — Cross-Site Scripting (XSS) & API Security: https://owasp.org/www-project-api-security/
