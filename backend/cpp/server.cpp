// C++20, cpp-httplib and nlohmann/json. Run from the repository root on POSIX.
#include <httplib.h>
#include <nlohmann/json.hpp>
#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstdlib>
#include <filesystem>
#include <fstream>
#include <iomanip>
#include <mutex>
#include <random>
#include <regex>
#include <set>
#include <shared_mutex>
#include <sstream>
#include <unistd.h>

using json = nlohmann::json;
namespace fs = std::filesystem;
using namespace std::chrono;
struct Fault { int status; std::string message; };
void valid(bool ok) { if (!ok) throw Fault{400,"Invalid payload"}; }
std::string env(const char* key, const char* fallback) {
    const char* value = std::getenv(key);
    return value ? value : fallback;
}
const fs::path file = fs::absolute(env("SPT_FILE",".spt-data/state.json"));
std::shared_mutex state_mutex;
json seed;

bool matches(const json& value, const json& ref) {
    if (ref.type() != value.type()) return false;
    if (ref.is_boolean()) return true;
    if (ref.is_array() || ref.is_object()) {
        if (value.size() != ref.size()) return false;
        if (ref.is_array()) {
            for (size_t i=0;i<ref.size();++i) if (!matches(value[i],ref[i])) return false;
        } else {
            for (auto& [k,v] : ref.items()) if (!value.contains(k) || !matches(value[k],v)) return false;
        }
        return true;
    }
    return value == ref;
}
void task(const json& t) {
    static const std::regex id("[A-Za-z0-9_-]{1,100}"), date("[1-9][0-9]{3}-[0-9]{2}-[0-9]{2}");
    valid(t.is_object() && t.size()==6);
    for (auto k : {"id","title","courseCode","priority","dueDate"}) valid(t.contains(k) && t[k].is_string());
    valid(t.contains("completed") && t["completed"].is_boolean() && std::regex_match(t["id"].get<std::string>(),id));
    auto title=t["title"].get<std::string>(), due=t["dueDate"].get<std::string>();
    auto length=std::count_if(title.begin(),title.end(),[](unsigned char c){return (c&0xc0)!=0x80;});
    valid(title.find_first_not_of(" \t\r\n\v\f")!=std::string::npos && length<=500 && title.find_first_of("\r\n")==std::string::npos);
    valid(t["courseCode"]=="SM" || t["courseCode"]=="PRP" || t["courseCode"]=="General");
    valid(t["priority"]=="Medium" || t["priority"]=="High" || t["priority"]=="Low");
    if (!due.empty()) {
        valid(std::regex_match(due,date));
        valid((year(std::stoi(due.substr(0,4)))/std::stoi(due.substr(5,2))/std::stoi(due.substr(8,2))).ok());
    }
}
void validate(const json& s) {
    valid(s.is_object() && s.contains("version") && s["version"]==1 && s.contains("courses") && matches(s["courses"],seed["courses"]));
    valid(s.contains("todos") && s["todos"].is_array());
    for(auto& [k,v]:s.items()) valid(k=="version" || k=="updatedAt" || k=="courses" || k=="todos");
    std::set<std::string> ids;
    for (auto& t:s["todos"]) { task(t); valid(ids.insert(t["id"].get<std::string>()).second); }
}
std::string new_id() {
    std::random_device entropy;
    std::ostringstream out;
    for(int i=0;i<4;++i) out<<std::hex<<std::setw(8)<<std::setfill('0')<<entropy();
    return out.str();
}
void save(json& s) {
    auto now=system_clock::to_time_t(system_clock::now());
    std::tm utc{}; gmtime_r(&now,&utc);
    std::ostringstream stamp; stamp<<std::put_time(&utc,"%FT%TZ");
    s["updatedAt"]=stamp.str();
    fs::create_directories(file.parent_path());
    auto tmp=file.string()+"."+new_id();
    try {
        std::ofstream out; out.exceptions(std::ios::badbit|std::ios::failbit);
        out.open(tmp); out<<s.dump(); out.close();
        fs::rename(tmp,file);
    } catch (...) { fs::remove(tmp); throw; }
}
std::string fraction(int done,int n) {
    return std::to_string(done)+" / "+std::to_string(n)+" ("+std::to_string(std::lround(100.0*done/n))+"%)";
}
const std::string& str(const json& v) { return v.get_ref<const std::string&>(); }
std::string report(const json& s) {
    std::ostringstream courses; int overall=0,total=0;
    for(auto& c:s["courses"]) {
        std::ostringstream units; int done=0,n=0;
        for(auto& u:c["units"]) {
            units<<"\n### "<<str(u["title"])<<"\n";
            for(auto& t:u["topics"]) {
                bool checked=t["completed"]; done+=checked; ++n;
                units<<"- ["<<(checked?'x':' ')<<"] "<<str(t["title"])<<" ("<<str(t["sourceType"])<<")\n";
            }
        }
        courses<<"\n## "<<str(c["name"])<<" ("<<str(c["code"])<<")\n"<<fraction(done,n)<<"\n"<<units.str();
        overall+=done; total+=n;
    }
    courses<<"\n## Active action items\n";
    for(auto& t:s["todos"]) if(!t["completed"].get<bool>())
        courses<<"- [ ] "<<str(t["title"])<<" ("<<str(t["courseCode"])<<", "<<str(t["priority"])
               <<(t["dueDate"]==""?"":", "+str(t["dueDate"]))<<")\n";
    return "# Syllabus Progress Tracker\n\nOverall: "+fraction(overall,total)+"\n"+courses.str();
}
void handle(const httplib::Request& req,httplib::Response& res) {
    try {
        const auto path=req.path.substr(std::string("/api/syllabus/").size());
        const auto& method=req.method;
        if(method=="OPTIONS") { res.status=204; return; }
        json b;
        if(method=="PUT" || method=="PATCH" || (method=="POST" && path=="todos")) {
            b=json::parse(req.body,nullptr,false); valid(b.is_object());
        }
        std::unique_lock lock(state_mutex);
        json s;
        if(fs::exists(file)) { std::ifstream in(file); in>>s; }
        else { s=seed; save(s); }
        auto& todos=s["todos"]; json result;
        res.status=200;
        if(method=="GET" && path=="export.md") {res.set_content(report(s),"text/markdown; charset=utf-8");return;}
        if(method=="GET" && path=="state") { res.set_content(s.dump(),"application/json");return; }
        if(method=="PUT" && path=="state") { validate(b); s=std::move(b); }
        else if(method=="POST" && path=="reset") s=seed;
        else if(method=="POST" && path=="todos") {
            if(!b.contains("id")) b["id"]=new_id();
            task(b);
            for(auto& t:todos) if(t["id"]==b["id"]) throw Fault{409,"Duplicate task ID"};
            todos.push_back(b); result=b; res.status=201;
        } else if((method=="DELETE" || method=="PATCH") && path.starts_with("todos/")) {
            auto it=std::find_if(todos.begin(),todos.end(),[&](const json& t){return t["id"]==path.substr(6);});
            if(it==todos.end()) throw Fault{404,"Task not found"};
            if(method=="DELETE") { todos.erase(it);res.status=204; }
            else {
                for(auto& [k,v]:b.items()) { valid(k!="id" && it->contains(k)); (*it)[k]=v; }
                task(*it);result=*it;
            }
        } else throw Fault{404,"Unknown endpoint or method"};
        save(s);
        if(res.status!=204) res.set_content((result.is_null()?s:result).dump(),"application/json");
    } catch(const Fault& e) {
        res.status=e.status; res.set_content(json{{"error",e.message}}.dump(),"application/json");
    } catch(const std::exception&) {
        res.status=503; res.set_content(R"({"error":"Storage unavailable"})","application/json");
    }
}
int main() {
    std::ifstream input("public/spt/seed.json"); input>>seed;
    httplib::Server server;
    server.set_payload_max_length(1048576);
    server.set_default_headers({{"Access-Control-Allow-Origin","*"},{"Cache-Control","no-store"},
        {"Access-Control-Allow-Headers","Content-Type, X-SPT-Account"},{"Access-Control-Allow-Methods","GET, PUT, POST, PATCH, DELETE, OPTIONS"}});
    const char* route=R"(/api/syllabus/.*)";
    server.Get(route,handle);server.Put(route,handle);server.Post(route,handle);server.Patch(route,handle);
    server.Delete(route,handle);server.Options(route,handle);
    return server.listen("127.0.0.1",std::stoi(env("PORT","8080"))) ? 0 : 1;
}
