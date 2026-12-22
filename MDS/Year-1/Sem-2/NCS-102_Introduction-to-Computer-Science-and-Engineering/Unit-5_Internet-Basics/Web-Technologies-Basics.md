# Web Basics — HTML, CSS, HTTP, and JavaScript

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCS-102` — Introduction to Computer Science & Engineering
> - **Unit:** Unit 5 — Internet Basics
> - **Topic:** Web Basics (Client–Server Model, URLs, HTTP Methods & Status Codes, HTML5 Structure, CSS Styling, JavaScript Interactivity, Static vs Dynamic Web)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

The **World Wide Web (WWW)** is an application layer running *on top of* the Internet (never confuse the two: the Internet is the highway network; the Web is one vehicle service!). Browsers act as **clients** issuing **HTTP/HTTPS requests** to **servers**, which respond with three complementary technologies:
- **HTML (Structure):** Semantic nouns—headings, paragraphs, lists, tables, forms, images.
- **CSS (Presentation):** Visual styling—colors, typography, responsive Flexbox/Grid layouts.
- **JavaScript (Behavior):** Dynamic client-side logic—form validation, live filtering, asynchronous `fetch()` API calls.

```mermaid
flowchart LR
    B["Web Browser<br/>(HTML + CSS + JS Engine)"] -- "HTTPS GET /api/notes" --> S["Web / App Server"]
    S -- "200 OK (JSON / HTML)" --> B
    S <--> DB["Database / Storage"]
```

### Key HTTP Verbs & Status Code Families
- **Methods:** `GET` (retrieve safely), `POST` (create/submit), `PUT`/`PATCH` (update), `DELETE` (remove).
- **Status Codes:**
  - `2xx` Success (`200 OK`, `201 Created`, `206 Partial Content` for PDF streaming!).
  - `3xx` Redirection (`301 Moved Permanently`, `304 Not Modified`).
  - `4xx` Client Error (`400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`).
  - `5xx` Server Error (`500 Internal Server Error`, `503 Service Unavailable`).

### URL Anatomy
```text
https://study.example.edu:443/notes?branch=CHE&sem=1#unit-2
\___/   \_______________/ \_/\____/ \______________/ \____/
scheme        host       port path       query      fragment
```

---

## 2. Original Minimal Web Page Example (HTML5 + CSS + JS)

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Quick Unit Counter</title>
  <style>
    body { font-family: system-ui, sans-serif; padding: 2rem; }
    button { padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; }
  </style>
</head>
<body>
  <h1>Study Tracker</h1>
  <p>Completed topics: <strong id="count">0</strong></p>
  <button id="doneBtn">Mark Topic Done</button>
  <script>
    let completed = 0;
    document.getElementById('doneBtn').addEventListener('click', () => {
      document.getElementById('count').textContent = ++completed;
    });
  </script>
</body>
</html>
```

---

## 3. Practice Questions (Exam-Style)
1. Distinguish between the **Internet** and the **World Wide Web**, and between **static** and **dynamic** web pages.
2. Explain the difference between HTTP `401 Unauthorized` and `403 Forbidden` with one real campus-portal example each.
3. Build a semantic HTML5 student-feedback form with accessible `<label>` tags, email validation, and a branch dropdown.

---

## 4. Quick Revision Summary

- **Separation of Concerns:** HTML = *what it is*; CSS = *how it looks*; JS = *what it does*.
- **Accessibility Matters:** Always use semantic tags (`<header>`, `<main>`, `<nav>`, `<button>`) and `alt` attributes on images.
- **Common Exam Pitfalls:**
  - Sending sensitive passwords via `GET` query parameters (exposes them in browser history & server logs—always use `POST` over HTTPS!).
  - Confusing HTML **elements** (`<div>...</div>`) with **attributes** (`id="main"`).

---

## 5. References & Further Reading

1. **MDN Web Docs (Mozilla)** — *Learn Web Development (HTML, CSS, JS, HTTP)*. Official URL: https://developer.mozilla.org/en-US/docs/Learn_web_development
2. **Marijn Haverbeke** — *Eloquent JavaScript (4th Ed)* (CC BY-NC 3.0). Official URL: https://eloquentjavascript.net/
3. **NPTEL / SWAYAM** — *Internet Technologies & Web Programming*. Official URL: https://nptel.ac.in/
