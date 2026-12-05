"""Verify that every tracked static HTML page contains the analytics tags."""
from html.parser import HTMLParser
from pathlib import Path
import subprocess
import sys

WEB_BEACON = "https://static.cloudflareinsights.com/beacon.min.js"
EVENT_SCRIPT = "/assets/site-analytics.js"


class ScriptSources(HTMLParser):
    def __init__(self):
        super().__init__()
        self.sources = []

    def handle_starttag(self, tag, attrs):
        if tag == "script":
            self.sources.append(dict(attrs).get("src"))


files = subprocess.check_output(["git", "ls-files", "-z", "*.html"]).split(b"\0")
failures = []
counts = {"pages": 0, "redirects": 0}
for filename in filter(None, files):
    file = Path(filename.decode())
    text = file.read_text(encoding="utf-8")
    parser = ScriptSources()
    parser.feed(text)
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
