import { covers, hero } from "./art.js";
import {
  types,
  hints,
  templates,
  make,
  limits,
  options,
  sizes,
  looks,
} from "./model.js";
const icons = {
  home: "M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z",
  folder:
    "M3 5a1 1 0 0 1 1-1h6l2 3h8a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1ZM3 10h18",
  image:
    "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 4-6 5 6M8 7a1 1 0 1 0 .1 0",
  help: "M12 22a10 10 0 1 1 .01 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17h.01",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  next: "m9 5 7 7-7 7",
  back: "m15 5-7 7 7 7",
  up: "M12 16V3m-5 5 5-5 5 5M3 15v4q0 2 2 2h14q2 0 2-2v-4",
  down: "M12 3v13m-5-5 5 5 5-5M3 15v4q0 2 2 2h14q2 0 2-2v-4",
  edit: "M14 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9M10 14l1-4 8-8 3 3-8 8Z",
  grid: "M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z",
  add: "M12 4v16M4 12h16",
  close: "M5 5l14 14M5 19 19 5",
  undo: "M4 4v7h7M4 11q3-6 10-5 8 1 7 13",
  redo: "M20 4v7h-7M20 11q-3-6-10-5-8 1-7 13",
  print: "M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6ZM17 11.5h1",
  copy: "M8 8h13v13H8ZM5 16H3V3h13v2",
  del: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7",
  book: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  save: "M4 3h13l4 4v14H3V3ZM8 3v6h8V3M7 21v-8h10v8",
  shield: "M12 2 3 6v6q1 7 9 10 8-3 9-10V6ZM8 12l3 3 5-6",
  search: "M10 18a8 8 0 1 1 .01 0M16 16l6 6",
  plus: "M12 22a10 10 0 1 1 .01 0M12 7v10M7 12h10",
};
export const icon = (k) =>
  k
    ? `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[k]}"/></svg>`
    : "";
export const esc = (s = "") =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
export const b = (act, label, ico = "", cls = "", attr = "") =>
  `<button data-act="${act}" class="${cls}" ${attr}>${icon(ico)}${label}</button>`;
export const tool = (act, label, ico, disabled = false) =>
  b(
    act,
    "",
    ico,
    "tool",
    `title="${label}" aria-label="${label}" ${disabled ? "disabled" : ""}`,
  );
const logo = `<svg width="45" height="44" viewBox="0 0 48 44" aria-hidden="true"><path d="M2 10q10-1 20 6v25q-10-6-20-5Z" fill="#129a88"/><path d="M46 10q-10-1-20 6v25q10-6 20-5Z" fill="#42ba99"/><path d="M7 4q8 1 14 8L7 8Z" fill="#4fc9b0"/><path d="M25 1q0 9 10 9-10 1-10 10-2-9-10-10 9-1 10-9" fill="#ffbc35"/><path d="M38 0q0 5 5 5-5 1-5 6-1-5-6-6 5 0 6-5" fill="#ffb733"/></svg>`;
export function header(page) {
  return `<header><div class="wrap bar"><button class="brand" data-act="home">${logo}<span>視覚教材工房<small>Visual Support Studio</small></span></button><nav>${[
    ["home", "ホーム", "home"],
    ["saved", "保存した教材", "folder"],
    ["library", "素材ライブラリ", "image"],
  ]
    .map(([k, v, i]) => b(k, v, i, "", page === k ? 'aria-current="page"' : ""))
    .join(
      "",
    )}</nav>${b("guide", "使い方", "help", "guide")}</div></header><div class="problem" role="alert"></div>`;
}
export const title = (s, k) => `<h2>${icon(k)}${s}</h2>`;
export function home() {
  return `<div class="hero"><div><h1>一人ひとりに合った<br><span>「<em>わかる</em>」</span>をつくる。</h1><p>絵や写真を使って、視覚教材をかんたんに作成・印刷できます。</p></div><div class="heroart" aria-hidden="true">${hero}</div></div>
<section><div class="row split">${title("教材をつくる", "edit")}${b("import", "ファイルを読み込む", "up", "subtle")}</div>
<div class="tiles">${types.map((v, i) => b("start:" + i, `<span class="art tint${i}" aria-hidden="true">${covers[i]}</span><span class="tilebody"><strong>${v}</strong><small>${hints[i]}</small>${icon("arrow")}</span>`, "", "tile")).join("")}</div></section>
<section><div class="row split">${title("テンプレートからつくる", "grid")}${b("templates", "すべて見る " + icon("next"), "", "link")}</div><div class="tiles">${templateList(null, 4)}</div></section>
<footer>${icon("shield")} 入力した内容や写真は、このブラウザ内に保存されます。</footer>`;
}
export function templateList(type = null, n = 100) {
  return templates
    .map(([kind, name], i) => {
      if ((type != null && type !== kind) || i >= n) return "";
      const sample = make(kind, i).cards.slice(0, kind ? 3 : 6);
      return b(
        "new:" + i,
        `<span class="sample"><span class="mini kind${kind}">${sample.map((a) => `<span>${a.check ? "□ " : ""}${a.time || a.num}<img src="${a.src}" alt="">${a.text}</span>`).join("")}</span></span><strong>${name}</strong>`,
        "",
        "template",
      );
    })
    .join("");
}
export const select = (list, val) =>
  list
    .map((k) => `<option ${k === val ? "selected" : ""}>${esc(k)}</option>`)
    .join("");
export const query = (cats) =>
  `<div class="row filters"><label>${icon("search")}<input id="query" type="search" aria-label="検索" placeholder="キーワードで検索"></label><select id="category" aria-label="分類">${select(cats)}</select></div><div id="results"></div>`;
export const field = (
  obj,
  k,
  label,
  scope = "a",
  kind = "",
  list = options[k],
) => {
  const v = obj[k],
    attr = `data-field="${k}" data-scope="${scope}"`;
  let input;
  if (list) input = `<select ${attr}>${select(list, v)}</select>`;
  else if (typeof v === "boolean")
    return `<label class="tick"><input type="checkbox" ${attr} ${v ? "checked" : ""}>${label}</label>`;
  else if (limits[k]) {
    const [lo, hi] = limits[k];
    input = `<input type="${kind || "number"}" ${attr} value="${v}" min="${lo}" max="${hi}" step="${["cols", "rows", "size", "ratio", "zoom", "x", "y"].includes(k) ? 1 : 0.1}">`;
  } else if (kind === "area")
    input = `<textarea ${attr} rows="2" maxlength="500">${esc(v)}</textarea>`;
  else
    input = `<input ${attr} type="${kind || "text"}" maxlength="${k === "name" ? 120 : 500}" value="${esc(v)}">`;
  return `<label>${label}${input}</label>`;
};
const group = (name, html, open = false) =>
  `<details ${open ? "open" : ""}><summary>${name}</summary><div class="fields">${html}</div></details>`;
const duo = (...fields) => '<div class="duo">' + fields.join("") + "</div>";
export function controls(p, a, tab, count) {
  const f = (k, l, t) => field(a, k, l, "a", t),
    l = (k, s) => field(p.layout, k, s, "l"),
    layout = p.layout;
  const presets = `<label>デザイン<select id="preset"><option value="">選択して適用</option>${select(Object.keys(looks))}</select></label>`;
  if (tab === 2)
    return (
      group(
        "カードと配置",
        `<label>サイズ（mm）<select id="sizes">${select(sizes, sizes.find((s) => s === layout.w + " × " + layout.h) || "自由")}</select></label>` +
          duo(l("w", "幅 mm"), l("h", "高さ mm")) +
          duo(l("cols", "列数"), l("rows", "行数")) +
          "<small>0 は自動。縦一列は列数を 1、横一列は行数を 1 にします。</small>" +
          duo(l("gap", "間隔 mm"), l("margin", "用紙余白 mm")) +
          l("scale", "用紙に合わせる") +
          f("page", "このカードの前で改ページ"),
        true,
      ) +
      group(
        "見出しと印刷",
        l("title", "タイトル") +
          l("caption", "補足説明") +
          l("rule", "区切り線") +
          l("paper", "用紙") +
          (layout.paper === "自由"
            ? duo(l("pw", "幅 mm"), l("ph", "高さ mm"))
            : "") +
          l("wide", "横向き（縦横を入れ替え）") +
          l("cut", "裁断線") +
          l("pages", "ページ番号"),
        true,
      )
    );
  if (tab === 1)
    return (
      '<p class="info">選択中の ' +
      count +
      " 枚に反映します。</p>" +
      group(
        "外観",
        presets +
          duo(f("bg", "背景色", "color"), f("line", "枠色", "color")) +
          duo(f("weight", "枠線 mm"), f("radius", "角丸 mm")) +
          duo(f("border", "枠線あり"), f("mono", "画像を白黒に")) +
          f("pad", "内側の余白 mm"),
        true,
      ) +
      group(
        "文字",
        duo(f("size", "大きさ pt"), f("color", "文字色", "color")) +
          duo(f("font", "書体"), f("align", "文字揃え")) +
          duo(f("space", "字間 pt"), f("leading", "行間（倍）")) +
          f("bold", "太字"),
        true,
      ) +
      group(
        "レイアウト",
        f("position", "画像の位置") +
          f("ratio", "画像の割合 %", "range") +
          f("mode", "表示形式"),
      ) +
      b("apply", "この書式を全カードに適用", "copy")
    );
  return (
    (count > 1
      ? '<p class="info">選択中の ' +
        count +
        " 枚を一括編集します。変更した項目だけを反映します。</p>"
      : "") +
    '<div class="fields">' +
    f("text", "メインテキスト", "area") +
    duo(
      b("choose", "素材を選ぶ", "image", "primary"),
      b("photo", "画像を追加", "up"),
    ) +
    (a.src
      ? '<div class="row split"><small>' +
        esc(a.alt) +
        "</small>" +
        b("removeImg", "画像を外す", "", "link") +
        "</div>"
      : "") +
    (p.type === 1
      ? duo(f("time", "時刻・見出し"), f("duration", "所要時間"))
      : p.type === 2
        ? duo(f("num", "番号"), f("sub", "説明"))
        : p.type === 3
          ? f("check", "チェック欄")
          : "") +
    f("mode", "表示形式") +
    "</div>" +
    group(
      "ルビ・補足・記号",
      f("ruby", "ルビ（全体の読み）") +
        (p.type === 2 ? "" : f("sub", "サブテキスト")) +
        f("note", "補足説明", "area") +
        f("symbol", "記号・状態（中止、変更など）") +
        (p.type !== 2 ? f("num", "番号") : "") +
        (p.type !== 3 ? f("check", "チェック欄") : "") +
        (p.type !== 1 ? duo(f("time", "時刻"), f("duration", "所要時間")) : ""),
    ) +
    group(
      "画像の配置・トリミング",
      f("position", "画像の位置") +
        f("ratio", "画像の割合 %", "range") +
        f("fit", "収め方") +
        f("zoom", "拡大率 %", "range") +
        duo(f("x", "横位置", "range"), f("y", "縦位置", "range")) +
        b("resetImg", "位置と倍率を戻す"),
    ) +
    '<div class="row">' +
    b("clip", "カードを登録", "save") +
    b("clips", "登録カード", "folder") +
    "</div>"
  );
}
export const guide = `<article>
<h3>1　教材を選ぶ</h3><p>ホームで種類を選び、白紙または見本から始めます。本人と相談し、わかりやすい絵や言葉、一覧の量を選びましょう。</p>
<ul><li>絵カード・写真カードは素材や写真を選び、文字を入力。素材選択で複数枚の追加もできます。</li><li>予定表は時刻や「先に・次に」を編集。変更は「記号・状態」へ。</li><li>手順書は番号と説明を編集。並べ替えたら番号を振り直せます。</li><li>チェックリストは項目ごとに紙で記入する欄を付けられます。</li></ul>
<h3>2　カードを整える</h3><p>カードを選ぶと編集できます。複数選択では最後に選んだ内容を基準に、変更した項目をまとめて更新します。「書式」で文字と配色、「用紙・配置」で全体の寸法を調整します。長い文は自動縮小するため、印刷前に確認してください。「カードを登録」で別の教材からも呼び出せます。登録カードの「書式のみ」で文字や配色などを再利用できます。</p>
<h3>3　印刷と持ち出し</h3><p>「印刷・出力」で用紙を確認し、ブラウザの印刷先でプリンターまたはPDF保存を選びます。実寸は倍率100%、余白なし、ヘッダー・フッターなし。機種による差は100 mmのテスト用紙で確認してください。PNGはカードまたは各ページの画像です。</p>
<h3>保存と個人情報</h3><p>編集はこのブラウザに自動保存します。「別名で保存」でマイテンプレートを選ぶと、次回はコピーが開きます。「保存した教材」から再編集、複製、全データの書き出しができます。JSONは「ファイルを読み込む」から追加復元。画像や氏名を含む暗号化されていないファイルなので、安全な場所に保管してください。</p><p>学校の情報管理規程や本人・保護者の同意を確認してください。共有端末では他の人にも保存内容が見えます。使用後は教材・登録カード・写真やダウンロードファイルを削除してください。サイトデータ消去、プライベートブラウズ終了、端末変更、公開先の変更で保存内容が使えなくなるため、事前にバックアップを取ってください。</p></article>`;
