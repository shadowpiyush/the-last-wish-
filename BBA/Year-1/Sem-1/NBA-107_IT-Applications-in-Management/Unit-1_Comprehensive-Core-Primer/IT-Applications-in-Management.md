# IT Applications in Management (`NBA 107`)

> **Course Metadata**
> - **Program:** BBA — Bachelor of Business Administration (`BBA`)
> - **Year / Semester:** Year 1, Semester 1
> - **Subject:** `NBA-107` — IT Applications in Management
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Computer architecture, OS & networking basics, business productivity suites, spreadsheets, RDBMS & SQL fundamentals, MIS/ERP/CRM, cloud computing, and cybersecurity
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

---

## 1. Original Concept Breakdown

Modern managers depend on integrated information systems that convert raw operational **data** into contextual **information** and actionable **knowledge**. Hardware (CPU, volatile RAM, non-volatile SSD/HDD, I/O peripherals) executes instructions coordinated by the **Operating System** (process scheduling, memory management, file systems). Organizations connect devices across LAN/WAN topologies using TCP/IP protocols, increasingly shifting infrastructure to **cloud models** (IaaS, PaaS, SaaS) for elastic scalability and predictable OPEX.

At the application layer, managers use **spreadsheets** for ad-hoc modeling, **relational databases (RDBMS)** for transactional integrity without redundancy, and enterprise suites—**TPS** (Transaction Processing), **MIS** (scheduled reports), **DSS** (what-if modeling), **ERP** (unified finance/HR/supply-chain backbone), and **CRM** (customer lifecycle tracking).

```mermaid
flowchart BT
    TPS["TPS (Daily Orders, Payroll)"] --> MIS["MIS (Monthly Summary Reports)"]
    MIS --> DSS["DSS (Forecasting & What-If Models)"]
    DSS --> ESS["ESS (Executive Dashboards & KPIs)"]
```

| System / Model | Primary Users | Data Horizon | Typical Example |
| :--- | :--- | :--- | :--- |
| TPS | Front-line staff | Real-time / daily | Point-of-sale billing, ATM withdrawal |
| MIS | Middle managers | Weekly / monthly | Regional sales variance report |
| DSS | Analysts & planners | Interactive scenarios | Pricing elasticity / route simulator |
| ERP | Cross-functional teams | Enterprise-wide | Integrated inventory–ledger–HR suite |
| SaaS (Cloud) | End business users | Subscription on-demand | Cloud email, CRM, collaborative sheets |

---

## 2. Core Technical Concepts, Spreadsheet & SQL Basics

- **Database Normalization:** Eliminating update, insertion, and deletion anomalies by splitting tables into **1NF** (atomic cells), **2NF** (no partial dependency on composite key), and **3NF** (no transitive non-key dependency).
- **Primary Key vs. Foreign Key:** A primary key uniquely identifies each row (`NOT NULL`, unique); a foreign key references a primary key in another table to enforce referential integrity.
- **Essential Spreadsheet Logic:**
  - Relative (`A1`) vs. Absolute (`$A$1`) cell references when copying formulas.
  - Conditional lookup/aggregation: `=SUMIFS(C2:C100, A2:A100, "North")`, `=XLOOKUP(E2, A2:A50, B2:B50)`, `=IF(D2>=40, "Pass", "Fail")`.
- **Basic SQL Query Structure:**
  ```sql
  SELECT dept, COUNT(*) AS headcount, AVG(salary) AS avg_pay
  FROM employees
  WHERE status = 'Active'
  GROUP BY dept
  HAVING AVG(salary) > 45000
  ORDER BY avg_pay DESC;
  ```
- **CIA Cybersecurity Triad:** **Confidentiality** (encryption, access control), **Integrity** (hashing, checksums, audit logs), **Availability** (backups, DDoS protection, redundancy).

---

## 3. Original Worked Examples & Practice Questions

### Worked Example 1 — Spreadsheet Break-Even & Reference Fixing
A product manager sets unit price in `$B$1` (₹500), variable cost in `$B$2` (₹320), and tests quantities `100, 200, 300` in `A5:A7`. Fixed cost is `$B$3` (₹54,000).

1. Formula in `B5` (profit) dragged down to `B7`:
   `=($B$1-$B$2)*A5 - $B$3`
2. Results: at 100 units → `−₹36,000`; at 200 units → `−₹18,000`; at 300 units → `₹0` (exact break-even).
3. **Why `$` matters:** Omitting absolute signs turns `B1` into `B2`/`B3` when copied downward, corrupting every row silently.

### Worked Example 2 — Normalizing a Flat Sales Table
An Excel export stores `(OrderID, Date, CustomerName, CustomerCity, ProductID, Qty)`. Updating a customer's city across 40 past rows risks inconsistency.

1. Split into **Customers**(`CustomerID` PK, `CustomerName`, `CustomerCity`).
2. **Orders**(`OrderID` PK, `Date`, `CustomerID` FK).
3. **OrderItems**(`OrderID` FK, `ProductID` FK, `Qty`) with composite PK `(OrderID, ProductID)`.
   Now every city edit touches exactly one row in `Customers`.

### Practice Questions
1. Compare **IaaS**, **PaaS**, and **SaaS** on control vs. maintenance burden using one business use case each.
2. Why does SQL evaluate `WHERE` *before* `GROUP BY` and `HAVING` *after* `GROUP BY`?
3. Explain the difference between **phishing**, **ransomware**, and **SQL injection**, with one control for each.
4. Distinguish **RAM** from **SSD storage** and explain why increasing RAM speeds up multitasking more than adding hard-drive space.

---

## 4. Quick Revision Summary

- **Data** is raw facts (`42, Kanpur`); **information** adds context (`42 delayed shipments in Kanpur`); **knowledge** guides action (reroute fleet).
- **Intranet** = private internal network; **Extranet** = controlled partner/supplier access; **Internet** = public global network.
- Remember **ACID** properties in transactional databases: Atomicity, Consistency, Isolation, Durability.
- In spreadsheets, **PivotTables** summarize large datasets without altering source rows—keep raw data strictly tabular (one header row, no merged cells).
- **Multi-factor authentication (MFA)** + **3-2-1 backup rule** (3 copies, 2 media types, 1 offsite) prevent most SME IT outages.

---

## 5. References & Further Reading

- OpenStax, *Introduction to Computer Science*: https://openstax.org/details/books/introduction-computer-science
- MIT OpenCourseWare, *15.561 Information Technology Essentials*: https://ocw.mit.edu/courses/sloan-school-of-management/
- NPTEL, *Management Information System*: https://nptel.ac.in/
- SWAYAM, *Business Analytics & IT Applications*: https://swayam.gov.in/
