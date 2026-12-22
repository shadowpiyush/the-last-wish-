# Software Engineering (`DCS304`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DCS304` — Software Engineering
> - **Unit:** Comprehensive Core Primer
> - **Topic:** SDLC, Agile, SRS, UML, COCOMO, Testing, and Maintenance
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Software engineering applies disciplined processes, modeling notations, estimation models, and verification techniques to deliver reliable, maintainable systems on budget. The **Software Development Life Cycle (SDLC)** progresses from requirements elicitation and **Software Requirements Specification (SRS)** through architecture design, implementation, testing, deployment, and maintenance.

Traditional **Waterfall** freezes phases sequentially and works well when regulations fix requirements upfront. **Agile (Scrum/Kanban)** iterates in short time-boxed sprints with continuous stakeholder feedback and automated CI/CD regression checks. Design emphasizes **high cohesion** within modules and **low coupling** across interfaces, visually documented via **UML** (use-case, class, sequence, and state diagrams).

```mermaid
flowchart LR
    Req["Requirements (SRS)"] --> Des["Design (UML & Arch)"]
    Des --> Imp["Implementation"]
    Imp --> Test["Testing (Unit-Int-Sys-UAT)"]
    Test --> Dep["Deployment"]
    Dep --> Mnt["Maintenance"]
    Mnt -.->|"Agile Sprint Feedback"| Req
```

| SDLC Model | Requirement Flexibility | Risk Handling | Best Fit |
| :--- | :--- | :--- | :--- |
| Waterfall | Low (frozen early) | Weak until late testing | Firmware, fixed-scope specs |
| Spiral | High (iterative) | Explicit risk loop every cycle | Safety-critical, large R&D |
| Agile / Scrum | Very high | Frequent demos & retrospectives | Web/mobile product teams |
| V-Model | Low to medium | Every dev phase maps to a test tier | Automotive, medical software |

## 2. Standard Formulas, Algorithms & Code

**Basic COCOMO** estimates effort $E$ (person-months) and development time $D$ (months) from size $S$ in KLOC (thousands of lines of code):

$$E = a \cdot S^b, \qquad D = c \cdot E^d, \qquad \text{Avg Staff} = \frac{E}{D}$$

Typical Basic COCOMO constants: Organic $(2.4, 1.05, 2.5, 0.38)$, Semi-detached $(3.0, 1.12, 2.5, 0.35)$, Embedded $(3.6, 1.20, 2.5, 0.32)$.

**McCabe's Cyclomatic Complexity** bounds linearly independent paths in a control-flow graph with $E$ edges, $N$ nodes, and $P$ connected components (usually $P = 1$):

$$V(G) = E - N + 2P = (\text{decision predicates}) + 1$$

```text
// Black-Box vs White-Box Testing Checklist
Black-box : Equivalence partitioning, Boundary Value Analysis (BVA),
            decision tables, state-transition tests.
White-box : Statement coverage, branch coverage, MC/DC, basis path tests.
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Basic COCOMO Estimation
**Problem:** Estimate effort, duration, and average team size for a 32 KLOC Organic project.

**Solution:**
- Effort: $E = 2.4 \times 32^{1.05} \approx 2.4 \times 38.05 = 91.3\text{ person-months}$.
- Duration: $D = 2.5 \times 91.3^{0.38} \approx 2.5 \times 5.56 = 13.9\text{ months}$.
- Average staffing: $91.3 / 13.9 \approx 6.6 \approx 7\text{ engineers}$.

### Worked Example 2: Cyclomatic Complexity
**Problem:** A function contains 2 sequential `if` statements and 1 `while` loop (no compound boolean operators). Compute $V(G)$.

**Solution:**
- Decision predicates $= 3$ (`if`, `if`, `while`).
- $V(G) = 3 + 1 = 4$ linearly independent paths (minimum basis test cases).

### Practice Questions
1. Contrast **verification** ("building the product right") and **validation** ("building the right product") with concrete artifacts.
2. Design boundary value test cases for an age input field accepting integers in `[18, 65]`.
3. Explain the four types of software maintenance: corrective, adaptive, perfective, and preventive.
4. Sketch a UML sequence diagram flow for an online payment checkout covering user, app server, payment gateway, and database.

## 4. Quick Revision Summary

- **SRS quality traits:** unambiguous, complete, consistent, verifiable, and traceable—mixing implementation jargon into requirements is a common defect.
- **Coupling ordering (best to worst):** data < stamp < control < common < content.
- **Testing pyramid:** many fast unit tests, moderate integration tests, few brittle end-to-end UI tests.
- **Pitfall:** 100% statement coverage does *not* guarantee 100% branch coverage (e.g., an `if` without `else`).
- **Maintenance reality:** corrective bug fixes account for a smaller lifetime share than adaptive and perfective enhancements.

## 5. References & Further Reading

- NPTEL — Software Engineering: https://nptel.ac.in/courses/106105182
- MIT OpenCourseWare — Software Construction (6.031): https://ocw.mit.edu/courses/6-031-software-construction-spring-2016/
- OWASP — Secure Software Development Lifecycle Notes: https://owasp.org/www-project-samm/
