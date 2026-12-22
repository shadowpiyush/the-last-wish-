# Fundamentals of Computers and Architecture

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCS-102` — Introduction to Computer Science & Engineering
> - **Unit:** Unit 1 — Computer Fundamentals
> - **Topic:** Fundamentals of Computers (Von Neumann Architecture, CPU/ALU/CU/Registers, Memory Hierarchy, Input/Output Devices, Computer Generations)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

A digital computer is a general-purpose programmable electronic system executing the **Input → Process → Store → Output** cycle. Almost every modern laptop, server, and smartphone follows the **Von Neumann Stored-Program Architecture**, where *both program instructions and data* reside inside main memory and are fetched sequentially by the CPU.

```mermaid
flowchart LR
    IN["Input Devices<br/>(Keyboard, Sensor, Mic)"] --> CPU
    subgraph CPU ["Central Processing Unit (CPU)"]
        CU["Control Unit (CU)"]
        ALU["Arithmetic & Logic Unit"]
        REG["Registers (PC, IR, ACC)"]
        CU --- ALU --- REG
    end
    CPU <--> MEM["Main Memory (RAM / ROM)"]
    CPU --> OUT["Output Devices<br/>(Display, Printer, Actuator)"]
    MEM <--> SEC["Secondary Storage<br/>(SSD, HDD)"]
```

### Memory Hierarchy (Fastest/Smallest → Slowest/Largest)
1. **CPU Registers:** Sub-nanosecond flip-flop storage inside the core (bytes–KB).
2. **Cache Memory (L1 / L2 / L3 SRAM):** Ultra-fast buffer holding frequently reused instructions/data (KB–tens of MB).
3. **Primary Memory (DRAM / RAM & ROM):** Volatile working space (`RAM`) + permanent bootstrap firmware (`ROM`/UEFI) (GBs).
4. **Secondary Storage (NVMe SSD / HDD):** Non-volatile long-term files (hundreds of GB–TBs).

### Five Computer Generations (Concise Timeline)
- **1st Gen (1940s–50s):** Vacuum tubes (huge heat, machine code).
- **2nd Gen (1950s–60s):** Transistors (smaller, faster, assembly/FORTRAN).
- **3rd Gen (1960s–70s):** Integrated Circuits (SSI/MSI, OS multitasking).
- **4th Gen (1970s–present):** Microprocessors (VLSI, PCs, internet).
- **5th Gen (Present):** Ultra-large scale integration, GPUs/NPUs, parallel AI accelerators, quantum prototypes.

---

## 2. Standard Performance Metric & Instruction Cycle

The **Fetch → Decode → Execute → Writeback** machine cycle runs billions of times per second:
$$\text{CPU Execution Time} = \text{Instruction Count} \times \text{CPI} \times T_{\text{clock}} = \frac{\text{IC} \times \text{CPI}}{f_{\text{clock}}}$$

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Comparing CPU Runtimes
**Problem:** A program executes $2\times 10^9$ instructions on a $2.5\,\text{GHz}$ processor averaging $\text{CPI} = 1.5$. Compute total CPU execution time.

**Solution:**
$$T_{\text{CPU}} = \frac{(2\times 10^9)(1.5)}{2.5\times 10^9\,\text{Hz}} = \mathbf{1.2\,\text{seconds}}$$

### Practice Questions (Exam-Style)
1. Explain the **Von Neumann bottleneck** and contrast Von Neumann with **Harvard architecture** (separate instruction & data buses).
2. Why does a modern computer pair expensive tiny SRAM cache with cheap large DRAM instead of building all RAM out of SRAM?
3. Classify **RAM (SRAM vs DRAM)** and **ROM (PROM, EPROM, EEPROM, Flash)** across volatility, speed, and refresh requirements.

---

## 4. Quick Revision Summary

- **RAM = Volatile** (loses data on power off); **ROM / SSD = Non-volatile**.
- **Higher GHz ≠ always faster:** Lower CPI and better cache hit rate matter just as much!
- **Common Exam Pitfalls:**
  - Confusing bit (`b`) with byte (`B = 8 b`) and `KB` ($10^3$) with `KiB` ($2^{10} = 1024$).

---

## 5. References & Further Reading

1. **OpenStax (Rice University)** — *Introduction to Computer Science* (Ch. 2–3: Hardware & Architecture). Official URL: https://openstax.org/details/books/introduction-computer-science
2. **NPTEL / SWAYAM** — *Fundamentals of Computer Science & Architecture*. Official URL: https://nptel.ac.in/
