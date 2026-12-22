#!/usr/bin/env python3
"""Read one pinned design reference for a user's project. No cache or bulk mode."""

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path
from urllib.request import HTTPRedirectHandler, Request, build_opener

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = json.loads((ROOT / "sources.json").read_text(encoding="utf8"))
MAX_SIZE = 1024 * 1024


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def upstream_url(key, *, raw=False):
    if key not in MANIFEST["remote"] or not re.fullmatch(r"[a-z0-9.-]+", key):
        raise ValueError("Unknown remote brand ID")
    commit = MANIFEST["commit"]
    if not re.fullmatch(r"[a-f0-9]{40}", commit):
        raise ValueError("Expected a pinned upstream commit")
    prefix = (
        "https://raw.githubusercontent.com/VoltAgent/awesome-design-md"
        if raw
        else "https://github.com/VoltAgent/awesome-design-md/blob"
    )
    return f"{prefix}/{commit}/design-md/{key}/DESIGN.md"


def read_one(key):
    if key in MANIFEST["brands"]:
        meta = MANIFEST["brands"][key]
        content = (ROOT / "brands" / key / "DESIGN.md").read_bytes()
    else:
        url = upstream_url(key, raw=True)
        meta = MANIFEST["remote"][key]
        request = Request(
            url, headers={"User-Agent": "Design-Atlas/1 (single reference)"}
        )
        with build_opener(NoRedirect).open(request, timeout=20) as response:
            if response.status != 200:
                raise ValueError("Unexpected HTTP status")
            content = response.read(MAX_SIZE + 1)
    if (
        not content
        or len(content) > MAX_SIZE
        or hashlib.sha256(content).hexdigest() != meta["sha256"]
    ):
        raise ValueError("Missing or changed document. No content returned.")
    return content


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("id", help="Single exact brand ID from SKILL.md")
    brand = parser.parse_args().id
    try:
        sys.stdout.buffer.write(read_one(brand))
    except (OSError, ValueError) as exc:
        sys.exit(f"Cannot read {brand!r}: {exc}. Ask the user for this DESIGN.md.")
