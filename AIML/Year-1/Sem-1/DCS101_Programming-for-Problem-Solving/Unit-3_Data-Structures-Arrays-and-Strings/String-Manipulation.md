# String Manipulation in C

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `DCS101` — Programming for Problem Solving
> - **Unit:** Unit 3 — Data Structures Arrays and Strings
> - **Topic:** String Manipulation (Null-Terminated `char` Arrays, Safe Input `fgets`, `<string.h>` Functions, Palindrome & Word Processing)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

C has **no built-in `string` type**! A string in C is simply a 1D `char` array terminated by the **null character `'\0'`** (ASCII value `0`). Every standard library function (`strlen`, `strcpy`, `strcmp`, `strcat`) walks memory byte-by-byte until hitting `'\0'`. If that terminator goes missing, functions overrun memory (**buffer overflow**)!

```mermaid
flowchart LR
    C0["'H'"] --- C1["'B'"] --- C2["'T'"] --- C3["'U'"] --- C4["'\\0'<br/>(Sentinel!)"]
```

- **Length vs Storage Size:** `"HBTU"` has `strlen == 4` characters, yet **requires `5` bytes** (`char s[5]`) to hold the trailing `'\0'`!
- **Never use `gets()`!** Removed from C11 because it cannot limit input length and enables severe security exploits. Use **`fgets(buf, sizeof buf, stdin)`** and strip the trailing `'\n'` if present!

### Key `<string.h>` Functions

| Function | Purpose | Key Detail |
|---|---|---|
| `strlen(s)` | Character count excluding `'\0'` | Returns `size_t` ($O(n)$ scan!) |
| `strncpy(dst, src, n)` | Bounded copy | Manually ensure `dst[n - 1] = '\0'` |
| `strcmp(a, b)` | Lexicographic compare | Returns `0` if equal, `<0` if `a<b`, `>0` if `a>b` |
| `strncat(dst, src, n)` | Bounded append | Ensure enough spare space + `'\0'` |
| `strchr(s, ch)` | Find first occurrence of `ch` | Returns pointer or `NULL` |

---

## 2. Original C Example — Manual Length, Reverse & Palindrome Check

```c
#include <stdio.h>
#include <string.h>
#include <ctype.h>

int is_palindrome_clean(const char *s) {
    int l = 0, r = (int)strlen(s) - 1;
    while (l < r) {
        while (l < r && !isalnum((unsigned char)s[l])) l++;
        while (l < r && !isalnum((unsigned char)s[r])) r--;
        if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) return 0;
        l++; r--;
    }
    return 1;
}

int main(void) {
    char word[100];
    printf("Enter text: ");
    if (!fgets(word, sizeof word, stdin)) return 1;
    word[strcspn(word, "\n")] = '\0'; // Safely strip trailing newline

    printf("Length: %zu | Palindrome: %s\n",
           strlen(word), is_palindrome_clean(word) ? "Yes" : "No");
    return 0;
}
```

---

## 3. Practice Questions (Exam-Style)
1. Why does `if (s1 == s2)` fail to compare two C strings for equal text, and how does `strcmp(s1, s2) == 0` solve it?
2. Write custom C functions `my_strlen()` and `my_strcpy()` **without** including `<string.h>`.
3. Explain the exact security risk of `gets()` and `scanf("%s", buf)` compared with `fgets()`.

---

## 4. Quick Revision Summary

- **Always allocate `+1` byte** for `'\0'`.
- **Safe `ctype` cast:** Always cast `char` to `(unsigned char)` before passing to `isalpha`/`tolower`.
- **Common Exam Pitfalls:**
  - Writing `if (strcmp(a, b))` expecting true on match (WRONG — `strcmp` returns **`0`** on match, which is false!).
  - Comparing strings using `==` (compares memory addresses, not characters!).

---

## 5. References & Further Reading

1. **cppreference (C Language)** — *Null-Terminated Byte Strings (`<string.h>`)*. Official URL: https://en.cppreference.com/w/c/string/byte
2. **NPTEL / SWAYAM** — *Problem Solving Through Programming in C*. Official URL: https://nptel.ac.in/
