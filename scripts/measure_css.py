"""Check stored CSS conversions offline, or remeasure one official page without writing files."""

import argparse
import json
import subprocess
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
CAPTURE = json.loads((ROOT / "measurements.json").read_text(encoding="utf8"))
SITES = CAPTURE["measurements"]
# Read actual used property values (including resolved CSS variables). Canvas is an
# sRGB color converter, not a screenshot. Reject translucent colors, don't invent a backing color.
PROBE = """({sites,live}) => {
 const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
 const changes=[], measured={};
 for (const [id,site] of Object.entries(sites)) {
   measured[id]={};
   for(const [role,t] of Object.entries(site.tokens)){
     let value=t.computed;
     if(live){
       const node=document.querySelector(t.selector);
       if(!node){changes.push([id,role,'missing selector',t.selector]);continue}
       value=getComputedStyle(node).getPropertyValue(t.property).trim();
     }
     let hex=null;
     if(t.hex){
       if(!CSS.supports('color',value)){changes.push([id,role,'invalid color',value]);continue}
       ctx.clearRect(0,0,1,1);
       ctx.fillStyle='transparent';
       ctx.fillStyle=value;
       ctx.fillRect(0,0,1,1);
       const rgba=Array.from(ctx.getImageData(0,0,1,1).data);
       if(rgba.pop()!==255){changes.push([id,role,'non-opaque',value]);continue}
       hex='#'+rgba.map(a=>a.toString(16).padStart(2,'0')).join('');
     }else if(!CSS.supports(t.property,value)){
       changes.push([id,role,'invalid dimension or font',value]);continue
     }
     measured[id][role]=hex||value;
     if((t.hex||t.computed)!==(hex||value))changes.push([id,role,t.hex||t.computed,hex||value]);
   }
 }
 return {changes,measured};
}"""


def compare(page, sites, *, live=False):
    return page.evaluate(PROBE, {"sites": sites, "live": live})


def check_details(page):
    """Recompute HEX values for every saved component, using the original CSS value."""
    records = json.loads((ROOT / "css-details.json").read_text(encoding="utf8"))
    sites = {}
    for key, record in records.items():
        tokens = {}
        for selector, el in record["elements"].items():
            for name, (raw, hexcode) in el.get("props", {}).items():
                tokens[selector + " " + name] = {"computed": raw, "hex": hexcode}
        sites[key] = {"tokens": tokens}
    result = compare(page, sites)
    if result["changes"]:
        raise SystemExit(result["changes"][:5])
    print(sum(len(r["tokens"]) for r in sites.values()), "computed color properties OK")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--live",
        choices=sorted(SITES),
        metavar="BRAND_ID",
        help="Recheck one brand's CSS selectors on its public site",
    )
    key = parser.parse_args().live
    sites = {key: SITES[key]} if key else SITES
    site = sites.get(key, {})
    width, height = CAPTURE["viewport"]
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(
            viewport={"width": width, "height": height},
            locale=CAPTURE["locale"],
            color_scheme=CAPTURE["colorScheme"],
            java_script_enabled=site.get("mode") == "rendered",
            reduced_motion="reduce",
            service_workers="block",
        )
        if key:
            url = site["url"]
            print(f"Measuring {key} · {url}")
            html = None
            if site["mode"] == "public-html":
                html = subprocess.check_output(
                    [
                        "curl",
                        "--proto",
                        "=https",
                        "--fail",
                        "--silent",
                        "--show-error",
                        "--compressed",
                        "--max-time",
                        "25",
                        url,
                    ]
                )

            def route(r):
                req = r.request
                if req.resource_type == "document":
                    if req.frame != page.main_frame:
                        return r.abort()
                    if html is not None and req.url == url:
                        return r.fulfill(
                            status=200,
                            content_type="text/html; charset=utf-8",
                            body=html,
                        )
                if req.resource_type in {
                    "font",
                    "image",
                    "media",
                    "ping",
                    "manifest",
                    "eventsource",
                    "texttrack",
                }:
                    return r.abort()
                return r.continue_()

            page.route("**/*", route)
            response = page.goto(url, wait_until="domcontentloaded", timeout=30000)
            if response.status != 200 or page.url.split("?")[0] != url:
                raise SystemExit(
                    f"Page unavailable or moved: {response.status}. Review the source manually."
                )
            page.wait_for_timeout(2900 if site["mode"] == "rendered" else 1150)
        result = compare(page, sites, live=bool(key))
        if not key:
            check_details(page)
        browser.close()
    if key:
        print(json.dumps(result["measured"], ensure_ascii=False, indent=2))
    if result["changes"]:
        raise SystemExit(
            "Review these differences before updating any sample:\n"
            + json.dumps(result["changes"], ensure_ascii=False, indent=2)
        )
    print(
        f"{len(sites)} sites · {sum(len(s['tokens']) for s in sites.values())} CSS values OK"
    )


if __name__ == "__main__":
    main()
