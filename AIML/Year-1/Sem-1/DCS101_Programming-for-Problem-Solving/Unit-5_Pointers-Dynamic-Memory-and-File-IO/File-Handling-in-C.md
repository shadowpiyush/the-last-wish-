# File Handling and Streams in C

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 5 — Pointers Dynamic Memory and File IO
> - **Topic:** File Handling & Streams (`FILE *`, Open Modes, Text vs Binary I/O, `fprintf`/`fscanf`/`fgets`/`fread`/`fwrite`, Random Access `fseek`/`ftell`, `EOF` Handling)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

RAM disappears the instant a program exits or power drops. **File I/O** (`<stdio.h>`) persists data permanently to disk through a buffered abstraction called a **stream** (`FILE *`). Every program starts with three pre-opened streams: `stdin` (keyboard), `stdout` (terminal output), and `stderr` (unbuffered error channel).

```mermaid
flowchart LR
    O["fopen(path, mode)"] --> C{"fp != NULL?"}
    C -- "No" --> E["perror() & Return Error"]
    C -- "Yes" --> IO["Read / Write Loop<br/>(fgets / fprintf / fread / fwrite)"]
    IO --> CL["fclose(fp)<br/>(Flushes buffer & frees OS handle!)"]
```

### Standard `fopen()` Mode Matrix

| Mode | Meaning | Missing File? | Existing File? |
|---|---|---|---|
| `"r"` | Read text | Returns `NULL` | Reads from start |
| `"w"` | Write text | Creates new | **Truncates (erases!)** |
| `"a"` | Append text | Creates new | Writes strictly at end |
| `"r+"` | Read & write | Returns `NULL` | Preserves existing |
| `"rb"` / `"wb"` | Binary read / write | Same as text | No newline translation |

- **Text vs Binary Files:** Text files store human-readable ASCII/UTF-8 characters (numbers like `12345` take 5 bytes); binary files dump raw fixed-width structs/floats directly (`int` takes 4 bytes—compact, exact, and fast via `fread`/`fwrite`!).
- **Random Access Functions:**
  - `fseek(fp, offset, origin)` where origin is `SEEK_SET` (start), `SEEK_CUR` (current), or `SEEK_END` (end).
  - `ftell(fp)` returns current byte offset (great for finding file size!).
  - `rewind(fp)` resets cursor cleanly back to byte `0`.

---

## 2. Original C Example — Counting Lines, Words & Safe Struct Binary Write

```c
#include <stdio.h>

typedef struct {
    int roll;
    double cgpa;
} Student;

int main(void) {
    // Write binary records
    Student batch[2] = {{101, 8.75}, {102, 9.10}};
    FILE *out = fopen("students.bin", "wb");
    if (!out) { perror("fopen write"); return 1; }
    fwrite(batch, sizeof(Student), 2, out);
    fclose(out);

    // Random-access read of the 2nd student ONLY!
    FILE *in = fopen("students.bin", "rb");
    if (!in) { perror("fopen read"); return 1; }
    fseek(in, (long)sizeof(Student) * 1, SEEK_SET);
    Student second;
    if (fread(&second, sizeof(Student), 1, in) == 1) {
        printf("Record #2: Roll=%d CGPA=%.2f\n", second.roll, second.cgpa);
    }
    fclose(in);
    return 0;
}
```

---

## 3. Practice Questions (Exam-Style)
1. Why must the return value of `fgetc(fp)` be stored in an **`int`** rather than a **`char`** when comparing against `EOF`?
2. Write a C program to copy any text file line-by-line using `fgets`/`fputs`, returning a clean error if the source file does not exist.
3. Explain why `while (!feof(fp))` is widely considered a bug-prone anti-pattern compared with `while (fgets(buf, sizeof buf, fp) != NULL)`.

---

## 4. Quick Revision Summary

- **Always call `fclose(fp)`:** Forgetting to close leaves buffered writes unsaved and leaks OS file descriptors!
- **Check return values:** Always verify `fp != NULL` after `fopen()` and check `fread()`/`fwrite()` item counts.
- **Common Exam Pitfalls:**
  - Opening an existing log file with `"w"` when intending `"a"` (**wipes all prior logs!**).
  - Storing `fgetc()` into `char` (fails on byte `0xFF` colliding with `EOF = -1`).

---

## 5. References & Further Reading

1. **cppreference (C Language)** — *File Input/Output (`<stdio.h>`)*. Official URL: https://en.cppreference.com/w/c/io
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
