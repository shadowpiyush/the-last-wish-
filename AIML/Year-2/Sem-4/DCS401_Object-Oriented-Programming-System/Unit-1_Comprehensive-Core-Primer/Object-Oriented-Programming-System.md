# Object Oriented Programming System (`DCS401`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 2, Semester 4
> - **Subject:** `DCS401` — Object Oriented Programming System
> - **Unit:** Comprehensive Core Primer
> - **Topic:** OOP Pillars, SOLID Principles, and Design Patterns
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Object-oriented programming models software as collaborating objects combining state (attributes) and behavior (methods). Its four pillars reduce complexity and localize change: **Encapsulation** hides internal invariants behind public interfaces; **Abstraction** exposes essential contracts while concealing implementation details; **Inheritance** reuses and extends base behavior (`is-a`); and **Polymorphism** lets callers invoke one uniform interface across distinct concrete types.

Clean class design pairs OOP with the **SOLID** principles and Gang-of-Four **design patterns** (Creational, Structural, Behavioral). Favor **composition over inheritance** (`has-a` over deep `is-a` trees) to prevent fragile base-class bugs.

```mermaid
classDiagram
    class PaymentMethod {
        <<interface>>
        +pay(amount: float) bool
    }
    class CardPayment {
        -cardToken: string
        +pay(amount: float) bool
    }
    class UpiPayment {
        -vpa: string
        +pay(amount: float) bool
    }
    class CheckoutService {
        -method: PaymentMethod
        +complete(amount: float) void
    }
    PaymentMethod <|.. CardPayment
    PaymentMethod <|.. UpiPayment
    CheckoutService o--> PaymentMethod
```

| Principle | Core Rule | Typical Violation Symptom |
| :--- | :--- | :--- |
| SRP (Single Responsibility) | One reason to change per class | "God class" doing DB, UI, and mail |
| OCP (Open/Closed) | Open to extend, closed to edit | Growing `switch(type)` chains |
| LSP (Liskov Substitution) | Subtypes preserve parent contract | Subclass throws `NotImplemented` |
| ISP (Interface Segregation) | Prefer lean role-based interfaces | Clients forced to stub unused methods |
| DIP (Dependency Inversion) | Depend on abstractions, not concretions | Service calls `new MySQLRepo()` directly |

## 2. Standard Formulas, Algorithms & Code

Runtime polymorphism in languages like C++ and Java dispatches virtual calls via a **virtual method table (vtable)**:

- Compile-time (static) polymorphism: function overloading, operator overloading, templates/generics—zero runtime dispatch overhead.
- Runtime (dynamic) polymorphism: method overriding via base pointer/reference—one pointer indirection through the object's vptr to its class vtable.

```python
from abc import ABC, abstractmethod

# Strategy pattern satisfies OCP and DIP
class DiscountStrategy(ABC):
    @abstractmethod
    def apply(self, price: float) -> float: ...

class FlatOff(DiscountStrategy):
    def __init__(self, amount: float):
        self._amount = amount
    def apply(self, price: float) -> float:
        return max(0.0, price - self._amount)

class Checkout:
    def __init__(self, strategy: DiscountStrategy):
        self._strategy = strategy
    def total(self, price: float) -> float:
        return self._strategy.apply(price)
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Resolving an LSP Violation
**Problem:** A `Square` class inherits from `Rectangle`, overriding `setWidth(w)` to also change height. Why does this break LSP?

**Solution:**
- Callers holding a `Rectangle` expect `setWidth(5); setHeight(4); area() == 20`.
- Passing a `Square` yields `area() == 16`, violating the parent postcondition.
- **Fix:** Make both inherit from an immutable `Shape` interface exposing only `area()`.

### Worked Example 2: Choosing a Design Pattern
**Problem:** An app must notify mobile push, email, and SMS handlers whenever an order status changes, without hardcoding them inside `Order`.

**Solution:**
- Apply the **Observer** pattern: `Order` maintains a subscriber list implementing `OrderListener.on_update(order)` and broadcasts events.
- Adding Slack alerts later requires a new listener class with zero edits to `Order`.

### Practice Questions
1. Compare abstract classes vs. interfaces in Java/C++ regarding constructors, state fields, and multiple inheritance.
2. Explain the diamond problem in C++ multiple inheritance and how `virtual` inheritance resolves duplicate base subobjects.
3. Classify **Singleton**, **Factory Method**, **Adapter**, **Decorator**, **Strategy**, and **Observer** into Creational, Structural, or Behavioral categories.
4. Distinguish shallow copy from deep copy when a class owns a heap-allocated buffer; explain the C++ Rule of Five.

## 4. Quick Revision Summary

- **Virtual destructors (C++):** always declare a base destructor `virtual` when deleting derived objects through a base pointer to avoid leaks.
- **Access specifiers:** `private` (class only), `protected` (class + subclasses), `public` (all callers).
- **Overloading vs. overriding:** overloading varies parameter signatures at compile time; overriding keeps the same signature in a subclass for runtime dispatch.
- **Pitfall:** marking every helper class a `Singleton` creates hidden global state and hinders unit testing; prefer dependency injection.
- **Encapsulation trap:** exposing public getters and setters for every raw field does not protect invariants.

## 5. References & Further Reading

- NPTEL — Programming in Java / Object-Oriented Design: https://nptel.ac.in/courses/106105191
- MIT OpenCourseWare — Introduction to Software Construction (6.005): https://ocw.mit.edu/courses/6-005-software-construction-spring-2016/
- MDN Web Docs — Object-Oriented JavaScript Concepts: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Advanced_JavaScript_objects/Object-oriented_programming
