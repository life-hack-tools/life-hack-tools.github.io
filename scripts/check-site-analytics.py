"""Verify that every tracked static HTML page contains the analytics tags."""
from html.parser import HTMLParser
from pathlib import Path
import subprocess
import sys

WEB_BEACON = "https://static.cloudflareinsights.com/beacon.min.js"
EVENT_SCRIPT = "/assets/site-analytics.js"
# Recovery email action links contain short-lived authentication codes in their URL.
# These pages intentionally omit all analytics instead of relying on JS URL cleanup.
NO_ANALYTICS = {
    "privacy/aske/delete/index.html",
    "en/privacy/aske/delete/index.html",
    "vi/privacy/aske/delete/index.html",
    "privacy/aske/recovery/index.html",
}
RECOVERY_PAGE = "privacy/aske/recovery/index.html"


class ScriptSources(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sources = []

    def handle_starttag(self, tag, attrs):
        if tag == "script":
            self.sources.append(dict(attrs).get("src"))


files = subprocess.check_output(["git", "ls-files", "-z", "*.html"]).split(b"\0")
failures = []
counts = {"pages": 0, "redirects": 0, "sensitive_exclusions": 0}
for filename in filter(None, files):
    file = Path(filename.decode())
    text = file.read_text(encoding="utf-8")
    parser = ScriptSources()
    parser.feed(text)
    if filename.decode() in NO_ANALYTICS:
        counts["sensitive_exclusions"] += 1
        for source in (WEB_BEACON, EVENT_SCRIPT):
            if parser.sources.count(source):
                failures.append(f"{file}: sensitive deletion page must not load analytics")
        if filename.decode() == RECOVERY_PAGE:
            if any(parser.sources):
                failures.append(f"{file}: recovery page must not load external scripts")
            if "history.replaceState(null, '', window.location.pathname)" not in text:
                failures.append(f"{file}: recovery page must strip query and fragment from browser history")
        continue
    if file.parts[0] == "go":
        counts["redirects"] += 1
        # Redirects load the beacon before leaving, with an existing timeout.
        if text.count(WEB_BEACON) != 1:
            failures.append(f"{file}: expected one redirect beacon")
        continue

    counts["pages"] += 1
    for source in (WEB_BEACON, EVENT_SCRIPT):
        if parser.sources.count(source) != 1:
            failures.append(f"{file}: expected one script for {source}")

if failures:
    sys.exit("\n".join(failures))
print(f"Analytics tags verified: {counts['pages']} pages, {counts['redirects']} redirects")
