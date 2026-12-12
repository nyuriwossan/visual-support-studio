import { papers } from "./model.js";
const cache = new Map();
export async function decode(src) {
  if (!src) return;
  if (cache.has(src)) return cache.get(src);
  const img = new Image();
  img.src = src;
  await img.decode();
  if (!img.naturalWidth || img.naturalWidth * img.naturalHeight > 40000000)
    throw Error("画像が大きすぎます。縮小してから選んでください。");
  if (cache.size >= 150) cache.delete(cache.keys().next().value);
  cache.set(src, img);
  return img;
}
export async function readImage(file) {
  if (
    !["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
    file.size > 20000000
  )
    throw Error("20MB以下の PNG / JPEG / WebP を選んでください。");
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  if (!(
    (header[0] === 137 && header[1] === 80) ||
    (header[0] === 255 && header[1] === 216) ||
    String.fromCharCode(...header.slice(8)) === "WEBP"
  ))
    throw Error("画像の形式を確認してください。");
  const url = URL.createObjectURL(file);
  try {
    const img = await decode(url),
      k = Math.min(1, 1800 / Math.max(img.width, img.height));
    const can = document.createElement("canvas");
    can.width = Math.max(1, Math.round(img.width * k));
    can.height = Math.max(1, Math.round(img.height * k));
    can.getContext("2d").drawImage(img, 0, 0, can.width, can.height);
    const src = can.toDataURL(
      file.type === "image/jpeg" ? "image/jpeg" : "image/png",
      0.94,
    );
    if (src.length >= 12000000) throw Error("小さい画像を選んでください。");
    return src;
  } finally {
    cache.delete(url);
    URL.revokeObjectURL(url);
  }
}
export function impose({ layout: l, cards }) {
  let [W, H] = l.paper === "自由" ? [l.pw, l.ph] : papers[l.paper];
  if (l.wide) [W, H] = [H, W];
  const head = (l.title ? 12 : 0) + (l.caption ? 9 : 0) + (l.rule ? 4 : 0),
    m = l.margin,
    g = l.gap,
    aw = W - 2 * m,
    ah = H - 2 * m - head - (l.pages ? 9 : 0);
  const count = (d, size) => Math.floor((d + g + 0.00001) / (size + g));
  let cols = l.cols || Math.max(1, count(aw, l.w)),
    rows = l.rows || Math.max(1, count(ah, l.h));
  if (l.scale && !l.cols && !l.rows && !count(aw, l.w)) rows = 1;
  const k = Math.min(
    (aw + g - cols * g) / cols / l.w,
    (ah + g - rows * g) / rows / l.h,
  );
  if (
    k <= 0 ||
    (l.scale && k * Math.min(l.w, l.h) < 5) ||
    (!l.scale && k < 0.99999)
  )
    throw Error(
      "用紙に収まりません。余白・行列数・カード寸法を小さくするか「用紙に合わせる」を選んでください。",
    );
  const w = l.w * (l.scale ? k : 1),
    h = l.h * (l.scale ? k : 1),
    pages = [[]];
  cards.forEach((card, i) => {
    let page = pages.at(-1);
    if (page.length && (card.page || page.length >= cols * rows)) {
      page = [];
      pages.push(page);
    }
    const j = page.length;
    page.push({
      card,
      i,
      x: m + (j % cols) * (w + g),
      y: m + head + Math.floor(j / cols) * (h + g),
      w,
      h,
    });
  });
  return { pages, W, H, w, h, cols, rows, m, head };
}
const fonts = {
  ゴシック: "sans-serif",
  明朝: '"Yu Mincho",serif',
  丸ゴシック:
    '"Hiragino Maru Gothic ProN","UD Digi Kyokasho N-R","BIZ UDGothic",sans-serif',
};
export const warnings = new WeakSet();
function label(ctx, a, x, y, w, h, title) {
  if (w <= 0 || h <= 0) return;
  const rows = title
    ? [[title, 1]]
    : [
        [a.ruby, 0.5],
        [a.text, 1],
        ...(a.mode === "画像＋文字＋補助" || a.mode === "文字のみ"
          ? [
              [a.sub, 0.72],
              [a.note, 0.64],
            ]
          : []),
      ];
  const setFont = (s) => {
    ctx.font =
      (a.bold ? "bold " : "") + s + "px " + fonts[a.font || "ゴシック"];
  };
  let size = ((a.size || 18) * 25.4) / 72;
  const lead = a.leading || 1.2;
  function measure(size) {
    let lines = [],
      total = 0;
    for (const [str, f] of rows) {
      if (!str) continue;
      const fs = size * f,
        space = ((a.space || 0) * f * size) / ((a.size * 25.4) / 72 || size);
      setFont(fs);
      for (const para of str.split("\n")) {
        let chars = [],
          len = 0;
        const push = () => {
          lines.push({ chars, len, fs, space });
          total += fs * lead;
          chars = [];
          len = 0;
        };
        for (const ch of para) {
          let cw = ctx.measureText(ch).width;
          if (cw > w) return;
          if (chars.length && len + cw + space > w) push();
          if (chars.length) len += space;
          len += cw;
          chars.push([ch, cw]);
        }
        push();
        if (total > h) return;
      }
    }
    return { lines, total };
  }
  let box = measure(size);
  if (!box) {
    warnings.add(a);
    let lo = 0,
      hi = size;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2,
        v = measure(mid);
      if (v) {
        box = v;
        lo = mid;
      } else hi = mid;
    }
  }
  if (!box) return;
  ctx.fillStyle = a.color || "#222";
  ctx.textBaseline = "middle";
  let top = y + (h - box.total) / 2;
  for (let { chars, len, fs, space } of box.lines) {
    setFont(fs);
    let left =
      x + (a.align === "左" ? 0 : a.align === "右" ? w - len : (w - len) / 2);
    for (const [ch, cw] of chars) {
      ctx.fillText(ch, left, top + (fs * lead) / 2, cw);
      left += cw + space;
    }
    top += fs * lead;
  }
}
function rounded(ctx, w, h, r, b) {
  ctx.beginPath();
  ctx.roundRect(
    b / 2,
    b / 2,
    w - b,
    h - b,
    Math.min(r, (w - b) / 2, (h - b) / 2),
  );
}
function draw(ctx, a, img, W, H) {
  warnings.delete(a);
  ctx.save();
  const b = a.border ? Math.min(a.weight, W / 5, H / 5) : 0;
  rounded(ctx, W, H, a.radius, b);
  ctx.fillStyle = a.bg;
  ctx.fill();
  ctx.clip();
  let x = Math.min(b + a.pad, Math.min(W, H) * 0.28),
    y = x,
    w = W - 2 * x,
    h = H - 2 * y;
  if (a.check) {
    const q = Math.min(h * 0.65, w * 0.18, 10);
    ctx.strokeStyle = a.color;
    ctx.lineWidth = q * 0.08;
    ctx.strokeRect(x + q * 0.05, y + (h - q) / 2, q, q);
    x += q * 1.4;
    w -= q * 1.4;
  }
  const meta = [a.symbol, a.num, a.time, a.duration].filter(Boolean).join("  ");
  if (meta) {
    const side = w > h * 2,
      s = side ? w * 0.21 : h * 0.22;
    label(
      ctx,
      { ...a, align: "中央", size: Math.min(a.size, 17) },
      x,
      y,
      side ? s : w,
      side ? h : s,
      meta,
    );
    if (side) {
      x += s;
      w -= s;
    } else {
      y += s;
      h -= s;
    }
  }
  if (img && a.mode !== "文字のみ") {
    const side = ["左", "右"].includes(a.position),
      f = a.mode === "画像のみ" ? 1 : a.ratio / 100;
    const iw = side ? w * f : w,
      ih = side ? h : h * f,
      ix = x + (a.position === "右" ? w - iw : 0),
      iy = y + (a.position === "下" ? h - ih : 0);
    ctx.save();
    ctx.beginPath();
    ctx.rect(ix, iy, iw, ih);
    ctx.clip();
    const k =
      ((a.fit === "全体" ? Math.min : Math.max)(
        iw / img.width,
        ih / img.height,
      ) *
        a.zoom) /
      100;
    if (a.mono && "filter" in ctx) ctx.filter = "grayscale(100%)";
    let source = img;
    if (a.mono && !("filter" in ctx)) {
      // Safari versions without CanvasRenderingContext2D.filter.
      const bitmap = document.createElement("canvas");
      bitmap.width = img.width;
      bitmap.height = img.height;
      const tmp = bitmap.getContext("2d");
      tmp.drawImage(img, 0, 0);
      const pixels = tmp.getImageData(0, 0, img.width, img.height),
        rgb = pixels.data;
      for (let j = 0; j < rgb.length; j += 4)
        rgb[j] =
          rgb[j + 1] =
          rgb[j + 2] =
            0.213 * rgb[j] + 0.715 * rgb[j + 1] + 0.072 * rgb[j + 2];
      tmp.putImageData(pixels, 0, 0);
      source = bitmap;
    }
    ctx.drawImage(
      source,
      ix + (iw - img.width * k) / 2 + (a.x * iw) / 100,
      iy + (ih - img.height * k) / 2 + (a.y * ih) / 100,
      img.width * k,
      img.height * k,
    );
    ctx.restore();
    if (side) {
      w = (w - iw) * 0.94;
      if (a.position === "左") x += iw + w * 0.06;
    } else {
      h -= ih;
      if (a.position === "上") y += ih;
    }
  }
  if (a.mode !== "画像のみ") label(ctx, a, x, y, w, h);
  ctx.restore();
  if (b) {
    rounded(ctx, W, H, a.radius, b);
    ctx.lineWidth = b;
    ctx.strokeStyle = a.line;
    ctx.stroke();
  }
}
function setup(c, w, h, d) {
  if (w * h * d * d > 16000000) d = Math.sqrt(16000000 / w / h);
  d = Math.min(d, 8000 / w, 8000 / h);
  c.width = Math.round(w * d);
  c.height = Math.round(h * d);
  const ctx = c.getContext("2d");
  ctx.scale(c.width / w, c.height / h);
  return ctx;
}
export async function paint(c, a, w, h, d = 6) {
  const token = (c.token = Symbol()),
    img = await decode(a.src);
  if (token !== c.token) return;
  draw(setup(c, w, h, d), a, img, w, h);
}
export async function sheet(c, project, plan, index, d = 4) {
  const { W, H, pages, m, head } = plan,
    l = project.layout,
    ctx = setup(c, W, H, d);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, H);
  const heading = (text, y, h, size) =>
    label(ctx, { size, bold: h === 12 }, m, y, W - 2 * m, h, text);
  if (l.title) heading(l.title, m, 12, 20);
  if (l.caption) heading(l.caption, m + (l.title ? 12 : 0), 9, 13);
  if (l.pages) heading(index + 1 + " / " + pages.length, H - m - 8, 8, 11);
  if (l.rule) {
    ctx.fillStyle = "#444";
    ctx.fillRect(m, m + head - 2, W - 2 * m, 0.35);
  }
  for (const { card, x, y, w, h } of pages[index]) {
    ctx.save();
    ctx.translate(x, y);
    draw(ctx, card, await decode(card.src), w, h);
    if (l.cut) {
      ctx.setLineDash([1, 1]);
      ctx.lineWidth = 0.22;
      ctx.strokeStyle = "#555";
      ctx.strokeRect(0, 0, w, h);
    }
    ctx.restore();
  }
}
export function scaleSheet(c) {
  const ctx = setup(c, 210, 297, 6);
  label(
    ctx,
    { size: 16 },
    20,
    26,
    170,
    20,
    "実寸確認用　両端の間が 100 mm です",
  );
  ctx.fillRect(55, 60, 100, 0.3);
  for (let i = 0; i <= 100; i++)
    ctx.fillRect(55 + i - 0.1, 60, 0.2, i % 10 ? 3 : 8);
}
