"use strict";
(() => {
  const galleryTitle = document.title;
  const $ = (s) => document.querySelector(s);
  const all = (s) => Array.from(document.querySelectorAll(s));
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const icons = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    layers: '<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
    out: '<path d="M5 19 19 5M6 5h13v13"/>',
    right: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
    back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
    terminal: '<path d="m4 5 7 7-7 7m9 0h7"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    sliders:
      '<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2.4"/><circle cx="15" cy="17" r="2.4"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
    prompt: '<path d="M20 11a8.5 8.5 0 0 1-8.5 8.5H4l1.6-3A8.5 8.5 0 1 1 20 11Z"/><path d="M8 10h7m-7 3h4"/>',
    search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
    contrast:
      '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/>',
    light:
      '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
    dark: '<path d="M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z"/>',
    close: '<path d="m5 5 14 14M5 19 19 5"/>',
    done: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    plus: '<path d="M12 4v16M4 12h16"/>',
    play: '<path fill="currentColor" stroke="none" d="M6 3v18l15-9z"/>',
  };
  function icon(key) {
    return `<i aria-hidden="true"><svg viewBox="0 0 24 24">${icons[key]}</svg></i>`;
  }
  all("[data-icon]").forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const order =
    "stripe linear.app claude figma apple spotify airbnb ghost arc nike wise cursor mistral.ai notion tesla sentry github dribbble dji miro resend clay vercel shopify superhuman raycast starbucks framer cal mercury".split(
      " ",
    );
  const rank = (item) => (order.includes(item.id) ? order.indexOf(item.id) : order.length);
  const data = window.ATLAS.slice().sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, "en"));
  const byId = new Map(data.map((b) => [b.id, b]));
  const roles = ["bg", "surface", "border", "muted", "text", "accent"];
  const labels = ["背景", "表面", "边框", "次要文字", "正文", "强调"];
  const initial = data[0];
  const localMode = document.documentElement.hasAttribute("data-private");
  const install = localMode
    ? "npx skills add . --skill design-atlas"
    : "npx skills add OasisAtlas/design-atlas --skill design-atlas";
  if (localMode)
    $("#installGuide p").textContent =
      "本地完整版仅供个人使用。在含 SKILL.md 的本地完整版目录运行以下命令，按提示选择客户端。";
  const baseline = {
    name: "默认 AI 蓝紫模板脸",
    palette: {
      bg: "#f5f7ff",
      surface: "#ffffff",
      border: "#cccaf0",
      text: "#19193d",
      muted: "#52527b",
      accent: "#6648db",
    },
    font: "Arial",
    fontStyle: "sans-serif",
    radius: "24px",
    buttonRadius: "999px",
    buttonBg: "#5543d7",
    onAccent: "#ffffff",
  };
  let current = initial,
    scene = "",
    limit = 18,
    wallY = 0,
    timer,
    lastFocus;
  $(".total").textContent = data.length;
  $("#command").textContent = install;
  function font(b) {
    const family = b.font.replace(/[^\w .-]/g, "");
    const sub = {
      serif: 'Georgia,"Times New Roman",serif',
      monospace: "ui-monospace,Consolas,monospace",
      "sans-serif": '-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif',
    };
    return `"${family}",${sub[b.fontStyle]}`;
  }
  function skin(el, b) {
    const vars = {
      ...b.palette,
      buttonBg: b.buttonBg,
      onAccent: b.onAccent,
      radius: b.radius,
      buttonRadius: b.buttonRadius,
      font: font(b),
    };
    for (const name of Object.keys(vars)) el.style.setProperty("--" + name, vars[name]);
  }
  function swatches(b, interactive = false) {
    return roles
      .map((role, i) => {
        const hex = b.palette[role],
          label = labels[i] + " " + hex.toUpperCase();
        return interactive
          ? `<button title="复制${label}" aria-label="复制${label}" style="--swatch:${hex}" data-color="${hex}"></button>`
          : `<b style="--swatch:${hex}" title="${label}"></b>`;
      })
      .join("");
  }

  const wall = $("#wall"),
    reader = $("#reader");
  let components = false,
    gallery = [],
    index = 0;
  function cover(b, place = "wall") {
    return components
      ? window.atlasCover(b, window.ATLAS_SPECS[b.id]).replaceAll("wash-" + b.id, place + "-wash-" + b.id)
      : window.atlasEdition(b, place);
  }
  function arrange() {
    const plan = [
      [13, 11],
      [9, 8, 7],
      [12, 12],
      [11, 13],
      [8, 8, 8],
      [8, 8, 8],
      [8, 8, 8],
    ];
    const cards = [...wall.children];
    let i = 0,
      row = 0;
    while (i < cards.length) {
      let spans = plan[row++ % plan.length];
      const n = cards.length - i;
      if (n === 1) spans = [12];
      else if (n === 2 || n === 4) spans = [12, 12];
      else if (n === 3) spans = [8, 8, 8];
      for (const span of spans) {
        const el = cards[i++];
        el.style.setProperty("--span", span);
        el.style.setProperty(
          "--ht",
          spans.length === 3 ? (span === 8 && spans[0] === 8 ? "21.95cqw" : "23.8cqw") : "30cqw",
        );
      }
    }
  }
  function focusCover(step) {
    index = (index + step + gallery.length) % gallery.length;
    const b = gallery[index],
      frame = $("#reader .edFrame");
    $("#readerTitle").textContent = b.name;
    $("#openGuide").href = "#guide/" + b.id;
    $("#openSkin").href = "#preview/" + b.id;
    for (const button of all("[data-step]")) button.hidden = gallery.length < 2;
    skin(frame, b);
    frame.innerHTML = cover(b, "reader");
    reader.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
    if (!reader.open) reader.showModal();
  }
  reader.onclick = (e) => {
    const step = e.target.closest("[data-step]");
    if (step) focusCover(+step.dataset.step);
    if (e.target.closest("a,#exitReader") || e.target === reader) reader.close();
  };
  reader.onkeydown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") focusCover(e.key === "ArrowLeft" ? -1 : 1);
    e.stopPropagation();
  };
  window.addEventListener("hashchange", () => {
    if (reader.open) reader.close();
  });
  for (const btn of all(".edFormats [data-layout]"))
    btn.onclick = () => {
      wall.dataset.layout = btn.dataset.layout;
      for (const b of all(".edFormats [data-layout]")) b.setAttribute("aria-pressed", b === btn);
    };
  if (!CSS.supports("width", "1cqw")) $("#componentMode").hidden = true;
  wall.dataset.layout = "edit";
  $("#componentMode").onclick = (e) => {
    components = !components;
    e.currentTarget.setAttribute("aria-pressed", components);
    for (const el of wall.children) el.querySelector(".mini").innerHTML = cover(byId.get(el.dataset.brand));
  };
  function card(b) {
    const [, usage] = b.example;
    const [template] = b.cover;
    const el = document.createElement("article");
    el.dataset.brand = b.id;
    el.className = "card";
    const ref =
      b.source === "measured"
        ? `<a class="upstream" href="${esc(b.upstream)}" target="_blank" rel="noopener noreferrer" aria-label="查看 ${esc(b.name)} 上游 DESIGN.md" title="查看 DESIGN.md">${icon("out")}原文</a>`
        : `<button data-copy="markdown" aria-label="复制 ${esc(b.name)} DESIGN.md 原文" title="复制 DESIGN.md 原文">${icon("copy")}规范</button>`;
    el.innerHTML = `<a class="mini edFrame" lang="en" data-cover="${template}" href="#guide/${b.id}" aria-label="打开 ${esc(b.name)} 设计图鉴" >${cover(b)}</a><button class="zoom" aria-label="放大 ${esc(b.name)}" data-do="zoom">${icon("out")}</button>
    <a class="card-guide" href="#guide/${b.id}"><div class="metadata"><h2>${esc(b.name)}</h2>${icon(b.theme)}<span class="tag">${esc(usage)}</span><div class="pal">${swatches(b)}</div></div>
</a>
    <div class="actions">
      ${ref}
      <button data-copy="prompt" aria-label="复制 ${esc(b.name)} 重做指令" title="复制重做页面指令">${icon("prompt")}指令</button>
      <button data-copy="skill" aria-label="复制 ${esc(b.name)} Skill 安装和调用命令" title="复制 Skill 安装和调用命令">${icon("terminal")}Skill</button>
      <button data-do="try" class="try" aria-label="进入 ${esc(b.name)} 实时换肤预览">实时换肤 ${icon("out")}</button>
    </div>`;
    skin(el.querySelector(".mini"), b);
    return el;
  }
  function match(b, q) {
    return [
      b.id,
      b.name,
      b.scene,
      b.category,
      b.font,
      b.fontStyle,
      b.summary,
      b.cover[1],
      ...b.example.slice(1),
      ...Object.values(b.palette),
    ]
      .join(" ")
      .toLowerCase()
      .includes(q.trim().toLowerCase());
  }
  function render(more = false) {
    if (!more) {
      limit = 18;
      $("#wall").replaceChildren();
    }
    const q = $("#query").value,
      theme = $("#theme").value,
      source = $("#source").value;
    const results = data.filter(
      (b) =>
        match(b, q) &&
        (!theme || b.theme === theme) &&
        (!scene || b.scene === scene) &&
        (!source || b.source === source),
    );
    const shown = Math.min(limit, results.length);
    const fragment = document.createDocumentFragment();
    results.slice($("#wall").childElementCount, shown).forEach((b) => fragment.appendChild(card(b)));
    $("#wall").appendChild(fragment);
    gallery = results;
    arrange();
    $("#matches").hidden = !(q || theme || scene || source);
    $("#matches span").textContent = `匹配 ${results.length} 套风格`;
    $("#filters span").textContent = [scene, theme, source].filter(Boolean).length || "";
    $("#empty").hidden = !!shown;
    $("#more").hidden = !shown;
    $("#more button").hidden = shown >= results.length;
    $("#more span").textContent = `${shown} / ${results.length}`;
    all("[data-scene]").forEach((btn) => btn.setAttribute("aria-pressed", btn.dataset.scene === scene));
  }
  function list() {
    const matches = data.filter((b) => match(b, $("#find").value));
    $("#list").innerHTML =
      matches
        .map(
          (b) =>
            `<button data-id="${b.id}" aria-pressed="${b === current}"><span class="dot" style="--swatch:${b.palette.accent}"></span>${esc(b.name)}${icon(b.theme)}</button>`,
        )
        .join("") || "<p>没有匹配的品牌</p>";
  }
  let guideMode = false;
  const showGuide = window.createGuide({ $, icon, skin, esc, copy, invoke });
  function mountGuide(b) {
    showGuide(b, window.ATLAS_SPECS[b.id]);
  }
  function pick(b) {
    current = b;
    $("#pickerBtn b").textContent = b.name;
    const target = $("#compare").checked ? baseline : b;
    $("#fromGuide").href = $("#previewLink").href = "#preview/" + b.id;
    $("#explore").href = $("#guideLink").href = "#guide/" + b.id;
    $("#explore").innerHTML =
      `<b>${esc(b.name)} 设计图鉴</b><span>${esc(b.example[1])} · 组件、配色、布局与字体</span><strong>查看图鉴 ${icon("right")}</strong>`;
    if (guideMode) mountGuide(b);
    document.title = `${b.name} · ${guideMode ? "设计图鉴" : "实时换肤"} · Design Atlas`;
    $("#selected").textContent = target.name;
    const buttonValue = parseFloat(target.buttonRadius) >= 999 ? "胶囊" : target.buttonRadius;
    $("#metrics").textContent = `${target.font}  ·  圆角 ${target.radius}  ·  按钮 ${buttonValue}`;
    $("#metrics").title = `${target.font} · ${target.radius} / ${target.buttonRadius}`;
    const measured = target.source === "measured";
    $("#origin").hidden = $("#fullDoc").hidden = !measured;
    if (measured) {
      $("#reference").href = $("#fullDoc").href = b.upstream;
    } else {
      for (const id of ["#reference", "#fullDoc"]) $(id).removeAttribute("href");
    }
    $("#colors").innerHTML = swatches(target, true);
    $("#sample").classList.toggle("baseline", target === baseline);
    all("#preview [data-copy]").forEach((el) => (el.hidden = target === baseline));
    $('#preview [data-copy="markdown"]').hidden = target === baseline || measured;
    skin($("#sample"), target);
    all("#list button").forEach((el) => el.setAttribute("aria-pressed", el.dataset.id === b.id));
  }
  function route() {
    const id = location.hash.split("/")[1];
    guideMode = location.hash.startsWith("#guide/");
    const preview = guideMode || location.hash.startsWith("#preview");
    $("#guide").hidden = $("#fromGuide").hidden = !guideMode;
    $("#preview").setAttribute("aria-label", guideMode ? "设计图鉴" : "实时换肤");
    $("#quick").hidden = $(".switch").hidden = guideMode;
    if (!guideMode) $("#guide").replaceChildren();
    const wasGallery = !$("#library").hidden;
    if (preview && wasGallery) wallY = window.scrollY;
    $("#library").hidden = preview;
    $("#preview").hidden = !preview;
    all(".views a").forEach((a) => a.removeAttribute("aria-current"));
    $(guideMode ? "#guideLink" : preview ? "#previewLink" : "#libraryLink").setAttribute(
      "aria-current",
      "page",
    );
    if (!preview) document.title = galleryTitle;
    if (preview) {
      $("#compare").checked = false;
      $("#find").value = "";
      list();
      pick(byId.get(id) || current);
      const item = $("#list [aria-pressed=true]");
      if (item) $("#list").scrollTop = item.offsetTop - $("#list").offsetTop - 130;
    }
    $("#pickerBtn").setAttribute("aria-expanded", "false");
    window.scrollTo(0, preview ? 0 : wallY);
  }
  function switchBrand(id) {
    const b = byId.get(id);
    if (!b) return;
    $("#compare").checked = false;
    pick(b);
    history.replaceState(null, "", (guideMode ? "#guide/" : "#preview/") + b.id);
    if (guideMode) window.scrollTo(0, 0);
    $("#pickerBtn").setAttribute("aria-expanded", "false");
  }
  function graph() {
    return `<svg viewBox="0 0 300 112" aria-hidden="true">
    <g stroke="var(--border)" stroke-dasharray="4 3">${repeat(4, (i) => `<path d="M0 ${6 + i * 32}h300"/>`)}</g>
    <path fill="var(--accent)" opacity=".13" d="M3 96L52 72 100 80 150 51 200 60 248 25 295 11V106H3Z"/>
    <path fill="none" stroke="var(--accent)" stroke-width="3" d="M3 96L52 72 100 80 150 51 200 60 248 25 295 11"/>
    <circle cx="295" cy="11" r="4.5" fill="var(--accent)"/></svg>`;
  }
  $("#graph").innerHTML = graph();
  function notify(text) {
    clearTimeout(timer);
    $("#toast").textContent = text;
    $("#toast").classList.add("show");
    timer = setTimeout(() => $("#toast").classList.remove("show"), 1950);
  }
  function invoke(b) {
    if (b.source === "measured")
      return `$design-atlas 仅读取上游 ${b.name}（${b.id}）的 DESIGN.md，按原文重做当前页面，保留原有功能和文案。`;
    return `$design-atlas 按 ${b.name}（${b.id}）的规范重做当前页面，保留原有功能和文案。`;
  }
  function modal(text) {
    if ($("#overlay").hidden) lastFocus = document.activeElement;
    $("#overlay").hidden = false;
    $("#dialogTitle").textContent = text ? "手动复制" : "安装 Design Atlas";
    $("#usage").textContent = invoke(current);
    $("#manual").hidden = !text;
    $("#installGuide").hidden = !!text;
    document.body.style.overflow = "hidden";
    if (text) {
      const node = $("#manual textarea");
      node.value = text;
      node.focus();
      node.select();
    } else $("#close").focus();
  }
  function closeModal() {
    $("#overlay").hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  async function copy(text, what) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const box = document.createElement("textarea");
      box.readOnly = true;
      box.value = text;
      box.style.cssText = "position:fixed;left:-9999px;top:0;font-size:16px";
      document.body.appendChild(box);
      box.select();
      box.setSelectionRange(0, text.length);
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (ignored) {}
      box.remove();
      if (!ok) {
        modal(text);
        return;
      }
    }
    notify(what + "已复制");
  }
  async function copyAction(what, b) {
    if (what === "markdown") {
      if (b.source !== "bundled") return;
      if (!window.ATLAS_MD) {
        notify("正在读取原文…");
        try {
          await loadMarkdown();
        } catch (err) {
          notify("原文加载失败，请检查站点文件");
          return;
        }
      }
      if (!window.ATLAS_MD[b.id]) {
        notify("缺少该品牌原文，请重新构建");
        return;
      }
      return copy(window.ATLAS_MD[b.id], "DESIGN.md ");
    }
    if (what === "prompt")
      return copy(
        `请按 ${b.name} 的 DESIGN.md（${b.source === "measured" ? b.upstream : `brands/${b.id}/DESIGN.md`}）重做当前页面。只加载这一份规范，保留现有信息架构、文案、交互和数据。颜色、字号、圆角、边线及阴影全部取自原文，不用蓝紫或青紫渐变、霓虹边框、彩色 Emoji、机械等宽三栏、厚重阴影或占位套话。请实测 390px 换行、折叠和溢出，列出实际使用的 HEX 色值。若无法读取，请先向我索取这份原文。`,
        "重做指令",
      );
    if (what === "install") return copy(install, "安装命令");
    if (what === "invoke") return copy(invoke(b), "调用示例");
    return copy(install + "\n# 安装完成后，在 AI 客户端输入\n# " + invoke(b), "Skill 命令");
  }
  $("#query").addEventListener("input", () => render());
  $("#find").addEventListener("input", list);
  $("#source").addEventListener("change", () => render());
  $("#theme").addEventListener("change", () => render());
  $("#compare").addEventListener("change", () => pick(current));
  $("#install").onclick = () => modal("");
  $("#close").onclick = closeModal;
  $("#join form").onsubmit = (e) => {
    e.preventDefault();
    e.target.reset();
    $("#feedback").textContent = "体验申请演示完成，未发送任何信息。";
  };
  document.addEventListener("click", (e) => {
    if (e.target === $("#overlay")) closeModal();
    if (!e.target.closest("#picker")) $("#pickerBtn").setAttribute("aria-expanded", "false");
    const button = e.target.closest("button,[data-do]");
    if (!button) return;
    const d = button.dataset,
      parent = button.closest("[data-brand]");
    const b = parent ? byId.get(parent.dataset.brand) : current;
    if (button.id === "filters" || button.id === "pickerBtn") {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", !open);
      if (!open && button.id === "pickerBtn") {
        $("#find").value = "";
        list();
        const item = $("#list [aria-pressed=true]");
        if (item) $("#list").scrollTop = item.offsetTop - $("#list").offsetTop - 90;
      }
    }
    if ("scene" in d) {
      scene = d.scene;
      render();
    }
    if ("id" in d) switchBrand(d.id);
    if (d.do === "more") {
      limit += 18;
      render(true);
    }
    if (d.do === "zoom") {
      if (!reader.showModal) location.hash = "guide/" + b.id;
      else {
        index = gallery.indexOf(b);
        focusCover(0);
      }
    }
    if (d.do === "try") location.hash = "preview/" + b.id;
    if (d.do === "back") location.hash = "library";
    if (d.do === "reset") {
      $("#theme").value = $("#source").value = $("#query").value = scene = "";
      render();
    }
    if (d.color) copy(d.color, d.color.toUpperCase() + " ");
    if (d.copy) copyAction(d.copy, b);
    if (d.plan) {
      $("#planNote").textContent = d.plan + " · 仅作演示，不会提交或保存邮箱。";
      $("#feedback").textContent = "";
    }
    if (d.jump || d.plan) $("#" + (d.jump || "join")).scrollIntoView({ block: "center" });
  });
  document.addEventListener("keydown", (e) => {
    if (!$("#overlay").hidden) {
      if (e.key === "Escape") closeModal();
      if (e.key === "Tab") {
        const nodes = all(".modal button,.modal textarea").filter((el) => el.offsetWidth);
        const first = nodes[0],
          last = nodes[nodes.length - 1];
        if (e.shiftKey && e.target === first) {
          e.preventDefault();
          last.focus();
        }
        if (!e.shiftKey && e.target === last) {
          e.preventDefault();
          first.focus();
        }
      }
      return;
    }
    if (e.key === "Escape") $("#pickerBtn").setAttribute("aria-expanded", "false");
    if (
      e.key === "/" &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey &&
      !e.target.matches("input,textarea,select,[contenteditable]")
    ) {
      e.preventDefault();
      if ($("#library").hidden) $("#pickerBtn").setAttribute("aria-expanded", "true");
      $($("#library").hidden ? "#find" : "#query").focus();
    }
  });
  window.addEventListener("hashchange", route);
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  render();
  route();
  // Direct file access and a static server both support a classic script.
  let pending;
  function loadMarkdown() {
    if (!pending)
      pending = new Promise((resolve, reject) => {
        const original = document.createElement("script");
        original.src = "./markdown.js";
        original.onload = resolve;
        original.onerror = () => {
          pending = null;
          reject(new Error("Missing markdown.js"));
        };
        document.head.appendChild(original);
      });
    return pending;
  }
  // Avoid losing clipboard permission in browsers requiring a direct gesture.
  requestAnimationFrame(() => loadMarkdown().catch(() => {}));
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
