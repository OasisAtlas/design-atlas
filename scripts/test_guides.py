import argparse
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def check_guides(browser, width, url):
    errors = []
    page = browser.new_page(
        viewport={"width": width, "height": 880}, reduced_motion="reduce"
    )
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.add_init_script(
        "Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>{window.lastCopy=s}}})"
    )
    page.set_default_timeout(16000)
    page.goto(url)
    page.wait_for_function("window.ATLAS?.length===134")
    page.locator('[data-brand="ghost"] .mini').click()
    page.wait_for_selector(".scene-press")
    assert page.url.endswith("#guide/ghost")
    page.fill(".xform input", "hello@example.com")
    page.click(".xform button")
    assert "未发送" in page.inner_text(".xresponse")
    page.click('[data-ex="evidence"]')
    page.locator("[data-source-part]").first.click()
    assert page.locator("#partDetails").evaluate("el => el.open")
    page.click("#partDetails summary")
    page.click('.localNav [data-chapter="5"]')
    page.fill("#phrase", "测试 Aa")
    assert page.locator(".letters span").first.text_content() == "测试 Aa"
    page.click("[data-ex=expand]")
    page.click('[data-type="0"]')
    assert "font-size: 96px" in page.evaluate("lastCopy")
    page.locator(".chipGrid button").first.click()
    assert page.evaluate("lastCopy.startsWith('#')")
    page.fill("#searchParts", "no-such-component")
    assert not page.locator(".pieceInspect").is_visible()
    page.fill("#searchParts", "")
    page.locator("[data-group]").nth(1).click()
    page.locator("[data-piece]:visible").first.click()
    page.click("[data-ex=props]")
    assert page.evaluate(
        "JSON.parse(lastCopy)[document.querySelector('#pieceName').textContent].selector"
    )
    page.locator("[data-group]").first.click()
    page.click("[data-ex=next]")
    page.click("#partDetails summary")
    assert not page.locator("#propInfo").is_visible()
    page.click("#partDetails summary")
    page.fill("#goal", "我的周刊")
    page.click("[data-ex=custom]")
    assert page.evaluate("lastCopy.includes('我的周刊')&&lastCopy.includes('Ghost')")
    page.click("[data-ex=css]")
    assert page.evaluate(
        "lastCopy.includes('--colors-')&&lastCopy.includes('font-family')"
    )
    page.click("#fromGuide" if width > 680 else "#previewLink")
    page.wait_for_selector("#sample")
    page.click("#explore")
    page.wait_for_selector("#chapter0")
    page.wait_for_function("window.ATLAS_MD")
    result = page.evaluate("""async () => {
      let problems=[],count=0,componentCount=0;
      const $=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
      let key='';
      const expect=(test,why)=>{if(!test)problems.push([key,why])};
      function layout(){
        expect(document.documentElement.scrollWidth<=innerWidth+1,'page overflow');
        for(const el of qa('.scene,.scene button,.guideBody>section,.guideHeading,.xcta,.taskList,.xsplit,.modTitle,.liveKit,.kitNav,.kitCard,#kitAction,.sourceParts button,.widget,.partBar,.chipGrid,.face,.dimensionGrid,.componentShelf,.guideBody form,.localNav button,.pieceInspect,.gActions,.pricePair,.wire,.usage')){
            if(el.clientWidth>0&&el.scrollWidth>el.clientWidth+2)problems.push([key,el.className,el.scrollWidth,el.clientWidth]);
        }
      }
      const buttons=qa('#list [data-id]'),replace=history.replaceState;
      history.replaceState=()=>{};
      for(const btn of buttons) {
        key=btn.dataset.id;btn.click();
        let b=ATLAS.find(x=>x.id===key),s=ATLAS_SPECS[key];
        count++;
        expect($('.scene').dataset.theme===key,'theme');
        expect($('.scene .xtitle').textContent===b.example[2],'title');
        expect(qa('[data-shadow]').every(n=>n.style.boxShadow||n.style.filter),'shadow');
        expect(qa('.face').length===s.types.length,'type');
        expect(qa('.chipGrid button').length===Object.keys(s.colors).length,'palette');
        expect(qa('.spaceRow').length===Object.keys(s.space).length,'space');
        expect(qa('[data-piece]').length===s.components.length,'components');
        expect(qa('.layoutNotes li').length===s.layout.length,'layout');
        expect(!!$('#readSpec')===(b.source==='bundled'),'source');
        expect(!!$('.guideHeading a')===(b.source==='measured'),'reference');
        expect(qa('.ruleGrid>div').length===(s.breakpoints||[]).length,'responsive rules');
        expect(qa('.face').filter(n=>n.offsetHeight).length<=3,'condensed type');
        expect($('#chapter1 .liveKit') && $('#chapter2 .chipGrid') && $('#chapter5 .faces'),'order');
        $('[data-kit="1"]').click();
        expect($('#kitName').textContent===b.example[4][1],'kit navigation');
        $('#kitAction').click();
        expect($('#kitName').textContent===b.example[4][2],'kit action');
        const extra=s.components[s.components.length-1];
        if(extra[0]==='page-button')expect($('#demobutton').style.borderRadius===extra[1].rounded,'page radius');
        expect($('#coverEvidence .art')?.innerText.trim(),"cover");
        expect(!/参数来源|查看采样记录|官网实测/.test($('.guideHeading').innerText+$('.originInfo').innerText),'notes');
        expect(qa('[data-source-part]').length===b.cover[2].length+Number(s.components[s.components.length-1][0]==='page-button'),'cover references');
        for(const link of qa('[data-source-part]')){
          link.click();
          expect($('#partDetails').open && $('#pieceName').textContent===s.components[+link.dataset.sourcePart][0],'linked source');
        }
        layout();
        $('#partDetails').open=false;
        $('[data-ex=inspect]').click();
        for(const button of qa('[data-mark]')){
          button.click();
          expect(!!$('.marked')&&!/NaN|undefined/.test($('#observation').textContent),'annotation');
        }
        $('[data-screen=phone]').click();
        $('[data-ex=inspect]').click();
        expect(!$('.marked'),'clear annotation');
        expect($('#sceneFrame').clientWidth<=390,'responsive scene');
        if($('[data-choice="1"]')){$('[data-choice="1"]').click();expect($('.scene').dataset.index==='1','choice')}
        for(const ex of qa('.scene [data-example],.scene [data-task]'))ex.click();
        $('[data-state-index="3"]').click();
        expect($('#demobutton').disabled,'disabled state');
        $('[data-state-index="0"]').click();
        expect(!$('#demobutton').disabled,'default');
        $('[data-ex=expand]').click();
        if(!$('[data-ex=moreParts]').hidden)$('[data-ex=moreParts]').click();
        layout();
        const parts=$('#parts');
        for(let i=0;i<s.components.length;i++){
          parts.value=''+i;parts.dispatchEvent(new Event('change'));
          expect($('#pieceName').textContent===s.components[i][0]&&($('#piece').textContent.length||$('#piece svg')),'inspect '+i);
          componentCount++;
        }
      }
      history.replaceState=replace;
      return {problems:problems.slice(0,16),count,componentCount};
    }""")
    print(width, result, errors[:2], flush=True)
    assert result["count"] == 134 and not errors and not result["problems"]
    page.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--engine", choices=("chromium", "webkit", "both"), default="both"
    )
    parser.add_argument("--url", default=(ROOT / "docs/index.html").as_uri())
    parser.add_argument("--widths", type=int, nargs="+", default=[390, 1440])
    args = parser.parse_args()
    with sync_playwright() as p:
        for engine in [p.chromium, p.webkit]:
            if args.engine not in ("both", engine.name):
                continue
            print(engine.name, flush=True)
            br = engine.launch()
            for width in args.widths:
                check_guides(br, width, args.url)
            br.close()
