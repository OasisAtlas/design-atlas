"""Offline checks for the gallery, measurements and the two Skill routes."""

import hashlib
import json
import re
from datetime import datetime
from unittest.mock import MagicMock, patch

import read_brand
from build_site import ROLES, ROOT, TARGET, contrast, read_colors, scene_for


def js_payload(file, name):
    text = (ROOT / "docs" / file).read_text(encoding="utf8").strip()
    prefix = f"window.{name}="
    assert text.startswith(prefix) and text.endswith(";")
    return json.loads(text[len(prefix) : -1])


def check_single_read():
    """A local ID never opens a socket. A remote ID may make exactly one pinned request."""
    with patch.object(read_brand, "build_opener") as build:
        assert read_brand.read_one("stripe").startswith(b"---")
        for invalid in ("../arc", "arc,ghost", "all", "https://other.example"):
            try:
                read_brand.read_one(invalid)
            except ValueError:
                continue
            raise AssertionError(invalid)
        build.assert_not_called()
        fixture = b"verification fixture"
        resp = MagicMock(status=200)
        resp.read.return_value = fixture
        send = build.return_value.open
        send.return_value.__enter__.return_value = resp
        try:
            read_brand.read_one("arc")
        except ValueError as exc:
            assert "changed" in str(exc)
        else:
            raise AssertionError("Modified document was accepted")
        send.assert_called_once()
        assert send.call_args.args[0].full_url == read_brand.upstream_url(
            "arc", raw=True
        )
        send.reset_mock()
        with patch.dict(
            read_brand.MANIFEST["remote"]["arc"],
            sha256=hashlib.sha256(fixture).hexdigest(),
        ):
            assert read_brand.read_one("arc") == fixture
        send.assert_called_once()


def check_guides(rows, remote):
    full = js_payload("specs.js", "ATLAS_SPECS")
    details = json.loads((ROOT / "css-details.json").read_text(encoding="utf8"))
    assert set(details) == set(remote)
    assert set(full) == {row["id"] for row in rows}
    assert len({b["example"][2] for b in rows}) == len(rows)
    assert len({b["example"][0] for b in rows}) == 25
    assert len({b["cover"][1] for b in rows}) == len(rows)
    for row in rows:
        key = row["id"]
        s = full[key]
        kind, tip, refs = row["cover"]
        assert kind and tip and refs and len(set(refs)) == len(refs), key
        assert all(0 <= i < len(s["components"]) for i in refs), key
        assert row["counts"] == [len(s[p]) for p in ("types", "colors", "components")]
        assert (
            len(s["types"]) >= 3
            and len(s["components"]) >= 5
            and len(row["example"][4]) == 3
        )
        assert all(s[k] for k in ("colors", "radius", "space", "layout"))
        assert all(
            t[0] and t[1] and t[2].endswith("px") and float(t[2][:-2]) > 0 and t[3]
            for t in s["types"]
        ), key
        assert all(name and a for name, a in s["components"]), key
        assert all(re.fullmatch(r"#[\da-f]{6}", v) for v in s["colors"].values()), key
        path = ROOT / "supplements" / f"{key}.json"
        extra = json.loads(path.read_text(encoding="utf8")) if path.is_file() else {}
        primary = s["components"]
        if "button" in extra:
            button = extra["button"]
            assert primary[-1] == ["page-button", button]
            assert contrast(button["backgroundColor"], button["textColor"]) >= 4.5, key
            primary = primary[:-1]
        if "heading" in extra:
            head = extra["heading"]
            assert [
                "page-title",
                head["fontFamily"],
                head["fontSize"],
                head["fontWeight"],
                "",
                head["letterSpacing"],
                "",
            ] in s["types"], key
        if key in remote:
            record = details[key]
            assert record["url"] == row["sample"]["url"]
            assert (
                record["time"] == s["sampled"]
                and datetime.fromisoformat(record["time"]).tzinfo
            )
            assert set(record) == {"url", "mode", "browser", "time", "elements"}
            assert len(record["elements"]) == s["elements"]
            assert "markdown" not in s and "breakpoints" not in s
            assert all(a["selector"] in record["elements"] for _, a in primary)
            evidence = (
                json.dumps(record["elements"])
                + json.dumps(row["palette"])
                + row["onAccent"]
                + row["buttonBg"]
            )
            assert all(
                v in evidence
                for field in ("space", "radius")
                for v in s[field].values()
            ), key
        else:
            evidence = row["markdown"].lower()
            assert all(len(item) == 3 for item in s["breakpoints"])
        assert all(v in evidence for v in s["colors"].values()), key
    print(
        len(full),
        "guides ·",
        sum(len(s["components"]) for s in full.values()),
        "component/state samples ·",
        sum(len(s.get("breakpoints", [])) for s in full.values()),
        "breakpoint rows",
    )


def verify():
    manifest = read_brand.MANIFEST
    local, remote = manifest["brands"], manifest["remote"]
    samples = json.loads((ROOT / "measurements.json").read_text(encoding="utf8"))[
        "measurements"
    ]
    rows = json.loads((ROOT / "docs/data.json").read_text(encoding="utf8"))
    meta = js_payload("atlas-data.js", "ATLAS")
    docs = js_payload("markdown.js", "ATLAS_MD")
    skill = (ROOT / "SKILL.md").read_text(encoding="utf8")
    local_text, remote_text = skill.split("### 上游 · ")
    assert manifest["commit"] in skill
    assert len(rows) == len(meta) == 134 and len(local) == 84 and len(remote) == 50
    assert (
        set(local)
        == set(docs)
        == {f.parent.name for f in (ROOT / "brands").glob("*/DESIGN.md")}
    )
    assert set(samples) == set(remote)
    assert {r["id"] for r in rows} == set(local) | set(remote)
    for text, group in ((local_text, local), (remote_text, remote)):
        routes = {
            scene: re.findall(r"`([^`]+)`", ids)
            for scene, ids in re.findall(
                r"(?m)^\*\*(工具软件|内容展示|生活消费)\*\*(.*)$", text
            )
        }
        assert sum(map(len, routes.values())) == len(group)
        assert all(k in routes[scene_for(v)] for k, v in group.items())
    assert read_colors("  ink: '#123'\n- **Paper** (`#fff`)\n| sky | `#ABCDEF` |") == {
        "ink": "#112233",
        "Paper": "#ffffff",
        "sky": "#abcdef",
    }
    ratios = []
    for row, light in zip(rows, meta):
        key = row["id"]
        assert row["name"] and row["summary"] and row["theme"] in ("light", "dark")
        assert row["scene"] == scene_for((local if key in local else remote)[key])
        assert set(row["palette"]) == set(ROLES)
        values = [
            *row["palette"].values(),
            *row["blocks"],
            row["buttonBg"],
            row["onAccent"],
        ]
        assert all(re.fullmatch(r"#[\da-f]{6}", v) for v in values)
        if key in local:
            assert row["source"] == "bundled" and "upstream" not in row
            source = (ROOT / "brands" / key / "DESIGN.md").read_bytes()
            assert hashlib.sha256(source).hexdigest() == local[key]["sha256"], key
            assert docs[key].encode() == source == row["markdown"].encode(), key
            assert (
                b"getdesign.md/license" not in source and b"analyzedBy:" not in source
            ), key
            assert row == dict(**light, markdown=docs[key]), key
            assert (
                row["font"] in docs[key]
                and row["radius"] in docs[key]
                and row["buttonRadius"] in docs[key]
            )
            assert all(v in docs[key].lower() for v in values), key
        else:
            assert (
                row == light and row["source"] == "measured" and "markdown" not in row
            ), key
            assert row["upstream"] == read_brand.upstream_url(key)
            ref = samples[key]
            assert row["sample"] == {
                k: ref[k] for k in ("url", "section", "capturedAt")
            }
            assert datetime.fromisoformat(ref["capturedAt"]).tzinfo
            assert (
                ref["url"].startswith("https://")
                and "getdesign.md" not in ref["url"]
                and "awesome-design-md" not in ref["url"]
            )
            tokens = ref["tokens"]
            assert set(tokens) == set(ROLES) | {
                "font",
                "radius",
                "buttonRadius",
                "onAccent",
            }
            assert all(
                t["selector"] and t["property"] and t["computed"]
                for t in tokens.values()
            )
            assert all(v in {t.get("hex") for t in tokens.values()} for v in values), (
                key
            )
            assert all(
                tokens[role]["hex"] == color or role in row["fallback"]
                for role, color in row["palette"].items()
            )
            assert row["font"] in tokens["font"]["computed"]
            assert all(
                row[r] == tokens[r]["computed"] for r in ("radius", "buttonRadius")
            )
        p = row["palette"]
        pairs = [(p[fg], p[bg]) for fg in ("text", "muted") for bg in ("bg", "surface")]
        pairs.append((row["onAccent"], row["buttonBg"]))
        for fg, bg in pairs:
            assert contrast(fg, bg) >= TARGET, (key, fg, bg)
            ratios.append(contrast(fg, bg))
    check_guides(rows, remote)
    check_single_read()
    print(
        f"{len(rows)} verified · {len(local)} bundled · {len(remote)} CSS samples + remote routes · {len(ratios)} contrast pairs · min {min(ratios):.4f}:1"
    )


if __name__ == "__main__":
    verify()
