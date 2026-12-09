"""Run against a disposable server. The suite resets and modifies its syllabus."""
import concurrent.futures
import json
import sys
import urllib.error
import urllib.request

base = sys.argv[1].rstrip("/") + "/api/syllabus/"


def call(method, path, payload=None, status=200):
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(base + path, data=data, method=method, headers={"Content-Type": "application/json"})
    try:
        response = urllib.request.urlopen(req, timeout=10)
    except urllib.error.HTTPError as e:
        response = e
    with response:
        raw = response.read()
        assert response.status == status, (method, path, response.status, raw[:200])
        assert response.headers["Access-Control-Allow-Origin"] == "*"
        if path == "export.md":
            assert response.headers.get_content_type() == "text/markdown"
            return raw.decode()
        return json.loads(raw) if raw else None


call("OPTIONS", "state", status=204)
initial = call("POST", "reset")
assert [sum(len(u["topics"]) for u in c["units"]) for c in initial["courses"]] == [28, 26]
assert initial["version"] == 1 and initial["updatedAt"]
initial["courses"][0]["units"][0]["topics"][0]["completed"] = True
call("PUT", "state", initial)
assert call("GET", "state")["courses"] == initial["courses"]
call("PUT", "state", {**initial, "total": 54}, 400)
call("PUT", "state", {**initial, "courses": []}, 400)
task = dict(id="task-1", title="Practice MLE", courseCode="SM", priority="High", dueDate="2028-02-29", completed=False)
assert call("POST", "todos", task, 201) == task
call("POST", "todos", task, 409)
for changes in [dict(completed=1), dict(dueDate="2026-02-29"), dict(id="other"), dict(title=" ")]:
    call("PATCH", "todos/task-1", changes, 400)
assert call("GET", "state")["todos"] == [task]
md = call("GET", "export.md")
assert "1 / 54 (2%)" in md and "1 / 28 (4%)" in md and "- [x]" in md and "Practice MLE" in md
assert call("PATCH", "todos/task-1", {"completed": True})["completed"]
assert "Practice MLE" not in call("GET", "export.md")
call("DELETE", "todos/task-1", status=204)
call("DELETE", "todos/task-1", status=404)
with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
    list(pool.map(lambda i: call("POST", "todos", {**task, "id": "parallel-" + str(i)}, 201), range(12)))
assert len(call("GET", "state")["todos"]) == 12
reset = call("POST", "reset")
assert not reset["todos"] and not reset["courses"][0]["units"][0]["topics"][0]["completed"]
print("Passed syllabus contract at", base)
