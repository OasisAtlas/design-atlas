"use strict";
// Scalable mini interfaces. Layout coordinates belong to the examples.
// Color, type and component bindings come only from this brand.
(() => {
  const esc = (v) =>
    String(v)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const hex = (c) => /^#[0-9a-f]{6}$/i.test(c);
  const lum = (c) =>
    [1, 3, 5].reduce((l, i, j) => {
      const v = parseInt(c.slice(i, i + 2), 16) / 255;
      return l + [0.2126, 0.7152, 0.0722][j] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    }, 0);
  const contrast = (a, b) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
  const scale = (v) => parseFloat(v) || 0;
  const round = (v, h) => (v === "50%" ? h / 2 : Math.min(h / 2, scale(v)));
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
  const safe = (raw) => raw.replace(/[^a-zA-Z0-9 ._-]/g, "");
  const fontName = (t) => {
    const name = safe(t[1].split(",")[0]).trim();
    const family = /mono|courier/i.test(name)
      ? "var(--mono)"
      : /georgia|exposure|bower|serif$|copernicus|domaine|reckless|apris|times new|tiempos|dm serif/i.test(
            name,
          ) && !/sans-serif/i.test(name)
        ? "Georgia, 'Songti SC', 'STSong', serif"
        : "-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', Arial,sans-serif";
    return "'" + name + "'," + family;
  };
  function design(b, s) {
    const [kind, tip, refs] = b.cover;
    const parts = refs.map((i) => s.components[i][1]);
    const row =
      s.types.find((t) => /^(h1|display-(xxl|xl|mega)|hero-display|hero title|hero heading)$/i.test(t[0])) ||
      s.types[0];
    const body =
      s.types.find(
        (t) => /^(p|body|body-md|body-sm|body-regular|body text)$/i.test(t[0]) && scale(t[2]) >= 13,
      ) ||
      s.types.find((t) => scale(t[2]) <= 17) ||
      row;
    const colors = [
      ...new Set([...Object.values(b.palette), b.onAccent, b.buttonBg, ...Object.values(s.colors)]),
    ].filter(hex);
    const readable = (fill, pref = b.palette.text) => {
      if (hex(pref) && contrast(fill, pref) >= 4.5) return pref;
      return colors.reduce((best, c) => (contrast(c, fill) > contrast(best, fill) ? c : best));
    };
    const bgOf = (p, def = b.palette.surface) =>
      hex(p?.backgroundColor) && contrast(p.backgroundColor, readable(p.backgroundColor, p.textColor)) >= 4.5
        ? p.backgroundColor
        : def;
    const main =
      s.components.find(([, p]) => p.backgroundColor === b.buttonBg && p.rounded === b.buttonRadius)?.[1] ||
      parts.find((p) => p.backgroundColor === b.buttonBg) ||
      {};
    return { kind, tip, refs, parts, row, body, readable, bgOf, main };
  }
  window.atlasDesign = design;
  window.atlasCover = (b, s) => {
    const { kind: k, refs, parts, row, body, readable, bgOf, main } = design(b, s);
    const [, use, title, lead, items, cta] = b.example;
    const { bg: g, surface: f, text: t, muted: m, accent: a, border: l } = b.palette;
    const P = b.buttonBg,
      I = b.onAccent,
      R = scale(b.radius),
      C = s.colors;
    const A = bgOf(parts[0]),
      B = bgOf(parts[1]),
      D = bgOf(parts[2]);
    const family = fontName(row),
      base = fontName(body),
      mono = "var(--mono)";
    const track = row[5]?.endsWith("px") ? scale(row[5]) / scale(row[2]) : scale(row[5]);
    const add = (x, y, w, h, fill, r = 0, stroke = "none", sw = 1) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w / 2, h / 2, Math.max(0, r))}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
    const text = (
      x,
      y,
      str,
      z = 14,
      w = body[3] || 400,
      c = t,
      align = "start",
      max = 400,
      face = base,
      ls = 0,
    ) => {
      const units = [...str].reduce(
        (acc, ch) =>
          acc +
          (ch.charCodeAt(0) > 255 ? 1 : /[iIl1 .:]/.test(ch) ? 0.34 : /[MW@]/.test(ch) ? 0.94 : 0.65) +
          ls,
        0,
      );
      const size = Math.min(z, max / Math.max(units, 0.1));
      return `<text x="${x}" y="${y}" dominant-baseline="central" text-anchor="${align}" font-weight="${w}" font-family="${face}" font-size="${size.toFixed(2)}" letter-spacing="${ls}em" fill="${c}">${esc(str)}</text>`;
    };
    const h = (x, y, str, z = 32, max = 390, c = t, align = "start") =>
      text(x, y, str, z, row[3] || 600, c, align, max, family, Math.max(-0.075, Math.min(0.1, track)));
    const mid = (x, y, str, z = 14, c = t, max = 380, w = 500) => text(x, y, str, z, w, c, "middle", max);
    const end = (x, y, str, z = 13, c = m, max = 130, w = 500) => text(x, y, str, z, w, c, "end", max);
    const tag = (x, y, str, c = m, max = 220) => text(x, y, str, 12, 500, c, "start", max, mono, 0.035);
    const rule = (x, y, w, c = l) => add(x, y, w, 1, c);
    const vline = (x, y, h, c = l) => add(x, y, 1, h, c);
    const panel = (x, y, w, height, j, def = f, stroke = l) => {
      const part = parts[j];
      const fill = bgOf(part, def);
      return `<g data-ref="${refs[j]}">${add(x, y, w, height, fill, round(part.rounded ?? b.radius, height), hex(part.borderColor) ? part.borderColor : stroke)}</g>`;
    };
    const btn = (x, y, w, label = cta, mode = "", height = 36) => {
      const p = typeof mode === "number" ? parts[mode] : main;
      const fill = mode === "outline" ? g : mode === "soft" ? f : typeof mode === "number" ? bgOf(p, P) : P;
      const ink = readable(fill, mode === "outline" || mode === "soft" ? t : p.textColor || I);
      const radius = round(p.rounded ?? b.buttonRadius, height);
      const ty = s.types.find((u) => u[0] === p.typography);
      const sz = Math.min(16, Math.max(13, scale(ty?.[2] || p.fontSize) || 14));
      return (
        add(
          x,
          y,
          w,
          height,
          fill,
          radius,
          mode === "outline" ? t : hex(p.borderColor) ? p.borderColor : fill === g ? l : "none",
        ) +
        text(
          x + w / 2,
          y + height / 2,
          label,
          sz,
          p.fontWeight || ty?.[3] || 550,
          ink,
          "middle",
          w - 14,
          ty ? fontName(ty) : base,
        )
      );
    };
    const chip = (x, y, w, name, bg = f, fg = t, r = 12) =>
      add(x, y, w, 26, bg, r, bg === g ? l : "none") +
      mid(x + w / 2, y + 13, name, 12, readable(bg, fg), w - 10);
    const icon = (x, y, key, c = t, z = 18) =>
      `<g transform="translate(${x} ${y}) scale(${z / 24})" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${
        {
          search: '<circle cx="10" cy="10" r="7"/><path d="m16 16 5 5"/>',
          plus: '<path d="M4 12h16M12 4v16"/>',
          check: '<path d="m4 12 5 5L20 6"/>',
          forward: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
          send: '<path d="M12 20V4m-7 7 7-7 7 7"/>',
          play: `<path d="M7 4v16l13-8z" fill="${c}"/>`,
          file: '<path d="M6 2h8l5 5v15H6zM9 11h7M9 15h7"/>',
          folder: '<path d="M2 5h8l2 3h10v12H2z"/>',
          back: '<path d="M4 5v14m15-14L8 12l11 7Z"/>',
          next: '<path d="M20 5v14M5 5l11 7-11 7Z"/>',
          down: '<path d="m5 9 7 7 7-7"/>',
          menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
          clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
          pin: '<path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
          lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
          calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
        }[key]
      }</g>`;
    const rowList = (x, y, w, labels = items, values = [], step = 40, fill = g) =>
      labels
        .map((v, i) => {
          const yc = y + i * step,
            ink = readable(fill);
          return (
            (i ? rule(x, yc - step / 2, w) : "") +
            text(x + 4, yc, v, 15, 500, ink, "start", w * 0.6) +
            (values[i]
              ? end(x + w - 5, yc, values[i], 13, readable(fill, m), w * 0.4)
              : icon(x + w - 19, yc - 8, "forward", ink, 15))
          );
        })
        .join("");
    const nav = (name = use, y = 27, bg = g) =>
      text(23, y, name, 15, 650, readable(bg), "start", 170) +
      end(416, y, "概览　　详情　　帮助", 13, readable(bg), 197) +
      rule(0, y + 24, 440);
    const tabs = (labels = items, y = 26) =>
      labels
        .map((v, i) => (i === 0 ? btn(20, y - 15, 123, v, "", 31) : mid(81 + i * 138, y, v, 14, t, 115)))
        .join("");
    const short = lead.split(/[，。]/)[0];
    const head = (name = title, mode = "", action = cta) =>
      h(23, 38, name, 29, 265) + btn(314, 20, 104, action, mode);
    const code = (x, y, lines, col = t, step = 25, width = 370) =>
      lines.map((v, i) => text(x, y + step * i, v, 14, 500, col, "start", width, mono)).join("");
    const metric = (x, y, amt, cap = 220, c = t) => h(x, y, amt, 38, cap, c);
    const framed = (x, y, w, height, fill = f) => add(x, y, w, height, fill, R, l);
    const fill = (col) => add(0, 0, 440, 246, col);
    const arr = (cb) => items.map(cb).join("");
    const pane = (j, x, y, w, height, label, sub) => {
      const ink = readable(bgOf(parts[j]));
      return (
        panel(x, y, w, height, j) +
        text(x + 16, y + 24, label, 13, 500, ink, "start", w - 32) +
        h(x + 16, y + height - 28, sub, 23, w - 32, ink)
      );
    };
    const key = b.id.replaceAll(".", "-");
    let svg = "";
    switch (k) {
      case "mesh": {
        const id = "wash-" + key;
        svg =
          `<defs><linearGradient id="${id}" x1="0" y1="0.6" x2="1" y2="0.1"><stop stop-color="${g}"/><stop offset=".35" stop-color="${C["canvas-cream"]}"/><stop offset=".68" stop-color="${C.magenta}"/><stop offset="1" stop-color="${C.ruby}"/></linearGradient></defs><path fill="url(#${id})" d="M0 0H440V93L0 196Z"/>` +
          tag(22, 33, "FORMA   /   PAYMENTS", t) +
          h(21, 78, "让项目进展", 36, 205) +
          h(21, 119, "一目了然。", 36, 205) +
          text(23, 159, "实时核对交付与收款。", 14, 450, t) +
          btn(23, 184, 111, "查看方案  →", 0) +
          add(238, 39, 240, 230, C.ink, 14) +
          panel(262, 49, 219, 217, 1, g, "none") +
          text(277, 76, "本月交付", 13, 500, t) +
          text(277, 106, "¥ 48,250", 25, 500, t) +
          repeat(4, (i) => rule(276, 131 + 23 * i, 155)) +
          `<path d="M277 190l17-12 11 4 14-17 17 5 15-12 11-10 12 7 14-12 8 2 15-17 11 5 17-13" stroke="${a}" fill="none" stroke-width="3"/>` +
          tag(277, 222, "01 JAN", m) +
          end(426, 222, "31 JAN", 12);
        break;
      }
      case "issues":
        svg =
          panel(17, 16, 406, 253, 0) +
          text(37, 46, "研发工作区", 14, 600, readable(A)) +
          tag(145, 47, "/  Sprint 2.4", readable(A, m)) +
          btn(321, 30, 84, "＋ 新建", 1, 31) +
          rule(18, 74, 404) +
          chip(34, 84, 92, "进行中   3", B === P ? D : B, readable(D), round(parts[2].rounded, 26)) +
          end(401, 97, "优先级    ↓", 12, readable(A, m)) +
          arr(
            (v, i) =>
              rule(18, 119 + 41 * i, 404) +
              tag(35, 140 + 41 * i, "F–0" + (i + 1), readable(A, m)) +
              add(96, 133 + 41 * i, 14, 14, i === 2 ? A : a, 3, i === 2 ? m : "none") +
              (i === 2 ? "" : icon(97, 134 + i * 41, "check", I, 12)) +
              text(124, 140 + 41 * i, v, 15, 550, readable(A)) +
              repeat(3, (j) => add(337 + j * 5, 141 + i * 41 - j * 3, 3, 5 + j * 3, j < 3 - i ? m : l, 1)) +
              mid(387, 139 + i * 41, ["PK", "JW", "AK"][i], 12, readable(A, m)),
          );
        break;
      case "compose":
        svg =
          h(220, 50, title, 34, 367, t, "middle") +
          panel(35, 88, 370, 120, 1, f, "none") +
          text(55, 114, "把这段访谈整理成提纲…", 16, 400, readable(B)) +
          icon(55, 164, "plus", readable(B), 23) +
          end(330, 177, "写作模式  ﹀", 13, readable(B)) +
          add(349, 158, 37, 37, A, round(parts[0].rounded, 37)) +
          icon(357, 166, "send", I, 21);
        break;
      case "blocks":
        svg =
          panel(10, 10, 420, 131, 0, f, "none") +
          h(28, 46, "一起画出", 43, 215, readable(A)) +
          h(28, 99, "第一版。", 43, 215, readable(A)) +
          btn(272, 86, 134, "打开画板  →", 2, 40) +
          panel(10, 149, 258, 87, 1, f, "none") +
          text(31, 176, "01  /  设计", 15, 500, readable(B)) +
          h(30, 211, "协作画布", 24, 192, readable(B)) +
          icon(218, 194, "forward", readable(B), 23) +
          panel(276, 149, 154, 87, 2, P, "none") +
          mid(353, 192, "原型预览  ↗", 17, readable(D));
        break;
      case "queue":
        svg =
          text(23, 32, title, 26, 750) +
          end(415, 33, "播放队列", 13) +
          arr(
            (v, i) =>
              add(13, 58 + i * 43, 414, 41, i === 0 ? D : g, round(parts[2].rounded, 41)) +
              (i === 0 ? icon(25, 70, "play", readable(D, a)) : tag(26, 78 + i * 43, "0" + (i + 1))) +
              text(63, 78 + i * 43, v, 16, 550, i === 0 ? readable(D, a) : t) +
              text(226, 78 + i * 43, "Forma FM", 13, 400, m) +
              end(404, 78 + i * 43, ["3:24", "2:18", "4:02"][i]),
          ) +
          add(0, 191, 440, 55, A) +
          icon(88, 210, "back", readable(A)) +
          add(134, 198, 40, 40, P, 20) +
          icon(145, 209, "play", I, 18) +
          icon(202, 210, "next", readable(A)) +
          add(249, 217, 150, 4, m, 2) +
          add(249, 217, 61, 4, P, 2);
        break;
      case "booking":
        svg =
          mid(220, 29, "住宿　　　体验　　　服务", 15, t, 320, 600) +
          add(126, 47, 37, 2, t) +
          panel(14, 62, 412, 64, 0, g, C.hairline || l) +
          ["目的地", "日期", "人数"]
            .map(
              (name, i) =>
                text(35 + 112 * i, 82, name, 12, 650) +
                text(35 + 112 * i, 104, ["海岸木屋", "周五至周日", "2 位房客"][i], 14, 450, m) +
                (i ? vline(17 + i * 112, 78, 33) : ""),
            )
            .join("") +
          add(367, 70, 48, 48, B, round(parts[1].rounded, 48)) +
          icon(380, 83, "search", readable(B), 22) +
          text(22, 158, "选择入住日期", 17, 650) +
          end(415, 158, "12 月  ›", 14, t) +
          repeat(
            7,
            (i) =>
              add(21 + i * 57, 180, 53, 43, [4, 6].includes(i) ? t : i === 5 ? f : g, 21) +
              mid(47 + i * 57, 201, String(14 + i), 15, [4, 6].includes(i) ? g : t),
          );
        break;
      case "files":
        svg =
          text(21, 31, "forma   /   studio", 20, 600, t, "start", 260, mono) +
          chip(331, 18, 85, "Public", f, m, 13) +
          rule(0, 56, 440) +
          btn(20, 71, 89, "main  ﹀", 1, 32) +
          text(122, 87, "3 个分支", 13, 500, m) +
          btn(318, 71, 102, "提交变更", 0, 32) +
          add(20, 118, 400, 115, g, scale(parts[2].rounded), l) +
          ["src", "index.html", "README.md"]
            .map(
              (n, i) =>
                (i ? rule(20, 118 + i * 38, 400) : "") +
                icon(33, 129 + i * 38, i ? "file" : "folder", m, 17) +
                text(62, 137 + i * 38, n, 14, 500, t, "start", 170, mono) +
                end(404, 137 + i * 38, ["更新布局", "合并修订", "发布说明"][i]),
            )
            .join("");
        break;
      case "letter":
        svg =
          fill(B) +
          mid(220, 37, "FORMA    /    LETTER  01", 12, I) +
          h(220, 90, "致每一位", 40, 350, I, "middle") +
          h(220, 136, "共创者。", 40, 360, I, "middle") +
          add(145, 181, 150, 43, g, round(parts[0].rounded, 43)) +
          mid(220, 202, "展开来信    ↓", 15, t);
        break;
      case "edition":
        svg =
          tag(24, 26, "WEEKLY  /  06", t) +
          chip(319, 14, 97, "本周更新", B, t, round(parts[1].rounded, 26)) +
          rule(24, 51, 392, t) +
          h(19, 99, "海岸通讯", 69, 398) +
          text(25, 151, "每周一封，关于城市、建筑与海岸生活。", 15) +
          framed(23, 181, 265, 42, g) +
          text(38, 202, "你的邮箱", 14, 450, m) +
          btn(296, 181, 121, "订阅周刊  →", 0, 42);
        break;
      case "ide":
        svg =
          panel(13, 16, 414, 216, 0) +
          text(30, 38, "studio  /  app.js", 13, 500, readable(A), "start", 275, mono) +
          end(409, 38, "工作区", 12, readable(A, m)) +
          rule(13, 59, 414) +
          panel(14, 60, 163, 170, 1, f, "none") +
          text(29, 85, "更新交互", 16, 550, readable(B)) +
          ["读取文件", "修改 2 处", "检查完成"]
            .map((v, i) =>
              chip(27, 105 + 35 * i, 105, v, i === 1 ? D : A, t, i === 1 ? round(parts[2].rounded, 26) : 13),
            )
            .join("") +
          code(
            193,
            86,
            ["01  const view = {", "02    live: true,", "03    mode: 'edit'", "04  }", "05  open(view)"],
            readable(A),
            25,
            216,
          ) +
          add(192, 207, 212, 1, l) +
          end(406, 216, "+ 2    − 1", 12, readable(A));
        break;
      case "workspace":
        svg =
          tag(21, 25, "工作室  /  团队空间") +
          h(21, 65, title, 33, 270) +
          btn(317, 48, 101, "＋ 新页面", 2, 34) +
          pane(0, 20, 105, 193, 87, "01   待处理", items[0]) +
          pane(1, 222, 105, 197, 87, "02   归档", items[1]) +
          icon(21, 208, "file") +
          text(48, 217, items[2]) +
          end(411, 218, "最近更新  ↗");
        break;
      case "exchange":
        svg =
          fill(D) +
          panel(36, 12, 368, 222, 0, g, "none") +
          ["汇出金额", "对方收到"]
            .map(
              (v, i) =>
                text(56, 35 + i * 83, v, 13, 450, readable(A, m)) +
                text(56, 65 + i * 83, i ? "7,260.00" : "1,000.00", 26, 600, readable(A)) +
                end(381, 65 + i * 83, i ? "CNY  ﹀" : "USD  ﹀", 16, readable(A)),
            )
            .join("") +
          rule(56, 89, 325) +
          btn(55, 179, 330, "查看费用明细", 1, 40);
        break;

      case "jobs":
        svg =
          head() +
          arr(
            (v, i) =>
              panel(21, 70 + i * 56, 398, 49, 0) +
              text(37, 94 + i * 56, v, 15, 600, readable(A)) +
              end(287, 94 + i * 56, ["98% 匹配", "91% 匹配", "87% 匹配"][i], 13, readable(A)) +
              btn(307, 78 + i * 56, 99, "申请职位", 1, 33),
          );
        break;
      case "packages":
        svg =
          panel(25, 15, 390, 51, 0) +
          icon(43, 32, "search", readable(A)) +
          text(74, 40, title, 16, 500, readable(A)) +
          arr(
            (v, i) =>
              text(35, 101 + i * 54, v, 16, 550) +
              panel(164, 81 + i * 54, 244, 39, 1) +
              code(178, 101 + i * 54, ["$ install " + ["text", "image", "docs"][i]], readable(B)) +
              icon(371, 92 + i * 54, "file", readable(B), 16),
          );
        break;
      case "command":
      case "results":
      case "discovery": {
        const cmd = k === "command",
          search = k === "discovery",
          box = cmd || k === "results" ? A : search ? g : f;
        const ink = readable(box),
          sub = readable(box, m);
        svg =
          (cmd || k === "results" ? panel(22, 16, 396, 214, 0) : framed(22, 16, 396, 214, box)) +
          (search ? add(33, 26, 374, 53, f, 26) : "") +
          icon(46, 41, "search", ink, 23) +
          text(82, 52, title, 19, 550, ink, "start", 256) +
          (search
            ? add(357, 32, 40, 40, B, 20) + icon(368, 43, "forward", readable(B))
            : chip(347, 39, 49, "⌘ K", g, t, 5)) +
          rule(23, 87, 394) +
          arr((v, i) => {
            const bg = i === 0 ? (cmd ? B : k === "results" ? A : g) : box,
              c = readable(bg);
            return (
              add(30, 96 + 42 * i, 380, 40, bg, cmd ? round(parts[1].rounded, 40) : R) +
              icon(46, 107 + i * 42, ["calendar", "file", "folder"][i], c) +
              text(79, 116 + i * 42, v, 15, 500, c) +
              (cmd
                ? chip(354, 103 + i * 42, 39, "⌘" + (i + 1), D, t, round(parts[2].rounded, 26))
                : end(390, 116 + 42 * i, "查看   ↗", 13, readable(bg, sub)))
            );
          });
        break;
      }

      case "product":
      case "configure":
      case "specs":
      case "luxury":
      case "mission": {
        const apple = k === "product",
          launch = k === "mission",
          spec = k === "specs",
          dual = apple || k === "configure";
        const bar = apple ? D : spec ? B : g;
        svg =
          add(0, 0, 440, 40, bar) +
          (spec
            ? mid(220, 20, "产品　 /　 影像设备　　　技术参数　　　支持", 12, readable(bar))
            : mid(
                220,
                20,
                apple
                  ? "概览　　　技术规格　　　选购"
                  : launch
                    ? "任务  /  轨道发射  /  直播"
                    : "概览　　　配置　　　性能　　　服务",
                12,
                readable(bar),
              )) +
          h(220, 82, launch ? "T − 00:08:14" : title, k === "luxury" ? 53 : 38, 388, t, "middle") +
          (apple
            ? mid(220, 125, "立体声，环绕你的书桌。", 17)
            : arr(
                (it, i) =>
                  mid(78 + 142 * i, 126, it, 14) +
                  mid(
                    78 + 142 * i,
                    152,
                    (launch
                      ? ["T+00", "T+82", "T+184"]
                      : spec
                        ? ["4K", "12 km", "249 g"]
                        : ["01", "02", "03"])[i],
                    13,
                    m,
                  ) +
                  (i ? vline(6 + 142 * i, 120, 36) : ""),
              )) +
          (dual
            ? btn(
                apple ? 105 : 26,
                apple ? 161 : 185,
                apple ? 104 : 188,
                apple ? "进一步了解" : "探索配置",
                0,
              ) +
              btn(
                apple ? 223 : 225,
                apple ? 161 : 185,
                apple ? 112 : 188,
                apple ? "选购" : "预约试驾",
                apple ? 1 : "outline",
              )
            : btn(spec ? 284 : 143, 187, spec ? 133 : 154, cta, launch ? "outline" : spec ? 0 : ""));
        break;
      }
      case "plans":
      case "pricing":
      case "capacity":
      case "data":
      case "compare": {
        const list =
          k === "plans"
            ? ["个人", "团队"]
            : k === "pricing"
              ? ["起步版", "专业版"]
              : k === "data"
                ? ["本地通话", "国际漫游"]
                : items;
        svg =
          h(20, 29, k === "plans" ? "挑选站点方案" : title, 25, 305) +
          end(417, 30, "按月   /   按年", 12) +
          repeat(2, (i) => {
            const x = 17 + 208 * i,
              j = k === "plans" ? i : k === "pricing" && i ? 0 : k === "data" ? 2 : -1,
              col = j < 0 ? f : bgOf(parts[j]),
              ink = readable(col);
            const price =
              k === "data"
                ? ["10 GB", "50 GB"]
                : k === "capacity"
                  ? ["4 CPU", "8 CPU"]
                  : k === "compare"
                    ? ["16 GB", "32 GB"]
                    : ["¥ 0", "¥ 39"];
            return (
              (j < 0 ? framed(x, 59, 198, 172) : panel(x, 59, 198, 172, j)) +
              (k === "data"
                ? chip(x + 15, 71, 93, list[i], A, ink, round(parts[0].rounded, 26))
                : text(x + 16, 85, list[i], 15, 550, ink)) +
              (k === "compare" && i
                ? chip(x + 113, 72, 68, "推荐", A, ink, round(parts[0].rounded, 26))
                : "") +
              h(x + 16, 125, price[i], 31, 160, ink) +
              text(x + 16, 156, i ? "完整功能与支持" : "基础功能", 13, 400, readable(col, m)) +
              btn(
                x + 13,
                183,
                172,
                i ? "选择方案" : "查看详情",
                i
                  ? k === "compare"
                    ? 1
                    : k === "pricing"
                      ? 2
                      : ""
                  : k === "plans"
                    ? 2
                    : k === "capacity"
                      ? 1
                      : "outline",
                32,
              )
            );
          });
        break;
      }
      case "paper":
      case "brief":
      case "research":
      case "journal":
      case "report":
      case "manual":
      case "magazine":
      case "lead":
      case "breaking":
      case "collection": {
        const news = k === "breaking",
          zine = k === "magazine",
          report = k === "report",
          journal = k === "journal",
          luxury = k === "collection",
          paper = k === "paper",
          manual = k === "manual",
          press = k === "lead";

        if (news || zine || journal || press) {
          const bg = news ? A : g,
            ink = readable(bg);
          svg =
            add(0, 0, 440, 49, bg) +
            text(
              21,
              24,
              news
                ? "快讯   /   今日"
                : journal
                  ? "图像季刊   /   第六期"
                  : zine
                    ? "专 题    /    文 化"
                    : "FEATURES     ↗",
              16,
              zine ? 800 : 500,
              ink,
            ) +
            end(416, 24, "目录    订阅", 13, ink) +
            add(19, 48, 402, zine ? 4 : 1, t) +
            h(20, 94, journal ? "纸上风景" : title, journal ? 52 : 42, 386) +
            text(21, 143, short, 15, 450, m) +
            rule(21, 174, 397) +
            btn(20, 190, 116, cta, news ? 2 : press || journal ? 0 : "", 35) +
            end(414, 206, items[1] + "   ↗", 14, t, 186);
        } else if (report || paper) {
          const col = report ? B : A;
          svg =
            panel(0, 0, 440, 246, report ? 1 : 0, col, "none") +
            tag(26, 33, report ? "INSIGHTS    /    06" : "RESEARCH    /    06", readable(col)) +
            h(24, 93, title, 40, 390, readable(col)) +
            text(26, 138, short, 15, 400, readable(col)) +
            btn(26, 179, 128, cta, paper ? 1 : "outline", 39) +
            end(407, 198, "01   /   03", 14, readable(col));
        } else if (luxury) {
          svg =
            mid(220, 29, "系列　　　　作品　　　　预约", 12) +
            mid(220, 105, "C O L L E C T I O N     0 6", 15, t, 380, 400) +
            mid(220, 135, "剪 裁     /     材 质     /     配 饰", 12) +
            btn(141, 183, 158, "浏览系列", 1, 32);
        } else {
          svg =
            (!manual ? panel(10, 108, 420, 126, 0) : "") +
            tag(24, 29, manual ? "GUIDE    /    01" : "PUBLICATIONS    /    RESEARCH") +
            h(22, 74, title, 34, 394) +
            rule(22, 107, 394) +
            rowList(
              21,
              130,
              394,
              items,
              manual ? ["01", "02", "03"] : ["06.12", "06.08", "05.26"],
              39,
              manual ? g : A,
            );
        }
        break;
      }
      case "deploy":
      case "build":
      case "publish":
      case "branches": {
        const bold = k === "build",
          term = k === "branches";
        svg =
          (k === "deploy" ? repeat(8, (i) => vline(21 + i * 57, 60, 112)) + rule(0, 116, 440) : "") +
          tag(22, 27, term ? "DATABASE / SCHEMA" : "FORMA    /    main") +
          btn(310, 12, 110, cta, k === "deploy" ? 0 : "", 32) +
          rule(0, 58, 440) +
          h(23, bold ? 103 : 101, bold ? "# 1824" : title, bold ? 55 : 31, 393) +
          text(
            24,
            157,
            term
              ? "＋ 2 columns    − 0 tables"
              : bold
                ? "3 项检查完成  ·  01:26"
                : "✓ 已成功发布    ·    32 秒前",
            15,
            500,
            readable(g, bold ? a : m),
          ) +
          arr((name, i) => {
            const x = 12 + i * 139;
            return k === "deploy"
              ? btn(x, 186, 135, name, i ? 2 : 1, 41)
              : framed(x, 183, 136, 48) +
                  icon(x + 10, 199, "check", readable(f, bold ? B : t), 15) +
                  mid(x + 79, 207, name, 13, t, 102);
          });
        break;
      }
      case "errors":
        svg =
          tag(20, 26, "ISSUES  /  WEB") +
          end(414, 27, "近 24 小时   ﹀", 13) +
          h(20, 72, "TypeError", 35, 245) +
          btn(282, 53, 132, "异常事件  128", 0, 36) +
          panel(18, 109, 404, 79, 1) +
          code(
            34,
            134,
            ["17    const card = list[index]", "18    render(card.title)"],
            readable(B),
            28,
            367,
          ) +
          text(23, 215, "首次出现    08:42", 14) +
          end(414, 215, "检查事件  →", 14, t);
        break;
      case "calendar":
        svg =
          tag(24, 24, "30 MIN    /    预约时段") +
          h(21, 61, "留出半小时", 28, 300) +
          vline(276, 12, 221) +
          end(410, 31, "星期三　17 日", 14, t) +
          repeat(7, (i) => mid(38 + i * 33, 99, "一二三四五六日"[i], 13, m)) +
          repeat(21, (i) => {
            const x = 38 + (i % 7) * 33,
              y = 131 + Math.floor(i / 7) * 37;
            return (
              (i === 16 ? add(x - 15, y - 15, 30, 30, P, scale(b.buttonRadius)) : "") +
              mid(x, y, String(i + 1), 14, i === 16 ? I : t)
            );
          }) +
          ["09:00", "10:30", "14:00", "16:30"]
            .map((v, i) => btn(295, 54 + i * 45, 124, v, i === 1 ? "" : "soft", 36))
            .join("");
        break;
      case "carbon":
        svg =
          add(0, 0, 440, 47, B) +
          nav("平台  /  产品", 23, B) +
          h(17, 86, title, 34, 390) +
          panel(17, 122, 406, 48, 2) +
          text(31, 145, "输入工作邮箱", 15, 400, readable(D)) +
          add(17, 169, 406, 2, readable(D)) +
          [A, B]
            .map(
              (c, i) =>
                add(17 + 203 * i, 171, 203, 58, c) +
                text(32 + 203 * i, 193, i ? "联系顾问" : "开始体验", 15, 500, readable(c)) +
                icon(187 + 203 * i, 197, "forward", readable(c)),
            )
            .join("");
        break;
      case "ride":
        svg =
          add(0, 0, 440, 44, A) +
          text(21, 22, "行程", 18, 650, readable(A)) +
          end(418, 22, "预约　　　账户", 14, readable(A)) +
          h(21, 78, title, 30, 390) +
          ["城市中心", "火车站"]
            .map(
              (v, i) =>
                panel(21, 105 + 48 * i, 398, 42, 1) +
                icon(34, 117 + i * 48, i ? "pin" : "search", readable(B)) +
                text(68, 125 + i * 48, v, 15, 450, readable(B)),
            )
            .join("") +
          btn(21, 204, 129, "查看路线");
        break;
      case "sizes":
      case "menu":
      case "config":
      case "route":
      case "options":
      case "health": {
        const size = k === "sizes",
          cof = k === "menu",
          health = k === "health";
        svg =
          (health ? panel(6, 6, 428, 234, 2) : "") +
          text(21, 25, use, 13, 600) +
          end(416, 25, "详情    /    配置") +
          h(20, 75, health ? "7 h  42 min" : title, 39, 390) +
          (size
            ? repeat(6, (i) => btn(19 + i * 68, 118, 59, "" + (38 + i), i === 3 ? "" : "soft", 42))
            : arr((v, i) =>
                btn(
                  20 + i * 135,
                  117,
                  126,
                  cof ? ["中杯", "大杯", "超大杯"][i] : v,
                  i === 1 ? "" : "soft",
                  40,
                ),
              )) +
          (cof
            ? btn(20, 184, 193, "加入清单", 0) + btn(224, 184, 195, "自选风味", "outline")
            : btn(20, 184, k === "config" ? 188 : 399, cta + "   →", k === "route" ? 0 : "", 42));
        break;
      }
      case "timing":
      case "laps":
      case "performance": {
        svg =
          tag(22, 27, k === "performance" ? "PERFORMANCE    /    V12" : "TRACK    /    SESSION 04") +
          h(21, 82, k === "performance" ? "0 – 100" : "01:32.86", 55, 350) +
          rule(22, 121, 395) +
          arr((v, i) => text(22 + 139 * i, 148, v, 14, 500, m)) +
          btn(22, 183, 189, cta, k === "performance" ? 0 : k === "laps" ? "outline" : "") +
          end(416, 202, "01     02     03", 13, t);
        break;
      }

      case "conversation":
        svg =
          nav(use) +
          add(19, 69, 275, 43, f, R) +
          text(33, 90, "今天要写一个什么样的角色？", 15) +
          btn(183, 124, 238, "一个住在雪山上的邮递员", "", 42) +
          framed(20, 186, 400, 45, g) +
          text(39, 209, "继续对话…", 14, 400, m) +
          icon(381, 198, "send");
        break;
      case "ask":
      case "generate":
      case "prompt":
      case "composer":
      case "builder":
      case "question": {
        const centered = ["ask", "question", "composer"].includes(k),
          low = k === "builder",
          single = k === "question" || k === "ask";
        const x = 23,
          y = single ? 109 : 85;
        const send = k === "prompt" ? A : P,
          field = k === "ask" ? A : k === "composer" ? B : k === "question" ? D : f;
        const curve = single || k === "composer" ? round(parts[0].rounded, 90) : R;
        svg =
          h(centered ? 220 : x, single ? 69 : 48, title, 31, 397, t, centered ? "middle" : "start") +
          add(20, y, 400, single ? 61 : 88, field, curve, l) +
          text(39, y + 28, low ? "描述页面结构与内容…" : "输入你的问题…", 15, 400, readable(field, m)) +
          icon(single ? 297 : 38, y + (single ? 20 : 54), "plus", readable(field), 20) +
          add(
            367,
            y + (single ? 10 : 37),
            41,
            41,
            send,
            round(k === "prompt" ? parts[0].rounded : b.buttonRadius, 41),
          ) +
          icon(377, y + (single ? 20 : 47), "send", readable(send, I), 21) +
          (!single
            ? arr((v, i) => chip(22 + 135 * i, 195, 122, v, g, t, round(b.buttonRadius, 26)))
            : mid(220, 198, items.join("     /     "), 12, m));
        break;
      }

      case "install":
      case "document":
      case "quickstart":
      case "terminal":
      case "tui":
      case "server":
      case "connect":
      case "agent":
      case "mailcode":
      case "endpoint":
      case "tutorial":
      case "utility":
      case "routes":
      case "merge":
      case "sandbox": {
        const lines = {
          install: ["$ build --workspace demo", "  ✓ 3 services ready", "  → localhost:3000"],
          document: ["{", '   "title": "Design review",', '   "published": true', "}"],
          quickstart: ["GET   /v1/projects", "200   OK", "3     records"],
          terminal: ["~/studio  →  main", "$ npm run preview", "✓ Ready in 182 ms", "$ _"],
          tui: ["~/workspace", "› review src/index.js", "  3 changes · ready"],
          server: ["dev server  v1.0", "  Local   localhost:5173", "  Ready   108 ms"],
          connect: ["calendar.create()", "  ↓  onCreated", "notes.addTask()"],
          agent: ["01   Editor     ready", "02   Proofread  done", "03   Review     ready"],
          mailcode: ["to: team@example.com", "subject: New issue", "status: preview"],
          endpoint: ["POST  /search", '{ "query": "layout" }', "→  200 OK"],
          tutorial: ["let count = 0", "count += 1", "render(count)"],
          utility: ["display: flex", "gap: 12px", "align-items: center"],
          routes: ["/pages", "  ├─ index.vue", "  └─ about.vue"],
          merge: ["− title: 'Draft'", "+ title: 'Published'", "  state: 'ok'"],
          sandbox: ["src / index.js", "const live = true", "preview(live)"],
        }[k];
        const split = ["connect", "tutorial", "routes", "sandbox", "agent", "endpoint"].includes(k),
          tui = ["tui", "server", "terminal"].includes(k);
        const j = ["endpoint", "document", "merge", "agent"].includes(k)
          ? 0
          : ["sandbox", "install"].includes(k)
            ? 2
            : 1;
        const col = bgOf(parts[j], f),
          ink = readable(col);
        if (k === "utility") {
          svg =
            head(title, 1) +
            panel(19, 75, 214, 148, 2) +
            code(32, 107, lines, readable(D), 36, 184) +
            tag(254, 96, "PREVIEW") +
            btn(251, 126, 78, "预览", 1) +
            btn(341, 126, 78, "发布", 0);
        } else if (k === "tui") {
          svg =
            panel(14, 12, 412, 163, 0) +
            code(33, 40, lines, readable(A), 29) +
            panel(30, 119, 379, 39, 1) +
            text(43, 138, ">  输入修改要求…", 14, 450, readable(B)) +
            panel(15, 188, 410, 44, 2) +
            code(33, 210, ["$ npm install   /   brew   /   curl"], readable(D));
        } else if (split) {
          svg =
            nav(use) +
            text(18, 82, "WORKSPACE", 12, 600, m) +
            arr((v, i) =>
              i ? text(26, 119 + 41 * i, v, 14) : btn(16, 102, 136, v, k === "tutorial" ? 0 : "", 34),
            ) +
            panel(164, 64, 260, 163, j) +
            code(180, 100, lines, ink, 34, 229);
        } else if (tui) {
          svg =
            panel(16, 14, 408, 217, 0) +
            tag(35, 40, use, readable(A, m)) +
            (k === "server"
              ? chip(288, 26, 116, "DEV    /    main", D, t, 0)
              : end(401, 40, "main    ▾", 12)) +
            rule(16, 62, 408) +
            code(34, 84, lines, readable(A), 25, 373) +
            btn(30, 183, 123, cta, "", 33) +
            end(395, 201, "⌘   ↵", 14);
        } else {
          svg =
            head(title, k === "quickstart" ? 0 : "") +
            panel(19, 72, 402, 117, j, f) +
            code(37, 95, lines, ink, 24, 362) +
            tag(22, 217, items.join("    /    "), m, 390);
        }
        break;
      }

      case "query":
        svg =
          head() +
          panel(20, 75, 159, 149, 0) +
          text(35, 101, "访问次数", 14, 500, readable(A)) +
          h(33, 143, "85,203", 29, 135, readable(A)) +
          text(35, 197, "近 24 小时", 14, 500, readable(A)) +
          panel(187, 75, 234, 149, 1) +
          code(202, 104, ["SELECT count(*)", "FROM events", "WHERE day = today()"], readable(B), 30, 206) +
          end(397, 202, "0.003 s", 13, readable(B, m));
        break;
      case "sheet":
      case "schedule":
      case "tickets":
      case "records":
      case "schema":
      case "dispatch":
      case "score":
      case "inbox":
      case "ticker":
      case "market": {
        const sheet = k === "sheet",
          sc = k === "score",
          quote = k === "ticker" || k === "market",
          sql = k === "records" || k === "schema",
          mail = k === "inbox";
        const cols = quote
          ? ["时间", "交易量", "变化率"]
          : sc
            ? ["分区", "场次", "积分"]
            : sql
              ? ["字段", "类型", "记录数"]
              : mail
                ? ["收件箱", "主题", "时间"]
                : ["项目", "状态", "进度"];
        const left = sql ? ["id", "title", "status"] : items;
        const data = quote
          ? ["2,048", "12,806", "75,803"]
          : sc
            ? ["15", "19", "24"]
            : sql
              ? ["int", "text", "text"]
              : mail
                ? ["周一例会", "项目需求", "交付清单"]
                : ["待开始", "进行中", "已完成"];
        const nums = quote
          ? ["+4.2%", "−1.7%", "+8.4%"]
          : sc
            ? ["30", "27", "24"]
            : sql
              ? ["128", "128", "112"]
              : mail
                ? ["10:30", "昨天", "周一"]
                : ["10%", "72%", "100%"];
        const x = sc ? 79 : 19;
        svg =
          head(title, k === "schema" ? 0 : k === "tickets" ? 1 : "") +
          (sc
            ? framed(13, 74, 54, 159) +
              ["menu", "calendar", "clock"].map((v, i) => icon(30, 91 + i * 51, v)).join("")
            : "") +
          framed(x, 74, 420 - x, 158, g) +
          add(x, 74, 420 - x, 36, k === "schedule" ? D : f, R) +
          text(x + 15, 92, cols[0], 13, 550, m) +
          text(195, 92, cols[1], 13, 550, m) +
          end(402, 92, cols[2]) +
          arr((v, i) => {
            const y = 131 + i * 40;
            const col = sheet ? [A, B, f][i] : k === "tickets" ? D : f;
            return (
              rule(x, y - 20, 420 - x) +
              text(x + 15, y, left[i], 15, 500, t, "start", 159 - x) +
              (sheet || k === "tickets"
                ? chip(188, y - 13, 102, data[i], col, t, round(parts[0].rounded ?? b.radius, 26))
                : text(195, y, data[i], 14, 500)) +
              (k === "ticker"
                ? chip(323, y - 13, 81, nums[i], i === 1 ? B : A, t, 4)
                : end(403, y, nums[i], 15, readable(g, i === 2 ? a : t)))
            );
          });
        break;
      }
      case "statement":
      case "wallet":
      case "receipt":
      case "ledger":
      case "spending":
      case "travel":
      case "checkout":
      case "budget":
      case "balance": {
        const big = k === "balance" || k === "travel",
          stacked = k === "receipt" || k === "checkout" || k === "statement";
        const amount = k === "checkout" ? "¥ 4,280" : "¥ 12,860";
        if (big) {
          svg =
            mid(220, 37, title, 16, m) +
            h(220, 102, amount, k === "balance" ? 74 : 54, 393, t, "middle") +
            arr((v, i) => btn(20 + 135 * i, 174, 129, v, k === "travel" ? i % 2 : i ? "soft" : "", 41));
        } else if (stacked) {
          svg =
            framed(35, 11, 370, 224) +
            text(54, 38, title, 18, 650) +
            rule(54, 60, 331) +
            rowList(51, 79, 339, items, ["¥ 2,080", "¥ 1,200", "¥ 1,000"], 34, f) +
            rule(54, 168, 331) +
            h(51, 199, "¥ 4,280", 28, 190) +
            btn(270, 180, 116, cta);
        } else {
          const col = k === "budget" || k === "wallet" ? A : k === "spending" ? D : f;
          svg =
            text(22, 29, title, 19, 600) +
            end(415, 29, "十二月   ﹀", 14) +
            (k === "budget" || k === "wallet" ? panel(20, 55, 200, 171, 0) : framed(20, 55, 200, 171, col)) +
            text(36, 84, "本月汇总", 14, 500, readable(col, m)) +
            metric(34, 122, amount, 170, readable(col)) +
            btn(36, 166, 166, cta, k === "spending" ? 0 : "") +
            arr(
              (it, i) =>
                text(241, 75 + i * 57, it, 14, 500) +
                end(417, 75 + i * 57, ["¥ 8,200", "¥ 3,500", "¥ 1,160"][i], 14, t, 97) +
                add(241, 94 + i * 57, 174, 6, l, 3) +
                add(241, 94 + i * 57, [138, 84, 38][i], 6, a, 3),
            );
        }
        break;
      }

      case "review":
        svg =
          panel(14, 14, 412, 44, 2) +
          text(29, 35, "评审记录    /    第 3 版", 15, 600, readable(D)) +
          arr(
            (v, i) =>
              btn(24, 74 + i * 50, 99, ["00:08", "00:42", "01:24"][i], 1, 34) + text(140, 91 + i * 50, v, 15),
          ) +
          btn(292, 179, 123, cta, 0, 43);
        break;
      case "chapters":
      case "docs":
      case "handbook":
      case "editor":
      case "channel":
      case "layers":
      case "builderUI":
      case "controls": {
        const slack = k === "channel",
          edit = ["layers", "builderUI", "controls"].includes(k),
          side = slack ? C.aubergine || P : f;
        const ink = readable(side);
        svg =
          add(0, 0, 151, 246, side) +
          vline(151, 0, 246) +
          text(16, 30, use, 15, 650, ink, "start", 123) +
          arr((v, i) =>
            i
              ? text(18, 86 + i * 44, (slack ? "#  " : "") + v, 14, 450, ink, "start", 121)
              : btn(
                  10,
                  68,
                  131,
                  (slack ? "#  " : "") + v,
                  k === "chapters" || k === "controls" || k === "handbook" ? 0 : "",
                ),
          ) +
          (edit
            ? h(169, 36, items[0], 23, 245) +
              rule(152, 67, 288) +
              text(172, 95, "显示方式", 14) +
              btn(169, 117, 119, k === "builderUI" ? "发布页面" : "自动排列", k === "builderUI" ? 1 : "") +
              btn(297, 117, 119, "手动", "soft") +
              rule(169, 171, 247) +
              text(170, 203, "间距", 14) +
              chip(329, 191, 83, "Auto", f, t, R)
            : slack
              ? text(172, 29, "#  " + items[0], 17, 600) +
                rule(151, 56, 289) +
                text(171, 91, "林夕    10:42", 14, 600) +
                text(170, 127, "初稿已就绪，可以开始评审。", 15) +
                panel(169, 175, 254, 50, 2, g) +
                text(184, 200, "发送消息", 14, 450, m) +
                icon(389, 190, "send")
              : framed(167, 14, 254, 36) +
                icon(179, 24, "search", m, 16) +
                text(207, 32, "搜索" + use, 13, 400, m) +
                h(168, 91, title, 26, 250) +
                text(169, 131, short, 14, 400, m, "start", 244) +
                btn(170, 177, 135, cta + "   →"));
        break;
      }

      case "library":
        svg =
          panel(0, 0, 440, 174, 0) +
          mid(220, 30, "精选　　　新作　　　全部", 15, readable(A)) +
          h(25, 87, items[0], 38, 374, readable(A)) +
          btn(24, 121, 116, "开始体验", 1, 37) +
          text(25, 208, items[1], 16, 600) +
          end(413, 208, items[2] + "    ↗", 15, t);
        break;
      case "notes":
        svg =
          h(20, 34, title, 28, 238) +
          btn(279, 17, 61, "分享", 0) +
          btn(346, 17, 75, "协作", 1) +
          panel(20, 75, 193, 150, 2) +
          text(37, 103, "01    /   白板", 14, 500, readable(D)) +
          h(37, 151, items[0], 27, 164, readable(D)) +
          arr((v, i) =>
            i ? framed(222, 75 + (i - 1) * 79, 199, 71) + text(245, 111 + (i - 1) * 79, v, 18, 600) : "",
          );
        break;
      case "catalog":
        svg =
          head() +
          arr((v, i) => btn(20 + i * 135, 73, 124, v, i ? "soft" : 0, 34)) +
          panel(18, 122, 404, 110, 2) +
          rowList(37, 142, 364, ["studio/notes", "forma/reader", "lab/voice"], ["1.2k", "840", "512"], 34, D);
        break;
      case "posters":
      case "modes":
      case "pins":
      case "lanes":
      case "products":
      case "modules": {
        const pin = k === "pins",
          colorful = ["posters", "products", "modes"].includes(k) || pin;
        svg =
          head() +
          arr((v, i) => {
            const x = 16 + 138 * i,
              y = pin ? [73, 102, 73][i] : 75,
              j = pin ? i % 2 : i % refs.length;
            const col = colorful ? bgOf(parts[j]) : f,
              c = readable(col),
              height = pin ? [147, 126, 117][i] : 149;
            return (
              (colorful ? panel(x, y, 130, height, j) : framed(x, y, 130, height)) +
              tag(x + 14, y + 21, "0" + (i + 1), c) +
              text(x + 13, y + 56, v, 18, 600, c, "start", 108) +
              (k === "lanes"
                ? chip(x + 12, y + 99, 103, ["12 项", "7 项", "4 项"][i], g, t, R)
                : pin
                  ? btn(x + 12, y + height - 46, 81, "保存", 2, 31)
                  : icon(x + 93, y + height - 37, "forward", c, 20))
            );
          });
        break;
      }
      case "timeline":
      case "tracks":
      case "voices": {
        const voice = k === "voices";
        svg =
          head() +
          rule(20, 68, 400) +
          arr((v, i) => {
            const y = 98 + i * 50;
            return (
              add(21, y - 16, 32, 32, i ? (voice ? B : f) : P, 16, l) +
              icon(29, y - 8, "play", i ? readable(voice ? B : f) : I, 16) +
              text(67, y, v, 14, 550, t, "start", 106) +
              (voice
                ? text(180, y, ["温和 · 中文", "低沉 · 中文", "柔和 · 中文"][i], 14, 400, m)
                : repeat(5, (j) =>
                    add(179 + j * 38, y - 10, 36, 20, j === i || j === i + 1 ? P : f, Math.min(5, R), l),
                  )) +
              end(418, y, "0" + i + ":2" + (4 + i), 13)
            );
          });
        break;
      }
      case "retro":
      case "portal":
      case "masthead":
      case "tabs":
      case "procure": {
        const old = k === "retro" || k === "portal",
          col = old ? B : k === "masthead" ? A : f;
        svg =
          add(0, 0, 440, 54, col) +
          text(18, 27, use, 19, 650, readable(col)) +
          end(418, 27, "首页　　帮助　　搜索", 13, readable(col)) +
          (old
            ? arr(
                (v, i) =>
                  add(10 + i * 142, 61, 137, 36, i === 1 ? D : A) +
                  mid(77 + i * 142, 79, v, 14, readable(i === 1 ? D : A)),
              )
            : k === "masthead"
              ? add(0, 54, 440, 55, B) +
                arr((v, i) => mid(75 + i * 145, 80, v, 14, readable(B))) +
                add(21, 107, 63, 5, D)
              : tabs(items, 83)) +
          rule(0, 109, 440) +
          h(18, 148, title, 28, 395) +
          text(19, 202, short, 14, 400, m, "start", 247) +
          btn(288, 183, 133, cta);
        break;
      }
      case "feed":
        svg =
          nav(use) +
          text(24, 80, title, 19, 650) +
          text(24, 111, short, 15) +
          arr((v, i) => chip(22 + 133 * i, 139, 126, v, B, t, round(parts[1].rounded, 26))) +
          rule(23, 184, 394) +
          text(24, 212, "12 条回复", 14, 500, m) +
          btn(300, 194, 114, "参与讨论");
        break;
      case "device":
        svg =
          panel(20, 18, 144, 210, 0) +
          mid(92, 45, "APP   /   01", 13, readable(A)) +
          rule(36, 65, 112) +
          mid(92, 108, "预览已就绪", 16, readable(A)) +
          btn(34, 172, 116, "在设备打开", 2, 36) +
          arr(
            (it, i) =>
              panel(180, 18 + i * 72, 239, 65, 1) +
              text(196, 50 + i * 72, "0" + (i + 1) + "    " + it, 15, 550, readable(B)) +
              icon(385, 41 + i * 72, "forward", readable(B)),
          );
        break;
      case "deal":
        svg =
          panel(20, 16, 399, 49, 2) +
          icon(42, 31, "search", readable(D)) +
          text(75, 40, "搜索好物", 15, 400, readable(D)) +
          panel(20, 77, 399, 149, 1) +
          text(43, 110, title, 22, 650, readable(B)) +
          text(43, 144, short, 15, 450, readable(B)) +
          btn(40, 169, 134, "−    128°    +", 0) +
          btn(268, 169, 129, "浏览好物");
        break;
      case "sources":
        svg =
          panel(14, 14, 412, 154, 0) +
          text(34, 47, title, 22, 600, readable(A)) +
          text(35, 85, "交付周期为 5 个工作日。", 16, 400, readable(A)) +
          rule(34, 112, 371) +
          text(35, 137, "[1]   交付手册     /     [2]   排期说明", 14, 500, readable(A)) +
          arr((it, i) => btn(16 + i * 138, 186, 130, it, i ? "outline" : "", 38));
        break;
      case "support":
        svg =
          panel(32, 14, 376, 218, 0) +
          text(53, 49, title, 23, 600, readable(A)) +
          rowList(49, 92, 340, items, [], 35, A) +
          framed(50, 186, 338, 34, g) +
          text(66, 203, "输入问题…", 14, 400, m) +
          btn(304, 188, 81, "发送", 1, 30);
        break;
      case "automation":
      case "steps":
      case "pipeline":
      case "checklist":
      case "today": {
        const tasks = k === "today" || k === "checklist";
        svg =
          head(title, tasks ? 0 : "", k === "today" ? "＋ 新增" : cta) +
          arr((v, i) => {
            const y = 92 + i * 54;
            const col = i === 0 && k === "automation" ? A : i === 1 && k === "today" ? D : i === 0 ? f : g;
            return (
              add(21, y - 22, 398, 45, col, R, l) +
              (tasks
                ? add(37, y - 10, 20, 20, i === 0 ? P : g, k === "today" ? 10 : 3, m) +
                  (i === 0 ? icon(39, y - 8, "check", I, 16) : "")
                : tag(37, y, "0" + (1 + i), readable(col, m))) +
              text(80, y, v, 16, 500, readable(col)) +
              end(
                397,
                y,
                tasks ? ["已完成", "今天", "明天"][i] : ["开始", "处理", "输出"][i],
                13,
                readable(col, m),
              )
            );
          });
        break;
      }
      case "funnel":
      case "analytics": {
        svg =
          head(title, k === "funnel" ? 0 : "", k === "funnel" ? "近 7 天   ﹀" : cta) +
          (k === "analytics" ? panel(12, 68, 415, 161, 0) : "") +
          arr(
            (v, i) =>
              text(24, 95 + i * 52, v, 14, 500, t, "start", 100) +
              add(132, 80 + i * 52, [204, 149, 75][i], 30, i ? f : P, Math.min(R, 8), l) +
              end(412, 95 + i * 52, ["100%", "72%", "36%"][i], 15, t),
          );
        break;
      }
      default:
        throw new Error("Missing cover for " + b.id);
    }
    return `<svg class="coverUI" viewBox="0 0 440 246" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;
  };
})();
