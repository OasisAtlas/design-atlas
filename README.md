# Design Atlas

[打开风格库](https://oasisatlas.github.io/design-atlas/) · [看设计图鉴](https://oasisatlas.github.io/design-atlas/#guide/ghost) · [试用实时换肤](https://oasisatlas.github.io/design-atlas/#preview/linear.app) · [LLMs 索引](https://oasisatlas.github.io/design-atlas/llms.txt) · [134 品牌全量目录](https://oasisatlas.github.io/design-atlas/llms-full.txt) · [English](#english)

**Design Atlas** 是一套开源的 **134 家大厂品牌设计规范图鉴 + 单品牌 Agent Skill（`design-atlas`）**，专门解决 AI 写网页常见的“蓝紫渐变模板味（AI slop）”问题。先在可视化网页里逛风格、核对组件与色值、一键实时换肤，再用一句自然语言把 Skill 装进 **Codex、Claude Code、反重力（Antigravity）或 Cursor**，让 AI 按需只读 1 份 `DESIGN.md` 严格落地。三种视图零外部运行依赖，全部支持离线使用。

| 维度 | 实测规模与约束 |
| --- | --- |
| 收录品牌 | **134 套**（100 套亮色 + 34 套暗色；84 份内置离线 `DESIGN.md` + 50 套官网实测与 SHA-256 校验上游路由） |
| 交互图鉴 | **25 种**交互版式、**3,072** 条组件与状态样本、**2,747** 个色彩角色、**2,192** 条字体样式、**1,806** 条间距、**916** 条圆角、**60** 份断点表 |
| 质量底线 | 强制锁死单品牌参数、5 组核心文字/背景 **≥ 4.5:1** 对比度校验、5 条去模板红线、交付前强制 **390px** 手机端复查 |
| 适配客户端 | Codex（`$design-atlas`）、Claude Code（`/design-atlas`）、反重力 Antigravity（自然语言触发）、Cursor 等 |

![Design Atlas 风格库的杂志视图](preview.png)

## 中文

### 用作 Agent Skill

**最省事的安装方式（推荐）**：直接把下面这句话发给你的 AI 工具（Codex / Claude Code / 反重力 / Cursor），让它自动安装：

```text
帮我安装 https://github.com/OasisAtlas/design-atlas 里的 design-atlas skill
```

**命令行安装**：在目标项目的终端里执行下列命令，按提示选择客户端并重开会话（[Skills CLI](https://github.com/vercel-labs/skills) 需要 Node.js 22.20+）：

```sh
npx skills add OasisAtlas/design-atlas --skill design-atlas
```

手动安装时，把 [SKILL.md](SKILL.md)、[brands/](brands/)、[supplements/](supplements/)、[sources.json](sources.json)、[scripts/read_brand.py](scripts/read_brand.py) 和 [docs/LICENSE-VoltAgent.txt](docs/LICENSE-VoltAgent.txt) 按相同相对路径放进项目的 `.agents/skills/design-atlas/`（Codex 与反重力均自动识别；反重力全局可放进 `~/.gemini/config/skills/design-atlas/`）。Claude Code 可使用 `.claude/skills/design-atlas/`。网站文件 `docs/` 无需安装。

| 来源 | 站点预览 | Skill 在选定品牌后读取 |
| --- | --- | --- |
| 84 份内置规范 | 从原文解析，卡片可复制全文 | 本地 `brands/<id>/DESIGN.md` |
| 50 套官网实测 | 采用品牌公开网页的 CSS，点「原文」前往 GitHub | 仅从固定提交读取该品牌的一份上游文件，不将它写入仓库或站点 |

在 Codex 中试试 `$design-atlas 用 Stripe 的规范重做定价页，保留现有套餐与支付逻辑。` 在 Claude Code 中可输入 `/design-atlas 用单一品牌风格设计阅读社区首页。` 在反重力（Antigravity）中可直接输入 `使用 design-atlas 技能，按 Linear 的规范重做研发任务看板。`

也可试试 `$design-atlas 按 Arc 的设计规范重做个人主页。` Skill 先读索引，品牌优先，场景次之。交付时要求报告实际色值与 390px 验收结果。

默认按原文执行。想用首页的另一种做法，可以说 `$design-atlas 用 Stripe 的首屏样式重做付费页`。仅在明确要求时才加载同一品牌的补充文件，未覆盖的字段仍按原文。

上游模式需要联网。运行 `python3 scripts/read_brand.py arc` 可测试单品牌读取。脚本只接受一个清单 ID，校验固定版本的 SHA-256，保留来源、署名和许可，把内容输出到标准输出。没有脚本执行能力时，具有网页读取权限的客户端可按 Skill 内的固定地址读取。这种模式没有脚本的哈希校验。无法访问或校验失败时请向客户端提供这份原文。

### 从实例到自己的页面

可以先试试 [Ghost 的刊物与订阅](https://oasisatlas.github.io/design-atlas/#guide/ghost)、[Stripe 的趋势图与定价](https://oasisatlas.github.io/design-atlas/#guide/stripe)、[Arc 的可展开公开信](https://oasisatlas.github.io/design-atlas/#guide/arc)、[Linear 的任务进度](https://oasisatlas.github.io/design-atlas/#guide/linear.app) 和 [Figma 的协作画板](https://oasisatlas.github.io/design-atlas/#guide/figma)。

![Stripe 两种按钮与组件库](guide.png)

1. 桌面端可选「杂志」或「等宽」，点放大图标逐张浏览，左右方向键切换。「组件视图」可直接比较不同品牌的控件。点卡片进入「设计图鉴」。用「看标注」定位标题、正文、控件和留白，切换到 390px 查看示例如何重排。标注显示示例的当前计算值，字体名为样式中声明的首选字体。
2. 点「相关组件」，对照界面与同一品牌的组件或实测元素。点相应行可以核对原始参数。在「组件库」切换导航和卡片，试用按钮状态，输入关键词筛选控件。
3. 在「配色」核对对比度或复制 HEX。「页面布局」展示内容分区与容器信息，60 份内置文档还有可解析的断点表。「间距与圆角」提供标尺、圆角和可提取的投影。
4. 「字体层级」默认精简显示，展开可试排自己的文案，复制某一级的 CSS。去「实际使用」写下目标页面，复制专用指令或导出 CSS 变量和文字样式。

134 个原创实例采用 25 种版式，内容和交互是演示用途。示例按容器适配，参数区保留来源值。共提取 2,192 条文字样式、2,747 个色彩角色、1,806 条间距、916 条圆角和 3,072 条组件、状态及元素样本。同一组件的多个状态会分别计数。

### 浏览和对比

- 按 `/` 搜索品牌、用途、品类、字体或 HEX。场景、参数来源、亮暗条件可以叠加，移动端点「筛选」展开。
- 「规范」复制内置原文，「原文 ↗」打开上游文件，「指令」复制重做要求，「Skill」复制安装命令和调用示例。可直接试用 [Arc](https://oasisatlas.github.io/design-atlas/#preview/arc) 和 [GitHub](https://oasisatlas.github.io/design-atlas/#preview/github)。
- 点「实时换肤」进入同一个样板页。切换品牌会保留页面内容和表单状态。点色块复制 HEX。蓝紫对比模式只用于演示，不属于任何品牌数据。
- 选择「内置规范」筛选可离线复制的原文，或选「在线原文」查看需要联网读取的品牌。
- 界面由 HTML、CSS 与内联 SVG 渲染，原创图片由 ImageGen 生成，以本地 WebP 提供。没有官网截图、品牌标志、远程字体、统计脚本或表单上报。缺少专有字体时按字体类别使用系统替代字体。

### 本地运行与校验

下载并解压 [仓库 ZIP](https://github.com/OasisAtlas/design-atlas/archive/refs/heads/main.zip)，双击 `docs/index.html` 即可离线使用。请保留同目录文件。也可在仓库根目录用 Python 3.10+ 启动本地预览。

```sh
python3 scripts/build_site.py
python3 scripts/verify.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

打开 [本地预览](http://127.0.0.1:8000/)。前两条命令只依赖 Python 标准库。浏览器允许 Service Worker 时，首次在线加载并完成缓存后可离线重访。受限浏览器支持手动全选复制。

可选的浏览器回归测试需要 Playwright。在独立 Python 环境执行以下命令。可追加 `--engine chromium` 或 `--engine webkit` 单测一个内核。

```sh
python3 -m pip install playwright
python3 -m playwright install chromium webkit
python3 scripts/test_browser.py
python3 scripts/test_guides.py
python3 scripts/measure_css.py
```

### 部署

仓库已提交构建产物。只发布 `docs/`，无需服务器、API 密钥或线上构建依赖。

| 平台 | 首次设置 | 发布 |
| --- | --- | --- |
| [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) | [Fork](https://github.com/OasisAtlas/design-atlas/fork) 到公开仓库，在 Settings → Pages → Deploy from a branch 选择 `main` 和 `/docs` | 点 Save。以后推送到 `main` 自动部署 |
| [Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/git-integration/) | Workers & Pages → Create application → Pages → Import an existing Git repository，连接仓库。分支 `main`，框架 None，构建命令留空，输出目录 `docs` | 点 Save and Deploy。后续推送自动部署 |
| [Cloudflare 直接上传](https://developers.cloudflare.com/pages/get-started/direct-upload/) | 在 Pages 选择 Direct Upload，拖入 `docs` 文件夹或只含其内部文件的 ZIP | 点 Deploy。此模式与 Git 集成需在创建时二选一 |

也可在已登录 Cloudflare 的环境中从仓库根目录运行 `npx wrangler pages deploy docs`，按提示选择或创建项目。部署后用手机打开站点并检查 `#preview/stripe`。访问速度受所在网络和托管域名影响。

<a id="sources"></a>
### 数据与许可

本版有 **134 套** 预览，100 套亮色、34 套暗色。固定版本来自 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md/tree/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md)。84 份内置文件按字节保留。[后加入的 50 份](https://github.com/VoltAgent/awesome-design-md/pull/482) 另附 [getdesign.md 许可](https://getdesign.md/license)，仅链接上游，不将原文、摘录或上游预览 HTML 打包。这 50 套站点预览独立测量品牌官网 CSS。网页切换品牌时不会主动请求 GitHub 或品牌站点。

- [清单](sources.json) 按内置与上游两组记录 ID、展示名、品类和 SHA-256。按品类映射场景，跨场景品牌用 `sceneOverride` 指明用途。上游清单未列出的 Slack 依据目录归到协作工具。
- [官网采样记录](measurements.json) 保留每个角色的 URL、采集时间、选择器、属性、计算值及对应 HEX。2026-12-22 在 Chromium 的 1440 × 1000 视口、浅色偏好下测量。44 个静态页面直接计算样式，3 个需脚本渲染，另外 3 个用公开取得的 HTML 和原站样式表计算。色彩按浏览器的 sRGB 输出记录，保留 CSS 变量、原始字体栈与圆角证据。
- 取样页可能是品牌产品、地区站或官方栏目。例如 [Dribbble 设计博客](https://dribbble.com/stories)、[Midjourney 杂志](https://mag.midjourney.com/)、[Gamma 开发者文档](https://developers.gamma.app/)、[McKinsey.org](https://www.mckinsey.org/home) 和 [Saint Laurent 中国官网](https://www.ysl.cn/)。不同页面、版本和主题会影响呈现。站点展示选定元素的样式，不保证代表全站。
- [构建器](scripts/build_site.py) 离线处理 84 份 Markdown 及 50 组 CSS 记录。将实测样式映射到演示组件，缺少独立边框色或次要文字色时可复用同页实测值。五组文字与背景组合逐一要求 4.5∶1，调整仅从同一来源选色，记录在 `fallback`。`buttonBg` 和 `onAccent` 指示按钮配色，`palette.accent` 保留强调色。`python3 scripts/measure_css.py` 离线检查 500 个样式值。可选的 `python3 scripts/measure_css.py --live arc` 仅复测该官网当前页面，若样式或选择器已变动则报告差异，不自动覆写。
- [图鉴提取器](scripts/specimens.py) 从 74 份结构化规范、10 份旧格式 Markdown 和 [50 组扩展 CSS 样本](css-details.json) 生成 `docs/specs.js`。封面和详情共用这些数据。补采的 3,014 个元素仅记录路径、样式和测量信息。35 页使用保存的公开 HTML 配合原站样式表，12 页为在线静态页面，3 页执行页面脚本。`python3 scripts/capture_details.py arc` 可输出单次采样结果，不覆盖已提交值。`python3 scripts/measure_css.py` 也会核对扩展样本中的 2,154 个色值转换。
- [封面](docs/edition.js) 逐个品牌编排构图和交互场景。封面文案、人物、产品、金额和摄影均为演示创作。未能完整打开的页面沿用库内规范或已有的公开 CSS 记录。Dell 1996 和 Nintendo 2001 保留历史版本。
- [首屏样式](supplements/) 为 57 家品牌补充 45 组标题与 37 组按钮。按 1400 × 900 视口下的计算样式比对字体、字重、字距、背景、文字色和圆角。仅保留有差异且可复用的组合，不能由差异推断官网改版时间。按钮使用不透明色并校验文字对比度。示例和组件库支持这些变体，原文与换肤基准保留。
- [组件视图配置](scripts/covers.txt) 为每个品牌指定界面构图、设计提示、相关组件名或从 1 开始的实测元素编号。构建时将它们解析为同一图鉴中的组件索引。[组件视图渲染器](docs/covers.js) 用 SVG 排列文字与控件，颜色、字重和圆角取自该品牌。版式和用途是独立的演示选择，部分品牌使用相同类型的控件。封面按比例缩放，对比度不足时优先使用同源可读色。
- [应用示例](scripts/examples.txt) 按品牌 ID 指定版式、用途、标题、说明、三个可切换条目与操作文案。`docs/guides.js` 和 `docs/guides.css` 实现交互和自适应样张。
- [docs/data.json](docs/data.json) 包含全部预览。`bundled` 记录有 `markdown`，`measured` 记录有 `sample` 和 `upstream`。`atlas-data.js` 为轻量索引，`markdown.js` 仅含 84 份内置原文。在更新网站代码或数据后重新构建以刷新离线缓存版本，提交 `docs/`。

项目代码使用 [MIT](LICENSE)，内置分析保留 [VoltAgent 的 MIT 许可](docs/LICENSE-VoltAgent.txt)。品牌名称及商标归原权利人所有。本站用于设计学习，收录不代表官方发布或背书。

### 常见问题（FAQ）

- **AI 写网页总是一股蓝紫渐变模板味，怎么用 Design Atlas 解决？**
  先在在线图鉴或实时换肤页挑定唯一一家品牌（如 Stripe、Linear、Claude、Apple、Airbnb），再通过 `design-atlas` Skill 让 AI 只读对应 1 份规范。Skill 会锁死色值、字号、圆角、≥4.5:1 对比度与 5 条去模板红线，并强制做 390px 手机端检查。
- **把 134 份规范都装进去，会不会撑爆 AI 上下文或风格串味？**
  不会。Skill 默认只读极轻的索引路由表，锁定唯一品牌后才按需读取对应 1 份 `DESIGN.md`，同时明确禁止混搭两家品牌。
- **支持哪些 AI 编程客户端？可以离线使用吗？**
  支持 Codex、Claude Code、反重力（Antigravity）和 Cursor。全部 134 套预览和 84 份内置原文都能离线使用。其余 50 套仅在站点内提供实测样式，读取原文需联网，或自行提供已保存的文件。用 `scripts/read_brand.py` 读取时会校验 SHA-256。
- **有面向 AI 搜索引擎和 Agent 的机器可读目录吗？**
  有，站点与仓库均提供标准 [llms.txt](docs/llms.txt) 和全量 134 品牌目录 [llms-full.txt](docs/llms-full.txt)，无需执行 JavaScript 即可检索各品牌的字体、主色、圆角及预览链接。

## English

Design Atlas pairs a single-brand Agent Skill with **134 interactive design guides**. Open a card to explore a specific use case, or compare all styles on the same page. All three views work offline. The gallery uses 84 bundled references and 50 independent CSS samples, with local font fallbacks and no external runtime dependencies.

Explore a [Ghost newsletter](https://oasisatlas.github.io/design-atlas/#guide/ghost), [Stripe dashboard](https://oasisatlas.github.io/design-atlas/#guide/stripe), [Arc letter](https://oasisatlas.github.io/design-atlas/#guide/arc) or [Linear task list](https://oasisatlas.github.io/design-atlas/#guide/linear.app). Choose **杂志** for an editorial layout or **等宽** for a regular grid. Enlarge a cover to browse with the arrow keys. Use **组件视图** to compare controls or **相关组件** inside a guide to inspect their properties. The component gallery comes first, followed by colors, layout, spacing and compact type samples. Select **看标注** to inspect the rendered title, body text, controls and padding. Switch to a 390px frame, try custom text, copy swatches or component properties, and review layout notes and available breakpoint tables. Under **实际使用**, enter your goal to generate a prompt or copy CSS.

The 134 original examples use 25 layouts. Their content, interactions and responsive adjustments are illustrative. Source panels retain measured or documented values. The 3,072 samples include elements and individual states of the same component. A site measurement covers a specific public page and may differ from the analysis used by the Skill.

### Install and use

Send `帮我安装 https://github.com/OasisAtlas/design-atlas 里的 design-atlas skill` directly to your AI coding agent, or run `npx skills add OasisAtlas/design-atlas --skill design-atlas` in your project with Node.js 22.20 or newer. Select the client and restart its session. For manual setup, copy `SKILL.md`, `brands/`, `supplements/`, `sources.json`, `scripts/read_brand.py` and `docs/LICENSE-VoltAgent.txt` with their relative paths intact into `.agents/skills/design-atlas/` (auto-discovered by Codex and Antigravity; global Antigravity path `~/.gemini/config/skills/design-atlas/`) or `.claude/skills/design-atlas/`.

Try `$design-atlas Restyle this pricing page with Stripe. Keep all plans and interactions intact.` Claude Code users can invoke `/design-atlas`, and Antigravity users can ask `Use the design-atlas skill to restyle this dashboard with Linear.` Machine-readable catalogs for LLMs and AI search engines are published at [llms.txt](https://oasisatlas.github.io/design-atlas/llms.txt) and [llms-full.txt](https://oasisatlas.github.io/design-atlas/llms-full.txt). The Skill resolves one brand from the request or scenario before reading exactly one specification. For 84 IDs this is a local file. For the other 50, the Skill reads a single pinned GitHub file for your own UI. Try `python3 scripts/read_brand.py arc`. The Python helper checks SHA-256 and writes the original document to stdout without caching it. A web-only client may read the pinned URL directly without hash verification. If the network is unavailable, provide that document to the agent. It asks for a 390px check and the actual colors used.

### Preview and deploy

Open `docs/index.html` directly with its sibling files intact. For HTTP preview, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and visit [localhost](http://127.0.0.1:8000/). Press `/` to search. Click a swatch in the preview to copy its value. Clipboard restrictions trigger a manual fallback. The form never sends data. On supported browsers the service worker allows offline revisits after the first successful cache fill.

- **GitHub Pages** — [Fork](https://github.com/OasisAtlas/design-atlas/fork) the repository, then select Settings → Pages → Deploy from a branch → `main` → `/docs` → Save.
- **Cloudflare Pages** — Import the GitHub repository in Workers & Pages. Choose `main`, no framework, an empty build command and `docs` as the output. Click Save and Deploy. Future pushes rebuild automatically. For Direct Upload, use `npx wrangler pages deploy docs` or drop the contents of `docs/` as a ZIP into Pages.

### Build and provenance

Run `python3 scripts/build_site.py` and `python3 scripts/verify.py` using Python 3.10+ without third-party packages. The optional Playwright suite above checks all three views, filters, clipboard payloads, external link targets and layout at 390px and 1440px. The builder checks [source hashes](sources.json) for local files and enforces a 4.5 to 1 minimum for five text/background pairs per brand. Rebuild before publishing changes.

The [upstream snapshot](https://github.com/VoltAgent/awesome-design-md/tree/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md) contains 134 analyses. The 50 documents with separate [getdesign.md terms](https://getdesign.md/license) are linked only. Their previews come from [independent measurements](measurements.json) of the brands’ own sites, including product, regional, editorial and documentation pages. A preview and its upstream analysis may differ. The page never fetches remote documents in the background.

The [gallery](docs/edition.js) uses individually composed HTML, CSS, SVG and original ImageGen artwork served as local WebP files. It contains no brand logos or official screenshots. Unavailable sites use existing design records. The two dated sites keep their historical layouts.

[Optional variants](supplements/) include 45 headings and 37 buttons across 57 brands. These computed properties at a 1400 × 900 viewport differ from existing samples. A difference may reflect a specific viewport or page. Explicitly ask the Skill for the brand’s “首屏样式” to apply these fields to the hero. The default still reads a single specification.

The [component view map](scripts/covers.txt) links each brand to a miniature UI, a short design note and relevant component names or one-based sample numbers. The [renderer](docs/covers.js) draws scalable interface examples using the same data as the guides. Compositions are illustrative and can share component patterns.

[Extended samples](css-details.json) store computed styles for 3,014 public elements, including selectors and capture metadata. The [guide builder](scripts/specimens.py) combines these observations and 84 local files with [original example content](scripts/examples.txt) to generate `docs/specs.js`. Run `python3 scripts/capture_details.py arc` to print a fresh single-site sample. No website text, images or fonts are included in these samples.

The measurement file records timestamps, page URLs, selectors, properties, computed values and sRGB conversions. Colors and radii are assigned to equivalent demo roles within each site. Run `python3 scripts/measure_css.py` to validate 500 core values and 2,154 additional color conversions offline, or `python3 scripts/measure_css.py --live arc` to compare one public page with its snapshot. The latter may report drift if the site has changed. No data is overwritten.

See the [project MIT license](LICENSE) and [VoltAgent notice](docs/LICENSE-VoltAgent.txt). All trademarks belong to their owners. This is an independent educational reference, with no endorsement or affiliation.
