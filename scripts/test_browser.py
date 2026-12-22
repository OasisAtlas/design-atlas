"""Optional end-to-end checks: python -m pip install playwright && python -m playwright install chromium webkit"""

import argparse
import json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "docs/data.json").read_text(encoding="utf8"))


def check_covers(page):
    issues = page.evaluate("""async () => {
        const errors=[], ids=new Set();
        const imgs=[...document.querySelectorAll('.mini img')];
        await Promise.all(imgs.map(img=>{img.loading='eager';return img.decode()}));
        for (const card of document.querySelectorAll(".card")) {
            const key=card.dataset.brand;
            const art=card.querySelector(".mini .art");
            if (!art || !art.innerText.trim() || /NaN|undefined/.test(art.outerHTML)) {
                errors.push([key,"missing"]);continue;
            }
            ids.add(art.innerText);
            const frame=art.getBoundingClientRect();
            if(frame.width<200 || frame.height<100 || card.scrollWidth>card.clientWidth+1)errors.push([key,"frame"]);
            for(const img of art.querySelectorAll('img')) {
                if(!img.naturalWidth || !img.clientHeight || !img.getAttribute("src").startsWith("./art-"))errors.push([key,"image"]);
            }
            for(const node of art.querySelectorAll(".board div>span")) {
                const r=node.getBoundingClientRect();
                if(r.left<frame.left-1||r.right>frame.right+1||r.top<frame.top-1||r.bottom>frame.bottom+1)
                   errors.push([key,"cropped",node.innerText]);
            }
        }
        if (ids.size!==134 || imgs.length===0 || document.documentElement.scrollWidth>innerWidth)errors.push(["gallery",ids.size]);
        return errors;
    }""")
    assert not issues, issues[:12]


def run(browser, width):
    page = browser.new_page(viewport={"width": width, "height": 860})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on(
        "request",
        lambda r: (
            errors.append(r.url) if r.url.startswith(("http:", "https:")) else None
        ),
    )
    page.set_default_timeout(5000)
    # Clipboard spy avoids overwriting the operator's system clipboard.
    page.add_init_script(
        """Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.lastCopy=t}}})"""
    )
    page.goto((ROOT / "docs/index.html").as_uri())
    page.wait_for_function("window.ATLAS_MD && document.querySelector('.card')")
    page.click("#install")
    page.click('[data-copy="install"]')
    assert "skills add" in page.evaluate("lastCopy")
    page.keyboard.press("Escape")
    if width <= 800:
        assert not page.is_visible("#options")
        page.click("#filters")
    page.click('[data-scene="工具软件"]')
    page.select_option("#theme", "dark")
    page.fill("#query", "LINEAR")
    assert page.locator(".card").count() == 1
    assert page.get_attribute(".card", "data-brand") == "linear.app"
    page.fill("#query", "__missing__")
    assert page.is_visible("#empty")
    page.click('[data-do="reset"]')
    page.select_option("#source", "measured")
    assert "50 套" in page.inner_text("#matches")
    assert page.locator(".card [data-copy=markdown]").count() == 0
    page.fill("#query", "arc")
    assert page.is_visible('[data-brand="arc"] .upstream')
    page.click('[data-do="reset"]')
    page.select_option("#source", "bundled")
    assert "84 套" in page.inner_text("#matches")
    assert page.locator(".card .upstream").count() == 0
    page.click('[data-do="reset"]')
    page.fill("#query", "#533afd")
    assert page.is_visible('[data-brand="stripe"]')
    page.click('[data-do="reset"]')
    if width <= 800:
        page.click("#filters")
    while page.is_visible("#more button"):
        page.click("#more button")
    assert page.locator(".card").count() == len(DATA)
    check_covers(page)
    page.locator('[data-brand="stripe"] .zoom').focus()
    page.keyboard.press("Enter")
    page.wait_for_selector("#reader[open]")
    page.keyboard.press("ArrowRight")
    assert page.get_attribute("#openGuide", "href") == "#guide/linear.app"
    page.click('[data-step="-1"]')
    assert page.get_attribute("#openSkin", "href") == "#preview/stripe"
    page.keyboard.press("Escape")
    assert not page.is_visible("#reader")
    if width > 800:
        page.click("button[data-layout=even]")
        check_covers(page)
        page.click("button[data-layout=edit]")
    page.click("#componentMode")
    issues = page.evaluate("""async () => {
      const issues=[];
      for (const card of document.querySelectorAll('.card')) {
        const id=card.dataset.brand;
        const b=ATLAS.find(b=>b.id===id);
        const mini=card.querySelector('.mini');
        const svg=mini.querySelector("svg.coverUI"),s=ATLAS_SPECS[id];
        if(!svg||svg.querySelector("image")||/NaN|undefined/.test(svg.outerHTML)||svg.querySelectorAll("text").length<3){
            issues.push(["cover",id]); continue;
        }
        const colors=new Set([...Object.values(s.colors),...Object.values(b.palette),b.onAccent,b.buttonBg,...s.components.flatMap(([,attrs])=>Object.values(attrs))]);
        for(const el of svg.querySelectorAll("[fill],[stroke],[stop-color]")){
          for(const name of ["fill","stroke","stop-color"]){
            const token=el.getAttribute(name);
            if(token?.startsWith("#")&&!colors.has(token))issues.push(["color",id,token]);
          }
        }
        const luma=c=>[1,3,5].reduce((sum,i,k)=>{
          const v=parseInt(c.slice(i,i+2),16)/255;
          return sum+[.2126,.7152,.0722][k]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
        },0);
        const surfaces=[],labels=[];
        for(const el of svg.querySelectorAll("rect,text")){
          const r=el.getBBox(),color=el.getAttribute('fill');
          if(el.localName==='rect'){
            if(r.height>=10&&r.width>=10&&color?.startsWith('#')) surfaces.unshift([r,color]);
            continue;
          }
          const x=r.x+r.width/2,y=r.y+r.height/2;
          const bg=surfaces.find(([v])=>x>v.x&&x<v.x+v.width&&y>v.y&&y<v.y+v.height)?.[1]||b.palette.bg;
          const u=luma(bg),v=luma(color);
          if((Math.max(u,v)+.05)/(Math.min(u,v)+.05)<4.5)issues.push(['text',id,el.textContent,bg,color]);
          if(r.x<-.5||r.x+r.width>440.5||r.y<-.5||r.y+r.height>246.5)issues.push(["bounds",id,el.textContent]);
          for(const [prev,text] of labels){
            if(Math.min(prev.x+prev.width,r.x+r.width)-Math.max(prev.x,r.x)>2 && Math.min(prev.y+prev.height,r.y+r.height)-Math.max(prev.y,r.y)>3)issues.push(["overlap",id,text,el.textContent]);
          }
          labels.push([r,el.textContent]);
        }
        if (!mini.innerText.trim() || mini.clientHeight<100 || mini.getBoundingClientRect().width<200 ||
            mini.style.getPropertyValue('--accent')!==b.palette.accent ||
            card.scrollWidth>card.clientWidth+1 || card.querySelector('.metadata h2').offsetHeight>55 ||
            card.querySelectorAll('.pal b').length!==6) issues.push(['layout',id,card.scrollWidth,card.clientWidth]);
        const remote=b.source==='measured',link=card.querySelector('.upstream');
        if(remote ? (!link || link.href!==b.upstream || link.target!=='_blank'|| ATLAS_MD[id] || card.querySelector('[data-copy=markdown]')) : !!link) issues.push(['upstream',id]);
        if (card.querySelectorAll('[data-copy]').length!==(remote?2:3))issues.push(['actions',id]);
        for (const btn of card.querySelectorAll('[data-copy]')){
          window.lastCopy='';
          btn.click();
          await Promise.resolve();
          const ok = btn.dataset.copy==='markdown' ? lastCopy===ATLAS_MD[id] :
            btn.dataset.copy==='prompt' ? lastCopy.includes(remote?b.upstream:'brands/'+id+'/DESIGN.md') :
            lastCopy.includes('skills add') && lastCopy.includes(b.name) && (!remote || lastCopy.includes('上游'));
          if(!ok||!document.querySelector('#toast').textContent.includes('已复制')) issues.push(['copy',id,btn.dataset.copy]);
        }
      }
      if(document.documentElement.scrollWidth>innerWidth) issues.push(['wall',innerWidth,document.documentElement.scrollWidth]);
      return issues;
    }""")
    assert not issues, issues[:10]
    page.click("#componentMode")
    assert page.locator(".mini .art").count() == len(DATA)
    page.locator('[data-brand="stripe"] .try').click()
    page.wait_for_selector("#sample")
    if width <= 800:
        page.click("#pickerBtn")
    page.fill("#find", "claude")
    page.click("#list button[data-id=claude]")
    assert page.inner_text("#selected") == "Claude"
    page.click(".switch")
    assert page.is_visible("#sample.baseline")
    page.click(".switch")
    assert page.inner_text("#selected") == "Claude"
    page.click("#colors button:last-child")
    assert page.evaluate("lastCopy") == "#cc785c"
    page.click('[data-plan="团队版"]')
    page.fill("#join input", "demo@example.com")
    page.click("#join button")
    assert "未发送" in page.inner_text("#feedback")
    if width <= 800:
        page.click("#pickerBtn")
    page.fill("#find", "")
    assert page.locator("#list button").count() == len(DATA)
    # Avoid history rate limits in WebKit during the synchronous 134-switch stress test.
    issues = page.evaluate("""() => {
      const problems=[], orig=history.replaceState;
      history.replaceState=()=>{};
      for(const btn of document.querySelectorAll('#list button')){
        const b=ATLAS.find(x=>x.id===btn.dataset.id);
        btn.click();
        const stage=document.querySelector('#sample');
        const style=getComputedStyle(stage);
        const isRemote=b.source==='measured';
        if(document.querySelector('#origin').hidden===isRemote ||
           document.querySelector('#fullDoc').hidden===isRemote ||
           document.querySelector('#preview [data-copy=markdown]').hidden!==isRemote ||
           (isRemote && (document.querySelector('#reference').href!==b.upstream ||
               document.querySelector('#fullDoc').href!==b.upstream))) problems.push(['source switch',b.id]);
        if(!stage.querySelector('.primary').getBoundingClientRect().width ||
            getComputedStyle(stage.querySelector('.primary')).color===getComputedStyle(stage.querySelector('.primary')).backgroundColor)
             problems.push(['button',b.id]);
        if(document.querySelector('#selected').textContent!==b.name ||
           document.querySelectorAll('#colors button').length!==6 ||
           !Object.entries(b.palette).every(([k,v])=>style.getPropertyValue('--'+k).trim()===v) ||
           style.getPropertyValue('--radius').trim()!==b.radius ||
           document.documentElement.scrollWidth>innerWidth ||
           stage.scrollWidth>stage.clientWidth+1) problems.push(['skin',b.id,stage.scrollWidth,stage.clientWidth]);
        for(const el of stage.querySelectorAll('button,.hero-text,.surface,form,.sample-nav,.stat,.plans')) {
          if(el.scrollWidth>el.clientWidth+1) problems.push([b.id,el.className,el.scrollWidth,el.clientWidth]);
        }
      }
      history.replaceState=orig;
      return problems;
    }""")
    assert not issues, issues[:12]
    page.goto((ROOT / "docs/index.html").as_uri() + "#preview/arc")
    page.wait_for_selector("#reference")
    page.click(".switch")
    assert not page.is_visible("#origin") and not page.is_visible("#fullDoc")
    page.click(".switch")
    page.click(".copyRule")
    assert "/design-md/arc/DESIGN.md" in page.evaluate("lastCopy")
    page.click(".back")
    page.wait_for_selector("#library")
    assert not errors, errors
    page.close()
    print(
        f"{width}px · {len(DATA)} cards, {len(DATA) * 2 + sum(1 for b in DATA if b['source'] == 'bundled')} copy actions, 50 links, {len(DATA)} skins OK",
        flush=True,
    )


def offline_preview(browser):
    """Reload a deep link after caching the gallery on a Pages-style subpath."""

    class Handler(SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(ROOT / "docs"), **kwargs)

        def log_message(self, *args):
            pass

        def translate_path(self, path):
            return super().translate_path(path.removeprefix("/design-atlas"))

    with ThreadingHTTPServer(("127.0.0.1", 0), Handler) as server:
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        ctx = browser.new_context(viewport={"width": 390, "height": 844})
        try:
            page = ctx.new_page()
            page.goto(f"http://127.0.0.1:{server.server_port}/design-atlas/")
            page.wait_for_function(
                "navigator.serviceWorker.controller !== null", timeout=10000
            )
            page.click('[data-brand="arc"] .try')
            page.wait_for_selector("#reference")
            assert page.url.endswith("#preview/arc")
            ctx.set_offline(True)
            page.reload(wait_until="networkidle")
            page.wait_for_selector("#reference")
            assert page.inner_text("#selected") == "Arc"
            assert page.evaluate(
                "ATLAS.length===134 && Object.keys(ATLAS_MD).length===84"
            )
            page.click(".back")
            page.wait_for_selector("#library")
            while page.is_visible("#more button"):
                page.click("#more button")
            check_covers(page)
            page.click('[data-brand="arc"] .try')
            page.click("#explore")
            page.wait_for_selector(".scene-letter")
            assert page.url.endswith("#guide/arc")
            page.reload(wait_until="networkidle")
            page.wait_for_selector(".scene-letter")
            assert page.evaluate("Object.keys(ATLAS_SPECS).length===134")
            page.click("#pickerBtn")
            page.click('[data-id="stripe"]')
            page.wait_for_selector(".scene-money")
            page.click("#readSpec summary")
            page.wait_for_function(
                "document.querySelector('#readSpec pre').textContent===ATLAS_MD.stripe"
            )
            print(
                "Offline reload of #preview/arc, #guide/arc and Stripe document OK",
                flush=True,
            )
        finally:
            ctx.close()
            server.shutdown()
            worker.join()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--engine", choices=["chromium", "webkit", "both"], default="both"
    )
    engine_name = parser.parse_args().engine
    with sync_playwright() as p:
        for engine in (p.chromium, p.webkit):
            if engine_name not in ("both", engine.name):
                continue
            print(engine.name, flush=True)
            browser = engine.launch(headless=True)
            for width in [390, 1440]:
                run(browser, width)
            if engine.name == "chromium":
                offline_preview(browser)
            browser.close()
