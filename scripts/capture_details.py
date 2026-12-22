"""Optional measurement of one official page. Only store computed styles and element paths."""

import argparse
import json
import re
from collections import Counter
from datetime import UTC, datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITES = json.loads((ROOT / "measurements.json").read_text(encoding="utf8"))[
    "measurements"
]
VIEWPORT = {"width": 1440, "height": 1000}


def compact(raw):
    """Keep evidence per observation. Avoid copying page text, markup, cookies or URLs from CSS."""
    rows = raw["samples"]
    evidence = {}

    def keep(row, *fields):
        record = evidence.setdefault(row["el"], {"tag": row["tag"]})
        for k in fields:
            if k in row:
                record[k] = row[k]

    hierarchy = [
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "p",
        "button",
        "input",
        "a",
        "code",
        "pre",
        "strong",
        "small",
        "span",
        "div",
    ]

    def priority(row):
        return hierarchy.index(row["tag"]) if row["tag"] in hierarchy else 20

    faces = set()
    for r in sorted(rows, key=priority):
        if "font" not in r or not 9 <= float(r["size"][:-2]) < 300:
            continue
        fontkeys = ["font", "size", "weight", "line", "tracking"]
        face = tuple(r[k] for k in fontkeys)
        if face not in faces and len(faces) < 32:
            keep(r, *fontkeys)
            faces.add(face)
    freq = Counter(c[1] for row in rows for c in row["props"].values())
    select = {x for x, _ in freq.most_common(40)}
    gaps = Counter(
        v
        for r in rows
        for k, v in r.items()
        if k.startswith(("padding-", "margin-")) or k.endswith("-gap")
    )
    spaces = {v for v, _ in gaps.most_common(24) if 1 <= float(v[:-2]) <= 280}
    radii = set()
    widths = set()
    grids = set()
    controls = set()
    shadows = set()
    for r in rows:
        for prop, pair in r["props"].items():
            if pair[1] in select:
                keep(r)
                evidence[r["el"]].setdefault("props", {})[prop] = pair
                select.remove(pair[1])
        for k, v in r.items():
            if (
                k.startswith(("padding-", "margin-")) or k.endswith("-gap")
            ) and v in spaces:
                keep(r, k)
                spaces.remove(v)
        if (
            r.get("r") not in radii
            and len(radii) < 14
            and re.fullmatch(r"[\d.]+(?:e\+\d+)?(?:px|%)", r["r"])
        ):
            keep(r, "r")
            radii.add(r["r"])
        if (
            r.get("max-width")
            and float(r["max-width"][:-2]) >= 320
            and r["max-width"] not in widths
            and len(widths) < 8
        ):
            keep(r, "max-width")
            widths.add(r["max-width"])
        if r.get("display"):
            g = (r["display"], r.get("grid"), r.get("flow"))
            if g not in grids and len(grids) < 8 and r["w"] >= 300:
                keep(r, "display", "grid", "flow", "column-gap", "row-gap", "w")
                grids.add(g)
        if (
            r.get("shadow")
            and r["shadow"] not in shadows
            and len(shadows) < 6
            and not re.search("url|[;<>]", r["shadow"], re.IGNORECASE)
        ):
            shadows.add(r["shadow"])
            keep(r, "shadow")
    for r in sorted(
        rows,
        key=lambda r: (
            r.get("kind") == "a",
            not r.get("kind"),
            not r.get("padding-left"),
            "background-color" not in r["props"],
        ),
    ):
        kind = r.get("kind")
        if kind not in ("a", "button", "input", "select", "textarea"):
            if r["tag"] not in (
                "div",
                "section",
                "article",
                "form",
                "header",
                "nav",
                "aside",
                "footer",
            ) or (not r.get("padding-left") and not r.get("row-gap")):
                continue
            kind = r["tag"]
        props = r["props"]
        keys = [
            "padding-top",
            "padding-right",
            "padding-bottom",
            "padding-left",
            "border-top-width",
            "border-bottom-width",
            "r",
            "row-gap",
            "column-gap",
        ]
        ident = (
            kind,
            tuple(r.get(k) for k in keys),
            tuple(v[1] for v in props.values()),
        )
        if (
            ident in controls
            or len(controls) >= 20
            or sum(c[0] == kind for c in controls) >= 6
        ):
            continue
        controls.add(ident)
        keep(r, *keys, "props", "w", "h", "font", "size", "line", "weight", "tracking")
        evidence[r["el"]]["kind"] = kind
    return {
        **{k: raw[k] for k in ("url", "time", "mode", "browser")},
        "elements": evidence,
    }


PROBE = r"""() => {
const cvs=document.createElement('canvas'), ctx=cvs.getContext('2d',{willReadFrequently:true});
const cache={};
function color(c){
 if(c in cache)return cache[c];
 if(!c||c.startsWith('rgba('))return cache[c]=null;
 ctx.fillStyle='#00000000';ctx.fillStyle=c;ctx.clearRect(0,0,1,1);ctx.fillRect(0,0,1,1);
 const pixels=ctx.getImageData(0,0,1,1).data;
 return cache[c]=pixels[3]!==255? null : '#'+[...pixels].slice(0,3).map(x=>x.toString(16).padStart(2,'0')).join('');
}
function selector(el) {
 let parts=[];
 for(;el && el.nodeType===1;el=el.parentElement){
  if(el.id && el.id.length<60 && /^[a-zA-Z][\w-]+$/.test(el.id) && document.querySelectorAll('#'+el.id).length===1){
   parts.unshift('#'+el.id);break;
  }
  const tag=el.localName;
  const siblings=el.parentElement?[...el.parentElement.children].filter(x=>x.localName===tag):[];
  parts.unshift(tag+(siblings.length>1?':nth-of-type('+(siblings.indexOf(el)+1)+')':''));
 }
 return parts.join('>');
}
const all=Array.from(document.querySelectorAll('html,body,div,section,header,footer,aside,main,nav,a,button,label,article,p,span,h1,h2,h3,h4,h5,small,ul,li,form,input,select,textarea,table,td,pre,code,blockquote,figure,img,picture,video,strong,summary,details,hr'));
const samples=[];
for(const node of all.slice(0,4500)){
 const box=node.getBoundingClientRect(), css=getComputedStyle(node);
 if(box.width<4||box.height<4||css.visibility!=='visible'||css.opacity==='0'||box.x>innerWidth+5||box.x+box.width<0||box.y+box.height<0)continue;
 const props={};
 let text=(node.matches('input,textarea') || node.matches('a,button,h1,h2,h3,h4,h5,small,p') && node.innerText.trim() || Array.from(node.childNodes).some(n=>n.nodeType===3&&n.textContent.trim()));
 for(const k of ['background-color','color','border-top-color','border-bottom-color','border-left-color','border-right-color','outline-color','text-decoration-color']){
  const raw=css.getPropertyValue(k),hex=color(raw);
  if(!hex)continue;
  if(k.startsWith('border-') && parseFloat(css.getPropertyValue(k.replace('color','width')))===0) continue;
  if(k==='outline-color' && css.outlineWidth==='0px')continue;
  if(k==='text-decoration-color'&&css.textDecorationLine==='none')continue;
  if(k==='color'&&!text&&!node.matches('body,html,main'))continue;
  if(k.startsWith('border-')&&Object.keys(props).some(v=>v.startsWith('border-') && props[v][1]===hex))continue;
  props[k]=[raw,hex];
 }
 const r=css.borderTopLeftRadius;

 let nums={};
 for(let k of ['padding-top','padding-bottom','padding-left','padding-right','margin-top','margin-bottom','row-gap','column-gap','max-width','border-top-width','border-bottom-width']){
   let v=css.getPropertyValue(k);
   if(v.endsWith('px')&&parseFloat(v)>0&&parseFloat(v)<5000)nums[k]=v;
 }
 const el=selector(node);
 if(document.querySelector(el)!==node)continue;
 const tag=node.localName;
 const row={el,tag,y:Math.round(box.y),w:Math.round(box.width),h:Math.round(box.height),props,r,...nums};
 if(css.boxShadow!=='none' && css.boxShadow.length<290)row.shadow=css.boxShadow;
 if(text && node.innerText?.trim() || node.matches('input,textarea,select')){
 Object.assign(row,{font:css.fontFamily,size:css.fontSize,weight:css.fontWeight,line:css.lineHeight,tracking:css.letterSpacing});
 }
 if(css.display.includes('grid')||css.display.includes('flex')) {
  row.display=css.display;
  if(css.gridTemplateColumns!=='none'&&css.gridTemplateColumns.length<120)row.grid=css.gridTemplateColumns;
  row.flow=css.flexDirection;
 }
 if(node.matches('button,[role="button"],a,input,textarea,select'))row.kind=node.getAttribute('role')||tag;
 samples.push(row)
}
return {css:document.styleSheets.length,samples};
}"""


def main():
    from playwright.sync_api import sync_playwright

    p = argparse.ArgumentParser()
    p.add_argument("id", choices=sorted(SITES))
    p.add_argument(
        "--html", type=Path, help="Optional saved public HTML from the same URL"
    )
    args = p.parse_args()
    site = SITES[args.id]
    js = site["mode"] == "rendered"
    with sync_playwright() as pw:
        br = pw.chromium.launch()
        page = br.new_page(
            viewport=VIEWPORT,
            java_script_enabled=js,
            locale="en-US",
            color_scheme="light",
            reduced_motion="reduce",
            service_workers="block",
        )

        def route(r):
            req = r.request
            if req.resource_type == "document":
                if req.frame != page.main_frame:
                    return r.abort()
                if args.html and req.url == site["url"]:
                    return r.fulfill(
                        status=200,
                        content_type="text/html; charset=utf-8",
                        body=args.html.read_bytes(),
                    )
            if req.resource_type in (
                "image",
                "font",
                "media",
                "ping",
                "manifest",
                "eventsource",
                "texttrack",
            ):
                return r.abort()
            return r.continue_()

        page.route("**/*", route)
        response = page.goto(site["url"], wait_until="load", timeout=60000)
        if response.status != 200 or page.url.split("?")[0] != site["url"]:
            raise SystemExit("Review the page URL")
        page.wait_for_timeout(12500 if js else 1100)
        raw = page.evaluate(PROBE)
        if not raw["samples"] or not raw["css"]:
            raise SystemExit("No usable styles")
        raw.update(
            url=site["url"],
            time=datetime.now(UTC).isoformat(timespec="seconds"),
            mode="saved-html" if args.html else ("rendered" if js else "static"),
            browser=br.version,
        )
        print(json.dumps(compact(raw), indent=2, ensure_ascii=False))
        br.close()


if __name__ == "__main__":
    main()
