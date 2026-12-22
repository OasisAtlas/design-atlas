"""Offline consistency check. Run after build_site.py."""

import hashlib
import json
import re

from build_site import ROLES, ROOT, TARGET, contrast, read_colors, scene_for


def js_payload(file, name):
    text = (ROOT / "docs" / file).read_text(encoding="utf8").strip()
    prefix = f"window.{name}="
    assert text.startswith(prefix) and text.endswith(";")
    return json.loads(text[len(prefix) : -1])


def verify():
    manifest = json.loads((ROOT / "sources.json").read_text(encoding="utf8"))["brands"]
    rows = json.loads((ROOT / "docs/data.json").read_text(encoding="utf8"))
    meta = js_payload("atlas-data.js", "ATLAS")
    docs = js_payload("markdown.js", "ATLAS_MD")
    skill = (ROOT / "SKILL.md").read_text(encoding="utf8")
    routes = {
        scene: set(re.findall(r"`([^`]+)`", ids))
        for scene, ids in re.findall(
            r"(?m)^\*\*(工具软件|内容展示|生活消费)\*\*(.*)$", skill
        )
    }
    assert sum(map(len, routes.values())) == len(rows)
    assert set(docs) == set(manifest) == {item["id"] for item in rows}
    assert len(rows) == len(manifest) == len(meta) > 0
    assert read_colors("  ink: '#123'\n- **Paper** (`#fff`)\n| sky | `#ABCDEF` |") == {
        "ink": "#112233",
        "Paper": "#ffffff",
        "sky": "#abcdef",
    }
    ratios = []
    private = "data-private" in (ROOT / "docs/index.html").read_text(encoding="utf8")
    for item, light in zip(rows, meta):
        key = item["id"]
        source = (ROOT / "brands" / key / "DESIGN.md").read_bytes()
        assert hashlib.sha256(source).hexdigest() == manifest[key]["sha256"], key
        assert docs[key].encode() == source == item["markdown"].encode(), key
        if not private:
            assert (
                b"getdesign.md/license" not in source and b"analyzedBy:" not in source
            ), key
        assert item == dict(**light, markdown=docs[key]), key
        assert (
            item["scene"] == scene_for(manifest[key]) and key in routes[item["scene"]]
        ), key
        assert item["name"] and item["summary"] and item["font"] in docs[key], key
        assert item["theme"] in ("light", "dark")
        assert item["radius"] in docs[key] and item["buttonRadius"] in docs[key], key
        p = item["palette"]
        assert set(p) == set(ROLES)
        for color in [*p.values(), *item["blocks"], item["buttonBg"], item["onAccent"]]:
            assert re.fullmatch(r"#[\da-f]{6}", color) and color in docs[key].lower(), (
                key,
                color,
            )
        pairs = [(p[fg], p[bg]) for fg in ("text", "muted") for bg in ("bg", "surface")]
        pairs.append((item["onAccent"], item["buttonBg"]))
        for fg, bg in pairs:
            assert contrast(fg, bg) >= TARGET, (key, fg, bg)
            ratios.append(contrast(fg, bg))
    print(
        f"{len(rows)} sources, Skill routes and transports OK · {len(ratios)} contrast pairs · min {min(ratios):.4f}:1"
    )


if __name__ == "__main__":
    verify()
