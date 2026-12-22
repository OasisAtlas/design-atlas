#!/usr/bin/env python3
"""Build both static transports and check all pinned sources. Standard library only."""

import hashlib
import json
import re
from collections import Counter
from pathlib import Path
from urllib.parse import urlparse

from read_brand import MANIFEST, upstream_url
from specimens import compile_specs

ROOT = Path(__file__).resolve().parents[1]
HEX = r"#[0-9a-fA-F]{6}(?!\w)|#[0-9a-fA-F]{3}(?!\w)"
TARGET = 4.5
# Old Markdown documents describe roles in prose. These are source labels, never color constants.
# Order: canvas, surface, ink, muted ink, action, rule, display face, radius, button radius.
LEGACY = {
    "kraken": (
        "White",
        "White",
        "Near Black",
        "Cool Gray",
        "Kraken Purple",
        "Border Gray",
        "Kraken-Brand",
        12,
        12,
    ),
    "lamborghini": (
        "Absolute Black",
        "Charcoal",
        "Pure White",
        "Steel",
        "Lamborghini Gold",
        "Shadow",
        "LamboType",
        0,
        0,
    ),
    "lovable": (
        "Cream",
        "Off-White",
        "Charcoal",
        "Muted Gray",
        "Charcoal",
        "Light Cream",
        "Camera Plain Variable",
        12,
        6,
    ),
    "mastercard": (
        "Canvas Cream",
        "Lifted Cream",
        "Ink Black",
        "Slate Gray",
        "Ink Black",
        "Dust Taupe",
        "MarkForMC",
        40,
        20,
    ),
    "runwayml": (
        "Runway Black",
        "Dark Surface",
        "Pure White",
        "Muted Gray",
        "Pure White",
        "Border Dark",
        "abcNormal",
        4,
        4,
    ),
    "sanity": (
        "Sanity Black",
        "Dark Gray",
        "Pure White",
        "Silver",
        "Sanity Red",
        "Medium Border",
        "waldenburgNormal",
        12,
        99999,
    ),
    "spotify": (
        "Near Black",
        "Dark Surface",
        "White",
        "Silver",
        "Spotify Green",
        "Border Gray",
        "SpotifyMixUITitle",
        8,
        9999,
    ),
    "starbucks": (
        "White",
        "Neutral Warm",
        "Black",
        "House Green",
        "Starbucks Green",
        "Ceramic",
        "SoDoSans",
        12,
        50,
    ),
    "tesla": (
        "White Canvas",
        "Light Ash",
        "Carbon Dark",
        "Pewter",
        "Electric Blue",
        "Pale Silver",
        "Universal Sans Display",
        12,
        4,
    ),
    "theverge": (
        "Canvas Black",
        "Surface Slate",
        "Primary Text",
        "Secondary Text",
        "Jelly Mint",
        "Image Frame",
        "Manuka",
        20,
        24,
    ),
}
# Dark marketing sections sometimes use the inverse of the default UI tokens.
VARIANTS = {
    "binance": "canvas-dark surface-card-dark on-dark muted-strong primary hairline-on-dark",
    "revolut": "canvas-dark canvas-dark on-dark on-dark primary hairline-strong",
    "sentry": "surface-canvas-dark surface-night on-primary on-dark-muted accent-lime hairline-violet",
    "shopify": "canvas-night canvas-night-elevated on-dark shade-30 aloe-10 hairline-dark",
    "spacex": "canvas-night canvas-night-soft on-primary link-on-dark on-primary hairline-on-dark",
    "hashicorp": "canvas surface-1 ink ink-muted accent-blue hairline",
}
ROLES = ("bg", "surface", "text", "muted", "accent", "border")
PREFERRED = (
    "canvas canvas-light background bg",
    (
        "surface surface-card surface-1 surface-soft canvas-soft surface-pearl surface-raised surface-track "
        "surface-white surface-ice soft-stone canvas-warm packshot canvas-parchment"
    ),
    "ink text text-primary foreground body",
    "muted ink-muted ink-mute mute text-secondary ink-secondary ink-subtle body-muted body ink-soft slate",
    "primary accent brand",
    (
        "hairline hairline-light border divider hairline-on-light hairline-soft border-light frame-ink "
        "hairline-cool rule stone fog mute"
    ),
)


def normal(code):
    h = code[1:].lower()
    return "#" + ("".join(a * 2 for a in h) if len(h) == 3 else h)


def luminance(code):
    rgb = [int(code[n : n + 2], 16) / 255 for n in (1, 3, 5)]

    def linear(x):
        return x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4

    return sum(w * linear(x) for w, x in zip((0.2126, 0.7152, 0.0722), rgb))


def contrast(a, b):
    lo, hi = sorted((luminance(a), luminance(b)))
    return (hi + 0.05) / (lo + 0.05)


def read_colors(raw):
    """Separate token records, named bullets and table rows from incidental prose HEX."""
    result = {}
    for line in raw.splitlines():
        token = re.match(rf"""^  ([\w-]+):\s*["']?({HEX})""", line)
        bullet = re.match(rf"^\s*[-*] \*\*(.+?)\*\*[^#]*?({HEX})", line)
        table = re.match(rf"^\|\s*([^|]+)\|[^#]*?({HEX})", line)
        m = token or bullet or table
        if m:
            result.setdefault(m[1].strip(" *`:"), normal(m[2]))
    return result


def dimensions(key, header, raw):
    if key in LEGACY:
        font, r, btn = LEGACY[key][-3:]
        radius, button = f"{r}px", f"{btn}px"
        if font not in raw or not all(
            re.search(r"(?<!\d)" + val + r"\b", raw) for val in (radius, button)
        ):
            raise ValueError("unverified legacy typography or radius")
    else:
        match = re.search(r"(?m)^\s+fontFamily:[ \t]*(.+)", header)
        font = match[1].split(",")[0].strip(" '\"")
        block = re.search(r"(?m)^rounded:\n((?:  .*\n)+)", header)
        radii = dict(
            re.findall(r"""(?m)^  ([\w-]+):\s*["']?(\d+(?:\.\d+)?px)""", block[1])
        )
        radius = next(
            radii[k] for k in ("card", "md", "sm", "xs", "none") if k in radii
        )
        component = re.search(
            r"(?m)^  (?:button-primary|cta-primary)[\w-]*:\n((?:    .*\n)+)", header
        )
        ref = component and re.search(r"\{rounded\.([\w-]+)\}", component[1])
        button = radii.get(ref[1], radius) if ref else radius
    kind = "sans-serif"
    if re.search(
        "serif|copernicus|georgia|editorial|exposure|reckless|domaine|waldenburg$",
        font,
        re.IGNORECASE,
    ):
        kind = "serif"
    elif "mono" in font.lower():
        kind = "monospace"
    return font, kind, radius, button


def palette(key, colors):
    notes = []
    if key in LEGACY:
        names = LEGACY[key][:6]
    elif key in VARIANTS:
        names = VARIANTS[key].split()
    else:
        names = [
            next((k for k in choices.split() if k in colors), None)
            for choices in PREFERRED
        ]
    p = {k: colors[n] if n else None for k, n in zip(ROLES, names)}
    return ensure_contrast(p, colors, notes)


def ensure_contrast(p, colors, notes):
    pool = list(dict.fromkeys(colors.values()))
    if not p["bg"] or not p["accent"] or len(pool) < 2:
        raise ValueError("missing canvas, action or readable pair")
    bg = p["bg"]

    def replace(role, value):
        p[role] = value
        notes.append(role)

    def readable(fg):
        return fg and min(contrast(p[b], fg) for b in ("bg", "surface")) >= TARGET

    if not p["surface"] or contrast(p["surface"], bg) > 2.2:
        replace("surface", next((c for c in pool if 1 < contrast(c, bg) < 1.13), bg))
    if not readable(p["text"]):
        if not any(map(readable, pool)):
            replace("surface", bg)
        replace(
            "text",
            max(pool, key=lambda c: min(contrast(c, bg), contrast(c, p["surface"]))),
        )
    if not readable(p["text"]):
        raise ValueError("no accessible source text")
    if not readable(p["muted"]):
        # Prefer a neutral, slightly softer ink from this same file.
        muted = [
            v
            for n, v in colors.items()
            if re.match(
                r"^(?:ink|body|text|mut|slate|gray|grey|subtle|faint|on-dark|secondary-text|stone|caption|tertiary|ash|graphite|fog|silver|shade)",
                n,
                re.IGNORECASE,
            )
            and readable(v)
        ]
        replace("muted", min(muted + [p["text"]], key=lambda v: contrast(v, bg)))
    if not p["border"] or p["border"] == bg:
        replace(
            "border",
            min(
                (v for v in pool if v != bg), key=lambda c: abs(contrast(c, bg) - 1.32)
            ),
        )
    accent = p["accent"]
    on = colors.get("on-primary", colors.get("primary-on", p["text"]))
    if contrast(on, accent) < TARGET:
        on = max(pool, key=lambda c: contrast(c, accent))
        notes.append("onAccent")
    # Preserve the original accent in every swatch even when a filled button needs another pair.
    fill = accent
    if (
        contrast(on, accent) < TARGET
        or min(contrast(accent, bg), contrast(accent, p["surface"])) < 1.22
    ):
        fill, on = p["text"], bg
        notes.append("buttonBg")
    for fg, background in (
        (p["text"], bg),
        (p["text"], p["surface"]),
        (p["muted"], bg),
        (p["muted"], p["surface"]),
        (on, fill),
    ):
        if contrast(fg, background) < TARGET:
            raise ValueError(f"low contrast: {fg}/{background}")
    return p, on, fill, notes


def scene_for(meta):
    # The source groups by industry. The Skill groups by use case.
    scenes = {
        "Automotive": "内容展示",
        "Enterprise & Consulting": "内容展示",
        "Retro Web": "内容展示",
        "E-commerce & Retail": "生活消费",
        "Media & Consumer Tech": "生活消费",
    }
    return meta.get("sceneOverride", scenes.get(meta["category"], "工具软件"))


def parse(path, meta):
    key = path.parent.name
    data = path.read_bytes()
    if hashlib.sha256(data).hexdigest() != meta["sha256"]:
        raise ValueError("file differs from sources.json")
    raw = data.decode()
    header = raw.split("\n---", 1)[0] if raw.startswith("---") else ""
    colors = read_colors(header or raw)
    p, on, fill, notes = palette(key, colors)
    font, style, radius, button = dimensions(key, header, raw)
    blocks = [v for k, v in colors.items() if k.startswith("block-")]
    return describe(
        key,
        meta,
        p,
        on,
        fill,
        notes,
        font,
        style,
        radius,
        button,
        blocks=blocks,
        markdown=raw,
        source="bundled",
    )


def measured(key, meta, site):
    """Build a visual theme from public CSS observations only. Never read remote Markdown."""
    if urlparse(site["url"]).scheme != "https" or not urlparse(site["url"]).hostname:
        raise ValueError("Source must be an HTTPS page")
    tokens = site["tokens"]
    colors = {name: tokens[name]["hex"] for name in (*ROLES, "onAccent")}
    if any(not re.fullmatch(r"#[a-f0-9]{6}", c) for c in colors.values()):
        raise ValueError("Invalid sRGB sample")
    p = {name: colors[name] for name in ROLES}
    colors["on-primary"] = colors.pop("onAccent")
    p, on, fill, notes = ensure_contrast(p, colors, [])
    stack = tokens["font"]["computed"]
    font = stack.split(",")[0].strip(" '\"")
    style = "sans-serif"
    if "mono" in font.lower():
        style = "monospace"
    elif re.search(r"(?<!-)serif|georgia", stack, re.IGNORECASE):
        style = "serif"
    radius, button = (tokens[k]["computed"] for k in ("radius", "buttonRadius"))
    if not all(
        re.fullmatch(r"\d+(?:\.\d+)?(?:e\+?\d+)?px", n) for n in (radius, button)
    ):
        raise ValueError("Invalid radius")
    return describe(
        key,
        meta,
        p,
        on,
        fill,
        notes,
        font,
        style,
        radius,
        button,
        blocks=[],
        source="measured",
        upstream=upstream_url(key),
        sample={field: site[field] for field in ("url", "section", "capturedAt")},
    )


def describe(key, meta, p, on, fill, notes, font, style, radius, button, **details):
    theme = "dark" if luminance(p["bg"]) < 0.179 else "light"
    tone = "深色" if theme == "dark" else "浅色"
    corners = "直角" if radius == "0px" else f"{radius} 圆角"
    family = {"serif": "衬线", "sans-serif": "无衬线", "monospace": "等宽"}[style]
    shape = (
        "胶囊按钮"
        if float(button[:-2]) >= 22
        else ("直角按钮" if button == "0px" else f"{button} 圆角按钮")
    )
    summary = f"{tone}画布配 {font} {family}标题，面板采用{corners}，以 {p['accent']} 为强调色，操作使用{shape}。"
    return {
        **details,
        "id": key,
        "name": meta["name"],
        "category": meta["category"],
        "scene": scene_for(meta),
        "theme": theme,
        "palette": p,
        "onAccent": on,
        "buttonBg": fill,
        "radius": radius,
        "buttonRadius": button,
        "font": font,
        "fontStyle": style,
        "summary": summary,
        "fallback": notes,
    }


def main():
    entries = MANIFEST["brands"]
    remote = MANIFEST["remote"]
    samples = json.loads((ROOT / "measurements.json").read_text(encoding="utf8"))[
        "measurements"
    ]
    if entries.keys() & remote.keys() or remote.keys() != samples.keys():
        raise SystemExit("CSS inventory and remote routes disagree")
    if (len(entries), len(remote)) != (84, 50):
        raise SystemExit("Unexpected catalog size for this release")
    files = {f.parent.name: f for f in sorted((ROOT / "brands").glob("*/DESIGN.md"))}
    if not entries or entries.keys() != files.keys():
        raise SystemExit(f"Source inventory mismatch: {set(entries) ^ set(files)}")
    rows, errors = [], []
    for key, path in files.items():
        try:
            rows.append(parse(path, entries[key]))
        except (
            ValueError,
            KeyError,
            IndexError,
            TypeError,
            OSError,
            StopIteration,
        ) as e:
            errors.append(f"{key}: {e!r}")
    for key, meta in remote.items():
        try:
            rows.append(measured(key, meta, samples[key]))
        except (ValueError, KeyError, TypeError) as e:
            errors.append(f"{key}: {e!r}")
    rows.sort(key=lambda row: row["id"])
    if errors:
        raise SystemExit("\n".join(errors))
    out = ROOT / "docs"
    out.mkdir(exist_ok=True)

    def encode(value):
        return (
            json.dumps(value, ensure_ascii=False, separators=(",", ":"))
            .replace("\u2028", "\\u2028")
            .replace("\u2029", "\\u2029")
        )

    specs = compile_specs(rows, read_colors)
    (out / "specs.js").write_text(
        "window.ATLAS_SPECS=" + encode(specs) + ";\n", encoding="utf8"
    )
    (out / "data.json").write_text(encode(rows) + "\n", encoding="utf8")
    # A classic script works under file:// without fetch, a server or CORS exceptions.
    meta = [{k: v for k, v in row.items() if k != "markdown"} for row in rows]
    (out / "atlas-data.js").write_text(
        "window.ATLAS=" + encode(meta) + ";\n", encoding="utf8"
    )
    docs = {r["id"]: r["markdown"] for r in rows if r["source"] == "bundled"}
    (out / "markdown.js").write_text(
        "window.ATLAS_MD=" + encode(docs) + ";\n", encoding="utf8"
    )
    write_geo_files(out, rows, specs)
    worker = out / "sw.js"
    if worker.exists():
        # Rotate the offline cache when a runnable asset changes.
        assets = [
            "index.html",
            "style.css",
            "app.js",
            "covers.js",
            "edition.css",
            "edition.js",
            *sorted(f.name for f in out.glob("art-*.webp")),
            "guides.js",
            "guides.css",
            "specs.js",
            "atlas-data.js",
            "markdown.js",
            "LICENSE-VoltAgent.txt",
            "llms.txt",
            "llms-full.txt",
            "sitemap.xml",
        ]
        version = hashlib.sha256(
            b"".join((out / k).read_bytes() for k in assets)
        ).hexdigest()[:16]
        content = re.sub(
            r"""const cacheName\s*=\s*prefix\s*\+\s*['"][\w-]+['"];""",
            'const cacheName = prefix + "' + version + '";',
            worker.read_text(encoding="utf8"),
        )
        precache_files = ["./", *("./" + k for k in assets)]
        precache = (
            "const files = [\n"
            + "".join(f"  {json.dumps(k)},\n" for k in precache_files)
            + "];"
        )
        content = re.sub(
            r"const files = \[.*?\];", lambda _: precache, content, flags=re.DOTALL
        )
        worker.write_text(content, encoding="utf8")
    themes = Counter(row["theme"] for row in rows)
    print(
        f"成功解析 {len(rows)}/{len(files) + len(remote)} · 本地 {len(files)} · 官网 CSS {len(remote)} · light {themes['light']} · dark {themes['dark']} · 错误 0"
    )
    print(
        "图鉴 · ",
        len({b["example"][0] for b in rows}),
        "种示例布局 · ",
        {
            k: sum(len(s[k]) for s in specs.values())
            for k in ["types", "colors", "space", "radius", "components"]
        },
    )
    changes = [
        r["id"] + "(" + ",".join(r["fallback"]) + ")" for r in rows if r["fallback"]
    ]
    print(f"角色或对比度兜底 {len(changes)}：", "、".join(changes) or "无")
    print("旧版 Markdown：", "、".join(k for k in files if k in LEGACY) or "无")


def write_geo_files(out, rows, specs):
    """Generate machine-readable llms-full.txt catalog and sitemap.xml from public metadata only."""
    base = "https://oasisatlas.github.io/design-atlas"
    totals = {
        k: sum(len(s[k]) for s in specs.values())
        for k in ("types", "colors", "space", "radius", "components")
    }
    themes = Counter(r["theme"] for r in rows)
    bundled_n = sum(1 for r in rows if r["source"] == "bundled")
    measured_n = len(rows) - bundled_n
    scene_labels = {
        "工具软件": "Software & Developer Tools (工具软件)",
        "内容展示": "Content, Editorial & Showcase (内容展示)",
        "生活消费": "Lifestyle, Commerce & Consumer (生活消费)",
    }
    lines = [
        "# Design Atlas — Full 134-Brand Machine Catalog",
        "",
        "> Machine-readable directory of all 134 brand design guides in Design Atlas (OasisAtlas/design-atlas).",
        "> Designed for AI answer engines, LLM retrieval, and coding agents (Codex, Claude Code, Antigravity, Cursor).",
        "> Metadata & public CSS measurements only — never redistributes restricted upstream markdown prose.",
        "",
        "## Verified Totals",
        f"- Total brands: {len(rows)} ({themes['light']} light / {themes['dark']} dark)",
        f"- Spec routes: {bundled_n} bundled offline DESIGN.md + {measured_n} upstream SHA-256 verified routes",
        f"- Interactive layouts: {len({r['example'][0] for r in rows})} layout patterns across {len(rows)} demos",
        f"- Extracted specimens: {totals['components']:,} component/state samples, {totals['colors']:,} color roles, {totals['types']:,} typography styles, {totals['space']:,} spacing tokens, {totals['radius']:,} radius tokens",
        "- Contrast floor: WCAG AA >= 4.5:1 across all 5 core text/background pairs",
        f"- Live gallery: {base}/",
        f"- Concise guide: {base}/llms.txt",
        "- GitHub repository: https://github.com/OasisAtlas/design-atlas",
        "- One-sentence AI install: 帮我安装 https://github.com/OasisAtlas/design-atlas 里的 design-atlas skill",
        "- CLI install: npx skills add OasisAtlas/design-atlas --skill design-atlas",
        "",
    ]
    for scene in ("工具软件", "内容展示", "生活消费"):
        group = [r for r in rows if r["scene"] == scene]
        lines.append(f"## {scene_labels[scene]} — {len(group)} brands")
        lines.append("")
        for r in group:
            s = specs[r["id"]]
            route = "bundled offline DESIGN.md" if r["source"] == "bundled" else "upstream verified route"
            lines.append(
                f"- **{r['name']}** (`{r['id']}`) | {r['category']} | {r['theme']} | "
                f"font: {r['font']} ({r['fontStyle']}) | accent: `{r['palette']['accent']}` | "
                f"canvas: `{r['palette']['bg']}` | radius: {r['radius']} / btn: {r['buttonRadius']} | "
                f"tokens: {len(s['types'])} type, {len(s['colors'])} color, {len(s['components'])} comp | "
                f"{route} | Guide: {base}/#guide/{r['id']} | Skin: {base}/#preview/{r['id']}"
            )
            lines.append(f"  Summary: {r['summary']}")
        lines.append("")
    (out / "llms-full.txt").write_text("\n".join(lines), encoding="utf8")

    urls = [
        (f"{base}/", "weekly", "1.0"),
        (f"{base}/llms.txt", "weekly", "0.9"),
        (f"{base}/llms-full.txt", "weekly", "0.8"),
    ]
    sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for loc, freq, prio in urls:
        sitemap.extend(
            [
                "  <url>",
                f"    <loc>{loc}</loc>",
                f"    <changefreq>{freq}</changefreq>",
                f"    <priority>{prio}</priority>",
                "  </url>",
            ]
        )
    sitemap.append("</urlset>\n")
    (out / "sitemap.xml").write_text("\n".join(sitemap), encoding="utf8")


if __name__ == "__main__":
    main()
