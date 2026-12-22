"use strict";
// A detail page describes a single source. The common Forma benchmark stays separate.
window.createGuide = ({ $, icon, skin, esc, copy, invoke }) => {
  const root = $("#guide");
  const e = (v) => esc(String(v ?? ""));
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const roleNames = {
    bg: "画布",
    surface: "表面",
    text: "正文",
    muted: "次要文字",
    accent: "强调",
    border: "边线",
    button: "按钮",
    "button text": "按钮文字",
  };
  const slots = ["应用实例", "组件库", "配色", "页面布局", "间距与圆角", "字体层级", "实际使用"];
  const shortSlots = ["示例", "组件", "配色", "布局", "间距", "字体", "应用"];
  const suggestions = {
    code: "在介绍旁放一段能看懂的代码。切换任务时，同一窗口显示不同步骤，方便比较输入与结果。",
    shell: "把命令和返回结果放进同一个终端。下方切换步骤，读者可以顺着命令行看完一次操作。",
    board: "让进度和任务共用一条阅读路径。点一行即可改变状态，观察进度条与数量怎样同步。",
    money: "让标题讲清业务，旁边用一个大数字和趋势图证明。试着换一组指标，观察视线如何从标签移到数据。",
    metric: "保持图表尺寸和轴线稳定，用分段选项更新主要数字和曲线，适合对比不同时间或业务的数据。",
    chat: "先给一个足够宽的输入区，再提供三条可直接试用的任务。选择提示后可以继续改写再提交。",
    docs: "用目录划分章节，右侧集中显示当前正文。小屏把目录移到正文上方，避免内容被压成窄列。",
    motion: "把关键数字和操作集中在右侧面板。切换场景，左侧标题保持稳定，下方显示当前选项。",
    enterprise: "用一侧的短标题建立主题，另一侧给出可点选的解决方案。切换条目时让细节在原位更新。",
    studio: "将工作区预览与任务切换并排展示。切换选项，查看当前任务的名称。",
    shop: "把可选规格与商品说明并排展示。把选项和下一步操作放在一起，切换款式后可以立即复核所选内容。",
    essay: "给标题和导语预留足够的上下间距。下方用章节目录和正文预览承接阅读，适合多章节长文。",
    object: "把产品说明与参数预览并排展示。在标题下切换选项，小屏时上下排列。",
    voice: "把封面和波形并排放置，用亮暗区分播放进度。切换片段可以查看不同轨道的波形示意。",
    stay: "把可选项目放在同一排，点选后在底部复述当前选择。移动端的选项按可用宽度换行。",
    search: "将输入框和短结果列表放在一起。点一项自动填入关键词，再提交就能试用命中和无结果两种反馈。",
    news: "用紧凑的报头和栏目切换建立阅读顺序。版面预览与导语共用一行，换到手机后按内容自然展开。",
    social: "把主题筛选放在讨论上方，在帖子内部完成互动。点击关注，观察状态和计数如何变化。",
    gallery: "用预览区展示分类方式，点选下方的作品标签后保留原有顺序，方便切换。",
    library: "把列表和所选资源的元信息并排摆放。试着切换条目，让使用者在进入详情前能先判断是否需要它。",
    retro: "用线框把站点横条、栏目和内容明确分区。栏目切换时只改主内容，保持导航稳定。",
    press: "用刊名、内容承诺和一张封面交代刊物定位。订阅入口放在首屏，往期目录放在下方供读者先试读。",
    media: "用固定的取景窗口组织一组镜头。点选分镜时保留标题和导航，让读者随时能回到上一幕。",
    letter: "用居中的称呼和短导语引入正文。展开后改用适合阅读的窄列，时间线给只想浏览重点的读者。",
    market: "用纵向列表展示商品，统一缩略图和名称的起点。选中后在操作区确认当前条目。",
  };
  const labelMap = {
    code: "编辑器与代码示例",
    money: "数据卡与趋势图",
    metric: "指标与分段查询",
    board: "列表与状态",
    shell: "终端与命令行",
    chat: "对话输入与快捷任务",
    docs: "目录与阅读区",
    motion: "沉浸式画面",
    enterprise: "方案索引",
    studio: "协作画板",
    shop: "商品橱窗",
    essay: "研究长文",
    object: "居中产品舞台",
    voice: "波形与音轨",
    stay: "条件与选项",
    search: "搜索与结果",
    news: "报头与头条",
    social: "动态与讨论",
    gallery: "错落作品墙",
    library: "资源目录",
    retro: "分区门户",
    press: "刊物与订阅",
    media: "影像分镜",
    letter: "信笺与时间线",
    market: "商品列表",
  };
  const scheme = {
    code: ["产品导航", "功能说明", "代码窗", "任务切换"],
    money: ["业务说明", "关键数字", "趋势图", "方案选择"],
    metric: ["时间筛选", "指标总览", "趋势曲线", "明细"],
    board: ["工作区", "进度汇总", "状态清单", "任务操作"],
    shell: ["功能说明", "环境切换", "命令输入", "运行结果"],
    chat: ["欢迎语", "消息输入", "常用任务", "回答区"],
    docs: ["目录", "文档标题", "分节正文", "继续阅读"],
    motion: ["编号", "全幅画面", "焦点标题", "场景切换"],
    enterprise: ["方案编号", "方案标题", "能力索引", "展开详情"],
    studio: ["工具栏", "文字区", "可切换画布", "画板目录"],
    shop: ["系列名", "商品展示", "款式选择", "商品详情"],
    essay: ["刊号", "研究标题", "导读", "章节"],
    object: ["产品名", "核心卖点", "产品视图", "参数目录"],
    voice: ["音轨信息", "波形", "进度条", "片段列表"],
    stay: ["出发意向", "筛选栏", "地点卡片", "查看选项"],
    search: ["关键词", "输入区", "筛选结果", "选择反馈"],
    news: ["报头", "头条插画", "导语", "相关报道"],
    social: ["小组名称", "主题标签", "动态列表", "回应"],
    gallery: ["展览标题", "筛选标签", "作品墙", "作品介绍"],
    library: ["资源标题", "分类", "条目列表", "元信息"],
    retro: ["站点横条", "栏目索引", "内容框", "导航"],
    press: ["刊头", "封面故事", "订阅表单", "往期内容"],
    media: ["序号", "取景窗口", "片名", "分镜导航"],
    letter: ["居中标题", "来信摘要", "公开信", "时间线"],
    market: ["分区标题", "商品图", "热度排行", "分类选择"],
  };
  const fontFace = (t) => {
    const family = (t[1] || "")
      .split(",")[0]
      .replace(/[^\w .-]/g, "")
      .trim();
    const serif =
      !/^sans-serif$/i.test(family) &&
      /serif|exposure|copernicus|b[o]wer|editorial|domaine|reckless|georgia|apris|arcadia/i.test(family);
    return `"${family}",${/mono|courier/i.test(family) ? "ui-monospace,Menlo,Consolas,monospace" : serif ? 'Georgia,"Songti SC","STSong","Noto Serif CJK SC",serif' : '-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",Arial,sans-serif'}`;
  };
  function lum(hex) {
    return [1, 3, 5].reduce((total, start, i) => {
      let x = parseInt(hex.slice(start, start + 2), 16) / 255;
      return total + [0.2126, 0.7152, 0.0722][i] * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
    }, 0);
  }
  const contrast = (a, b) => {
    let x = lum(a),
      y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  const isHex = (v) => /^#[a-f0-9]{6}$/i.test(v);
  const value = (v) => (/^[\d .%+e-]+(?:px|%|em)$/.test(v) || /^-?[\d.]+(?:px|em|%)?$/.test(v) ? v : "");
  function setType(el, t) {
    if (!el || !t) return;
    el.style.fontFamily = fontFace(t);
    el.style.fontSize = value(t[2]);
    el.style.fontWeight = value(t[3]);
    el.style.lineHeight = value(t[4]) || "normal";
    el.style.letterSpacing = value(t[5]) || "normal";
    el.style.textTransform = t[6] || "none";
  }
  const outline = (id, heading, sub, body) =>
    `<section class="module" id="chapter${id}"><div class="modTitle"><span>0${id}</span><h3>${heading}</h3><small>${sub}</small></div>${body}</section>`;
  const sampleTitle = (s) =>
    s.types.find((t) =>
      /^(?:h1|hero[- ]?display|display(-xl|-xxl)?|display-hero|hero-title|hero-heading)$/i.test(t[0]),
    ) ||
    s.types.find((t) => parseFloat(t[2]) <= 88) ||
    s.types[0];
  function palette(b, s) {
    const vals = [...new Set(Object.values(s.colors))];
    const colorful = vals.filter((x) => {
      const v = [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
      return Math.max(...v) - Math.min(...v) > 42;
    });
    const ink = b.palette.text;
    const tint = [b.palette.accent, ...colorful, ink].find((c) => contrast(c, b.palette.bg) > 1.45);
    return [
      tint,
      ...(b.blocks.length ? b.blocks : colorful.filter((c) => c !== tint)),
      b.palette.muted,
      b.palette.border,
      ink,
    ];
  }
  // The vector studies are generated from the current palette. No screenshots, logos or external media.
  function drawing(kind, variant = 0) {
    const svg = (x) =>
      `<svg viewBox="0 0 460 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class="sceneArt">${x}</svg>`;
    const col = (i) => `var(--pig${(i + variant) % 4})`;
    const ink = col(0);
    if (kind === "money" || kind === "metric") {
      const pts = Array.from({ length: 26 }, (_, i) => [
        6 + i * 18,
        225 - i * (6.7 - variant * 0.7) + 18 * Math.sin((i + 2) * 1.93 + variant) + 10 * Math.sin(i * 0.6),
      ]);
      const path = "M" + pts.map((p) => p.join(" ")).join("L");
      return svg(
        `<g stroke="var(--border)">${repeat(6, (i) => `<path d="M0 ${i * 44 + 21}h460" stroke-dasharray="3 4"/>`)}</g><path d="${path}V270H6Z" fill="${ink}" fill-opacity=".09"/><path d="${path}" stroke="${ink}" fill="none" stroke-width="4" stroke-linecap="round"/><circle cx="330" cy="${pts[18][1]}" r="7" fill="${ink}"/>`,
      );
    }
    if (kind === "voice")
      return svg(
        repeat(68, (i) => {
          const h =
            (Math.abs(Math.sin(i * 0.112 + variant)) * 0.75 + 0.23) * (Math.cos(i * 2.4) * 0.34 + 0.66) * 215;
          return `<rect width="4.4" height="${h}" y="${135 - h / 2}" x="${i * 6.9}" rx="2" fill="${ink}" opacity="${i < 32 + variant * 12 ? 1 : 0.34}"/>`;
        }),
      );
    return "";
  }
  const story = (b, ix) => {
    const [k, , title, , items] = b.example;
    if (k === "letter")
      return [
        "还记得第一版吗？那时这里只有一张白纸、一个输入框。我们把你们寄来的第一批建议贴满了整面墙。",
        "有人把每天反复执行的步骤画成了草图。我们照着试了一个星期，把五次点击缩成了两次。",
        "旧版本的记录会继续保留。下一次见面，我们想把测试的起点提前到第一张草图。",
      ][ix];
    if (k === "press" || k === "news" || k === "essay")
      return b.id === "ghost"
        ? [
            "清晨六点，第一班渡轮离岸。我们跟着码头管理员走完他每天重复的三公里。",
            "最后一位守塔人留下了三本笔记，记着风向、潮汐和来访船只的名字。",
            "一间由旧船舱改成的阅览室，如何让八十本书在四座岛屿间流动？",
          ][ix]
        : [
            `本期从「${items[0]}」开始。先看一组现场记录，再对照不同参与者提出的问题。`,
            `在「${items[1]}」中，我们把两个阶段的观察放在一起，看看哪些变化值得继续追踪。`,
            `「${items[2]}」整理了仍有争议的部分，也收录了读者为下一期提出的线索。`,
          ][ix];
    if (k === "docs")
      return [
        `在工作区中选择「${items[ix]}」，从示例项目开始。确认当前版本和访问范围后，保存为草稿。`,
        `打开「${items[ix]}」，逐项检查当前配置。修改后可以先预览变化，再决定是否保存。`,
        `完成「${items[ix]}」后，对照下方状态检查结果。若出现遗漏，可回到上一节继续编辑。`,
      ][ix];
    return `${title}　/　0${ix + 1}　${items[ix]}`;
  };
  function example(b, s) {
    const [k, usage, title, lead, items, cta] = b.example;
    const viz = ["money", "metric", "voice"].includes(k)
      ? `<div class="viz" data-art>${drawing(k)}</div>`
      : `<div class="uiInset">${window.atlasCover(b, s).replaceAll("wash-" + b.id, "inset-" + b.id)}</div>`;
    const byline = `<div class="byline">FORMA　/　${e(usage)}</div>`;
    const nav = `<div class="exnav"><b>Forma</b><span>${e(usage)}</span><span>01 — 03</span></div>`;
    const heading = `<h3 class="xtitle">${b.id === "stripe" ? "让项目进展<br>一目了然。" : e(title)}</h3>`;
    const intro = `${heading}<p class="xlead">${e(lead)}</p>`;
    const button = `<button class="xcta" data-example="next">${e(cta)} ${icon("right")}</button>`;
    const change = `<div class="xnav">${items.map((name, i) => `<button data-choice="${i}" aria-pressed="${!i}">${e(name)}</button>`).join("")}</div>`;
    const panel = `<div class="xpanel"><b data-choice-title>${e(items[0])}</b><strong data-number>${b.id === "stripe" ? "76%" : k === "metric" ? "12,840" : "¥48,250"}</strong>${viz}<div class="axis"><span>MON</span><span>WED</span><span>FRI</span><span>SUN</span></div></div>`;
    const catalog = `<div class="xrows">${items.map((name, i) => `<button data-choice="${i}" aria-pressed="${!i}"><small>0${i + 1}</small>${e(name)}${icon("out")}</button>`).join("")}</div>`;
    const storyText = `<p class="storyline" data-story>${e(story(b, 0))}</p>`;
    const input = (type, placeholder) =>
      `<form class="xform"><input required aria-label="${placeholder}" type="${type}" autocomplete="off" placeholder="${placeholder}" maxlength="120"><button class="xcta">${e(cta)} ${icon("right")}</button></form>`;
    const tile = (i) =>
      `<button data-choice="${i}" aria-pressed="${i === 0}"><small>0${i + 1}</small> <b>${e(items[i])}</b>${icon("right")}</button>`;
    const consoleUI = `<div class="xconsole"><div class="consoleTitle"><i></i><i></i><i></i><span data-choice-title>${e(items[0])}</span></div><pre data-console></pre></div>`;
    let html = "";
    switch (k) {
      case "money":
        html = `${nav}<div class="xsplit"><div>${byline}${intro}${button}</div>${panel}</div>${change}`;
        break;
      case "metric":
        html = `${nav}<div class="xsplit">${intro}</div>${change}${panel}`;
        break;
      case "board":
        html = `${nav}<div class="boardBody"><div>${intro}<div class="progress"><i></i></div><small data-completed>已完成 1 / 3</small></div><div class="taskList">${items.map((item, i) => `<button data-task aria-pressed="${i === 0}"><i></i><small>F–0${i + 1}</small>${e(item)}<span>${i === 0 ? "完成" : "待办"}</span></button>`).join("")}</div></div>`;
        break;
      case "voice":
        html = `${nav}<div class="xsplit"><div class="uiInset">${window.atlasCover(b, s).replaceAll("wash-" + b.id, "inset-" + b.id)}</div><div>${byline}${heading}<span data-choice-title>${items[0]}</span>${viz}${change}</div></div>`;
        break;
      case "object":
        html = `${nav}<div class="xsplit"><div>${intro}${change}<p class="xlead" data-choice-title></p></div>${viz}</div>`;
        break;
      case "motion":
      case "media":
        html = `<div class="xsplit"><div>${byline}${intro}${button}</div>${viz}</div>${change}<p class="xlead" data-choice-title></p>`;
        break;
      case "enterprise":
        html = `${nav}<div class="xsplit"><div>${byline}${intro}</div>${catalog}</div><div class="xdetail"><strong data-choice-title>${items[0]}</strong></div>`;
        break;
      case "studio":
        html = `${nav}<div class="xsplit"><div>${intro}${change}<p class="xlead" data-choice-title></p></div>${viz}</div>`;
        break;
      case "shop":
        html = `${nav}<div class="xsplit">${viz}<div>${byline}${intro}${change}<strong data-choice-title>${items[0]}</strong>${button}</div></div>`;
        break;
      case "news":
        html = `<div class="newshead"><b>FORMA</b> <small>VOL. 06　/　周末特刊</small></div>${change}<div class="xsplit">${viz}<div>${intro}${storyText}</div></div>`;
        break;
      case "press":
        html = `<div class="xsplit"><div>${byline}${intro}${input("email", "输入邮箱")}</div><div class="issue"><div class="issuePreview"><small>${e(title)}　 /　 第六期</small><b data-issue>${e(items[0])}</b><span>${e(lead)}</span></div><div>VOL. 0<span data-index>1</span>　/　<b data-choice-title>${items[0]}</b></div></div></div>${change}${storyText}`;
        break;
      case "essay":
        html = `${nav}<div class="essayIntro">${byline}${intro}</div><div class="xsplit">${catalog}${storyText}</div>`;
        break;
      case "letter":
        html = `<div class="envelope"><div class="pencillines" aria-hidden="true">${repeat(9, (i) => `<svg style="left:${[1, 32, 68, 82, -6, 84, 15, 49, 78][i]}%;top:${[8, -4, 1, 19, 51, 62, 78, 91, 85][i]}%;transform:rotate(${((i % 3) - 1) * 15}deg)" viewBox="0 0 176 60"><path d="${["M4 51Q-1 24 45 6T15 31Q69 64 37 50T82 24Q59 55 106 21Q84 49 126 27L170 10", "M7 37C51 27 114 -27 64 24S5 68 48 43S106 1 92 31Q65 64 118 21Q88 57 162 12M48 50L146 36", "M2 50Q32 -13 33 16T61 10Q27 72 87 28Q130 -3 117 11Q63 65 154 24M34 38L171 7"][i % 3]}"/></svg>`)}</div><div>${byline}${intro}<button class="xcta" data-example="letter" aria-expanded="false">${e(cta)} ${icon("down")}</button></div></div><div class="letterText" hidden>${items.map((t, i) => `<h4>${e(t)}</h4><p>${e(story(b, i))}</p>`).join("")}</div>${change}${storyText}`;
        break;
      case "gallery":
        html = `<div class="xsplit"><div>${heading}${change}</div>${viz}</div><div class="prints">${repeat(3, tile)}</div><p class="xlead" data-choice-title>${items[0]}</p>`;
        break;
      case "search":
      case "chat":
        html = `${nav}<div class="xcenter">${intro}${input("text", k === "search" ? "输入关键词" : "输入一段文字")}${change}</div>`;
        break;
      case "code":
        html = `${nav}<div class="xsplit"><div>${intro}${button}</div>${consoleUI}</div>${change}`;
        break;
      case "shell":
        html = `<div class="xcenter">${byline}${intro}</div>${consoleUI}${change}`;
        break;
      case "retro":
        html = `${nav}<div class="xsplit">${catalog}<div>${heading}${viz}<b data-choice-title>${items[0]}</b></div></div>`;
        break;
      case "docs":
        html = `${nav}<div class="docbox">${catalog}<div>${intro}<h4 data-choice-title>${items[0]}</h4>${storyText}${button}</div></div>`;
        break;
      case "library":
        html = `${intro}<div class="xsplit">${catalog}<div class="xpanel"><b data-choice-title>${items[0]}</b><div class="xmeta">${icon("layers")} README　/　v1.0</div>${button}</div></div>`;
        break;
      case "social":
        html = `<div class="discussion">${intro}${change}<div class="post"><b>Forma　·　<span data-choice-title>${items[0]}</span></b><p>先投一票吧。我们会把大家最想了解的部分放进下次讨论。</p><button data-example="like" aria-pressed="false">${icon("plus")} 感兴趣　12</button></div></div>`;
        break;
      case "market":
      case "stay":
        html = `${nav}<div class="xsplit"><div>${intro}</div>${viz}</div><div class="offers">${repeat(3, tile)}</div><div class="selection"><span data-choice-title>${items[0]}</span>${button}</div>`;
        break;
      default:
        throw new Error("Unknown design example");
    }
    return `<div id="sceneFrame"><div class="scene skin scene-${k}" data-theme="${b.id}">${html}<div class="xresponse" role="status" hidden></div></div></div>`;
  }
  // Fictional sample projects for the developer-facing layouts. Display only.
  const snippets = {
    github: [
      "src/\n  index.js\n  ui.js\ntest/\n  ui.test.js",
      "review #24\n+ 16 lines   − 6 lines\n\n2 approvals\nAll tests passed",
      "v2.4.0\n+ Export as SVG\n+ Keyboard navigation",
    ],
    cursor: [
      "const label = 'Save'\nbutton.textContent = label",
      "− const label = 'Save'\n+ const label = 'Save draft'",
      "<button>\n  Save draft\n</button>",
    ],
    bitbucket: [
      "src/ui.js      +12  −4\nui.spec.js     +19  −1",
      "Unit tests     12 / 12\nBuild          Passed",
      "ui.js:24\nKeep the original label\nwhen the form is empty.",
    ],
    composio: [
      "const app = connect('calendar')",
      "app.on('meeting.added', notify)",
      "notify({ title: 'Weekly review' })",
    ],
    expo: ["npm run start", "build({ platform: 'ios' })", "publish({ channel: 'preview' })"],
    langchain: ["const input = 'Design tokens'", "const docs = search(input)", "answer({ input, docs })"],
    nuxt: [
      "pages/\n  index.vue\n  about.vue",
      '<NuxtLink to="/about">\n  About\n</NuxtLink>',
      "const { data } = await useFetch(\n  '/api/notes'\n)",
    ],
    prisma: [
      "model Note {\n  id Int @id\n  title String\n}",
      "npx prisma validate",
      "await prisma.note.findMany({\n  take: 8\n})",
    ],
    replit: ["const note = 'Draft 01'\nconsole.log(note)", "<article>Draft 01</article>", "> Draft 01"],
    resend: ["const subject = 'A new issue'", "const body = render(issue)", "preview({ subject, body })"],
    supabase: [
      "create table notes (\n  title text\n);",
      "select title from notes;",
      "insert into notes (title)\nvalues ('Draft 01');",
    ],
    svelte: [
      "let count = $state(0)",
      "const add = () => count++",
      "<button onclick={add}>\n  {count}\n</button>",
    ],
    tailwindcss: ["grid grid-cols-2 gap-4", "text-lg font-medium", "hover:underline"],
    voltagent: [
      "const role = 'Editor'",
      "const tools = [proofread, format]",
      "history.map(step => step.name)",
    ],
    mongodb: [
      "db.createCollection('notes')",
      "db.notes.insertOne({ title: 'Draft' })",
      "db.notes.find({ title: 'Draft' })",
    ],
    circleci: ["setup --node", "npm run test", "npm run build"],
    docker: ["docker pull node:alpine", "docker compose up", "docker compose ps"],
    hashicorp: ["terraform init", "terraform plan", "terraform validate"],
    netlify: ["preview --local", "npm run build", "check ./dist"],
    "opencode.ai": ["find ./src -name '*.ts'", "git diff --stat", "npm test"],
    planetscale: ["branch create preview", "schema diff preview", "explain select id from notes"],
    vercel: ["preview --branch dev", "build --production", "logs --tail"],
    vite: ["npm install", "npm run dev", "npm run build"],
    warp: ["history", "pwd", "shortcuts --list"],
  };
  function updateChoice(b, i) {
    const [k, , , , items] = b.example;
    const scene = root.querySelector(".scene");
    scene.dataset.index = String(i);
    const change = (key, val) => {
      const el = scene.querySelector(key);
      if (el) el.textContent = val;
    };
    scene
      .querySelectorAll("[data-choice]")
      .forEach((el) => el.setAttribute("aria-pressed", +el.dataset.choice === i));
    change("[data-choice-title]", items[i]);
    change("[data-index]", String(i + 1));
    change("[data-issue]", items[i]);
    change("[data-story]", story(b, i));
    change(
      "[data-number]",
      (b.id === "stripe"
        ? ["76%", "128", "12"]
        : k === "metric"
          ? ["12,840", "8,240", "6,910"]
          : ["¥48,250", "¥18,040", "¥8,620"])[i],
    );
    const art = scene.querySelector("[data-art]");
    if (art) art.innerHTML = drawing(k, i);
    const form = scene.querySelector(".xform input[type=text]");
    if (form) form.value = items[i];
    if (k === "code" || k === "shell") {
      const snippet = snippets[b.id]?.[i] || items[i];
      change(
        "[data-console]",
        k === "shell"
          ? `$ ${snippet}\n\n  →  ${items[i]}\n  ✓  checks passed\n  ✓  completed in ${32 + i * 12} ms\n\n$ _`
          : `// ${b.example[1]}  /  0${i + 1}\n// ${items[i]}\n\n${snippet}\n\n// ✓ preview`,
      );
    }
  }

  const cell = (k, v) => `<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`;
  function typeRole(n) {
    if (/^h[1-6]$/i.test(n)) return n.slice(1) + " 级标题";
    if (/hero|display/i.test(n)) return "展示标题";
    if (/heading|title/i.test(n)) return "标题";
    if (/body|paragraph|^p$/i.test(n)) return "正文";
    if (/caption|small|label/i.test(n)) return "辅助文字";
    if (/button|cta/i.test(n)) return "按钮";
    if (/mono|code|^pre$/i.test(n)) return "等宽代码";
    if (n === "a") return "链接";
    if (n === "input") return "表单";
    return "";
  }
  function typeRows(s) {
    const body = s.types.findIndex((t) => /^(p|body|body-md|body text|body regular)$/i.test(t[0]));
    const summary = new Set([0, body > 0 ? body : Math.floor(s.types.length / 2), s.types.length - 1]);
    if (summary.size < 3) summary.add(1);
    return s.types
      .map(
        (
          t,
          i,
        ) => `<div class="face ${summary.has(i) ? "keySize" : ""}" data-face="${i}"><div><b>${typeRole(t[0])} ${e(t[0])}</b><strong>${e(t[2])} · ${e(t[3])}</strong>
   <span>${e(t[1].split(",")[0].replaceAll('"', ""))}</span><small>行高 ${e(t[4] || "默认")}　字距 ${e(t[5] || "默认")}</small></div>
   <div class="letters"><span></span></div><button class="plainCopy" data-type="${i}" title="复制文字 CSS" aria-label="复制 ${e(t[0])} 样式">${icon("copy")}</button></div>`,
      )
      .join("");
  }
  function showText(s, text) {
    root.querySelectorAll(".face").forEach((el, i) => {
      const letters = el.querySelector(".letters span");
      letters.textContent = text || "Aa 设计 0123";
      setType(letters, s.types[i]);
    });
  }
  const colors = (s) =>
    Object.entries(s.colors)
      .map(
        ([name, c]) =>
          `<button data-color="${e(c)}" title="复制 ${e(name)} · ${c}"><i style="background:${c}"></i><b>${e(roleNames[name] || name)}</b><small>${c.toUpperCase()} ${icon("copy")}</small></button>`,
      )
      .join("");
  const states = ["默认", "悬停", "按下", "禁用"];
  function componentStyle(b, s, key) {
    const [name, props] = s.components[key];
    const fill = isHex(props.backgroundColor) ? props.backgroundColor : b.palette.bg;
    const ink = isHex(props.textColor) ? props.textColor : b.palette.text;
    const text =
      contrast(fill, ink) >= 4.5
        ? ink
        : Object.values(s.colors)
            .filter(isHex)
            .sort((a, c) => contrast(fill, c) - contrast(fill, a))[0];
    const possible = contrast(fill, text) >= 4.5;
    const type = props.typography
      ? s.types.find((t) => t[0] === props.typography)
      : props.fontSize
        ? [
            "",
            props.fontFamily || b.font,
            props.fontSize,
            props.fontWeight,
            props.lineHeight,
            props.letterSpacing,
          ]
        : null;
    return { name, props, fill, text, possible, type, changed: !possible || ink !== text };
  }
  function category(n) {
    if (/icon-button|button-icon|orb|carousel-control|swatch|circular/i.test(n)) return "图标";
    if (/input|search|textarea|select|form|field|radio|checkbox|toggle/i.test(n)) return "表单";
    if (/badge|chip|tag|pill(?!.*button)/i.test(n) && !/(button|btn)/i.test(n)) return "标签";
    if (/button|cta|^btn/i.test(n)) return "按钮";
    if (/link|^a /i.test(n)) return "链接";
    if (/table|row|price|stat-|cell/i.test(n)) return "数据";
    if (/nav|header|footer|bar|tab|toc|menu|rail/i.test(n)) return "导航";
    if (/card|tile|panel|aside|article|testimonial|pricing/i.test(n)) return "卡片";
    if (/code|terminal/i.test(n)) return "代码";
    if (/image|photo|gallery|video|thumbnail|media|screenshot/i.test(n)) return "媒体";
    return "内容区";
  }
  function piece(name) {
    switch (category(name)) {
      case "按钮":
        return (
          (/disabled/i.test(name)
            ? "暂不可用"
            : /secondary|tertiary/i.test(name)
              ? "稍后处理"
              : /hover/i.test(name)
                ? "继续"
                : /active|pressed/i.test(name)
                  ? "已确认"
                  : /inverse|dark/i.test(name)
                    ? "查看详情"
                    : "开始体验") + icon(/active|pressed/i.test(name) ? "done" : "right")
        );
      case "图标":
        return icon(/search|orb/i.test(name) ? "search" : /carousel/i.test(name) ? "right" : "plus");
      case "表单":
        return /radio|checkbox|toggle/i.test(name)
          ? icon("done") + "已选择"
          : /select/i.test(name)
            ? "按日期" + icon("down")
            : icon("search") + (/focus/i.test(name) ? "输入内容│" : "查找内容…");
      case "导航":
        return "<b>首页</b> 作品 关于";
      case "标签":
        return icon("done") + "已完成";
      case "链接":
        return "查看详情" + icon("out");
      case "数据":
        return "<b>04</b> 交付 <strong>76%</strong>";
      case "卡片":
        return '<span class="sampleBox">本周进度<strong>76%</strong><i></i></span>';
      case "代码":
        return "<code>npm run dev</code>";
      case "媒体":
        return icon("play") + "播放";
      default:
        return '<span class="sampleBox"><b>本期精选</b>阅读更多</span>';
    }
  }
  function showcase(b, s, i) {
    const { name, props, fill, text, possible, type, changed } = componentStyle(b, s, i);
    const output = $("#piece");
    output.removeAttribute("style");
    setType(output, type);
    output.style.backgroundColor = possible ? fill : b.palette.bg;
    output.style.color = possible ? text : b.palette.text;
    output.style.borderRadius = value(props.rounded) || "0";
    if (props.border) output.style.border = props.border;
    else if (isHex(props.borderColor)) output.style.border = "1px solid " + props.borderColor;
    output.style.padding = (props.padding || "0").replace(/[0-9.]+px/g, (v) => `min(${v}, 9%)`);
    if (props.height) output.style.minHeight = `min(${value(props.height)}, 160px)`;
    if (props.shadow) output.style.boxShadow = props.shadow;
    if (props.gap) output.style.gap = `min(${value(props.gap)}, 16px)`;
    if (props.size) output.style.width = output.style.height = `min(${value(props.size)}, 110px)`;
    if (props.width) output.style.width = `min(${value(props.width)}, 100%)`;
    output.innerHTML = piece(name);
    $("#pieceName").textContent = name;
    $("#pieceValues").innerHTML = Object.entries(props)
      .map(([k, v]) => cell(k, v))
      .join("");
    $("#pieceNote").textContent =
      (changed ? "样张文字对比度不足时已从同源色中改选可读组合。" : "") +
      "样张为示意，内容和尺寸适配展示区。参数栏保留来源数值。";
    $("#parts").value = String(i);
  }
  function applyState(b, s, i) {
    const button = $("#demobutton");
    const type = [/primary(?!.*(?:press|active|disabled|hover))/i, /hover/i, /pressed|active/i, /disabled/i][
      i
    ];
    let found = s.components.findIndex(([n]) => /button|cta/i.test(n) && type.test(n));
    if (i === 0 && found === -1) {
      found = s.components.findIndex(
        ([n, p]) =>
          /button|^a |cta/i.test(n) && p.backgroundColor === b.buttonBg && p.textColor === b.onAccent,
      );
    }
    const x = found < 0 ? null : componentStyle(b, s, found);
    const actual =
      x && x.possible && isHex(x.props.backgroundColor) && isHex(x.props.textColor) && !x.changed;
    button.style.background = actual ? x.fill : b.buttonBg;
    button.style.color = actual ? x.text : b.onAccent;
    button.style.borderRadius = (x && value(x.props.rounded)) || b.buttonRadius;
    button.dataset.state = String(i);
    button.disabled = i === 3;
    $("#stateNote").textContent = actual
      ? `${b.source === "measured" ? "官网实测" : "规范"} · ${x.name}`
      : `${states[i]}效果为交互示意，使用本页配色。`;
    root
      .querySelectorAll("[data-state-index]")
      .forEach((node, j) => node.setAttribute("aria-pressed", j === i));
    $("#demoFeedback").textContent = "";
  }
  function typeCSS(t) {
    return (
      [
        "font-family: " + t[1],
        ...["font-size", "font-weight", "line-height", "letter-spacing", "text-transform"].map((k, i) =>
          t[i + 2] ? k + ": " + t[i + 2] : null,
        ),
      ]
        .filter(Boolean)
        .join(";\n") + ";"
    );
  }
  function exportCSS(s) {
    return (
      ":root {\n" +
      ["colors", "space", "radius"]
        .flatMap((k) =>
          Object.entries(s[k]).map(
            ([name, v], i) =>
              "  --" +
              k +
              "-" +
              (i + 1) +
              "-" +
              name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "") +
              ": " +
              v +
              ";",
          ),
        )
        .join("\n") +
      "\n}\n" +
      s.types.map((t, i) => `.type-${i + 1} {\n  ${typeCSS(t).replaceAll("\n", "\n  ")}\n}`).join("\n")
    );
  }
  function usage(b) {
    const goal = $("#goal").value.trim() || b.example[1];
    return `${invoke(b)}\n任务：${goal}。依次处理${scheme[b.example[0]].join("、")}。先说明版式和字号层级，再实现页面。保留现有业务数据与交互，遵守原文的字体、色板、间距、组件状态、圆角和边框，不使用品牌标志。检查 390px 下的折叠、换行和触控目标，列出实际使用的色值和调整。`;
  }
  function layoutNote(text) {
    const safe = e(
      text
        .replace(/^[-*] /, "")
        .replaceAll("**", "")
        .replaceAll(String.fromCharCode(96), ""),
    );
    const grid = text.match(/^(\w+) · grid · ([0-9.px ]+) · ([0-9.]+px)$/);
    if (grid) {
      const tracks = grid[2].split(" ").filter(Boolean),
        widths = tracks.map((x) => parseFloat(x));
      if (widths.every(Number.isFinite) && widths.length > 0) {
        const columns = widths.map((v) => `minmax(0, ${v}fr)`).join(" ");
        return `<details class="gridSketch"><summary>${e(grid[1])} · ${widths.length} 列网格 · ${e(grid[3])}<i style="grid-template-columns:${columns}">${repeat(widths.length, () => "<b></b>")}</i></summary>${safe}</details>`;
      }
    }
    const max = text.match(/^(\w+) · max-width: ([0-9.]+)px$/);
    if (max) return `${safe}<i class="limitBar"><b style="width:${Math.min(100, +max[2] / 14.4)}%"></b></i>`;
    return safe;
  }
  function layout(b, s) {
    const [k] = b.example;
    const structure = scheme[k];
    return `<p class="useCase">${suggestions[k]}</p><div class="wire" data-wire="${k}">${structure.map((v, i) => `<div><small>0${i + 1}</small> ${v}</div>`).join("")}</div>
    <p class="guideNote">上图是本例的内容分区。下列数据来自${b.source === "bundled" ? "规范中的布局说明。" : "官网的不同容器，宽度基于 1440px 视口。"}</p>
    <ul class="layoutNotes">${s.layout.map((t) => `<li>${layoutNote(t)}</li>`).join("")}</ul>
    ${s.breakpoints?.length ? `<h4 class="ruleHeading">响应式断点 · 规范原文</h4><div class="ruleGrid">${s.breakpoints.map(([name, width, hint]) => `<div><b>${e(name)}</b><code>${e(width)}</code><span>${e(hint)}</span></div>`).join("")}</div>` : ""}`;
  }
  // Bind each reference to the same component index as the inspector.
  function sourceRow(s, i) {
    const [name, p] = s.components[i];
    const color = [p.backgroundColor, p.textColor, p.borderColor].find(isHex);
    const details = [];
    if (color) details.push(color.toUpperCase());
    if (p.rounded) details.push(parseFloat(p.rounded) > 9999 ? "全圆角" : "圆角 " + p.rounded);
    else if (p.padding) details.push("内边距 " + p.padding);
    else if (p.fontSize) details.push("字号 " + p.fontSize);
    return `<button data-source-part="${i}"><span>${color ? `<i style="background:${color}"></i>` : ""}${e(name)}</span><small>${e(details.join(" · "))}</small>${icon("right")}</button>`;
  }
  function build(b, s) {
    const measured = b.source === "measured",
      [kind, usageName] = b.example;
    const groups = [...new Set(s.components.map(([n]) => category(n)))];
    const source = measured
      ? `<a target="_blank" rel="noopener noreferrer" href="${e(b.sample.url)}">官网实测 · ${e(b.sample.section)} ${icon("out")}</a>`
      : "内置 DESIGN.md";
    const action = measured
      ? `<a href="${e(b.upstream)}" target="_blank" rel="noopener noreferrer">上游原文 ${icon("out")}</a>`
      : `<button data-copy="markdown">${icon("copy")}复制原文</button>`;
    const pairs = [
      ["正文", b.palette.text, b.palette.bg],
      ["辅助文字", b.palette.muted, b.palette.surface],
      ["按钮", b.onAccent, b.buttonBg],
    ];
    return `<header class="guideHeading"><div><div class="guideSource">${source}<span> / </span>${e(usageName)}</div>
    <h2>${e(b.name)}<small>设计图鉴</small></h2></div><div class="gActions">${action}<button class="black" data-copy="prompt">${icon("copy")}复制重做指令</button></div></header>
    <nav class="localNav" aria-label="图鉴章节">${slots.map((v, i) => `<button data-chapter="${i}" aria-pressed="${i === 0}" aria-label="${v}"><span>${v}</span><span>${shortSlots[i]}</span></button>`).join("")}</nav>
    <div class="guideBody">
     <section id="chapter0"><div class="exTools"><strong>${labelMap[kind]}</strong><span>原创交互示例</span><button class="annotate" aria-controls="annotations" data-ex="inspect" aria-expanded="false">${icon("sliders")}看标注</button><div><button data-screen="wide" aria-pressed="true">自适应</button><button data-screen="phone" aria-pressed="false">390px</button></div></div>
      <div id="annotations" hidden><div role="group" aria-label="标注对象">${["标题", "正文", "控件", "留白"].map((label, i) => `<button data-mark="${i}">${label}</button>`).join("")}</div><output id="observation"></output></div>
      ${example(b, s)}
      <div class="demoCaption"><button data-ex="evidence">查看封面设计依据 ${icon("down")}</button><button data-chapter="6">用这个风格做页面 ${icon("right")}</button></div>
     </section>
     ${outline(
       1,
       "组件库",
       s.components.length + (measured ? " 个实测样本" : " 个组件与状态"),
       `<div class="liveKit skin">
          <div class="kitNav"><b>Forma</b>${b.example[4].map((it, i) => `<button data-kit="${i}" aria-pressed="${!i}">${e(it)}</button>`).join("")}</div>
          <div class="kitMain">
            <div class="kitCard">
              <small id="kitType"></small><strong id="kitName"></strong><span id="kitCaption"></span>
              <button data-ex="kitNext" id="kitAction">下一项 ${icon("right")}</button>
            </div>
            <div class="widget">
       <div class="livebox"><h4>按钮状态</h4><div class="stateBar">${states.map((v, i) => `<button data-state-index="${i}">${v}</button>`).join("")}</div><button id="demobutton">保存更改 ${icon("right")}</button><small id="stateNote"></small><span role="status" id="demoFeedback"></span></div>
       <div class="livebox"><h4>输入框</h4><label class="gfield">${icon("search")}<input type="search" id="searchParts" placeholder="筛选下方组件或属性" aria-label="筛选下方组件或属性"></label><span id="countParts"></span></div></div>
          </div>
        </div>
        <div id="coverEvidence">
          <div class="skin uiInset">${window.atlasCover(b, s).replaceAll("wash-" + b.id, "detail-" + b.id)}</div>
          <div class="sourceParts"><b>封面设计依据</b><p>${e(b.cover[1])}</p>
          ${b.cover[2].map((i) => sourceRow(s, i)).join("")}</div>
        </div>
        <p class="guideNote">${measured ? "点选元素，核对官网实测的 CSS。" : "点选组件，核对 DESIGN.md 中的参数。"} 封面与示例按容器缩放，必要时选用同源高对比文字色。未定义的控件和状态仅作示意。</p>
       <div class="partTypes" role="group" aria-label="组件分类">${["全部", ...groups].map((name, i) => `<button data-group="${name}" aria-pressed="${!i}">${name}</button>`).join("")}</div>
<div class="componentShelf">${s.components.map(([name], i) => `<button data-piece="${i}"><div class="pieceThumb skin"><span></span></div><small title="${e(name)}">${category(name)} · ${e(name)}</small></button>`).join("")}</div><button class="unfold" data-ex="moreParts" aria-expanded="false">展开全部组件 ${icon("down")}</button><details id="partDetails"><summary>查看组件参数与来源</summary>       <div class="partBar"><button data-ex="prev" aria-label="上个组件">${icon("back")}</button><select id="parts" aria-label="选择组件"></select><button data-ex="next" aria-label="下个组件">${icon("right")}</button></div>
       <div class="pieceInspect"><div class="pieceDemo skin"><div id="piece"></div></div><div id="propInfo"><b id="pieceName"></b><dl id="pieceValues"></dl><button class="copyProps" data-ex="props">${icon("copy")}复制该组件参数</button></div></div>
       <p class="guideNote" id="pieceNote"></p></details>`,
     )}
     ${outline(
       2,
       "配色",
       Object.keys(s.colors).length + " 个色彩角色 · 点击复制 HEX",
       `<div class="pairs">${pairs.map(([l, f, g]) => `<div style="color:${f};background:${g}"><strong>Aa</strong>${l}<b>${contrast(f, g).toFixed(2)}∶1</b></div>`).join("")}</div>
      <div class="chipGrid">${colors(s)}</div>
      <p class="guideNote">上方为预览使用的文字配对。${b.fallback.length ? "为保证可读性或补足角色，同源改选了 " + b.fallback.join("、") + "。" : ""}色块保留来源中的数值。</p>`,
     )}
     ${outline(3, "页面布局", labelMap[kind], layout(b, s) + `<button class="unfold" data-chapter="0">回到交互实例 ${icon("right")}</button>`)}
     ${outline(
       4,
       "间距与圆角",
       "间距 · 圆角 · 投影",
       `<div class="dimensionGrid"><div><h4>间距标尺</h4>${Object.entries(s.space)
         .map(
           ([k, v]) =>
             `<div class="spaceRow"><span>${e(k)}</span><div><b style="width:${value(v)}"></b></div><code>${e(v)}</code></div>`,
         )
         .join("")}</div>
       <div><h4>圆角</h4><div class="corners">${Object.entries(s.radius)
         .map(
           ([k, v]) =>
             `<div><i style="border-top-left-radius:${value(v)}"></i><span>${e(k)}</span><code>${e(v)}</code></div>`,
         )
         .join("")}</div>
       <h4>投影</h4><div class="depths">${s.shadows.length ? s.shadows.map((v, i) => `<div><i data-shadow="${i}"></i><code>${e(v)}</code></div>`).join("") : '<p class="guideNote">未提取到独立投影值，示例保留平面呈现。</p>'}</div></div></div>
       <p class="guideNote">窄屏标尺最大显示到容器宽度，参数按原值标注。极大圆角在小控件上会呈现为胶囊。</p>`,
     )}
     ${outline(
       5,
       "字体层级",
       s.types.length + " 种样式",
       `<div class="typeControl"><input id="phrase" maxlength="50" aria-label="自定义样张文字" placeholder="输入文字，试排全部层级" value="Aa 设计 0123"><button data-ex="reset">恢复默认</button></div>
      <p class="guideNote">可试排自己的文案。展开查看原始字号，缺少的字体由系统替代。</p><div class="faces">${typeRows(s)}</div><button class="unfold" data-ex="expand" aria-expanded="false">按原字号展开 ${s.types.length} 种样式 ${icon("down")}</button>`,
     )}
     ${outline(
       6,
       "实际使用",
       "一份任务只选一个品牌",
       `<label class="goalLabel">想做什么页面？<input id="goal" value="按 ${e(b.name)} 的设计规范重做${e(usageName)}" maxlength="200"></label><p class="usage" id="promptView"></p><div class="gActions"><button class="black" data-ex="custom">${icon("copy")}复制专用指令</button><button data-ex="css">复制 CSS 变量与排版</button><button data-copy="skill">复制 Skill 命令</button></div>
      <div class="originInfo"><b>参数来源</b><p>${measured ? `${e(s.sampled.slice(0, 10))} 在品牌公开页面测得 ${s.elements} 个元素的样式，字号、间距、组件和布局为该页面的样本。未收录上游文档内容。<a target="_blank" rel="noopener noreferrer" href="https://github.com/OasisAtlas/design-atlas/blob/main/css-details.json">查看采样记录 ↗</a>` : "从随库 DESIGN.md 提取。可展开原文查阅布局细节、响应规则、组件使用限制等说明。"} 这套应用示例为独立创作，间距和字号会适配容器，交互只在本机演示，不会发出请求。</p>
      ${measured ? action : `<details id="readSpec"><summary>阅读完整 DESIGN.md</summary><pre></pre></details>`}</div>`,
     )}
    </div>`;
  }

  function displayKit(b, s) {
    const parts = s.components;
    const { refs, bgOf, readable, main, row, body } = window.atlasDesign(b, s);
    const find = (re) => [...new Set([...refs, ...parts.keys()])].find((i) => re.test(parts[i][0]));
    const card = find(/card|^article |panel|mockup|tile/i);
    const nav = find(/top-nav|nav-bar|global-nav|^nav |^header |^navigation/i);
    const field = find(/text-input|search-bar|^input |^textarea |^inputs/i);
    const label = root.querySelector(".kitCard");
    const bar = root.querySelector(".kitNav");
    const input = root.querySelector(".gfield");
    const style = (el, props, base, defaultRadius) => {
      const col = bgOf(props, base);
      el.style.backgroundColor = col;
      el.style.color = readable(col, props?.textColor);
      el.style.borderRadius = props?.rounded || defaultRadius;
      if (props?.border) el.style.border = props.border;
      if (isHex(props?.borderColor)) el.style.borderColor = props.borderColor;
      if (props?.padding) el.style.padding = props.padding.replace(/[\d.]+px/g, (n) => `min(${n}, 24px)`);
    };
    style(label, parts[card]?.[1], b.palette.surface, b.radius);
    style(bar, parts[nav]?.[1], b.palette.bg, "0");
    style(input, parts[field]?.[1], b.palette.surface, b.radius);
    input.style.setProperty("--fieldInk", input.style.color);
    if (main.padding)
      $("#kitAction").style.padding = main.padding.replace(/[\d.]+px/g, (n) => `min(${n},22px)`);
    const ty = s.types.find((t) => t[0] === main.typography);
    if (ty) setType($("#kitAction"), ty);
    const title = $("#kitName");
    title.style.fontFamily = fontFace(row);
    title.style.fontWeight = row[3];
    if (row[5]) title.style.letterSpacing = row[5];
    $("#kitCaption").style.fontFamily = fontFace(body);
    $("#kitCaption").style.fontWeight = body[3];
    let activeKit = 0;
    function change(i) {
      activeKit = i;
      bar.querySelectorAll("button").forEach((btn, n) => btn.setAttribute("aria-pressed", i === n));
      $("#kitType").textContent = b.example[1] + "     /     0" + (i + 1);
      $("#kitName").textContent = b.example[4][i];
      $("#kitCaption").textContent = b.example[3];
    }
    change(0);
    bar.onclick = (ev) => {
      const n = ev.target.closest("[data-kit]");
      if (n) change(+n.dataset.kit);
    };
    $("#kitAction").onclick = () => change((activeKit + 1) % 3);
    $("#kitAction").title = "切换卡片内容";
  }
  function draw(b, s) {
    const scene = root.querySelector(".scene");
    root.querySelectorAll(".skin").forEach((x) => skin(x, b));
    const paletteValues = palette(b, s);
    paletteValues.slice(0, 4).forEach((v, i) => root.style.setProperty("--pig" + i, v));
    const t = sampleTitle(s);
    const body = s.types.find(
      (row) =>
        /^(?:p|body|body-md|body-lg|body text|body-regular)$/i.test(row[0]) &&
        parseFloat(row[2]) >= 14 &&
        parseFloat(row[2]) <= 21,
    );
    scene.style.setProperty("--display", fontFace(t));
    scene.style.setProperty("--heading-size", value(t[2]));
    scene.style.setProperty("--heading-weight", value(t[3]));
    const ratio = (row) =>
      row[4]?.endsWith("px") ? parseFloat(row[4]) / parseFloat(row[2]) : parseFloat(row[4]);
    if (ratio(t)) scene.style.setProperty("--leading", String(Math.max(1.06, Math.min(1.4, ratio(t)))));
    if (body && ratio(body))
      scene.style.setProperty("--body-leading", String(Math.max(1.4, Math.min(1.85, ratio(body)))));
    scene.style.setProperty(
      "--tracking",
      parseFloat(t[5]) && t[5].endsWith("px")
        ? parseFloat(t[5]) / parseFloat(t[2]) + "em"
        : value(t[5]) || "normal",
    );
    if (body) {
      scene.style.fontFamily = fontFace(body);
      scene.style.setProperty("--body-size", value(body[2]));
      scene.style.setProperty("--body-weight", value(body[3]));
    }
    const spaces = Object.values(s.space);
    scene.style.setProperty(
      "--gutter",
      spaces.find((v) => parseFloat(v) >= 28 && parseFloat(v) < 50) ||
        spaces.find((v) => parseFloat(v) >= 16) ||
        "1em",
    );
    if (b.id === "stripe") {
      for (const key of ["ruby", "magenta", "canvas-cream", "ink"])
        scene.style.setProperty("--" + key, s.colors[key]);
    }
    if (b.id === "arc") {
      const near = s.components.find(
        ([, v]) =>
          v.backgroundColor &&
          isHex(v.backgroundColor) &&
          v.backgroundColor !== b.buttonBg &&
          lum(v.backgroundColor) < 0.04,
      );
      scene.style.setProperty("--smoke", near ? near[1].backgroundColor : b.buttonBg);
    }
    updateChoice(b, 0);
    showText(s, $("#phrase").value);
    root.querySelectorAll("[data-shadow]").forEach((node) => {
      const raw = s.shadows[+node.dataset.shadow].replace(/^(box-shadow\s*:\s*)/i, "");
      if (raw.startsWith("drop-shadow(")) node.style.filter = raw;
      else node.style.boxShadow = raw;
    });
    root.querySelectorAll("[data-piece]").forEach((el, i) => {
      const { name, props, fill, text, possible, type } = componentStyle(b, s, i);
      const n = el.querySelector("span");
      n.innerHTML = piece(name);
      if (possible) {
        n.style.background = fill;
        n.style.color = text;
      }
      if (type) {
        n.style.fontFamily = fontFace(type);
        n.style.fontWeight = value(type[3]);
        n.style.fontSize = `clamp(11px,${value(type[2])},18px)`;
      }
      if (props.rounded) n.style.borderRadius = value(props.rounded);
      if (props.border) n.style.border = props.border;
      if (props.borderColor && isHex(props.borderColor)) n.style.border = "1px solid " + props.borderColor;
    });
    displayKit(b, s);
    applyState(b, s, 0);
    $("#promptView").textContent = usage(b);
  }
  // Show the actual rendered measurements separately from source tokens.
  let mark = 0;
  const inspector = () => {
    const bar = $("#annotations");
    if (!bar || bar.hidden) return;
    const scene = root.querySelector(".scene");
    const qs = (sel) => scene.querySelector(sel);
    const target = [
      qs(".xtitle"),
      qs(".xlead") || qs("[data-choice-title]") || qs("p") || qs("span"),
      qs(".xcta") || qs("button"),
      qs(".envelope,.immersive") || scene,
    ][mark];
    const old = qs(".marked") || scene;
    old.classList.remove("marked", "insetMark");
    bar.querySelectorAll("[data-mark]").forEach((n, i) => n.setAttribute("aria-pressed", mark === i));
    target.classList.add("marked");
    if (mark === 3) target.classList.add("insetMark");
    const st = getComputedStyle(target);
    const px = (v) => Math.round(parseFloat(v) * 10) / 10 + "px";
    const color = st.color
      .replace(
        /^rgb\((\d+), (\d+), (\d+)\)$/,
        (_, r, g, b) => "#" + [r, g, b].map((x) => Number(x).toString(16).padStart(2, "0")).join(""),
      )
      .toUpperCase();
    const face = "首选 " + st.fontFamily.split(",")[0].replaceAll('"', "");
    $("#observation").textContent =
      "当前示例　" +
      (mark === 3
        ? `上 ${px(st.paddingTop)}　右 ${px(st.paddingRight)}　下 ${px(st.paddingBottom)}　左 ${px(st.paddingLeft)}`
        : mark === 2
          ? `高度 ${px(st.height)}　圆角 ${st.borderTopLeftRadius}　文字 ${color}`
          : `${face}　${px(st.fontSize)} / ${px(st.lineHeight)}　字重 ${st.fontWeight}　${color}`);
  };
  window.addEventListener("resize", inspector);
  let active = 0,
    frame = 0;
  function detect() {
    if (root.hidden || !root.firstElementChild || !$("#chapter0")) return;
    const links = root.querySelectorAll(".localNav button");
    let num = 0;
    for (let i = 1; i < slots.length; i++) if ($("#chapter" + i).getBoundingClientRect().top < 125) num = i;
    if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 8) num = slots.length - 1;
    if (active !== num) {
      links.forEach((l, i) => l.setAttribute("aria-pressed", i === num));
      const bar = links[num].parentElement;
      if (bar.scrollWidth > bar.clientWidth)
        bar.scrollLeft = links[num].offsetLeft - bar.clientWidth / 2 + links[num].offsetWidth / 2;
      active = num;
    }
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!root.hidden && !frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          detect();
        });
    },
    { passive: true },
  );
  return function showGuide(b, s) {
    root.innerHTML = build(b, s);
    mark = 0;
    active = 0;
    draw(b, s);
    const control = $("#parts"),
      shelf = root.querySelector(".componentShelf"),
      more = root.querySelector("[data-ex=moreParts]");
    const thumbs = [...shelf.children];
    function choose(i) {
      showcase(b, s, i);
      thumbs.forEach((t, j) => t.setAttribute("aria-pressed", j === i));
    }
    let group = "全部";
    function filter() {
      const q = $("#searchParts").value.trim().toLowerCase();
      const matches = s.components
        .map(([name, a], i) =>
          (group === "全部" || category(name) === group) &&
          [name, Object.keys(a).join(" "), Object.values(a).join(" "), category(name)]
            .join(" ")
            .toLowerCase()
            .includes(q)
            ? i
            : -1,
        )
        .filter((i) => i >= 0);
      const firsts = new Set(),
        ordered = [],
        rest = [];
      for (const i of matches) {
        const cat = category(s.components[i][0]);
        (firsts.has(cat) ? rest : ordered).push(i);
        firsts.add(cat);
      }
      const featured = b.cover[2].filter((i) => matches.includes(i));
      const preferred = new Set([...featured, ...ordered, ...rest]);
      ordered.splice(0, ordered.length, ...preferred);
      const open = more.getAttribute("aria-expanded") === "true";
      const hide = !matches.length;
      more.hidden = matches.length <= 6;
      $("#countParts").textContent = matches.length + " / " + s.components.length + " 个组件样本";
      thumbs.forEach((n, i) => {
        const pos = ordered.indexOf(i);
        n.hidden = pos === -1 || (!open && pos >= 6);
        n.style.order = pos;
      });
      control.innerHTML = ordered
        .map((i) => `<option value="${i}">${i + 1}　${e(s.components[i][0])}</option>`)
        .join("");
      root.querySelector(".pieceInspect").hidden = control.parentNode.hidden = $("#pieceNote").hidden = hide;
      $("#partDetails").hidden = hide;
      if (!hide) choose(ordered[0]);
    }
    filter();
    control.onchange = () => choose(+control.value);
    $("#searchParts").oninput = filter;
    $("#phrase").oninput = (ev) => showText(s, ev.target.value);
    $("#goal").oninput = () => ($("#promptView").textContent = usage(b));
    if ($("#readSpec"))
      $("#readSpec").ontoggle = () => {
        if ($("#readSpec").open)
          $("#readSpec pre").textContent = window.ATLAS_MD?.[b.id] || "原文尚未载入，请稍后重新展开。";
      };
    const scene = root.querySelector(".scene");
    const response = (msg) => {
      const r = scene.querySelector(".xresponse");
      r.hidden = false;
      r.textContent = msg;
    };
    const form = scene.querySelector("form");
    if (form)
      form.onsubmit = (ev) => {
        ev.preventDefault();
        const field = form.querySelector("input"),
          txt = field.value.trim();
        if (!txt) return;
        const [k, , , , items] = b.example;
        if (k === "press") {
          response("订阅演示完成。邮箱未发送或保存。");
          field.value = "";
        } else if (k === "search") {
          const found = items.filter((a) => a.includes(txt));
          response(
            found.length
              ? "找到 " + found.length + " 项 · " + found.join(" / ")
              : "未匹配到示例条目。试试「" + items[0] + "」。",
          );
        } else response("示例提纲 · " + txt + "　① 明确目标　② 整理素材　③ 检查结果（离线演示）");
      };
    root.onclick = (event) => {
      const node = event.target.closest("button");
      if (!node || !root.contains(node)) return;
      const d = node.dataset,
        k = d.ex;
      if (k === "evidence") $("#coverEvidence").scrollIntoView({ block: "start" });
      if (d.chapter) $("#chapter" + d.chapter).scrollIntoView({ block: "start" });
      if (k === "inspect") {
        const bar = $("#annotations");
        bar.hidden = !bar.hidden;
        node.setAttribute("aria-expanded", !bar.hidden);
        node.innerHTML = icon("sliders") + (bar.hidden ? "看标注" : "关标注");
        if (bar.hidden)
          root.querySelectorAll(".marked").forEach((el) => el.classList.remove("marked", "insetMark"));
        else inspector();
      }
      if (d.mark !== undefined) {
        mark = Number(d.mark);
        inspector();
      }
      if (d.screen) {
        $("#sceneFrame").classList.toggle("phone", d.screen === "phone");
        root.querySelectorAll("[data-screen]").forEach((v) => v.setAttribute("aria-pressed", v === node));
      }
      if (d.choice !== undefined) {
        updateChoice(b, +d.choice);
        if (b.id !== "stripe") scene.querySelector(".xresponse").hidden = true;
      }
      if (d.task !== undefined) {
        const state = node.getAttribute("aria-pressed") !== "true";
        node.setAttribute("aria-pressed", state);
        node.querySelector("span").textContent = state ? "完成" : "待办";
        const n = scene.querySelectorAll("[data-task][aria-pressed=true]").length;
        scene.querySelector("[data-completed]").textContent = `已完成 ${n} / 3`;
        scene.querySelector(".progress i").style.width = (n * 100) / 3 + "%";
      }
      if (d.example === "letter") {
        const t = scene.querySelector(".letterText");
        t.hidden = !t.hidden;
        node.setAttribute("aria-expanded", !t.hidden);
        node.innerHTML = (t.hidden ? "展开来信" : "收起信件") + icon("down");
        scene.querySelector(".storyline").hidden = !t.hidden;
      }
      if (d.example === "like") {
        const on = node.getAttribute("aria-pressed") === "true";
        node.setAttribute("aria-pressed", !on);
        node.innerHTML = icon(on ? "plus" : "done") + (on ? " 感兴趣　12" : " 已关注　13");
      }
      if (d.example === "next") {
        const [kind, , , , items] = b.example;
        if (b.id === "stripe") {
          const answer = scene.querySelector(".xresponse");
          answer.hidden = !answer.hidden;
          answer.innerHTML =
            '<div class="pricePair"><div>个人版<strong>¥0 / 月</strong>管理 3 个项目</div><div>团队版<strong>¥39 / 月</strong>不限项目数量</div></div>';
          node.innerHTML = (answer.hidden ? "查看方案" : "收起方案") + icon("right");
        } else if (["stay", "market", "money", "shop"].includes(kind)) {
          if (kind === "money") {
            const amounts = [
              ["¥32,000", "¥16,250"],
              ["¥9,280", "¥8,760"],
              ["¥6,240", "¥2,380"],
            ];
            const pair = amounts[+scene.dataset.index];
            response(
              items[+scene.dataset.index] +
                "　/　上半月 " +
                pair[0] +
                "　·　下半月 " +
                pair[1] +
                "　（示例数据）",
            );
          } else
            response("已选择「" + items[+scene.dataset.index] + "」 · 仅演示选择流程，不会提交任何信息。");
        } else updateChoice(b, (Number(scene.dataset.index) + 1) % 3);
      }
      if (d.group) {
        group = d.group;
        root
          .querySelectorAll("[data-group]")
          .forEach((btn) => btn.setAttribute("aria-pressed", btn === node));
        filter();
      }
      if (k === "props") {
        const [name, props] = s.components[+control.value];
        copy(JSON.stringify({ [name]: props }, null, 2), "组件参数 ");
      }
      if (d.screen || scene.contains(node)) inspector();
      if (d.stateIndex !== undefined) applyState(b, s, +d.stateIndex);
      if (node.id === "demobutton") $("#demoFeedback").textContent = "已保存 · 仅演示";
      if (d.sourcePart !== undefined) {
        group = "全部";
        $("#searchParts").value = "";
        root
          .querySelectorAll("[data-group]")
          .forEach((x) => x.setAttribute("aria-pressed", x.dataset.group === group));
        filter();
      }
      if (d.piece !== undefined || d.sourcePart !== undefined) {
        $("#partDetails").open = true;
        choose(+(d.piece ?? d.sourcePart));
        control.parentNode.scrollIntoView({ block: "center" });
      }
      if (k === "prev" || k === "next") {
        control.selectedIndex =
          (control.selectedIndex + (k === "next" ? 1 : -1) + control.length) % control.length;
        choose(+control.value);
      }
      if (k === "reset") {
        $("#phrase").value = "Aa 设计 0123";
        showText(s, $("#phrase").value);
      }
      if (k === "expand" || k === "moreParts") {
        const open = node.getAttribute("aria-expanded") === "true";
        node.setAttribute("aria-expanded", !open);
        if (k === "expand") root.querySelector(".faces").classList.toggle("expanded", !open);
        else filter();
        node.innerHTML =
          (open ? (k === "expand" ? "按原字号展开 " + s.types.length + " 种样式" : "展开全部组件") : "收起") +
          icon("down");
        if (open) node.closest(".module").scrollIntoView();
      }
      if (d.type !== undefined) copy(typeCSS(s.types[+d.type]), "文字样式 ");
      if (k === "css") copy(exportCSS(s), "CSS ");
      if (k === "custom") copy(usage(b), "专用指令 ");
    };
  };
};
