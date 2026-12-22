"""Build the visual reference for each brand, using only local public inputs."""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PX = r"(?<![\d.])\d+(?:\.\d+)?px"
HEX = r"#[a-fA-F\d]{6}\b"


def first(pattern, s, default=""):
    m = re.search(pattern, s, re.IGNORECASE)
    return m[0] if m else default


def frontmatter(raw):
    """Read the two-level token mappings used by the 74 pinned structured sources."""
    doc = {}
    for line in raw.split("\n---", 1)[0].splitlines():
        m = re.match(r"^( *)([\w-]+):(?: +(.*))?$", line)
        if not m:
            continue
        indent, key, value = m.groups()
        # A trailing YAML comment belongs to the description, not the CSS value.
        if value:
            value = re.sub(r'(?<=")\s+#.*$', "", value).strip()
        if not indent:
            block = doc[key] = {}
        elif len(indent) == 2:
            if value:
                block[key] = value.strip('"')
            else:
                item = block[key] = {}
        elif len(indent) == 4 and value:
            item[key] = value.strip('"')
    return doc


def chapter(s, name):
    m = re.search(
        r"(?im)^## (?:\d+\. )?(?:" + name + r")[^\n]*\n([\s\S]*?)(?=^## |\Z)", s
    )
    return m[1].strip() if m else ""


def legacy(b):
    raw = b["markdown"]
    rows = [
        list(map(str.strip, s.strip("|").split("|")))
        for s in chapter(raw, "Typography").splitlines()
        if s.startswith("|")
    ]
    styles = []
    for row in rows[2:]:
        f = dict(zip(rows[0], row))
        if not f.get("Size") or "px" not in f["Size"]:
            continue
        styles.append(
            [
                row[0],
                f.get("Font", b["font"]).strip("`"),
                first(PX, f["Size"]),
                first(r"\d{3}", f.get("Weight", "")),
                first(r"\d+(?:\.\d+)?(?:px)?|normal", f.get("Line Height", "")),
                first(
                    r"-?\d+(?:\.\d+)?(?:px|em|%)|normal", f.get("Letter Spacing", "")
                ),
            ]
        )
    layout = chapter(raw, "Layout")
    space = layout.split("### Grid")[0].split("### Border")[0]
    unit = next(
        (
            l
            for l in space.splitlines()
            if re.search(r"scale\W*(?:\*\*)?:|common values|spacing:", l, re.IGNORECASE)
        ),
        space,
    )
    if b["id"] in ("mastercard", "theverge"):
        vals = [x + "px" for x in re.findall(r"\d+", unit.split("(")[0])]
    else:
        vals = re.findall(PX, unit)
    if b["id"] == "starbucks":
        vals = re.findall(r"\| (`?\d+px) \|", space.replace("`", ""))
    corners = layout.split("### Border Radius")[-1].split("\n###")[0]
    radii = (
        list(dict.fromkeys(re.findall(PX + "|50%", corners)))
        if "### Border Radius" in layout
        else []
    )
    comps = []
    for section in re.split("(?m)^### ", chapter(raw, "Component"))[1:]:
        sub = section.split("\n")[0]
        for name, body in re.findall(
            r"(?ms)^\*\*([^*\n]+)\*\*(.*?)(?=^\*\*|\Z)", section
        ) or [(sub, section)]:
            attrs = {}
            text = body.replace("`", "").replace("**", "").split("- Hover")[0]
            for field, rule in [
                ("backgroundColor", r"(?:bg|background)\W*(" + HEX + ")"),
                ("textColor", r"(?:text|color)\W*(" + HEX + ")"),
                ("rounded", r"radius\W*(" + PX + "|50%)"),
                ("padding", r"padding\W*(" + PX + "(?: " + PX + "){0,3})"),
                ("border", r"border\W*(\d+px solid " + HEX + ")"),
            ]:
                m = re.search(rule, text, re.IGNORECASE)
                if m:
                    attrs[field] = m[1]
            if attrs:
                comps.append(
                    [
                        sub + " / " + name.split(' — "')[0] if name != sub else name,
                        attrs,
                    ]
                )
    if b["id"] == "runwayml":
        for heading in ("Buttons", "Navigation", "Image Treatment", "Cinematic Hero"):
            part = (
                chapter(raw, "Component")
                .split(heading, 1)[1]
                .split("###")[0]
                .split("\n**")[0]
            )
            a = {}
            for name, pat in [
                ("fontSize", r"\b\d+px(?= abcNormal|, weight)"),
                ("rounded", r"(?<=\()\d+px"),
                ("fontWeight", r"(?<=weight )\d+"),
            ]:
                if first(pat, part):
                    a[name] = first(pat, part)
            if a:
                comps.append([heading, a])
    return styles, dict.fromkeys(vals), radii, comps


def grammar(b, colors):
    s = b["markdown"]
    if s.startswith("---"):
        doc = frontmatter(s)
        types = [
            [n]
            + [
                a.get(k, "")
                for k in [
                    "fontFamily",
                    "fontSize",
                    "fontWeight",
                    "lineHeight",
                    "letterSpacing",
                    "textTransform",
                ]
            ]
            for n, a in doc["typography"].items()
        ]
        spaces = doc["spacing"]
        rounded = doc["rounded"]

        def expand(m):
            kind, key = m.groups()
            return doc.get(kind, {}).get(key, m[0]) if kind != "typography" else key

        parts = [
            [
                n,
                {
                    k: re.sub(r"\{(\w+)\.([\w-]+)\}", expand, v)
                    for k, v in attrs.items()
                    if k != "description"
                },
            ]
            for n, attrs in doc["components"].items()
        ]
    else:
        types, vals, radii, parts = legacy(b)
        spaces = {str(i + 1): v for i, v in enumerate(vals)}
        rounded = {str(i + 1): v for i, v in enumerate(radii)}
    grid = chapter(s, "Layout")
    guide = re.search(
        r"(?im)^### (?:Grid|Container)[^\n]*\n([\s\S]+?)(?=^### |\Z)", grid
    )
    notes = [
        line.lstrip("# ")
        for line in (guide[1] if guide else grid).strip().splitlines()
        if line.strip()
    ][:8]
    rules = []
    for line in chapter(s, "Responsive").splitlines():
        cells = [
            x.strip().replace("**", "").replace("`", "")
            for x in line.strip("|").split("|")
        ]
        if line.startswith("|") and len(cells) == 3 and re.search(r"\d", cells[1]):
            rules.append(cells)
    de = chapter(s, "Elevation|Depth") + "\n" + chapter(s, "Color")
    shadows = list(
        dict.fromkeys(
            x.strip()
            for x in re.findall(r"`([^`\n]*rgba?\([^`\n]+)`", de)
            if "px" in x
            and ("shadow" in x or "rgba" in x)
            and not re.search("url|[;<>]", x, re.IGNORECASE)
        )
    )
    return {
        "types": types,
        "colors": colors,
        "space": spaces,
        "radius": rounded,
        "components": parts,
        "layout": notes,
        "breakpoints": rules,
        "shadows": shadows[:8],
    }


def observed(b, record):
    """A role always points to a property on a measured element, not to a remote analysis."""
    props = record["elements"]
    if record["url"] != b["sample"]["url"]:
        raise ValueError(b["id"])
    types = []
    seen = set()
    colors = {**b["palette"], "button": b["buttonBg"], "button text": b["onAccent"]}
    space = {}
    rounded = {}
    parts = []
    layout = []
    shadows = []
    for selector, el in props.items():
        tag = el["tag"]
        if "size" in el:
            key = tuple(el[v] for v in ["font", "size", "weight", "line", "tracking"])
            if key not in seen and 8 <= float(el["size"][:-2]) <= 300:
                types.append([tag, *key])
                seen.add(key)
        for role, (_, hexcode) in el.get("props", {}).items():
            if hexcode not in colors.values():
                colors[f"{tag} · {role} / {len(colors) + 1}"] = hexcode
        for prop, val in el.items():
            if (
                (prop.startswith(("padding-", "margin-")) or prop.endswith("-gap"))
                and val not in space.values()
                and 0 < float(val[:-2]) <= 320
            ):
                space[f"{tag} · {prop} / {len(space) + 1}"] = val
        if "r" in el and el["r"] not in rounded.values():
            rounded[f"{tag} / {len(rounded) + 1}"] = el["r"]
        if "shadow" in el and el["shadow"] not in shadows:
            shadows.append(el["shadow"])
        if "max-width" in el:
            layout.append(f"{tag} · max-width: {el['max-width']}")
        if "display" in el:
            status = el["grid"] if "grid" in el else el["flow"]
            layout.append(f"{tag} · {el['display']} · {status} · {el['w']}px")
        if "kind" not in el:
            continue
        att = {"width": str(el["w"]) + "px", "height": str(el["h"]) + "px"}
        for field, key in [
            ("rounded", "r"),
            ("fontSize", "size"),
            ("fontWeight", "weight"),
            ("fontFamily", "font"),
            ("lineHeight", "line"),
            ("letterSpacing", "tracking"),
            ("gap", "column-gap"),
            ("shadow", "shadow"),
        ]:
            if key in el:
                att[field] = el[key]
        for field, key in [
            ("backgroundColor", "background-color"),
            ("textColor", "color"),
            ("borderColor", "border-top-color"),
            ("borderColor", "border-bottom-color"),
        ]:
            if key in el.get("props", {}):
                att[field] = el["props"][key][1]
        padding = [
            el.get("padding-" + p, "0px") for p in ("top", "right", "bottom", "left")
        ]
        if any(x != "0px" for x in padding):
            att["padding"] = " ".join(padding)
        att["selector"] = selector
        parts.append([el["kind"] + " / " + str(len(parts) + 1), att])

    def sort(data):
        return dict(sorted(data.items(), key=lambda x: float(x[1].rstrip("px%"))))

    return {
        "types": types,
        "colors": colors,
        "space": sort(space),
        "radius": sort(rounded),
        "components": parts,
        "layout": layout,
        "shadows": shadows[:6],
        "sampled": record["time"],
        "elements": len(props),
    }


def add_supplement(path, spec):
    """Keep the original type and component variants, including their indexes."""
    record = json.loads(path.read_text(encoding="utf8"))
    if set(record) - {"url", "heading", "viewport", "button"} or not record[
        "url"
    ].startswith("https://"):
        raise ValueError(path)
    fields = {
        "fontFamily": r"[\w .-]+",
        "fontSize": PX,
        "fontWeight": r"[1-9]\d{0,2}|1000",
        "letterSpacing": rf"normal|-?{PX}",
    }
    for role in ("heading", "button"):
        if role not in record:
            continue
        style = record[role]
        allowed = (
            fields
            if role == "heading"
            else {**fields, "rounded": PX, "textColor": HEX, "backgroundColor": HEX}
        )
        if set(style) != set(allowed) or any(
            not re.fullmatch(pattern, style[key]) for key, pattern in allowed.items()
        ):
            raise ValueError(f"Unexpected CSS in {path}: {role}")
        if role == "heading":
            spec["types"].append(
                [
                    "page-title",
                    style["fontFamily"],
                    style["fontSize"],
                    style["fontWeight"],
                    "",
                    style["letterSpacing"],
                    "",
                ]
            )
        else:
            spec["components"].append(["page-button", style])


def compile_specs(rows, read_colors):
    css = json.loads((ROOT / "css-details.json").read_text(encoding="utf8"))
    if set(css) != {r["id"] for r in rows if r["source"] == "measured"}:
        raise ValueError("CSS detail inventory mismatch")
    examples = {}
    for line in (ROOT / "scripts/examples.txt").read_text(encoding="utf8").splitlines():
        if not line or line.startswith("#"):
            continue
        key, kind, usage, title, lead, items, cta = line.split("|")
        if key in examples or len(items.split("/")) != 3:
            raise ValueError(line)
        examples[key] = [kind, usage, title, lead, items.split("/"), cta]
    if set(examples) != {r["id"] for r in rows}:
        raise ValueError("Examples must cover every brand")
    covers = {}
    for line in (ROOT / "scripts/covers.txt").read_text(encoding="utf8").splitlines():
        if not line or line.startswith("#"):
            continue
        key, template, tip, refs = line.split("|")
        if key in covers or not tip:
            raise ValueError(line)
        covers[key] = (template, tip, refs.split(","))
    if set(covers) != set(examples):
        raise ValueError("Cover inventory mismatch")
    extras = {f.stem: f for f in (ROOT / "supplements").glob("*.json")}
    if extras.keys() - examples.keys():
        raise ValueError("Unknown supplemental brand")
    specs = {}
    for b in rows:
        key = b["id"]
        if key in css:
            spec = observed(b, css[key])
        else:
            spec = grammar(b, read_colors(b["markdown"].split("\n---", 1)[0]))

        # Resolve references at build time. A changed source must never silently lose a component.
        layout, tip, refs = covers[key]
        names = [n for n, _ in spec["components"]]
        ids = [int(n) - 1 if key in css else names.index(n) for n in refs]
        if not ids or any(i < 0 or i >= len(names) for i in ids):
            raise ValueError(key)
        if key in extras:
            add_supplement(extras[key], spec)
        spec["types"].sort(key=lambda t: -float(t[2][:-2]))
        b["cover"] = [layout, tip, ids]
        b["example"] = examples[key]
        b["counts"] = [len(spec[x]) for x in ("types", "colors", "components")]
        if not all(b["counts"]) or not all(
            spec[x] for x in ("space", "radius", "layout")
        ):
            raise ValueError(key)
        specs[key] = spec
    return specs
