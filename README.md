# Design Atlas

[打开风格库](https://oasisatlas.github.io/design-atlas/) · [试用实时换肤](https://oasisatlas.github.io/design-atlas/#preview/linear.app) · [English](#english)

在同一张网页上试用品牌配色、字体和圆角。选好后，复制设计规范或调用 Skill，让 AI 用这一套规范重做你的页面。

![Design Atlas 站点实拍，含六种原创参数化界面](preview.png)

## 中文

### 用作 Agent Skill

在目标项目的终端里执行下列命令。按提示选择客户端，重开会话以发现技能。[Skills CLI](https://github.com/vercel-labs/skills) 需要 Node.js 22.20 或更新版本。

```sh
npx skills add OasisAtlas/design-atlas --skill design-atlas
```

也可手动把 [SKILL.md](SKILL.md)、完整的 [brands](brands/) 和 [来源许可](docs/LICENSE-VoltAgent.txt) 一起放进项目的 `.agents/skills/design-atlas/`。Claude Code 可使用 `.claude/skills/design-atlas/`。保留 `brands/<id>/DESIGN.md` 层级，网站文件无需安装。

在 Codex 中试试 `$design-atlas 用 Stripe 的规范重做定价页，保留现有套餐与支付逻辑。` 在 Claude Code 中可输入 `/design-atlas 用单一品牌风格设计阅读社区首页。`

Skill 先读场景索引，品牌优先，场景次之。确定唯一 ID 后只读一份原文。颜色、字号、边框、圆角与阴影受原文约束。交付时要求报告实际色值与 390px 检查结果。

### 浏览和对比

- 按 `/` 搜索品牌、品类、字体或 HEX。场景与亮暗条件可以叠加，移动端点「筛选」展开。
- 「规范」复制原文，「指令」复制重做要求，「Skill」复制安装命令和调用示例。客户端没有原文时，请把「规范」的内容一并提供。
- 点「实时预览」进入同一个样板页。切换品牌会保留页面内容和表单状态。点色块复制 HEX。蓝紫对比模式只用于演示，不属于任何品牌数据。
- 所有图形都由 HTML、CSS 和内联 SVG 构成。没有官网截图、品牌标志、远程字体、统计脚本或表单上报。缺少专有字体时按字体类别使用系统替代字体。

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
```

### 部署

仓库已提交构建产物。只发布 `docs/`，无需服务器、API 密钥或线上构建依赖。

| 平台 | 首次设置 | 发布 |
| --- | --- | --- |
| [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) | [Fork](https://github.com/OasisAtlas/design-atlas/fork) 到公开仓库，在 Settings → Pages → Deploy from a branch 选择 `main` 和 `/docs` | 点 Save。以后推送到 `main` 自动部署 |
| [Cloudflare Pages](https://developers.cloudflare.com/pages/get-started/git-integration/) | Workers & Pages → Create application → Pages → Import an existing Git repository，连接仓库。分支 `main`，框架 None，构建命令留空，输出目录 `docs` | 点 Save and Deploy。后续推送自动部署 |
| [Cloudflare 直接上传](https://developers.cloudflare.com/pages/get-started/direct-upload/) | 在 Pages 选择 Direct Upload，拖入 `docs` 文件夹或只含其内部文件的 ZIP | 点 Deploy。此模式与 Git 集成需在创建时二选一 |

也可在已登录 Cloudflare 的环境中从仓库根目录运行 `npx wrangler pages deploy docs`，按提示选择或创建项目。部署后用手机打开站点并检查 `#preview/stripe`。访问速度受所在网络和托管域名影响。

### 数据与许可

本公开版本收录 **84 份** 第三方分析，亮色 60 份、暗色 24 份。原件来自 [VoltAgent/awesome-design-md 固定提交](https://github.com/VoltAgent/awesome-design-md/tree/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md)，逐字节保留。上游共 134 份。[后加入的 50 份](https://github.com/VoltAgent/awesome-design-md/pull/482) 另附 [getdesign.md 条款](https://getdesign.md/license)，限制公开再分发和同类目录用途，未纳入此发行版。代码使用 [MIT](LICENSE)，收录的分析沿用 [VoltAgent 的 MIT 许可](docs/LICENSE-VoltAgent.txt)。品牌名称及商标归原权利人所有，收录不代表官方发布或背书。

- [sources.json](sources.json) 记录路径 ID、展示名、品类和 SHA-256。按上游品类映射场景，跨场景品牌用 `sceneOverride` 指明用途。上游清单未列出的 Slack 依据目录归到协作工具。
- [构建器](scripts/build_site.py) 解析结构化色值、Markdown 列表与表格。旧格式按文档中的角色标签找值。多主题文件选一个主画布。对同时出现在背景和表面上的文字、实心按钮文字，分别检查 4.5∶1。未达标时只在同文件中重选，调整记录在 `fallback`。`buttonBg` 和 `onAccent` 指示实际按钮配色，`palette.accent` 保留强调色。缺原件、校验和改变或无可读组合会终止构建。
- [docs/data.json](docs/data.json) 保留完整原文和全部展示字段。`atlas-data.js` 为轻量索引，`markdown.js` 在首屏后加载原文，支持 `file://`。两者均由同一次构建生成，勿手改。更新数据时同步检查许可、清单和 Skill 路由，重建后提交 `docs/`。

## English

Design Atlas pairs a single-brand Agent Skill with a static style gallery. Compare palettes, typography and radii on a shared sample page, then copy the source document or an editing prompt. The public edition contains **84 analyses** (60 light and 24 dark). The gallery uses original HTML, CSS and inline SVG, with local font fallbacks and no external runtime dependencies.

### Install and use

Run `npx skills add OasisAtlas/design-atlas --skill design-atlas` in your project with Node.js 22.20 or newer. Select the client and restart its session. For manual setup, copy `SKILL.md`, `brands/` and `docs/LICENSE-VoltAgent.txt` into `.agents/skills/design-atlas/` or `.claude/skills/design-atlas/`. Keep the original folder names.

Try `$design-atlas Restyle this pricing page with Stripe. Keep all plans and interactions intact.` Claude Code users can invoke `/design-atlas`. The Skill resolves one brand from the request or scenario before reading exactly one local specification. It asks for a 390px check and the actual colors used.

### Preview and deploy

Open `docs/index.html` directly with its sibling files intact. For HTTP preview, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs` and visit [localhost](http://127.0.0.1:8000/). Press `/` to search. Click a swatch in the preview to copy its value. Clipboard restrictions trigger a manual fallback. The form never sends data. On supported browsers the service worker allows offline revisits after the first successful cache fill.

- **GitHub Pages** — [Fork](https://github.com/OasisAtlas/design-atlas/fork) the repository, then select Settings → Pages → Deploy from a branch → `main` → `/docs` → Save.
- **Cloudflare Pages** — Import the GitHub repository in Workers & Pages. Choose `main`, no framework, an empty build command and `docs` as the output. Click Save and Deploy. Future pushes rebuild automatically. For Direct Upload, use `npx wrangler pages deploy docs` or drop the contents of `docs/` as a ZIP into Pages.

### Build and provenance

Run `python3 scripts/build_site.py` and `python3 scripts/verify.py` using Python 3.10+ without third-party packages. The optional Playwright suite above checks both views, filters, clipboard payloads and layout at 390px and 1440px. The builder checks [source hashes](sources.json), reads token blocks, bullets and tables, and selects accessible pairs from each document. All five text/background pairs must reach 4.5:1. The output includes the original Markdown, a six-role palette, typography, radii, a summary and fallback diagnostics. Rebuild before publishing any changes.

The [upstream snapshot](https://github.com/VoltAgent/awesome-design-md/tree/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md) contains 134 analyses. This distribution excludes the 50 documents carrying separate [getdesign.md terms](https://getdesign.md/license) on redistribution and directories. See the [project MIT license](LICENSE) and [VoltAgent notice](docs/LICENSE-VoltAgent.txt). All trademarks belong to their owners. This is an independent educational reference, with no endorsement or affiliation.
