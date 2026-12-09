import com.google.gson.*;
import com.sun.net.httpserver.*;
import java.io.*;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.time.*;
import java.time.format.DateTimeParseException;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.locks.ReentrantReadWriteLock;

public final class SyllabusServer {
    static final Gson JSON = new GsonBuilder().setStrictness(Strictness.STRICT).create();
    static final Path FILE = Path.of(System.getenv().getOrDefault("SPT_FILE", ".spt-data/state.json")).toAbsolutePath();
    static final ReentrantReadWriteLock LOCK = new ReentrantReadWriteLock();
    static final Set<String> FIELDS = Set.of("title", "priority", "courseCode", "dueDate", "completed");
    static JsonObject seed;
    record Reply(int status, Object value) {}
    static class Fault extends RuntimeException {
        final int status;
        Fault(int status, String message) { super(message); this.status = status; }
    }
    static void valid(boolean condition) { if (!condition) throw new Fault(400, "Invalid payload"); }
    static JsonObject object(JsonElement e) { valid(e != null && e.isJsonObject()); return e.getAsJsonObject(); }
    static String string(JsonObject o, String key) {
        var e = o.get(key);
        valid(e != null && e.isJsonPrimitive() && e.getAsJsonPrimitive().isString());
        return e.getAsString();
    }
    static boolean bool(JsonElement e) {
        return e != null && e.isJsonPrimitive() && e.getAsJsonPrimitive().isBoolean();
    }
    static void task(JsonObject t) {
        valid(t.size() == 6 && string(t,"id").matches("[A-Za-z0-9_-]{1,100}"));
        String title = string(t,"title"), date = string(t,"dueDate");
        valid(!title.isBlank() && title.codePointCount(0,title.length()) <= 500 && !title.contains("\r") && !title.contains("\n"));
        valid(Set.of("SM","PRP","General").contains(string(t,"courseCode")));
        valid(Set.of("Low","Medium","High").contains(string(t,"priority")) && bool(t.get("completed")));
        if (!date.isEmpty()) {
            valid(date.matches("[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}"));
            try { LocalDate.parse(date); } catch (DateTimeParseException e) { valid(false); }
        }
    }
    static boolean matches(JsonElement value, JsonElement ref) {
        if (value == null) return false;
        if (ref.isJsonObject()) {
            if (!value.isJsonObject() || !value.getAsJsonObject().keySet().equals(ref.getAsJsonObject().keySet())) return false;
            for (var entry : ref.getAsJsonObject().entrySet())
                if (!matches(value.getAsJsonObject().get(entry.getKey()),entry.getValue())) return false;
            return true;
        }
        if (ref.isJsonArray()) {
            if (!value.isJsonArray() || value.getAsJsonArray().size() != ref.getAsJsonArray().size()) return false;
            int i = 0;
            for (var e : ref.getAsJsonArray()) if (!matches(value.getAsJsonArray().get(i++),e)) return false;
            return true;
        }
        return bool(ref) ? bool(value) : ref.equals(value);
    }
    static void validate(JsonObject state) {
        valid(Set.of("version","updatedAt","courses","todos").containsAll(state.keySet()));
        valid(new JsonPrimitive(1).equals(state.get("version")) && matches(state.get("courses"),seed.get("courses")));
        valid(state.has("todos") && state.get("todos").isJsonArray());
        Set<String> ids = new HashSet<>();
        for (var e : state.getAsJsonArray("todos")) {
            var t = object(e); task(t); valid(ids.add(string(t,"id")));
        }
    }
    static void save(JsonObject state) throws IOException {
        state.addProperty("updatedAt",Instant.now().toString());
        Files.createDirectories(FILE.getParent());
        Path tmp = Files.createTempFile(FILE.getParent(),".spt-",".tmp");
        try {
            Files.writeString(tmp,JSON.toJson(state));
            Files.move(tmp,FILE,StandardCopyOption.ATOMIC_MOVE,StandardCopyOption.REPLACE_EXISTING);
        } finally { Files.deleteIfExists(tmp); }
    }
    static String fraction(int done, int total) {
        return "%d / %d (%d%%)".formatted(done,total,Math.round(100.0*done/total));
    }
    static String report(JsonObject state) {
        var courses = new StringBuilder(); int overall = 0, total = 0;
        for (var course : state.getAsJsonArray("courses")) {
            var c = course.getAsJsonObject(); var units = new StringBuilder(); int done = 0, n = 0;
            for (var unit : c.getAsJsonArray("units")) {
                var u = unit.getAsJsonObject();
                units.append("\n### ").append(string(u,"title")).append('\n');
                for (var topic : u.getAsJsonArray("topics")) {
                    var t = topic.getAsJsonObject(); boolean completed = t.get("completed").getAsBoolean();
                    if (completed) done++;
                    n++;
                    units.append("- [%s] %s (%s)\n".formatted(completed ? "x" : " ",string(t,"title"),string(t,"sourceType")));
                }
            }
            courses.append("\n## %s (%s)\n%s\n".formatted(string(c,"name"),string(c,"code"),fraction(done,n))).append(units);
            overall += done; total += n;
        }
        courses.append("\n## Active action items\n");
        for (var item : state.getAsJsonArray("todos")) {
            var t = item.getAsJsonObject();
            if (!t.get("completed").getAsBoolean()) {
                String date = string(t,"dueDate");
                courses.append("- [ ] %s (%s, %s%s)\n".formatted(string(t,"title"),string(t,"courseCode"),string(t,"priority"),date.isEmpty()?"":", "+date));
            }
        }
        return "# Syllabus Progress Tracker\n\nOverall: "+fraction(overall,total)+"\n"+courses;
    }
    static Reply dispatch(String method, String path, JsonObject body) throws IOException {
        var lock = LOCK.writeLock(); lock.lock();
        try {
            JsonObject state;
            try { state = JSON.fromJson(Files.readString(FILE),JsonObject.class); }
            catch (NoSuchFileException e) { state = seed.deepCopy(); save(state); }
            var todos = state.getAsJsonArray("todos");
            Reply reply = null;
            switch (method+" "+path) {
                case "GET state": return new Reply(200,state);
                case "GET export.md": return new Reply(200,report(state));
                case "PUT state": validate(body); state = body; break;
                case "POST reset": state = seed.deepCopy(); break;
                case "POST todos":
                    if (!body.has("id")) body.addProperty("id",UUID.randomUUID().toString());
                    task(body);
                    for (var t : todos) if (t.getAsJsonObject().get("id").equals(body.get("id"))) throw new Fault(409,"Duplicate task ID");
                    todos.add(body); reply = new Reply(201,body); break;
                default:
                    if (!path.startsWith("todos/") || !(method.equals("DELETE") || method.equals("PATCH"))) throw new Fault(404,"Unknown endpoint or method");
                    JsonObject found = null;
                    for (var t : todos) if (string(t.getAsJsonObject(),"id").equals(path.substring(6))) { found=t.getAsJsonObject(); break; }
                    if (found == null) throw new Fault(404,"Task not found");
                    if (method.equals("DELETE")) { todos.remove(found); reply = new Reply(204,null); }
                    else {
                        valid(FIELDS.containsAll(body.keySet()));
                        for (var entry : body.entrySet()) found.add(entry.getKey(),entry.getValue());
                        task(found); reply = new Reply(200,found);
                    }
            }
            save(state);
            return reply == null ? new Reply(200,state) : reply;
        } finally { lock.unlock(); }
    }
    static void handle(HttpExchange x) throws IOException {
        try (x) {
            var headers = x.getResponseHeaders();
            headers.set("Access-Control-Allow-Origin","*");
            headers.set("Access-Control-Allow-Headers","Content-Type, X-SPT-Account");
            headers.set("Access-Control-Allow-Methods","GET, PUT, POST, PATCH, DELETE, OPTIONS");
            headers.set("Cache-Control","no-store");
            Reply reply;
            try {
                String method = x.getRequestMethod(), path = x.getRequestURI().getPath().substring("/api/syllabus/".length());
                JsonObject body = null;
                if (method.equals("PUT") || method.equals("PATCH") || (method.equals("POST") && path.equals("todos"))) {
                    byte[] data=x.getRequestBody().readNBytes(1048577);
                    if (data.length>1048576) throw new Fault(413,"Payload too large");
                    try { body=object(JSON.fromJson(new String(data,StandardCharsets.UTF_8),JsonElement.class)); }
                    catch (JsonParseException e) { throw new Fault(400,"Invalid JSON"); }
                }
                reply = method.equals("OPTIONS") ? new Reply(204,null) : dispatch(method,path,body);
            } catch (Fault f) { reply = new Reply(f.status,Map.of("error",f.getMessage())); }
            catch (Exception e) { reply = new Reply(503,Map.of("error","Storage unavailable")); }
            boolean md = reply.value() instanceof String;
            headers.set("Content-Type",md?"text/markdown; charset=utf-8":"application/json");
            byte[] bytes = (md ? (String)reply.value() : JSON.toJson(reply.value())).getBytes(StandardCharsets.UTF_8);
            x.sendResponseHeaders(reply.status(),reply.status()==204?-1:bytes.length);
            if (reply.status()!=204) x.getResponseBody().write(bytes);
        }
    }
    public static void main(String[] args) throws IOException {
        seed = JSON.fromJson(Files.readString(Path.of("public/spt/seed.json")),JsonObject.class);
        var server = HttpServer.create(new InetSocketAddress("127.0.0.1",Integer.parseInt(System.getenv().getOrDefault("PORT","8080"))),64);
        server.createContext("/api/syllabus/",SyllabusServer::handle);
        server.setExecutor(new ThreadPoolExecutor(4,8,30,TimeUnit.SECONDS,new ArrayBlockingQueue<>(64),new ThreadPoolExecutor.CallerRunsPolicy()));
        server.start();
    }
}
