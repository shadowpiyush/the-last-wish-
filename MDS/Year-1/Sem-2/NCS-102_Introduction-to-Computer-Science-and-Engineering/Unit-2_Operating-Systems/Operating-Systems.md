# Operating System Fundamentals

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCS-102` — Introduction to Computer Science & Engineering
> - **Unit:** Unit 2 — Operating Systems
> - **Topic:** Operating System Fundamentals (Role & Functions, Process vs Thread, CPU Scheduling, Memory Management & Virtual Memory, Deadlock Basics, File Systems & OS Types)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

An **Operating System (OS)** (Linux, Windows, macOS, Android) is the privileged system software layer sitting between raw hardware and user applications. It wears **two hats**:
1. **Resource Manager:** Fairly shares CPU time, RAM, disk space, and I/O devices among competing programs.
2. **Abstraction Provider:** Turns messy physical disks and interrupts into clean concepts like **files, folders, processes, and sockets**.

```mermaid
flowchart TD
    U["User Applications<br/>(Browser, Compiler, CAD)"] --> K["OS Kernel<br/>(Syscalls & Protection Ring 0)"]
    K --> P["Process & CPU<br/>Scheduling"]
    K --> M["Memory Management<br/>(Paging & Virtual Memory)"]
    K --> F["File System<br/>(ext4, NTFS, APFS)"]
    K --> D["Device Drivers<br/>& I/O Buffering"]
    P & M & F & D --> H["Hardware (CPU, RAM, SSD, NIC)"]
```

### Core OS Types & Responsibilities
- **OS Categories:** *Batch* (non-interactive mainframe jobs), *Time-Sharing / Multitasking* (rapid CPU switching so users feel simultaneous control), *Real-Time (RTOS)* (strict deterministic deadlines for airbags, rockets, medical pumps), *Distributed* (coordinated multi-node clusters), and *Embedded* (smartwatches, IoT).
- **Process vs Thread:** A **process** is a running program with its own isolated virtual address space; a **thread** is a lightweight execution path *inside* a process sharing code, heap, and open files (faster switching, needs synchronization to avoid race conditions!).
- **CPU Scheduling Algorithms:** *FCFS* (FIFO queue — convoy effect!), *Shortest Job First (SJF)* (minimum average wait time), *Round Robin (RR)* (fixed **time quantum** — ideal for interactive desktops!), and *Priority Scheduling* (risk of starvation, cured by *aging*).
- **Virtual Memory & Paging:** Gives every process the illusion of private contiguous RAM by slicing memory into fixed-size **pages** mapped to physical **frames** via page tables—evicting inactive pages to disk swap space when RAM fills up (**page fault**).

---

## 2. Standard Scheduling Metrics & Worked Calculation

- **Turnaround Time (TAT):** $\text{Completion Time} - \text{Arrival Time}$
- **Waiting Time (WT):** $\text{Turnaround Time} - \text{Burst Time}$

### Worked Example 1 — FCFS vs SJF Average Waiting Time
Three processes arrive at $t = 0$ with CPU burst times: `P1 = 24 ms`, `P2 = 3 ms`, `P3 = 3 ms`.
- **FCFS order (`P1 → P2 → P3`):** Wait times = `0, 24, 27` $\implies$ Avg WT = $\frac{51}{3} = \mathbf{17.0\,\text{ms}}$ (classic *convoy effect*!).
- **SJF order (`P2 → P3 → P1`):** Wait times = `0, 3, 6` $\implies$ Avg WT = $\frac{9}{3} = \mathbf{3.0\,\text{ms}}$ (**5.7× faster** average wait!).

---

## 3. Practice Questions (Exam-Style)
1. State the **four Coffman necessary conditions** for a system deadlock (Mutual Exclusion, Hold-and-Wait, No Preemption, Circular Wait).
2. Compare **paging** (fixed-size frames, eliminates external fragmentation) with **segmentation** (variable logical blocks).
3. Explain the difference between **kernel mode** and **user mode** and why user apps cannot touch disk hardware directly.

---

## 4. Quick Revision Summary

- **OS Core Triad:** Process virtualization + Memory management + Persistent file systems.
- **Convoy Effect:** One long CPU-bound job blocks many short interactive jobs under FCFS—solved by **Round Robin** or **SJF**.
- **Common Exam Pitfalls:**
  - Confusing *turnaround time* with *waiting time* (remember: $\text{TAT} = \text{WT} + \text{BT}$!).
  - Claiming *threads* have completely separate memory address spaces (they share heap & globals, owning separate stacks/registers!).

---

## 5. References & Further Reading

1. **Allen B. Downey (Green Tea Press)** — *Think OS: A Brief Introduction to Operating Systems*. Official URL: https://greenteapress.com/wp/think-os/
2. **Remzi & Andrea Arpaci-Dusseau** — *Operating Systems: Three Easy Pieces (OSTEP)*. Official URL: https://pages.cs.wisc.edu/~remzi/OSTEP/
3. **NPTEL / SWAYAM** — *Operating System Fundamentals*. Official URL: https://nptel.ac.in/
