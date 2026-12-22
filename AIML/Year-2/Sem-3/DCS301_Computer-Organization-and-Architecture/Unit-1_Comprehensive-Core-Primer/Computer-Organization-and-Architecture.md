# Computer Organization and Architecture (`DCS301`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 3
> - **Subject:** `DCS301` — Computer Organization and Architecture
> - **Unit:** Comprehensive Core Primer
> - **Topic:** ALU, Pipelining, Cache, Virtual Memory, RISC/CISC, and I/O
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Computer organization concerns how hardware units—arithmetic logic unit (ALU), registers, buses, memory, and control—are physically wired to execute machine instructions. Computer architecture describes the instruction set architecture (ISA) visible to assembly programmers and compilers: operand formats, addressing modes, and register count.

Modern CPUs boost throughput using a **5-stage pipeline** (`IF` -> `ID` -> `EX` -> `MEM` -> `WB`) so multiple instructions overlap in flight. Performance depends on keeping the pipeline fed via fast **cache memory** (exploiting temporal and spatial locality) and translating virtual process addresses to physical frames through **virtual memory** backed by a Translation Lookaside Buffer (TLB).

```mermaid
flowchart LR
    CPU["CPU Pipeline (IF-ID-EX-MEM-WB)"] --> TLB["TLB Cache"]
    CPU --> L1["L1 Cache (SRAM)"]
    L1 --> L2["L2 / L3 Cache"]
    L2 --> RAM["Main Memory (DRAM)"]
    TLB -.->|"TLB Miss"| PT["Page Table in RAM"]
    RAM --> IO["I/O & DMA Controller"]
    IO --> Disk["Secondary Storage"]
```

| Architectural Axis | RISC (e.g., ARM, RISC-V) | CISC (e.g., x86-64) |
| :--- | :--- | :--- |
| Instruction length | Fixed width (often 32-bit) | Variable length (1–15 bytes) |
| Memory access | Load-store architecture only | ALU ops may reference memory |
| Control unit | Hardwired (fast, simple decode) | Microprogrammed / decoded to µops |
| Register count | Large general-purpose set | Fewer architectural registers |
| Pipeline efficiency | High, predictable stage latency | Requires front-end µop translation |

## 2. Standard Formulas, Algorithms & Code

The classic CPU execution time equation and Amdahl's Law govern optimization trade-offs:

$$T_{\text{cpu}} = \text{IC} \times \text{CPI} \times T_{\text{clk}}, \qquad S_{\text{max}} = \frac{1}{(1 - f) + \frac{f}{s}}$$

Average Memory Access Time (AMAT) for a single-level cache with hit time $t_h$, miss rate $m$, and miss penalty $t_m$:

$$\text{AMAT} = t_h + m \times t_m$$

Cache address decomposition splits a physical address into `[Tag | Index | Block Offset]`, where $\text{offset bits} = \log_2(B)$ for block size $B$ bytes and $\text{index bits} = \log_2(S)$ for $S$ cache sets.

```text
// Classic 5-Stage Pipeline Hazard Resolution Rules
1. Structural hazard : Separate instruction (I$) and data (D$) caches.
2. Data hazard (RAW) : Forward EX/MEM or MEM/WB outputs to ALU inputs;
                       stall 1 cycle for load-use hazard.
3. Control hazard    : Predict branch taken/not-taken using BTB;
                       flush fetched instructions on misprediction.
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Cache Bit Split
**Problem:** A 32-bit byte-addressable CPU uses a 64 KB 4-way set-associative cache with 64-byte blocks. Compute offset, index, and tag widths.

**Solution:**
- Block offset: $\log_2(64) = 6$ bits.
- Total cache blocks: $65536 / 64 = 1024$ blocks.
- Number of sets: $1024 / 4 = 256$ sets $\Rightarrow$ index bits $= \log_2(256) = 8$.
- Tag width: $32 - 8 - 6 = 18$ bits.

### Worked Example 2: AMAT Calculation
**Problem:** An L1 cache has a 1 ns hit time, 95% hit rate, and 40 ns miss penalty (including L2/DRAM access). Find AMAT.

**Solution:**
$$\text{AMAT} = 1 + (1 - 0.95) \times 40 = 1 + 2 = 3\text{ ns}$$

### Practice Questions
1. Differentiate programmed I/O, interrupt-driven I/O, and DMA in terms of CPU overhead during bulk disk transfers.
2. A non-pipelined processor has a 12 ns cycle time; a 5-stage pipelined version has stage delays of 2, 3, 2, 3, and 2 ns plus 0.5 ns register overhead. Find steady-state speedup.
3. Explain why write-back caches require a dirty bit while write-through caches typically pair with a write buffer.
4. Given a TLB hit time of 1 ns, hit rate 98%, and main memory access time of 50 ns (single-level page table), calculate effective memory access time (EMAT).

## 4. Quick Revision Summary

- **Booth's algorithm** speeds signed two's-complement multiplication by recoding consecutive `1`s into shift-add/subtract operations.
- **Mapping policies:** direct-mapped (conflict misses), fully associative (expensive tag comparators), set-associative (balanced).
- **Pipeline traps:** never confuse *speedup* with *latency*—pipelining increases throughput while individual instruction latency slightly rises due to latch delays.
- **Virtual memory trap:** a TLB miss does not automatically imply a page fault; the page may still reside in RAM.
- **Endianness pitfall:** little-endian stores the least-significant byte at the lowest address, affecting multi-byte casting and network serialization.

## 5. References & Further Reading

- MIT OpenCourseWare — Computation Structures (6.004): https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
- NPTEL — Computer Organization and Architecture: https://nptel.ac.in/courses/106105163
- OSTEP — Memory Virtualization Overview (Wisconsin): https://pages.cs.wisc.edu/~remzi/OSTEP/
