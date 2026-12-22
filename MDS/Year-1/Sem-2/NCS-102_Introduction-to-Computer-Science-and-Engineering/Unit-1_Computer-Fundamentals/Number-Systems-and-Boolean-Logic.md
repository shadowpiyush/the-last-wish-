# Number Systems, Computer Codes, Boolean Algebra, and Software Translators

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCS-102` — Introduction to Computer Science & Engineering
> - **Unit:** Unit 1 — Computer Fundamentals
> - **Topic:** Number Systems, BCD/Gray/ASCII/Unicode Codes, Boolean Algebra & Logic Gates, Software Types, Computer Languages & Translators (Assembler, Interpreter, Compiler)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Digital transistors switch reliably between just two physical voltage states (`0` and `1`), so computers represent *every* number, character, image, and program in **binary (base 2)**.

### Positional Number Systems
- **Binary (Base 2):** digits `0–1`.
- **Octal (Base 8):** digits `0–7` (groups of **3 bits**!).
- **Decimal (Base 10):** digits `0–9`.
- **Hexadecimal (Base 16):** digits `0–9, A–F` (groups of **4 bits** — compact memory/color notation like `#7650F5`!).

### Computer Codes
- **BCD (8421):** Encodes each decimal digit separately into 4 bits (e.g., `29₁₀` → `0010 1001_BCD`, distinct from pure binary `11101₂`!).
- **Gray Code (Reflected Binary):** Adjacent numbers differ by **only 1 bit**, eliminating glitch spikes in rotary encoders and K-maps!
- **ASCII (7-bit, 128 chars):** Standard English characters, digits, control symbols (`'A' = 65`, `'a' = 97`, `'0' = 48`).
- **Unicode (UTF-8 / UTF-16):** Universal standard covering 150,000+ characters across all human scripts (Devanagari, Tamil, Arabic, CJK, emoji!).

### Logic Gates Truth Table & Boolean Laws

| `A` | `B` | `AND (A·B)` | `OR (A+B)` | `NOT A` | `NAND` | `NOR` | `XOR (A⊕B)` |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 1 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |

*(**Universal Gates:** `NAND` and `NOR` can synthesize ANY Boolean function alone!)*
- **De Morgan's Theorems:** $\overline{A \cdot B} = \overline{A} + \overline{B}$ and $\overline{A + B} = \overline{A} \cdot \overline{B}$.

### Software Classification & Language Translators
- **System Software:** OS kernels, device drivers, firmware.
- **Utility Software:** Antivirus, compression tools, disk defragmenters, backup tools.
- **Application Software:** Browsers, CAD, spreadsheets, compilers, ERP suites.
- **Translators:**
  - *Assembler:* Assembly mnemonics (`MOV`, `ADD`) $\to$ machine code.
  - *Compiler:* Translates the **entire** high-level program (C, C++, Rust) into fast native machine code before execution.
  - *Interpreter:* Executes source code **line-by-line** at runtime (Python, bash) — rapid testing, slower raw loop speed.

---

## 2. Original Worked Examples & Practice Questions

### Worked Example 1 — Multi-Base & Two's Complement Conversion
**Problem:** Convert decimal `45` into Binary, Octal, Hexadecimal, and 4-bit Gray code for binary `1011`.

**Solution:**
- `45₁₀` = `32 + 8 + 4 + 1` = **`101101₂`**.
- Group by 3 bits from right: `101 101` = **`55₈`**.
- Group by 4 bits from right: `0010 1101` = **`2D₁₆`**.
- Binary `1011` → Gray: keep MSB (`1`), then XOR adjacent pairs (`1⊕0=1`, `0⊕1=1`, `1⊕1=0`) $\implies$ **`1110_Gray`**.

### Practice Questions (Exam-Style)
1. Express **$-18$** in **8-bit Two's Complement** binary representation.
2. Simplify the Boolean expression $F = AB + A\overline{B} + \overline{A}B$ algebraically and verify via truth table.
3. Compare **compiler** vs **interpreter** across translation speed, execution speed, error reporting, and memory footprint.

---

## 3. Quick Revision Summary

- **Binary → Gray:** Keep MSB, XOR consecutive bits!
- **BCD Trap:** Decimal digits `1010`–`1111` are **invalid** in 8421 BCD.
- **Common Exam Pitfalls:**
  - Confusing One's complement (invert bits) with Two's complement (invert bits **+ 1**).
  - Forgetting De Morgan flips `AND ↔ OR` when splitting an overbar!

---

## 4. References & Further Reading

1. **OpenStax (Rice University)** — *Introduction to Computer Science* (Data Representation & Logic). Official URL: https://openstax.org/details/books/introduction-computer-science
2. **NPTEL / SWAYAM** — *Digital Circuits & Computer Fundamentals*. Official URL: https://nptel.ac.in/
