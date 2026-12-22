# Operating Systems (`DCS403`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `DCS403` — Operating System
> - **Unit:** Comprehensive Core Primer
> - **Topic:** CPU Scheduling, Synchronization, Deadlocks, Memory, Disk, and File Systems
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

An operating system (OS) multiplexes finite hardware—CPU cores, RAM frames, storage blocks, and I/O devices—across isolated processes while presenting clean abstractions: virtual CPUs, virtual address spaces, and persistent files.

The **process scheduler** selects runnable tasks using policies such as FCFS, SJF/SRTF, Round Robin (RR), Priority, and Multi-Level Feedback Queues (MLFQ). Concurrent threads sharing memory require **synchronization** (mutexes, condition variables, semaphores) to guarantee mutual exclusion without race conditions or **deadlocks** (Coffman's four conditions: mutual exclusion, hold-and-wait, no preemption, circular wait).

```mermaid
stateDiagram-v2
    [*] --> New
    New --> Ready : Admit
    Ready --> Running : Dispatch
    Running --> Ready : Quantum Expired / Preempt
    Running --> Waiting : I/O Request
    Waiting --> Ready : I/O Complete
    Running --> Terminated : Exit
    Terminated --> [*]
```

| Memory Scheme | Allocation Unit | External Fragmentation | Internal Fragmentation |
| :--- | :--- | :--- | :--- |
| Contiguous | Variable partition | High | Low |
| Paging | Fixed-size page/frame | None | Half-page avg on last page |
| Segmentation | Logical module size | Possible | None |
| Paged Segmentation | Segments split into pages | None | Minimal |

File systems organize disk blocks via contiguous, linked, or **indexed allocation (inodes)**, paired with write-ahead journaling to preserve consistency across crashes.

## 2. Standard Formulas, Algorithms & Code

CPU scheduling metrics for process $i$ with arrival $AT_i$, burst $BT_i$, and completion $CT_i$:

$$\text{TAT}_i = CT_i - AT_i, \qquad \text{WT}_i = \text{TAT}_i - BT_i$$

Belady's anomaly occurs in FIFO page replacement (more frames can cause more faults), whereas stack-based algorithms like **LRU** and **Optimal** avoid it. Multi-level page tables shrink memory overhead, and Effective Memory Access Time with TLB hit ratio $\alpha$, TLB lookup $t$, and RAM access $m$ is:

$$\text{EMAT} = \alpha(t + m) + (1 - \alpha)(t + 2m)$$

```text
// Bounded-Buffer Producer-Consumer using Semaphores
semaphore mutex = 1, empty = N, full = 0;

Producer: wait(empty); wait(mutex); enqueue(item); signal(mutex); signal(full);
Consumer: wait(full);  wait(mutex); item=dequeue(); signal(mutex); signal(empty);
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Round Robin Scheduling
**Problem:** Processes arrive at $t=0$: `P1=5`, `P2=3`, `P3=4`. Time quantum $q = 2$. Compute average waiting time.

**Solution:**
- Gantt chart: `[0-2 P1] [2-4 P2] [4-6 P3] [6-8 P1] [8-9 P2] [9-11 P3] [11-12 P1]`.
- Completion times: `P1=12`, `P2=9`, `P3=11`.
- Waiting times (`CT - BT`, since `AT=0`): `P1=7`, `P2=6`, `P3=7`.
- Average WT $= (7 + 6 + 7)/3 = 6.67$ units.

### Worked Example 2: Banker's Safety Check
**Problem:** Resources total `(A=10)`. Allocated: `P0=2 (Max=5)`, `P1=3 (Max=7)`, `P2=3 (Max=5)`. Is the system safe?

**Solution:**
- Available $= 10 - (2+3+3) = 2$.
- Need: `P0=3`, `P1=4`, `P2=2`.
- Run `P2` first (needs 2 $\le$ 2) $\Rightarrow$ Available becomes $2 + 3 = 5$.
- Then `P0` (needs 3 $\le$ 5) $\Rightarrow$ Available $= 7$; then `P1` (needs 4 $\le$ 7). Safe sequence: `<P2, P0, P1>`.

### Practice Questions
1. Explain why inverting `wait(empty)` and `wait(mutex)` in the producer code above can cause deadlock.
2. Compare SCAN, C-SCAN, and SSTF disk scheduling algorithms on starvation risk and seek variance.
3. For reference string `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5`, count page faults using FIFO vs. LRU with 3 frames.
4. Distinguish hard links from symbolic (soft) links in a UNIX inode-based file system.

## 4. Quick Revision Summary

- **Processes vs. threads:** processes own separate address spaces; threads share heap/code/open files within one process while keeping separate stacks and registers.
- **SRTF optimality:** preemptive Shortest Remaining Time First minimizes average waiting time, though it risks starving long jobs.
- **Thrashing:** occurs when working sets exceed RAM frames, causing disk paging to dominate CPU work—fix by lowering multiprogramming degree.
- **Deadlock trap:** breaking *any one* of Coffman's four conditions prevents deadlock; Banker's algorithm does *avoidance* instead of prevention.
- **Fork pitfall:** `fork()` duplicates the calling process; $n$ consecutive unconditional `fork()` calls create $2^n$ total processes.

## 5. References & Further Reading

- Operating Systems: Three Easy Pieces (OSTEP, Wisconsin): https://pages.cs.wisc.edu/~remzi/OSTEP/
- MIT OpenCourseWare — Operating System Engineering (6.828): https://ocw.mit.edu/courses/6-828-operating-system-engineering-fall-2012/
- NPTEL — Operating System Fundamentals: https://nptel.ac.in/courses/106105214
