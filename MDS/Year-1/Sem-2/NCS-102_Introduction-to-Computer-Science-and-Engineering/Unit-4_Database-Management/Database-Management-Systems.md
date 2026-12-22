# Introduction to Database Management Systems

> **Course Metadata**
> - **Program:** BS-MS — BS-MS Mathematics & Data Science (`MDS`)
> - **Year / Semester:** Year 1, Semester 2
> - **Subject:** `NCS-102` — Introduction to Computer Science & Engineering
> - **Unit:** Unit 4 — Database Management
> - **Topic:** Introduction to DBMS (File System vs DBMS, 3-Schema Architecture, Relational Model & Keys, ER Modeling, Normalization 1NF–3NF, ACID Properties, Basic SQL)
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Early software stored records in ad-hoc flat text/CSV files—leading to **data redundancy** (duplicated addresses), **update anomalies**, **zero concurrent access control**, and **fragile security**. A **Database Management System (DBMS)** (PostgreSQL, MySQL, Oracle, SQLite) centralizes data behind strict schemas, declarative **SQL**, indexes, and crash-safe transactions.

```mermaid
flowchart TD
    E["External / View Level<br/>(Student Portal vs Admin View)"] --> C["Conceptual / Logical Level<br/>(Tables, Keys, Relationships)"]
    C --> P["Physical / Internal Level<br/>(B-Tree Indexes, Disk Pages)"]
```

### Keys & Relationships in the Relational Model
- **Primary Key (PK):** Minimal unique, non-null identifier for every row (e.g., `student_id`).
- **Candidate Key / Superkey:** Any column set uniquely identifying a row (`PK` is one chosen candidate key).
- **Foreign Key (FK):** Column referencing a PK in another table to enforce **referential integrity** (no orphan orders pointing to deleted customers!).
- **Normalization (Eliminating Redundancy):**
  - **1NF:** Atomic (indivisible) cell values, no repeating groups.
  - **2NF:** 1NF + no *partial dependency* on part of a composite PK.
  - **3NF:** 2NF + no *transitive dependency* (`PK → A → B`).

### ACID Transaction Guarantees
- **Atomicity:** All-or-nothing (bank transfer either debits *and* credits, or rolls back completely!).
- **Consistency:** Every transaction leaves all schema/constraint invariants intact.
- **Isolation:** Concurrent users see consistent snapshots without corrupting each other's intermediate writes.
- **Durability:** Once committed, data survives power failure (via write-ahead logging!).

---

## 2. Original SQL Walkthrough (PostgreSQL / Standard SQL)

```sql
CREATE TABLE students (
    roll_no   INT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    branch    VARCHAR(20)  NOT NULL,
    cgpa      NUMERIC(3,2) CHECK (cgpa BETWEEN 0.00 AND 10.00)
);

-- Insert & query top performers
INSERT INTO students VALUES (2501, 'Aarav Sharma', 'CHE', 8.92);
INSERT INTO students VALUES (2502, 'Meera Verma',  'CE',  9.34);

SELECT full_name, branch, cgpa
FROM students
WHERE cgpa >= 8.50
ORDER BY cgpa DESC;
```

---

## 3. Practice Questions (Exam-Style)
1. List **five limitations** of flat file-processing systems that a DBMS directly solves.
2. Design a normalized `3NF` schema for a university library tracking **Students**, **Books**, and **Borrowing Transactions** (specify PKs and FKs).
3. Explain the difference between **`DELETE`**, **`TRUNCATE`**, and **`DROP`** in SQL.

---

## 4. Quick Revision Summary

- **SQL Clause Order (Writing):** `SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY`.
- **`WHERE` vs `HAVING`:** `WHERE` filters *rows* before grouping; `HAVING` filters *groups* after aggregation!
- **Common Exam Pitfalls:**
  - Confusing `NULL` comparison: always write `IS NULL` / `IS NOT NULL` — **never** `= NULL`!
  - Allowing unnormalized repeating columns (`phone1, phone2, phone3`) instead of a separate child table.

---

## 5. References & Further Reading

1. **INRIA / Webdam** — Abiteboul, Hull, Vianu, *Foundations of Databases*. Official URL: http://webdam.inria.fr/Alice/
2. **PostgreSQL Official Documentation** — *SQL Tutorial*. Official URL: https://www.postgresql.org/docs/current/tutorial.html
3. **NPTEL / SWAYAM** — *Database Management System*. Official URL: https://nptel.ac.in/
