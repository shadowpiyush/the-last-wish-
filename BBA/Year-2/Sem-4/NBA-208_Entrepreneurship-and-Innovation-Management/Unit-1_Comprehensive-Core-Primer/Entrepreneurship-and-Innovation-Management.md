# Design Thinking (`NBA 305`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `NBA-208` — Entrepreneurship and Innovation Management
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Human-centered 5-stage process, empathy mapping, JTBD, ideation, low-fi prototyping, and rapid testing
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Design Thinking is a human-centered, iterative problem-solving methodology designed for ambiguous, "wicked" problems where rushing straight to technical solutions wastes months and budgets. Rather than asking *"Can we build this?"* first, teams triangulate three lenses of innovation: **Desirability** (do real users genuinely need it?), **Feasibility** (can technology and operations deliver it?), and **Viability** (can the business sustain it profitably?).

The Stanford d.school / Hasso Plattner framework moves through five nonlinear stages, alternating between **divergent thinking** (exploring wide possibilities) and **convergent thinking** (synthesizing choices). **Empathize** immerses teams in users' lived reality through contextual observation and non-leading interviews, summarized in Empathy Maps and Journey Maps. **Define** distills observations into a sharp **Point-of-View (POV)** statement or **"How Might We" (HMW)** prompt anchored around **Jobs-To-Be-Done (JTBD)**—the underlying functional, emotional, or social progress customers hire a product to achieve. **Ideate** suspends premature judgment to generate high-volume alternatives (brainstorming, SCAMPER, Crazy 8s). **Prototype** builds cheap, disposable representations (paper wireframes, Wizard-of-Oz mocks, role-plays) to learn fast before writing costly code. **Test** puts prototypes in front of real users to validate assumptions—looping back to earlier stages whenever reality contradicts team beliefs.

```mermaid
flowchart LR
    A["1. Empathize: Observe & Interview"] --> B["2. Define: POV, HMW & JTBD"]
    B --> C["3. Ideate: Diverge & Cluster"]
    C --> D["4. Prototype: Cheap & Fast"]
    D --> E["5. Test: Real User Feedback"]
    E -.->|"Reframe Problem"| B
    E -.->|"Iterate Solution"| D
    E -.->|"Deeper Context"| A
```

| Stage | Core Mindset | Signature Tools | Failure Mode if Skipped |
| :--- | :--- | :--- | :--- |
| Empathize | Curiosity, no assumptions | Shadowing, 5 Whys, Empathy Map | Solving imaginary user problems |
| Define | Synthesis & focus | Personas, Journey Map, HMW, JTBD | Building bloated, unfocused features |
| Ideate | Volume over perfection | Brainwriting, SCAMPER, Impact–Effort | Anchoring on the first obvious idea |
| Prototype | Bias to tangible learning | Paper mockups, storyboard, Wizard-of-Oz | Over-investing in untested builds |
| Test | Humility & falsification | Think-aloud usability, A/B smoke tests | Shipping defective or unwanted launches |

---

## 2. Core Equations, Formulas & Frameworks

- **Innovation Sweet-Spot Condition:**
  $$\text{Sustainable Innovation} = \text{Desirability} \cap \text{Feasibility} \cap \text{Viability}$$
- **Point-of-View (POV) Template:**
  `[User persona] needs a way to [user need/verb] because [surprising insight].`
- **Jobs-To-Be-Done (JTBD) Statement:**
  `When [situation/context], I want to [motivation/progress], so I can [expected outcome].`
- **Learning Velocity Intuition (Rapid Experimentation):**
  $$\text{Validated Learning Rate} = \frac{\text{Distinct Hypotheses Tested}}{\text{Cycle Time} \times \text{Build Cost}}$$
  Low-fidelity prototypes keep denominator terms tiny, maximizing learning per week.
- **SCAMPER Ideation Checklist:** *Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse.*

---

## 3. Worked Examples & Practice Questions

### Worked Example 1 — Reframing a Hospital Waiting-Room Problem
An outpatient clinic initially asks: *"How do we buy faster ticketing kiosks?"* After shadowing 15 elderly patients (Empathize), the team learns stress stems not from kiosk speed, but from uncertainty about missing their turn and confusing department signage.

1. **Reframed POV:** *"First-time elderly patients need a calm way to track queue status in plain language because uncertainty makes them stand anxiously beside crowded doors."*
2. **HMW Prompt:** *"How might we give waiting patients reassuring, low-effort turn alerts without requiring smartphones?"*
3. **Low-Fi Prototype & Test:** Color-coded vibrating pager discs plus large vernacular LED displays tested across two mornings cut front-desk interruption questions by over half—before spending anything on new kiosks.

### Worked Example 2 — Applying JTBD to a Campus Canteen
Students rarely buy morning coffee solely for caffeine. JTBD interview probing uncovers: *"When I arrive 20 minutes early between labs, I want a quick, affordable warm drink with quiet seating so I can mentally reset and review notes."* Adding pre-order token pickup and a 12-seat counter table outperforms introducing exotic espresso blends.

### Practice Questions
1. Contrast **divergent** and **convergent** thinking using the Double Diamond model (Discover–Define–Develop–Deliver).
2. Draft a **POV statement** and three **HMW questions** for reducing food waste inside a college hostel mess.
3. Explain a **Wizard-of-Oz prototype** and describe when it beats building a full MVP app.
4. List four rules for running an unbiased **empathy interview** that avoids confirmation bias.

---

## 4. Quick Revision Summary

- **Pitfall:** Jumping to a **solution disguised inside the Define statement** (e.g., "users need an AI chatbot")—keep needs solution-agnostic verbs so ideation stays wide.
- **Pitfall:** Falling in love with a high-fidelity prototype early—users politely praise polished screens instead of honestly critiquing flaws. Stick to rough sketches first!
- In testing, **watch what users do**, not just what they politely say they *would* do in hypothetical future scenarios.
- Design Thinking is **nonlinear**: a failed Test is progress, not defeat, because it reveals a cheaper path back to Define or Prototype.
- Remember the classic **Empathy Map** quadrants: *Says, Thinks, Does, Feels* (plus Pains and Gains).

---

## 5. References & Further Reading

- MIT OpenCourseWare, *15.783J Product Design and Development*: https://ocw.mit.edu/courses/15-783j-product-design-and-development-spring-2006/
- NPTEL, *Design Thinking — A Primer*: https://nptel.ac.in/
- SWAYAM, *Design Thinking and Innovation*: https://swayam.gov.in/
- National Digital Library of India (NDLI): https://ndl.iitkgp.ac.in/
