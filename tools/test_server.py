"""Local server safety checks (dev only). Usage: python tools/test_server.py
Starts app/server.py's handler on a free port in a temp folder and asserts the protections:
foreign Host -> 403, foreign Origin on POST -> 403, wrong content type -> 415, oversize body -> 413,
the progress file and Python sources are never served (also with %-encoded names), directories are not listed,
and a valid save round-trips. Standard library only.
"""
import http.client, json, os, shutil, sys, tempfile, threading
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "app"))
import server  # noqa: E402

work = tempfile.mkdtemp()
os.chdir(work)
os.mkdir("js")
open("index.html", "w").write("<h1>ok</h1>")
open("js/a.js", "w").write("1")
open("server.py", "w").write("secret source")
open(server.PROGRESS_FILE, "w").write('{"name": "private"}')

httpd = server.Server((server.HOST, 0), server.Handler)
port = httpd.server_address[1]
server.ALLOWED_HOSTS = {f"localhost:{port}", f"127.0.0.1:{port}", f"[::1]:{port}"}
server.ALLOWED_ORIGINS = {f"http://{h}" for h in server.ALLOWED_HOSTS}
threading.Thread(target=httpd.serve_forever, daemon=True).start()

failures = []
def call(method, path, host=None, headers=None, body=None):
    c = http.client.HTTPConnection("127.0.0.1", port, timeout=5)
    h = {"Host": host or f"localhost:{port}"}
    h.update(headers or {})
    c.putrequest(method, path, skip_host=True)
    for k, v in h.items():
        c.putheader(k, v)
    if body is not None:
        c.putheader("Content-Length", str(len(body)))
    c.endheaders(body)
    r = c.getresponse(); data = r.read(); c.close()
    return r.status, data

def expect(name, got, want):
    ok = got == want
    print(("  ok   " if ok else "  FAIL ") + f"{name}: {got}" + ("" if ok else f" (want {want})"))
    if not ok:
        failures.append(name)

JSON = {"Content-Type": "application/json"}
expect("status endpoint", call("GET", "/api/status")[0], 200)
expect("static file", call("GET", "/index.html")[0], 200)
expect("foreign Host (DNS rebinding)", call("GET", "/api/status", host="evil.example")[0], 403)
expect("foreign Host on POST", call("POST", "/api/profile", host="evil.example", headers=JSON, body=b"{}")[0], 403)
for p in ("/user_progress.json", "/user%5Fprogress.json", "/USER_PROGRESS.JSON", "/user_progress.json.", "/server.py", "/server%2Epy", "/js/../server.py"):
    expect("blocked " + p, call("GET", p)[0], 404)
expect("no directory listing", call("GET", "/js/")[0], 404)
expect("foreign Origin on POST", call("POST", "/api/profile", headers={**JSON, "Origin": "https://evil.example"}, body=b"{}")[0], 403)
expect("wrong content type", call("POST", "/api/profile", headers={"Content-Type": "text/plain"}, body=b"{}")[0], 415)
expect("body is not an object", call("POST", "/api/profile", headers=JSON, body=b"[1]")[0], 400)
expect("broken JSON", call("POST", "/api/profile", headers=JSON, body=b"{nope")[0], 400)
big = server.MAX_BODY + 1
c = http.client.HTTPConnection("127.0.0.1", port, timeout=5)
c.putrequest("POST", "/api/profile", skip_host=True); c.putheader("Host", f"localhost:{port}"); c.putheader("Content-Type", "application/json"); c.putheader("Content-Length", str(big)); c.endheaders()
expect("oversize body", c.getresponse().status, 413); c.close()
expect("POST to other path", call("POST", "/api/other", headers=JSON, body=b"{}")[0], 404)
expect("valid save", call("POST", "/api/profile", headers={**JSON, "Origin": f"http://localhost:{port}"}, body=json.dumps({"v": 10, "name": "x"}).encode())[0], 200)
st, data = call("GET", "/api/profile")
expect("save round-trips", (st, json.loads(data).get("name")), (200, "x"))
expect("no temp files left", [f for f in os.listdir(".") if f.startswith(".progress-")], [])

httpd.shutdown()
os.chdir(os.path.expanduser("~")); shutil.rmtree(work, ignore_errors=True)
print("all checks passed" if not failures else f"{len(failures)} failure(s): {failures}")
sys.exit(1 if failures else 0)
