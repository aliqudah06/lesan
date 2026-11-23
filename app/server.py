#!/usr/bin/env python3
"""
Lesan - local server
Serves the app on http://localhost:8000 and saves your progress to user_progress.json
next to this file, so it survives clearing the browser.

The app also works without this server: just open index.html in your browser.

Safety: the server only listens on 127.0.0.1, only accepts JSON profile saves from the
app's own origin, rejects foreign Host headers (DNS rebinding) and never serves the
progress file or Python sources as static files.
"""
import http.server
import json
import os
import socketserver
import sys
import tempfile
import threading
import urllib.parse

PORT = 8000
HOST = "127.0.0.1"           # only reachable from this computer
PROGRESS_FILE = "user_progress.json"
MAX_BODY = 5 * 1024 * 1024    # 5 MB
ALLOWED_HOSTS = {f"localhost:{PORT}", f"127.0.0.1:{PORT}", f"[::1]:{PORT}"}
ALLOWED_ORIGINS = {f"http://{h}" for h in ALLOWED_HOSTS}
BLOCKED_SUFFIXES = (".py", ".pyc", ".tmp")
LOCK = threading.Lock()


class Handler(http.server.SimpleHTTPRequestHandler):
    timeout = 20  # seconds per connection read
    extensions_map = dict(http.server.SimpleHTTPRequestHandler.extensions_map, **{
        ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml",
        ".webmanifest": "application/manifest+json", ".png": "image/png", ".css": "text/css",
    })

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def _json(self, code, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _host_ok(self):
        return (self.headers.get("Host") or "").lower() in ALLOWED_HOSTS

    def list_directory(self, path):
        # no folder listings: only files the app asks for by name
        self.send_error(404, "not found")
        return None

    def _path(self):
        # decode %xx so "/server%2Epy" or "/user%5Fprogress.json" cannot bypass the checks below
        return urllib.parse.unquote(self.path.split("?", 1)[0].split("#", 1)[0])

    def do_GET(self):
        if not self._host_ok():
            return self._json(403, {"error": "forbidden host"})
        path = self._path()
        name = os.path.basename(path.replace("\\", "/")).lower().rstrip(". ")
        if name.startswith(PROGRESS_FILE.split(".")[0]) or name.endswith(BLOCKED_SUFFIXES):
            return self._json(404, {"error": "not found"})
        if path == "/api/status":
            return self._json(200, {"status": "online", "app": "Lesan", "version": 10})
        if path == "/api/profile":
            with LOCK:
                if os.path.exists(PROGRESS_FILE):
                    try:
                        with open(PROGRESS_FILE, "r", encoding="utf-8") as f:
                            return self._json(200, json.load(f))
                    except (OSError, ValueError) as e:
                        print(f"[server] could not read {PROGRESS_FILE}: {e}")
            return self._json(200, {})
        return super().do_GET()

    def do_HEAD(self):
        if not self._host_ok():
            return self._json(403, {"error": "forbidden host"})
        return super().do_HEAD()

    def do_POST(self):
        if not self._host_ok():
            return self._json(403, {"error": "forbidden host"})
        if self._path() != "/api/profile":
            return self._json(404, {"error": "not found"})
        origin = self.headers.get("Origin")
        if origin and origin not in ALLOWED_ORIGINS:
            return self._json(403, {"error": "forbidden origin"})
        if not (self.headers.get("Content-Type") or "").lower().startswith("application/json"):
            return self._json(415, {"error": "expected application/json"})
        try:
            length = int(self.headers.get("Content-Length", "0") or 0)
        except ValueError:
            return self._json(400, {"error": "bad length"})
        if length <= 0 or length > MAX_BODY:
            return self._json(413, {"error": "payload too large"})
        try:
            data = json.loads(self.rfile.read(length).decode("utf-8"))
            if not isinstance(data, dict):
                raise ValueError("profile must be an object")
        except (OSError, ValueError) as e:
            print(f"[server] rejected profile: {e}")
            return self._json(400, {"error": "invalid data"})
        try:
            with LOCK:
                fd, tmp = tempfile.mkstemp(prefix=".progress-", suffix=".tmp", dir=".")
                with os.fdopen(fd, "w", encoding="utf-8") as f:
                    json.dump(data, f, ensure_ascii=False, indent=1)
                os.replace(tmp, PROGRESS_FILE)
            return self._json(200, {"status": "saved"})
        except OSError as e:
            print(f"[server] could not save progress: {e}")
            try:
                os.remove(tmp)
            except Exception:
                pass
            return self._json(500, {"error": "save failed"})

    def log_message(self, fmt, *args):
        if "/api/" not in (str(args[0]) if args else ""):
            super().log_message(fmt, *args)


class Server(socketserver.ThreadingTCPServer):
    daemon_threads = True
    # On Windows SO_REUSEADDR lets two servers share a port silently, so only enable it elsewhere.
    allow_reuse_address = os.name != "nt"


def main():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    try:
        httpd = Server((HOST, PORT), Handler)
    except OSError as e:
        print(f"Could not start the server on port {PORT}: {e}")
        print("Is Lesan already running in another window? Close it and try again.")
        sys.exit(1)
    with httpd:
        print("=" * 60)
        print(" Lesan is running")
        print(f" Open in your browser:  http://localhost:{PORT}")
        print(f" Progress is saved to:  {os.path.abspath(PROGRESS_FILE)}")
        print(" Press Ctrl+C to stop.")
        print("=" * 60)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped. Your progress is saved.")


if __name__ == "__main__":
    main()
