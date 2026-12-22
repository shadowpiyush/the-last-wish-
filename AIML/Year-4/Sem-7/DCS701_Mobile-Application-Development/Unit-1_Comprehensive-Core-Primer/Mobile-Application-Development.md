# Mobile Application Development (`DCS701`)

> **Course Metadata**
> - **Program:** B.Tech — Computer Science & Engineering (AI & ML) (`AIML`)
> - **Year / Semester:** Year 4, Semester 7
> - **Subject:** `DCS701` — Mobile Application Development
> - **Unit:** Comprehensive Core Primer
> - **Topic:** Lifecycle, State Management, Offline-First, APIs, Permissions, and Store Release
> - **Authorship:** 100% original synthesis for Harcourtian Study Hub (zero verbatim copying, zero copyrighted assets)

## 1. Original Concept Breakdown

Mobile apps operate under tighter constraints than desktop software: constrained battery, intermittent cellular networks, OS-driven background process killing, small touch screens, and strict privacy permissions. Clean mobile architecture separates **UI** (Compose/SwiftUI/Flutter widgets), **state/presentation** (ViewModel/Notifier), and **data** (local database + remote API repository).

Understanding the **component lifecycle** prevents memory leaks and lost user drafts when screens rotate or apps move to the background. **Offline-first** designs treat local storage (SQLite/Room/Hive) as the single source of truth, syncing queued mutations when connectivity returns.

```mermaid
stateDiagram-v2
    [*] --> Created
    Created --> Started : Visible
    Started --> Resumed : Interactive (Foreground)
    Resumed --> Paused : Partially Obscured
    Paused --> Stopped : Backgrounded
    Stopped --> Destroyed : OS Kill / Finish
    Stopped --> Started : User Returns
    Destroyed --> [*]
```

| Approach | Stack Examples | Performance & Access | Team Trade-off |
| :--- | :--- | :--- | :--- |
| Native | Kotlin/Compose, Swift/SwiftUI | Best OS fidelity & latency | Two separate codebases |
| Cross-platform | Flutter (Dart), React Native | Near-native UI, shared logic | Plugin bridging for niche APIs |
| PWA | Web + Service Worker | Instant URL install | Limited background/BLE APIs |

## 2. Standard Formulas, Algorithms & Code

A practical **exponential backoff with jitter** prevents thundering-herd retries on flaky cellular links:

$$t_{\text{retry}}(k) = \min\bigl(t_{\max},\; t_0 \cdot 2^k\bigr) + \text{Uniform}(0, J)$$

Offline-first sync flow: `UI -> Repository -> Local DB (immediate emit)` while a background worker (`WorkManager` / `BGTaskScheduler`) flushes dirty rows via idempotent HTTP calls (`PUT`/`PATCH` + client UUID) using `last_updated` timestamps or version vectors for conflict resolution.

```dart
// Unidirectional state flow with offline-first repository
class NotesNotifier {
  final NotesRepo _repo;
  List<Note> notes = [];
  NotesNotifier(this._repo);

  Future<void> syncAndLoad() async {
    notes = await _repo.readLocal();       // instant render from SQLite
    final remote = await _repo.fetchDiff(); // delta since last sync cursor
    await _repo.upsertLocal(remote);
    notes = await _repo.readLocal();       // single source of truth
  }
}
```

## 3. Original Worked Examples & Practice Questions

### Worked Example 1: Handling Configuration Changes
**Problem:** A student enters a form on an Android phone and rotates the screen; all typed text resets to empty. Diagnose and fix.

**Solution:**
- Rotation destroys and recreates the `Activity` instance, wiping plain local fields.
- **Fix:** Hold UI state in a lifecycle-aware `ViewModel` / `StateFlow` (or `rememberSaveable` / `SavedStateHandle` for process death) so the recreated UI immediately rebinds preserved state.

### Worked Example 2: Runtime Permission Rationale
**Problem:** A campus scanner app needs `CAMERA` access. When should it request permission and how should it handle permanent denial?

**Solution:**
- Request **just-in-time** when the user taps "Scan QR" (not at cold launch).
- Show a concise rationale explaining why; if permanently denied, degrade gracefully with a "Manual Entry" option and a link to OS App Settings.

### Practice Questions
1. Contrast `onPause()` vs. `onStop()` and explain why heavy database writes belong off the main UI thread.
2. Design a retry/conflict policy for an offline-first attendance app used by two teachers editing the same session without internet.
3. Explain the difference between storing tokens in plain `SharedPreferences` vs. Android Keystore / iOS Keychain.
4. Outline the mobile **store release checklist**: code signing, versioning (`versionName`/`versionCode`), crash/analytics symbols, staged rollout, privacy manifest, and rollback plan.

## 4. Quick Revision Summary

- **Main-thread rule:** never perform blocking I/O, JSON parsing of huge payloads, or SQLite scans on the UI thread (avoid ANRs / dropped frames at 60–120 Hz).
- **Single source of truth:** UI reads from local reactive streams; network responses write to DB rather than directly mutating transient screen lists.
- **Least privilege:** request only minimal runtime permissions needed for the triggered action; avoid broad background location unless core to the app.
- **Release trap:** never commit release signing keystores (`.jks`) or API secrets into Git—client binaries can be decompiled.
- **Battery pitfall:** replace tight polling loops with push notifications (FCM/APNs) and batched background sync constraints.

## 5. References & Further Reading

- MDN Web Docs — Progressive Web Apps & Service Workers: https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps
- NPTEL — Modern Application Development: https://nptel.ac.in/courses/106106241
- OWASP — Mobile Application Security Verification (MASVS): https://owasp.org/www-project-mobile-app-security/
