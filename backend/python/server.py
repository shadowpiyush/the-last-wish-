"""Single-user syllabus API; launch from the repository root."""
import copy
import json
import os
import re
import tempfile
import threading
import uuid
from datetime import date, datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

SEED = json.loads(Path("public/spt/seed.json").read_text())
FILE = Path(os.getenv("SPT_FILE", ".spt-data/state.json"))
LOCK = threading.Lock()
FIELDS = {"title", "courseCode", "priority", "dueDate", "completed"}


class Fault(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def require(condition, message="Invalid payload", code=400):
    if not condition:
        raise Fault(code, message)


def validate_task(t):
    require(isinstance(t, dict) and t.keys() == FIELDS | {"id"})
    require(isinstance(t["id"], str) and re.fullmatch(r"[A-Za-z0-9_-]{1,100}", t["id"]))
    title = t["title"]
    require(isinstance(title, str) and title.strip() and len(title) <= 500 and not re.search(r"[\r\n]", title))
    require(t["courseCode"] in ("SM", "PRP", "General") and t["priority"] in ("Low", "Medium", "High"))
    require(type(t["completed"]) is bool and isinstance(t["dueDate"], str))
    if t["dueDate"]:
        require(re.fullmatch(r"[1-9]\d{3}-\d\d-\d\d", t["dueDate"]))
        date.fromisoformat(t["dueDate"])


def matches(value, seed):
    if type(value) is not type(seed):
        return False
    if isinstance(seed, list):
        return len(seed) == len(value) and all(matches(v, s) for v, s in zip(value, seed))
    if isinstance(seed, dict):
        return seed.keys() == value.keys() and all(matches(value[k], v) for k, v in seed.items())
    return isinstance(seed, bool) or value == seed


def validate(state):
    require(isinstance(state, dict) and state.keys() <= {"version", "updatedAt", "courses", "todos"})
    require(type(state.get("version")) is int and state["version"] == 1 and matches(state.get("courses"), SEED["courses"]))
    require(isinstance(state.get("todos"), list))
    for task in state["todos"]:
        validate_task(task)
    require(len({t["id"] for t in state["todos"]}) == len(state["todos"]))


def save(state):
    state["updatedAt"] = datetime.now(timezone.utc).isoformat()
    FILE.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(mode="w", dir=FILE.parent, delete=False) as f:
        try:
            json.dump(state, f)
            f.flush()
            os.fsync(f.fileno())
            f.close()
            os.replace(f.name, FILE)
        finally:
            Path(f.name).unlink(missing_ok=True)


def fraction(topics):
    done = sum(t["completed"] for t in topics)
    return f"{done} / {len(topics)} ({int(100*done/len(topics)+0.5)}%)"


def report(state):
    all_topics = [t for c in state["courses"] for u in c["units"] for t in u["topics"]]
    lines = ["# Syllabus Progress Tracker", "", "Overall: " + fraction(all_topics)]
    for c in state["courses"]:
        lines.extend(["", f"## {c['name']} ({c['code']})", fraction([t for u in c["units"] for t in u["topics"]])])
        for u in c["units"]:
            lines.extend(["", "### " + u["title"]])
            lines.extend(f"- [{'x' if t['completed'] else ' '}] {t['title']} ({t['sourceType']})" for t in u["topics"])
    lines.extend(["", "## Active action items"])
    for t in state["todos"]:
        if not t["completed"]:
            details = ", ".join(filter(None, [t["courseCode"], t["priority"], t["dueDate"]]))
            lines.append(f"- [ ] {t['title']} ({details})")
    return "\n".join(lines) + "\n"


def dispatch(method, path, body):
    with LOCK:
        try:
            state = json.loads(FILE.read_text())
        except FileNotFoundError:
            state = copy.deepcopy(SEED)
            save(state)
        if (method, path) == ("GET", "state"):
            return 200, state
        if (method, path) == ("GET", "export.md"):
            return 200, report(state)
        result, status = None, 200
        if (method, path) == ("PUT", "state"):
            validate(body)
            state = body
        elif (method, path) == ("POST", "reset"):
            state = copy.deepcopy(SEED)
        elif (method, path) == ("POST", "todos"):
            require(isinstance(body, dict))
            body.setdefault("id", str(uuid.uuid4()))
            validate_task(body)
            require(all(t["id"] != body["id"] for t in state["todos"]), "Duplicate task ID", 409)
            state["todos"].append(body)
            result, status = body, 201
        elif method in ("PATCH", "DELETE") and re.fullmatch(r"todos/[\w-]+", path):
            task = next((t for t in state["todos"] if t["id"] == path[6:]), None)
            require(task is not None, "Task not found", 404)
            if method == "DELETE":
                state["todos"].remove(task)
                status = 204
            else:
                require(isinstance(body, dict) and body.keys() <= FIELDS)
                task.update(body)
                validate_task(task)
                result = task
        else:
            raise Fault(404, "Unknown endpoint or method")
        save(state)
        return status, result if result is not None else state


class Handler(BaseHTTPRequestHandler):
    def setup(self):
        super().setup()
        self.connection.settimeout(15)

    def run_request(self):
        try:
            path = urlsplit(self.path).path
            require(path.startswith("/api/syllabus/"), "Unknown endpoint", 404)
            path = path[len("/api/syllabus/"):]
            status, result = 204, None
            if self.command != "OPTIONS":
                body = None
                if self.command in ("PUT", "PATCH") or (self.command == "POST" and path == "todos"):
                    size = int(self.headers.get("Content-Length", 0))
                    require(0 <= size <= 1048576, "Payload too large", 413)
                    body = json.loads(self.rfile.read(size))
                status, result = dispatch(self.command, path, body)
        except Fault as e:
            status, result = e.code, {"error": str(e)}
        except (ValueError, RecursionError):
            status, result = 400, {"error": "Invalid payload"}
        except OSError:
            status, result = 503, {"error": "Storage unavailable"}
        markdown = isinstance(result, str)
        data = b"" if status == 204 else (result if markdown else json.dumps(result)).encode()
        self.send_response(status)
        for key, value in {"Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type, X-SPT-Account",
                           "Access-Control-Allow-Methods": "GET, PUT, POST, PATCH, DELETE, OPTIONS", "Cache-Control": "no-store",
                           "Content-Type": "text/markdown; charset=utf-8" if markdown else "application/json",
                           "Content-Length": str(len(data))}.items():
            self.send_header(key, value)
        self.end_headers()
        self.wfile.write(data)

    do_GET = do_PUT = do_POST = do_PATCH = do_DELETE = do_OPTIONS = run_request


if __name__ == "__main__":
    ThreadingHTTPServer(("127.0.0.1", int(os.getenv("PORT", "8080"))), Handler).serve_forever()
