#!/usr/bin/env python3
"""
LeseTheorie Deutsch - Localhost Backend Server with Persistent Disk Storage
Runs on http://localhost:8000
Automatically saves and restores user progress, completed quizzes, and custom passages
directly to real JSON files on your hard drive (user_progress.json and passages_data.json).
"""

import http.server
import socketserver
import json
import os
import sys

PORT = 8000
PROGRESS_FILE = "user_progress.json"
PASSAGES_FILE = "passages_data.json"
MODULES_FILE = "custom_module_data.json"
CORPUS_FILE = "passages_corpus.json"
HTML_FILE = "german_reading_theory.html"

class LeseTheorieHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Allow CORS for local development
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200)
        self.end_headers()

    def do_GET(self):
        # Root redirects or serves the main learning app
        if self.path in ("/", "/index.html"):
            if os.path.exists(HTML_FILE):
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.end_headers()
                with open(HTML_FILE, "rb") as f:
                    self.wfile.write(f.read())
                return

        # API: Status
        if self.path == "/api/status":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            status = {
                "status": "online",
                "app": "LeseTheorie Deutsch",
                "disk_storage": True,
                "progress_file": PROGRESS_FILE,
                "passages_file": PASSAGES_FILE
            }
            self.wfile.write(json.dumps(status).encode("utf-8"))
            return

        # API: Get Profile Progress from Hard Drive
        if self.path == "/api/profile":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            if os.path.exists(PROGRESS_FILE):
                try:
                    with open(PROGRESS_FILE, "r", encoding="utf-8") as f:
                        data = json.load(f)
                    self.wfile.write(json.dumps(data).encode("utf-8"))
                    return
                except Exception as e:
                    print(f"[Server] Error reading {PROGRESS_FILE}: {e}")
            self.wfile.write(b"{}")
            return

        # API: Get Custom Module Data (Vocab, Grammar, Writing, Audio) from Hard Drive
        if self.path == "/api/module_data":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            if os.path.exists(MODULES_FILE):
                try:
                    with open(MODULES_FILE, "r", encoding="utf-8") as f:
                        self.wfile.write(f.read().encode("utf-8"))
                    return
                except Exception as e:
                    print(f"[Server] Error reading {MODULES_FILE}: {e}")
            self.wfile.write(b"{}")
            return

        # API: Get Custom Passages from Hard Drive
        if self.path == "/api/passages":
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            target_file = PASSAGES_FILE if os.path.exists(PASSAGES_FILE) else CORPUS_FILE
            if os.path.exists(target_file):
                try:
                    with open(target_file, "r", encoding="utf-8") as f:
                        data = json.load(f)
                    self.wfile.write(json.dumps(data).encode("utf-8"))
                    return
                except Exception as e:
                    print(f"[Server] Error reading {target_file}: {e}")
            self.wfile.write(b"[]")
            return

        # Fallback to standard static file serving
        return super().do_GET()

    def do_POST(self):
        content_length = int(self.headers.get("Content-Length", 0))
        post_data = self.rfile.read(content_length)

        # API: Save Profile Progress to Hard Drive
        if self.path == "/api/profile":
            try:
                parsed = json.loads(post_data.decode("utf-8"))
                # Atomic file write to disk
                temp_file = PROGRESS_FILE + ".tmp"
                with open(temp_file, "w", encoding="utf-8") as f:
                    json.dump(parsed, f, ensure_ascii=False, indent=2)
                os.replace(temp_file, PROGRESS_FILE)

                print(f"[Server] Auto-saved user progress to disk ({PROGRESS_FILE}). Quizzes: {len(parsed.get('completedQuizzes', []))}, Points: {parsed.get('points', 0)} KP")
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"status":"saved","storage":"disk"}')
                return
            except Exception as e:
                print(f"[Server] Failed to save {PROGRESS_FILE}: {e}")
                self.send_response(500)
                self.end_headers()
                return

        # API: Save Custom Module Data to Hard Drive
        if self.path == "/api/module_data":
            try:
                parsed = json.loads(post_data.decode("utf-8"))
                temp_file = MODULES_FILE + ".tmp"
                with open(temp_file, "w", encoding="utf-8") as f:
                    json.dump(parsed, f, ensure_ascii=False, indent=2)
                os.replace(temp_file, MODULES_FILE)

                print(f"[Server] Auto-saved custom module data to disk ({MODULES_FILE})")
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b"{\"status\":\"saved\",\"storage\":\"disk\"}")
                return
            except Exception as e:
                print(f"[Server] Failed to save {MODULES_FILE}: {e}")
                self.send_response(500)
                self.end_headers()
                return

        # API: Save Custom Passages to Hard Drive
        if self.path == "/api/passages":
            try:
                parsed = json.loads(post_data.decode("utf-8"))
                temp_file = PASSAGES_FILE + ".tmp"
                with open(temp_file, "w", encoding="utf-8") as f:
                    json.dump(parsed, f, ensure_ascii=False, indent=2)
                os.replace(temp_file, PASSAGES_FILE)

                print(f"[Server] Auto-saved {len(parsed)} custom passages to disk ({PASSAGES_FILE})")
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"status":"saved","storage":"disk"}')
                return
            except Exception as e:
                print(f"[Server] Failed to save {PASSAGES_FILE}: {e}")
                self.send_response(500)
                self.end_headers()
                return

        self.send_response(404)
        self.end_headers()

def main():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), LeseTheorieHandler) as httpd:
        print("==================================================================")
        print("🚀 LeseTheorie Deutsch - Localhost Server gestartet!")
        print(f"👉 Öffne im Browser: http://localhost:{PORT}")
        print("💾 Alle Fortschritte werden direkt auf deiner Festplatte gespeichert:")
        print(f"   - Fortschritt & Quizzes: ./{PROGRESS_FILE}")
        print(f"   - Eigene Texte & Bibliothek: ./{PASSAGES_FILE}")
        print("==================================================================")
        print("Drücke [Strg + C] zum Beenden.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer gestoppt. Alle Daten sind sicher auf der Festplatte gespeichert.")

if __name__ == "__main__":
    main()
