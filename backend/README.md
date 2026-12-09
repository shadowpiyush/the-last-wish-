# Syllabus Progress Tracker

Run commands from the repository root. The website uses the Next.js Node runtime and its existing Supabase sign-in. Start the site with `npm run dev`, sign in, and open **Syllabus Progress Tracker** from the sidebar or syllabus directory.

## Integration diff

```diff
 src/components/layout/Sidebar.tsx
+ Academic Modules → Syllabus Progress Tracker → /syllabus/tracker
 src/app/(app)/syllabus/page.tsx
+ Open Syllabus Progress Tracker → /syllabus/tracker
 src/app/(app)/syllabus/tracker/page.tsx
+ Account-scoped iframe → /spt/syllabus-tracker.html → body#spt-root
 src/app/api/syllabus/[...path]/route.ts
+ Authenticated API → src/lib/syllabus/api.mjs → per-student state file
```

The iframe keeps the host's global resets and tracker styles isolated. HTML, CSS and ES modules under `public/spt/` implement the complete tracker. The standalone servers and legacy unscoped API use `public/spt/seed.json`. It contains 28 SM topics and 26 PRP topics. Every topic starts unchecked. Playlist coverage is provisional because the supplied syllabus did not include a topic-to-playlist mapping. Review the 19 SM and 15 PRP playlist assignments before first deployment.

The website reads uploaded subjects, units and topics from the syllabus directory through the signed-in Supabase client. The tracker uses the signed-in student’s profile branch and current semester. Choose a subject or follow **Track this subject** for a subject in that semester. Missing profile fields can be selected manually. The subject UUID scopes the state API, local cache and per-student progress file. When uploads change, saved completion follows surviving topic IDs. Subjects and units without uploaded content show an empty state. The uploaded catalog has no playlist attribution.

## Persistence and deployment

The Next.js handler verifies the existing session for every request. The authenticated user ID selects the file. Set `SPT_DATA_DIR` to a writable persistent volume and run **one Node process** per storage directory. The default directory is `.spt-data/`. Ephemeral/serverless filesystems cannot retain these files across deployments. No database migration is required.

The four standalone servers are alternative single-user services for a trusted local environment. Choose one per data file. Each binds to loopback, defaults to port 8080 and persists to `.spt-data/state.json`. Set `PORT` and `SPT_FILE` to override these defaults. Read-modify-write operations run under a process-local lock, with a temporary file in the destination directory and atomic replacement. For multiple users use the authenticated site integration.

The client keeps an account-keyed snapshot and pending-write flag under `spt_state_v1`. Changes render immediately and PUT requests are coalesced and serialized. The client retries after connectivity returns and after a failed request. An acknowledged full-state PUT replaces the previous snapshot. Simultaneous edits from separate devices use last-write-wins semantics.

## Run a standalone backend

### Python 3.9+

```sh
python3 backend/python/server.py
```

### Go 1.20+

```sh
mkdir -p build/spt
go build -o build/spt/syllabus-go backend/go/main.go
./build/spt/syllabus-go
```

### Java 17+

The JDK provides the HTTP server. Gson handles strict JSON parsing.

```sh
mkdir -p build/spt/java
curl -fLsS https://repo.maven.apache.org/maven2/com/google/code/gson/gson/2.13.2/gson-2.13.2.jar -o build/spt/gson.jar
javac --release 17 -cp build/spt/gson.jar -d build/spt/java backend/java/SyllabusServer.java
java -cp 'build/spt/java:build/spt/gson.jar' SyllabusServer
```

### C++20 on macOS or Linux

```sh
mkdir -p build/spt/include/nlohmann
curl -fLsS https://raw.githubusercontent.com/yhirose/cpp-httplib/v0.18.7/httplib.h -o build/spt/include/httplib.h
curl -fLsS https://raw.githubusercontent.com/nlohmann/json/v3.11.3/single_include/nlohmann/json.hpp -o build/spt/include/nlohmann/json.hpp
c++ -std=c++20 -O2 -pthread -Ibuild/spt/include backend/cpp/server.cpp -o build/spt/syllabus-cpp
./build/spt/syllabus-cpp
```

For a standalone browser session with any of the four services on port 8080, run the following in another terminal and open [the local tracker](http://localhost:8000/syllabus-tracker.html).

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory public/spt
```

## HTTP contract

All paths below are relative to `/api/syllabus/`. Responses are JSON except for the Markdown download and empty 204 responses. All backends support CORS preflight.

| Method | Path | Result |
|---|---|---|
| GET | state | Seed on first access, then the stored v1 state and ISO timestamp |
| PUT | state | Validate and replace the complete state, return it with a server timestamp |
| POST | todos | Create a task, returning 201 and its representation |
| PATCH | todos/{id} | Validate editable fields and return the updated task |
| DELETE | todos/{id} | Remove the task and return 204 |
| POST | reset | Restore the seed and return the resulting state |
| GET | export.md | Overall and course progress, unit checklists and incomplete tasks |

A task contains `title` (1–500 characters), `courseCode` (SM, PRP or General), `priority` (High, Medium or Low), `completed` (boolean), and `dueDate` (an empty string or YYYY-MM-DD). POST accepts an optional unique `id` of 1–100 ASCII letters, digits, hyphens or underscores. The server generates one when omitted. PATCH preserves IDs. State PUT preserves the catalog structure and accepts topic completion flags and tasks. Timestamps are server-owned. Invalid input returns 400, missing task IDs return 404, and duplicate task IDs return 409.

Run the contract suite only against a **disposable state file**. It resets the tracker and exercises all endpoints, validation, concurrent appends, and export content.

```sh
SPT_FILE="$(mktemp -d)/state.json" PORT=8081 python3 backend/python/server.py
# In a second terminal
python3 backend/tests/contract.py http://localhost:8081
```
