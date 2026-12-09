// Syllabus API. Run from the repository root.
package main

import (
	"crypto/rand"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"math"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"time"
	"unicode/utf8"
)

type obj = map[string]any
type fault struct {
	status  int
	message string
}

func check(ok bool, status int, msg string) {
	if !ok {
		panic(fault{status, msg})
	}
}
func valid(ok bool) { check(ok, 400, "Invalid payload") }

var seed obj
var file string
var lock sync.RWMutex
var idPattern = regexp.MustCompile("^[A-Za-z0-9_-]{1,100}$")
var datePattern = regexp.MustCompile("^[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}$")

func env(k, def string) string {
	if v := os.Getenv(k); v != "" {
		return v
	}
	return def
}
func object(v any) obj { m, _ := v.(map[string]any); return m }
func list(v any) []any { a, _ := v.([]any); return a }
func str(v any) string { s, _ := v.(string); return s }
func task(t obj) {
	title := str(t["title"])
	date, ok := t["dueDate"].(string)
	_, boolean := t["completed"].(bool)
	valid(len(t) == 6 && idPattern.MatchString(str(t["id"])) && strings.TrimSpace(title) != "" && utf8.RuneCountInString(title) <= 500 && !strings.ContainsAny(title, "\r\n") && ok && boolean)
	valid(t["courseCode"] == "SM" || t["courseCode"] == "PRP" || t["courseCode"] == "General")
	valid(t["priority"] == "High" || t["priority"] == "Medium" || t["priority"] == "Low")
	if date != "" {
		_, err := time.Parse("2006-01-02", date)
		valid(datePattern.MatchString(date) && err == nil)
	}
}
func matches(v, s any) bool {
	switch ref := s.(type) {
	case obj:
		m := object(v)
		if len(m) != len(ref) {
			return false
		}
		for k, x := range ref {
			if !matches(m[k], x) {
				return false
			}
		}
	case []any:
		a := list(v)
		if a == nil || len(a) != len(ref) {
			return false
		}
		for i, x := range ref {
			if !matches(a[i], x) {
				return false
			}
		}
	case bool:
		_, ok := v.(bool)
		return ok
	case string:
		return str(v) == ref
	}
	return true
}
func stateValid(s obj) {
	valid(s["version"] == 1.0 && matches(s["courses"], seed["courses"]) && list(s["todos"]) != nil)
	for k := range s {
		valid(k == "version" || k == "updatedAt" || k == "courses" || k == "todos")
	}
	ids := map[string]bool{}
	for _, v := range list(s["todos"]) {
		t := object(v)
		task(t)
		id := str(t["id"])
		valid(!ids[id])
		ids[id] = true
	}
}
func must(err error) {
	if err != nil {
		panic(err)
	}
}
func save(s obj) {
	s["updatedAt"] = time.Now().UTC().Format(time.RFC3339Nano)
	dir := filepath.Dir(file)
	must(os.MkdirAll(dir, 0700))
	f, err := os.CreateTemp(dir, ".spt-*")
	must(err)
	defer os.Remove(f.Name())
	defer f.Close()
	must(json.NewEncoder(f).Encode(s))
	must(f.Sync())
	must(f.Close())
	must(os.Rename(f.Name(), file))
}
func load() obj {
	data, err := os.ReadFile(file)
	if errors.Is(err, os.ErrNotExist) {
		s := obj{}
		for k, v := range seed {
			s[k] = v
		}
		save(s)
		return s
	}
	must(err)
	var s obj
	must(json.Unmarshal(data, &s))
	return s
}
func fraction(done, total int) string {
	return fmt.Sprintf("%d / %d (%.0f%%)", done, total, math.Round(100*float64(done)/float64(total)))
}
func report(s obj) string {
	var courses, items strings.Builder
	overall, total := 0, 0
	for _, cv := range list(s["courses"]) {
		c := object(cv)
		var units strings.Builder
		done, n := 0, 0
		for _, uv := range list(c["units"]) {
			u := object(uv)
			fmt.Fprintf(&units, "\n### %s\n", u["title"])
			for _, tv := range list(u["topics"]) {
				t := object(tv)
				mark := " "
				if t["completed"] == true {
					mark = "x"
					done++
				}
				n++
				fmt.Fprintf(&units, "- [%s] %s (%s)\n", mark, t["title"], t["sourceType"])
			}
		}
		fmt.Fprintf(&courses, "\n## %s (%s)\n%s\n%s", c["name"], c["code"], fraction(done, n), units.String())
		overall += done
		total += n
	}
	for _, tv := range list(s["todos"]) {
		t := object(tv)
		if t["completed"] == false {
			date := ""
			if t["dueDate"] != "" {
				date = ", " + str(t["dueDate"])
			}
			fmt.Fprintf(&items, "- [ ] %s (%s, %s%s)\n", t["title"], t["courseCode"], t["priority"], date)
		}
	}
	return "# Syllabus Progress Tracker\n\nOverall: " + fraction(overall, total) + "\n" + courses.String() + "\n## Active action items\n" + items.String()
}
func dispatch(method, path string, b obj) (int, any) {
	lock.Lock()
	defer lock.Unlock()
	s := load()
	status := 200
	var result any
	switch {
	case method == "GET" && path == "state":
		return 200, s
	case method == "GET" && path == "export.md":
		return 200, report(s)
	case method == "PUT" && path == "state":
		stateValid(b)
		s = b
	case method == "POST" && path == "reset":
		s = obj{}
		for k, v := range seed {
			s[k] = v
		}
	case method == "POST" && path == "todos":
		valid(b != nil)
		if _, ok := b["id"]; !ok {
			var id [16]byte
			_, err := rand.Read(id[:])
			must(err)
			b["id"] = fmt.Sprintf("%x", id)
		}
		task(b)
		for _, v := range list(s["todos"]) {
			check(object(v)["id"] != b["id"], 409, "Duplicate task ID")
		}
		s["todos"] = append(list(s["todos"]), b)
		result = b
		status = 201
	case (method == "DELETE" || method == "PATCH") && strings.HasPrefix(path, "todos/"):
		a := list(s["todos"])
		idx := -1
		for i, v := range a {
			if object(v)["id"] == path[6:] {
				idx = i
				break
			}
		}
		check(idx >= 0, 404, "Task not found")
		if method == "DELETE" {
			s["todos"] = append(a[:idx], a[idx+1:]...)
			status = 204
		} else {
			valid(b != nil)
			t := object(a[idx])
			for k, v := range b {
				_, ok := t[k]
				valid(k != "id" && ok)
				t[k] = v
			}
			task(t)
			result = t
		}
	default:
		panic(fault{404, "Unknown endpoint or method"})
	}
	save(s)
	if result == nil {
		result = s
	}
	return status, result
}
func handler(w http.ResponseWriter, r *http.Request) {
	h := w.Header()
	h.Set("Access-Control-Allow-Origin", "*")
	h.Set("Access-Control-Allow-Headers", "Content-Type, X-SPT-Account")
	h.Set("Access-Control-Allow-Methods", "GET, PUT, POST, PATCH, DELETE, OPTIONS")
	h.Set("Cache-Control", "no-store")
	h.Set("Content-Type", "application/json")
	defer func() {
		if e := recover(); e != nil {
			f, ok := e.(fault)
			if !ok {
				log.Print(e)
				f = fault{503, "Storage unavailable"}
			}
			w.WriteHeader(f.status)
			json.NewEncoder(w).Encode(obj{"error": f.message})
		}
	}()
	if r.Method == "OPTIONS" {
		w.WriteHeader(204)
		return
	}
	path := strings.TrimPrefix(r.URL.Path, "/api/syllabus/")
	var b obj
	if r.Method == "PUT" || r.Method == "PATCH" || (r.Method == "POST" && path == "todos") {
		data, err := io.ReadAll(http.MaxBytesReader(w, r.Body, 1048576))
		check(err == nil, 413, "Payload too large")
		valid(json.Unmarshal(data, &b) == nil && b != nil)
	}
	status, result := dispatch(r.Method, path, b)
	if md, ok := result.(string); ok {
		h.Set("Content-Type", "text/markdown; charset=utf-8")
		io.WriteString(w, md)
		return
	}
	w.WriteHeader(status)
	if status != 204 {
		json.NewEncoder(w).Encode(result)
	}
}
func main() {
	data, err := os.ReadFile("public/spt/seed.json")
	must(err)
	must(json.Unmarshal(data, &seed))
	file = env("SPT_FILE", ".spt-data/state.json")
	mux := http.NewServeMux()
	mux.HandleFunc("/api/syllabus/", handler)
	server := http.Server{Addr: "127.0.0.1:" + env("PORT", "8080"), Handler: mux, ReadTimeout: 15 * time.Second, WriteTimeout: 20 * time.Second, IdleTimeout: 60 * time.Second}
	log.Fatal(server.ListenAndServe())
}
