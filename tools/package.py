"""Build the release (dev only). Usage:
    python tools/package.py [--version "1.0 RC1"] [--report-url URL] [--analytics-token TOKEN]

Writes (never into app/):
  dist/site/                  static site for Cloudflare Pages: the app without server files, plus _headers
  dist/lesan_<version>.zip    local package: the app with server.py and the start scripts
Both get a service-worker cache name derived from the content hash, so a changed file always refreshes the cache.
The zip never contains tools/, docs/, review/, packs/, user_progress.json, PDFs or other zips.
Standard library only.
"""
import argparse, hashlib, os, re, shutil, sys, zipfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
APP = os.path.join(ROOT, "app")
DIST = os.path.join(ROOT, "dist")
SERVER_FILES = {"server.py", "start_windows.bat", "start_mac_linux.sh", "README.md"}
NEVER = re.compile(r"(user_progress\.json|\.pdf$|\.zip$|\.map$|\.bak$|^\.)", re.I)


def read(p):
    with open(p, encoding="utf-8") as f:
        return f.read()


def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8", newline="\n") as f:
        f.write(s)


def app_files():
    out = []
    for base, dirs, files in os.walk(APP):
        dirs[:] = [d for d in dirs if not d.startswith(".") and d != "__pycache__"]
        for n in files:
            rel = os.path.relpath(os.path.join(base, n), APP).replace("\\", "/")
            if not NEVER.search(n):
                out.append(rel)
    return sorted(out)


def stamp(files_dir, version, report_url, token):
    """Config values and the content-hashed cache name, written into a copy only."""
    cfg = os.path.join(files_dir, "js", "config.js")
    s = read(cfg)
    for key, val in (("version", version), ("reportUrl", report_url), ("analyticsToken", token)):
        if val is not None:
            s, n = re.subn(r'(\b%s:\s*)"[^"]*"' % key, lambda m: m.group(1) + '"' + val.replace("\\", "\\\\").replace('"', '\\"') + '"', s)
            if n != 1:
                sys.exit("config.js: could not set " + key)
    write(cfg, s)
    sw = os.path.join(files_dir, "sw.js")
    swt = read(sw)
    assets = [a for a in re.findall(r'"([^"]+)"', swt.split("const ASSETS", 1)[1].split("];", 1)[0]) if a != "./"]
    h = hashlib.sha1()
    for a in sorted(assets):
        p = os.path.join(files_dir, a)
        if not os.path.exists(p):
            sys.exit("sw.js lists a missing file: " + a)
        h.update(a.encode()); h.update(open(p, "rb").read())
    slug = re.sub(r"[^a-z0-9.]+", "-", version.lower()).strip("-")
    swt, n = re.subn(r'const CACHE = "[^"]*";', 'const CACHE = "lesan-%s-%s";' % (slug, h.hexdigest()[:8]), swt)
    if n != 1:
        sys.exit("sw.js: CACHE line not found")
    write(sw, swt)
    return "lesan-%s-%s" % (slug, h.hexdigest()[:8])


def headers():
    csp = re.search(r'http-equiv="Content-Security-Policy" content="([^"]+)"', read(os.path.join(APP, "index.html"))).group(1)
    return ("/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  Permissions-Policy: microphone=(self), camera=(), geolocation=()\n"
            "  Content-Security-Policy: %s; frame-ancestors 'none'\n/index.html\n  Cache-Control: no-cache\n/sw.js\n  Cache-Control: no-cache\n/js/config.js\n  Cache-Control: no-cache\n" % csp)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--version")
    ap.add_argument("--report-url")
    ap.add_argument("--analytics-token")
    a = ap.parse_args()
    version = a.version or re.search(r'version:\s*"([^"]*)"', read(os.path.join(APP, "js", "config.js"))).group(1)
    shutil.rmtree(DIST, ignore_errors=True)
    files = app_files()
    site, pkg = os.path.join(DIST, "site"), os.path.join(DIST, "_zip", "lesan")
    for dest, keep_server in ((site, False), (pkg, True)):
        for rel in files:
            if not keep_server and os.path.basename(rel) in SERVER_FILES and "/" not in rel:
                continue
            os.makedirs(os.path.dirname(os.path.join(dest, rel)), exist_ok=True)
            shutil.copyfile(os.path.join(APP, rel), os.path.join(dest, rel))
    cache = stamp(site, version, a.report_url, a.analytics_token)
    stamp(pkg, version, a.report_url, a.analytics_token)
    write(os.path.join(site, "_headers"), headers())
    slug = re.sub(r"[^a-z0-9.]+", "_", version.lower()).strip("_")
    zpath = os.path.join(DIST, "lesan_%s.zip" % slug)
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as z:
        for base, _, names in os.walk(os.path.join(DIST, "_zip")):
            for n in sorted(names):
                full = os.path.join(base, n)
                z.write(full, os.path.relpath(full, os.path.join(DIST, "_zip")).replace("\\", "/"))
    shutil.rmtree(os.path.join(DIST, "_zip"))
    n_site = sum(len(f) for _, _, f in os.walk(site))
    print("version      ", version)
    print("cache name   ", cache)
    print("site         %s (%d files)" % (os.path.relpath(site, ROOT), n_site))
    print("zip          %s (%.2f MB)" % (os.path.relpath(zpath, ROOT), os.path.getsize(zpath) / 1048576))


if __name__ == "__main__":
    main()
