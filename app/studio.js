import { materials } from "./art.js";
import {
  types,
  templates,
  make,
  card,
  copy,
  duplicate,
  id,
  theme,
  empty,
  openDb,
  transaction,
  validate,
  limits,
  builtins,
} from "./model.js";
import {
  icon,
  b,
  esc,
  tool,
  title,
  header,
  home,
  templateList,
  guide,
  query,
  controls,
  field,
} from "./ui.js";
import {
  readImage,
  decode,
  paint,
  sheet,
  scaleSheet,
  impose,
  warnings,
} from "./render.js";
const $ = (s) => document.querySelector(s),
  site = $("#site"),
  dlg = $("dialog");
let state = empty(),
  db,
  problem = "",
  page = "home",
  p,
  selected = [],
  tab = 0,
  multi = false,
  history = [],
  future = [],
  lastInput,
  toastTimer,
  revision = 0;
let library = [],
  choosing = false,
  picked = new Set(),
  filter,
  images = [],
  pending,
  outputPlan,
  previewIndex = 0;
const current = () => p.cards.find((a) => a.id === selected.at(-1));
const chosen = () => p.cards.filter((a) => selected.includes(a.id));
const selectedCount = () => selected.length;
function notify(msg) {
  clearTimeout(toastTimer);
  $("#toast").textContent = msg;
  toastTimer = setTimeout(() => ($("#toast").textContent = ""), 3500);
}
function fail(e) {
  const msg = e?.message || String(e);
  if (dlg.open) {
    $(".error").textContent = msg;
    dlg.scrollTop = 0;
  } else alert(msg);
}
function status() {
  if ($(".problem"))
    $(".problem").innerHTML = problem
      ? esc(problem) +
        " " +
        b("retry", "再試行") +
        " " +
        b("backup", "バックアップ")
      : "";
}
async function save(data = state) {
  const n = ++revision;
  if ($("#status")) $("#status").textContent = "保存中…";
  try {
    if (!db) throw Error();
    await transaction(db, data);
    if (n === revision) {
      problem = "";
      status();
      if ($("#status")) $("#status").textContent = "保存済み";
    }
    return true;
  } catch (e) {
    problem =
      e.message === "conflict"
        ? "別のタブで変更されています。このタブの変更は未保存です。JSONを保存してから再読み込みしてください。"
        : "保存できません。空き容量とブラウザ設定を確認してください。再読込前にJSONを保存してください。";
    status();
    if ($("#status")) $("#status").textContent = "未保存";
    return false;
  }
}
function modal(title, body) {
  dlg.innerHTML = `<div class="row split"><h2 id="modalTitle">${title}</h2>${tool("close", "閉じる", "close")}</div><div class="error" role="alert"></div>${body}`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  $("#modalTitle").tabIndex = -1;
  $("#modalTitle").focus();
}
function exit() {
  dlg.close();
  dlg.innerHTML = "";
  pending = null;
  images = [];
  if (p) {
    library = [];
    filter = null;
  }
}
dlg.addEventListener("cancel", (e) => {
  e.preventDefault();
  exit();
});
function go(to) {
  lastInput = null;
  library = [];
  picked.clear();
  filter = null;
  outputPlan = null;
  exit();
  page = to;
  p = null;
  history = [];
  future = [];
  site.innerHTML = header(to) + '<main class="wrap" tabindex="-1"></main>';
  if (to === "home") $("main").innerHTML = home();
  if (to === "saved") saved();
  if (to === "library") showLibrary(false);
  status();
  window.scrollTo(0, 0);
}
function start(i) {
  modal(
    types[i],
    '<div class="row">' +
      b("blank:" + i, "白紙からつくる", "add", "primary") +
      '</div><br><h3>テンプレートからつくる</h3><div class="tiles">' +
      templateList(i) +
      "</div>",
  );
}
function openProject(project, fresh = false) {
  exit();
  page = "editor";
  p = project;
  if (fresh) {
    state.projects.unshift(p);
    save();
  }
  history = [];
  future = [];
  lastInput = null;
  tab = 0;
  multi = false;
  selected = [p.cards[0].id];
  edit();
  window.scrollTo(0, 0);
}
function edit() {
  site.innerHTML =
    header("editor") +
    `<main class="wrap editor">
<div class="bar"><div class="row"><input class="name" aria-label="教材名" data-field="name" data-scope="p" value="${esc(p.name)}" maxlength="120"><small id="status">${problem ? "未保存" : "自動保存"}</small></div>
<div class="row">${tool("undo", "元に戻す", "undo", !history.length)}${tool("redo", "やり直す", "redo", !future.length)}${b("saveAs", "別名で保存", "save")}${b("preview", "印刷・出力", "print", "primary")}</div></div>
<div class="work"><div class="rail panel"></div>
<div class="canvas"><small id="count"></small><canvas id="focusCard" role="img" aria-label="編集中のカード"></canvas><small id="warning" role="status"></small>
<div class="row">${tool("earlier", "前へ移動", "back")}${tool("later", "後へ移動", "next")}${tool("clone", "複製", "copy")}${tool("delete", "削除", "del")}${p.type === 2 ? b("renumber", "振り直す", "", "link") : ""}</div>
${b("preview", "印刷プレビュー", "print")}</div><div class="panel settings"></div></div></main>`;
  status();
  rail();
  settings();
  update();
}
function rail() {
  const r = $(".rail"),
    left = r.scrollLeft,
    top = r.scrollTop;
  r.innerHTML =
    `<div class="row split">${b("add", "追加", "add", "primary")}${b("many", multi ? "選択終了" : "複数選択", "", "link")}${multi ? b("all", "全選択") : ""}</div>` +
    p.cards
      .map((a, i) =>
        b(
          "pick:" + i,
          `${selected.includes(a.id) ? "✓ " : ""}${i + 1}${a.src ? '<img alt="" src="' + a.src + '">' : ""}<span>${esc(a.text || a.alt || "空白")}</span>`,
          "",
          "card",
          `aria-pressed="${selected.includes(a.id)}"`,
        ),
      )
      .join("") +
    b("batch", "文字を一括追加", "add", "link");
  r.scrollLeft = left;
  r.scrollTop = top;
}
function settings() {
  $(".settings").innerHTML =
    '<div class="tabs">' +
    ["内容", "書式", "用紙・配置"]
      .map((s, i) =>
        b(
          "tab:" + i,
          s,
          "",
          tab === i ? "active" : "",
          `aria-pressed="${tab === i}"`,
        ),
      )
      .join("") +
    "</div>" +
    controls(p, current(), tab, selectedCount());
}
function update() {
  const a = current(),
    c = $("#focusCard"),
    { w, h } = p.layout;
  $("#count").textContent =
    p.cards.indexOf(a) +
    1 +
    " / " +
    p.cards.length +
    " 枚　" +
    w +
    " × " +
    h +
    " mm";
  c.setAttribute(
    "aria-label",
    [a.alt, a.text, a.sub, a.note].join(" ") || "空白のカード",
  );
  paint(c, a, w, h, Math.max(4, 840 / Math.max(w, h)))
    .then(() => {
      if (c.isConnected)
        $("#warning").textContent = warnings.has(a)
          ? "文字を自動縮小しました。"
          : "";
    })
    .catch(fail);
  for (let k of ["undo", "redo", "earlier", "later", "delete"])
    $(`[data-act="${k}"]`).disabled = {
      undo: !history.length,
      redo: !future.length,
      earlier: selected.includes(p.cards[0].id),
      later: selected.includes(p.cards.at(-1).id),
      delete: selected.length === p.cards.length,
    }[k];
}
const snapshot = () => ({ doc: structuredClone(p), ids: [...selected] });
function change(fn, control = null, refresh = true) {
  if (!control || lastInput !== control) {
    history.push(snapshot());
    if (history.length > 40) history.shift();
  }
  lastInput = control;
  future = [];
  fn();
  p.updated = Date.now();
  save();
  rail();
  if (refresh) settings();
  update();
}
function restore(stack, other) {
  if (!stack.length) return;
  other.push(snapshot());
  const { doc, ids } = stack.pop();
  Object.assign(p, doc);
  selected = ids;
  multi = ids.length > 1;
  lastInput = null;
  p.updated = Date.now();
  save();
  edit();
}
function assign(values, refresh = true) {
  change(
    () => chosen().forEach((a) => Object.assign(a, values)),
    null,
    refresh,
  );
}
function insert(items) {
  if (p.cards.length + items.length > 500)
    throw Error("1教材は500枚までです。別の教材に分けてください。");
  change(() => {
    p.cards.splice(p.cards.indexOf(current()) + 1, 0, ...items);
    selected = [items[0].id];
    multi = false;
    tab = 0;
  });
  reveal();
}
function filled(a) {
  return !!(
    a.src ||
    a.text ||
    a.sub ||
    a.ruby ||
    a.note ||
    a.time ||
    a.symbol ||
    a.duration
  );
}
function addSet(items) {
  if (
    !filled(current()) &&
    selected.length === 1 &&
    p.cards.length + items.length <= 501
  ) {
    change(() => {
      p.cards.splice(p.cards.indexOf(current()), 1, ...items);
      selected = [items[0].id];
      multi = false;
      tab = 0;
    });
    reveal();
  } else insert(items);
}
function reveal() {
  const el = $(".rail").querySelectorAll(".card")[p.cards.indexOf(current())];
  if (el) el.scrollIntoView({ block: "nearest", inline: "nearest" });
}
function newCard() {
  let a = card(p.type);
  for (const k of styleKeys) a[k] = current()[k];
  if (p.type === 2) a.num = String(p.cards.length + 1);
  return a;
}
const styleKeys = [
  "mode",
  "position",
  "ratio",
  "size",
  "font",
  "bold",
  "align",
  "space",
  "leading",
  "pad",
  "border",
  ...Object.keys(theme("シンプル")),
];
window.addEventListener("beforeunload", (e) => {
  if (problem || $("#status")?.textContent === "保存中…") {
    e.preventDefault();
    e.returnValue = true;
  }
});
document.addEventListener("focusout", (e) => {
  if (lastInput === e.target) lastInput = null;
});
function onInput(e) {
  const el = e.target,
    k = el.dataset.field;
  if (el.id === "query" || el.id === "category") {
    filter();
    return;
  }
  if (!k || !p) return;
  let value = el.type === "checkbox" ? el.checked : el.value;
  if (limits[k]) {
    value = el.valueAsNumber;
    if (
      !Number.isFinite(value) ||
      value < limits[k][0] ||
      value > limits[k][1] ||
      (["cols", "rows"].includes(k) && !Number.isInteger(value))
    ) {
      if (e.type === "change") {
        el.value = (el.dataset.scope === "l" ? p.layout : current())[k];
        notify("指定範囲内の値を入力してください。");
      }
      return;
    }
  }
  const targets =
    el.dataset.scope === "p"
      ? [p]
      : el.dataset.scope === "l"
        ? [p.layout]
        : chosen();
  if (targets.every((x) => x[k] === value)) return;
  change(() => targets.forEach((x) => (x[k] = value)), el, k === "paper");
  if ($("#sizes") && ["w", "h"].includes(k)) $("#sizes").value = "自由";
}
document.addEventListener("input", onInput);
document.addEventListener("change", (e) => {
  const el = e.target;
  if (el.id === "preset" && el.value) {
    assign(theme(el.value), false);
    for (const [k, v] of Object.entries(theme(el.value))) {
      const input = $('[data-field="' + k + '"]');
      if (input) input[k === "mono" ? "checked" : "value"] = v;
    }
    el.value = "";
  } else if (el.id === "sizes" && el.value !== "自由") {
    const [w, h] = el.value.split(" × ").map(Number);
    change(() => Object.assign(p.layout, { w, h }));
  } else if (el.dataset.field) onInput(e);
});
const norm = (s) =>
  s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 96))
    .trim();
const fmt = (n) =>
  new Date(n).toLocaleString("ja-JP", {
    dateStyle: "short",
    timeStyle: "short",
  });
function saved() {
  $("main").innerHTML =
    '<div class="row split">' +
    title("保存した教材", "folder") +
    '<div class="row">' +
    b("import", "ファイルを読み込む", "up") +
    b("backup", "全データのバックアップ", "down") +
    b("clear", "全データ削除", "", "danger") +
    "</div></div>" +
    query(["すべて", "マイテンプレート", ...types]);
  filter = () => {
    const q = norm($("#query").value),
      cat = $("#category").value;
    const list = state.projects
      .filter(
        (a) =>
          norm(a.name).includes(q) &&
          (cat === "すべて" ||
            cat === types[a.type] ||
            (cat === "マイテンプレート" && a.template)),
      )
      .sort((a, b) => b.updated - a.updated);
    $("#results").innerHTML = list.length
      ? '<div class="projects">' +
        list
          .map(
            (a) =>
              `<div class="panel project" style="min-height:0"><button data-act="open:${a.id}"><canvas class="thumb" aria-hidden="true"></canvas><span>${esc(a.name || "無題")}<small>${a.template ? "テンプレート・" : ""}${types[a.type]}　${a.cards.length}枚<br>更新 ${fmt(a.updated)}<br>作成 ${fmt(a.created)}</small></span></button><div class="row">${b("duplicate:" + a.id, "複製")}${b("rename:" + a.id, "名前変更")}${tool("export:" + a.id, "JSON保存", "down")}${tool("trash:" + a.id, "削除", "del")}</div></div>`,
          )
          .join("") +
        "</div>"
      : "<p>教材が見つかりません。ホームから新しい教材を作れます。</p>";
    document
      .querySelectorAll(".thumb")
      .forEach((c, i) =>
        paint(
          c,
          list[i].cards[0],
          list[i].layout.w,
          list[i].layout.h,
          160 / Math.max(list[i].layout.w, list[i].layout.h),
        ).catch(fail),
      );
  };
  filter();
}
const key = (m) => m.id || m.name;
function showLibrary(mode) {
  choosing = mode;
  picked.clear();
  library = [...state.assets, ...materials];
  const html =
    '<div class="row">' +
    b("upload", "画像を登録", "up", "primary") +
    b("clips", "登録カード", "folder") +
    b("assetBackup", "素材のバックアップ", "down") +
    (mode ? b("addPicked", "選択を追加（0）", "add", "", "disabled") : "") +
    "</div>" +
    query([
      ...new Set([
        "すべて",
        "お気に入り",
        "最近使用",
        "ユーザー素材",
        ...materials.map((m) => m.category),
        ...state.assets.map((m) => m.category),
      ]),
    ]);
  if (mode) modal("素材を選ぶ", html, "library");
  else $("main").innerHTML = title("素材ライブラリ", "image") + "<br>" + html;
  filter = () => {
    let q = norm($("#query").value),
      cat = $("#category").value;
    let show = library.filter(
      (m) =>
        norm([m.name, m.tags, m.category].join(" ")).includes(q) &&
        (cat === "すべて" ||
          cat === m.category ||
          (cat === "ユーザー素材" && m.id) ||
          (cat === "お気に入り" && state.favorites.includes(key(m))) ||
          (cat === "最近使用" && state.recent.includes(key(m)))),
    );
    // Put the exact name or reading first, e.g. 家庭 before 家庭科.
    if (q && cat !== "最近使用") {
      const exact = (m) =>
        norm(m.name) === q || norm(m.tags).split(" ")[1] === q;
      show.sort((a, b) => Number(exact(b)) - Number(exact(a)));
    }
    if (cat === "最近使用")
      show.sort(
        (a, b) => state.recent.indexOf(key(a)) - state.recent.indexOf(key(b)),
      );
    $("#results").innerHTML =
      "<small>" +
      show.length +
      " 件" +
      (mode
        ? "　画像で差し替え、＋で複数枚追加"
        : "　画像を選んで絵カードを作成") +
      '</small><div class="gallery">' +
      show
        .map((m) => {
          const i = library.indexOf(m),
            fav = state.favorites.includes(key(m)),
            on = picked.has(i);
          return `<div class="item">${b("use:" + i, '<img src="' + m.src + '" alt="">' + esc(m.name), "", "", `aria-pressed="${on}"`)}<div class="row">${b("fav:" + i, fav ? "★" : "☆", "", "tool", `aria-label="${esc(m.name)}のお気に入り" aria-pressed="${fav}"`)}${mode ? b("mark:" + i, on ? "✓" : "＋", "", "tool", `aria-label="${esc(m.name)}を追加選択" aria-pressed="${on}"`) : ""}${m.id ? tool("modify:" + i, "素材を編集", "edit") + tool("drop:" + i, "素材を削除", "del") : ""}</div></div>`;
        })
        .join("") +
      "</div>";
    if (!show.length)
      $("#results").insertAdjacentHTML(
        "beforeend",
        "<p>条件に合う素材がありません。検索語や分類を変更してください。</p>",
      );
    if (mode) {
      const btn = $('[data-act="addPicked"]');
      btn.disabled = !picked.size;
      btn.textContent = "選択を追加（" + picked.size + "）";
    }
  };
  filter();
}
function remember(m) {
  state.recent = [key(m), ...state.recent.filter((x) => x !== key(m))].slice(
    0,
    24,
  );
}
function replace(m) {
  change(() =>
    chosen().forEach((a) => {
      if (!a.text || a.text === a.alt) a.text = m.name;
      Object.assign(a, { src: m.src, alt: m.name, x: 0, y: 0, zoom: 100 });
    }),
  );
}
function clips() {
  modal(
    "登録カード",
    '<div class="gallery">' +
      state.clips
        .map(
          (a, i) =>
            '<div class="item">' +
            b(
              "reuse:" + i,
              '<canvas class="thumb"></canvas>' + esc(a.text || "無題"),
            ) +
            (p ? b("reuseStyle:" + i, "書式のみ", "", "link") : "") +
            tool("delclip:" + i, "登録を削除", "del") +
            "</div>",
        )
        .join("") +
      "</div>" +
      (state.clips.length
        ? "カードを選んで追加します。"
        : "編集画面の「カードを登録」で保存できます。"),
  );
  dlg
    .querySelectorAll("canvas")
    .forEach((c, i) => paint(c, state.clips[i], 60, 60, 3).catch(fail));
}
function download(blob, name) {
  if (!blob) throw Error("書き出せません。用紙や画像を小さくしてください。");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name.replace(/[\\/:*?"<>|]/g, "_");
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function backup(data, name) {
  const all = [
    ...data.assets,
    ...data.clips,
    ...data.projects.flatMap((a) => a.cards),
  ];
  images = [
    ...new Set(all.map((a) => a.src).filter((s) => s && !builtins.has(s))),
  ];
  pending = { data, name };
  modal(
    "書き出す内容の確認",
    `<p>教材 ${data.projects.length} 件、登録カード ${data.clips.length} 枚、ユーザー素材 ${data.assets.length} 点</p><p>${data.projects.map((a) => esc(a.name)).join("、")}</p><h3>含まれる写真・取り込み画像（${images.length}点）</h3><div class="gallery">${images.map((s, i) => '<img class="thumb" alt="画像 ' + (i + 1) + '" src="' + s + '">').join("")}</div><p>本文や画像は暗号化されません。個人情報と保存先を確認してください。</p><br>${b("download", "JSONを書き出す", "down", "primary")}`,
  );
}
function printCss(w, h) {
  let style = $("#paperStyle");
  if (!style) {
    style = document.createElement("style");
    style.id = "paperStyle";
    document.head.append(style);
  }
  style.textContent =
    "@page { size:" +
    w +
    "mm " +
    h +
    "mm; margin:0 } #output canvas{width:" +
    w +
    "mm;height:" +
    h +
    "mm}";
}
async function preview(index = 0) {
  const plan = impose(p);
  outputPlan = plan;
  previewIndex = index;
  modal(
    "印刷プレビュー",
    `<div class="row">${b("print", "印刷・PDF保存", "print", "primary")}${b("layout", "用紙・配置", "edit")}${b("test", "100 mm テスト")}${b("one", "カードPNG")}${b("png", "ページPNG")}${plan.pages.length > 1 ? b("whole", "全ページPNG") : ""}${b("projectJson", "JSON保存")}</div><p class="info">実寸は印刷設定で倍率100%、余白なし、ヘッダー・フッターなし。プリンターの印刷可能範囲を確認してください。PDFは印刷先で選びます。</p>
<div class="row split"><small>${plan.W} × ${plan.H} mm　カード ${+plan.w.toFixed(2)} × ${+plan.h.toFixed(2)} mm</small><div class="row">${tool("prev", "前ページ", "back", !index)}${index + 1} / ${plan.pages.length}${tool("next", "次ページ", "next", index === plan.pages.length - 1)}</div></div><div class="preview"><canvas aria-label="用紙のプレビュー"></canvas></div>`,
    "preview",
  );
  await sheet($(".preview canvas"), p, plan, index, Math.min(6, 1300 / plan.W));
}
const newCanvas = () => document.createElement("canvas");
async function printAll(test) {
  const out = $("#output"),
    plan = outputPlan;
  out.replaceChildren();
  if (test) {
    printCss(210, 297);
    scaleSheet(out.appendChild(newCanvas()));
  } else {
    printCss(plan.W, plan.H);
    const d = Math.min(
      300 / 25.4,
      Math.sqrt(56000000 / (plan.W * plan.H * plan.pages.length)),
    );
    for (let i = 0; i < plan.pages.length; i++)
      await sheet(out.appendChild(newCanvas()), p, plan, i, d);
  }
  window.print();
}
window.addEventListener("afterprint", () => $("#output").replaceChildren());
async function png(which) {
  let c = newCanvas(),
    plan = outputPlan,
    d = 300 / 25.4;
  if (which === "one") await paint(c, current(), p.layout.w, p.layout.h, d);
  else if (which === "whole") {
    const h = plan.H * plan.pages.length;
    d = Math.min(d, 8000 / h, Math.sqrt(15000000 / (h * plan.W)));
    c.height = Math.round(h * d);
    c.width = Math.round(plan.W * d);
    const ctx = c.getContext("2d"),
      tmp = newCanvas();
    for (let i = 0; i < plan.pages.length; i++) {
      await sheet(tmp, p, plan, i, d);
      ctx.drawImage(
        tmp,
        0,
        Math.round(i * plan.H * d),
        c.width,
        Math.ceil(plan.H * d),
      );
    }
  } else await sheet(c, p, plan, previewIndex, d);
  download(
    await new Promise((resolve) => c.toBlob(resolve)),
    p.name +
      "-" +
      (which === "whole"
        ? "全体"
        : which === "one"
          ? "カード"
          : previewIndex + 1) +
      ".png",
  );
}
let photoMode = false;
$("#photos").onchange = async (e) => {
  const files = Array.from(e.target.files);
  e.target.value = "";
  if (!files.length) return;
  try {
    if (files.length > 40) throw Error("一度に40点まで選択してください。");
    const items = [];
    const target = p,
      location = page;
    for (const f of files)
      items.push({
        src: await readImage(f),
        id: id(),
        category: "ユーザー素材",
        tags: "",
        name: f.name.replace(/\.[^.]+$/, "").slice(0, 120),
      });
    if (target !== p || location !== page)
      throw Error("元の画面で選び直してください。");
    if (photoMode && p && p.cards.length + items.length - 1 > 500)
      throw Error("カードは500枚以内にしてください。");
    state.assets.unshift(...items);
    if (photoMode && p) {
      remember(items[0]);
      replace(items[0]);
      if (items.length > 1)
        insert(
          items
            .slice(1)
            .map((m) => ({
              ...newCard(),
              src: m.src,
              alt: m.name,
              text: m.name,
            })),
        );
    } else {
      showLibrary(choosing);
      save();
    }
    notify(items.length + "点を素材に登録しました");
  } catch (e) {
    fail("画像を読み込めません。" + e.message);
  }
};
$("#json").onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  const before = revision;
  try {
    if (file.size > 150000000)
      throw Error("150MB以下のJSONを選択してください。");
    const data = JSON.parse(await file.text());
    for (const src of validate(data)) {
      const img = await decode(src);
      if (img.width > 1800 || img.height > 1800)
        throw Error("画像寸法が不正です。");
    }
    const map = new Map();
    const imported = {
      ...state,
      projects: [...state.projects],
      assets: [...state.assets],
      clips: [...state.clips],
    };
    for (const a of data.assets) {
      const next = copy(a);
      map.set(a.id, next.id);
      imported.assets.push(next);
    }
    for (const a of data.projects)
      imported.projects.push({ ...copy(a), cards: a.cards.map(copy) });
    imported.clips.push(...data.clips.map(copy));
    for (const k of ["favorites", "recent"])
      imported[k] = [
        ...new Set([
          ...state[k],
          ...data[k]
            .map((v) => map.get(v) || v)
            .filter(
              (v) => materials.some((m) => m.name === v) || mapHasValue(map, v),
            ),
        ]),
      ];
    if (
      !confirm(
        "教材 " +
          data.projects.length +
          " 件、素材 " +
          data.assets.length +
          " 点、登録カード " +
          data.clips.length +
          " 枚を追加しますか？ 既存データは残ります。",
      )
    )
      return;
    if (before !== revision) throw Error("編集中");
    if (await save(imported)) {
      state = imported;
      go(data.projects.length ? "saved" : "library");
      notify("読み込みました");
    }
  } catch (e) {
    fail(
      "読み込めません。工房のJSONと画像の形式を確認してください。既存データは変更していません。",
    );
  }
};
const mapHasValue = (map, v) => [...map.values()].includes(v);
async function action(act, el) {
  const [k, arg] = act.split(":"),
    i = Number(arg),
    project = state.projects.find((a) => a.id === arg),
    m = library[i];
  switch (k) {
    case "close":
      exit();
      break;
    case "home":
    case "saved":
    case "library":
      go(k);
      break;
    case "guide":
      modal("使い方", guide);
      break;
    case "templates":
      modal(
        "テンプレートからつくる",
        '<div class="tiles">' + templateList() + "</div>",
      );
      break;
    case "start":
      start(i);
      break;
    case "blank":
      openProject(make(i), true);
      break;
    case "new":
      openProject(make(templates[i][0], i), true);
      break;
    case "open":
      openProject(
        project.template ? duplicate(project) : project,
        project.template,
      );
      break;
    case "rename": {
      const name = prompt("教材名", project.name);
      if (name?.trim()) {
        project.name = name.slice(0, 120);
        project.updated = Date.now();
        save();
        filter();
      }
      break;
    }
    case "duplicate":
      state.projects.unshift(duplicate(project));
      save();
      filter();
      notify("複製しました");
      break;
    case "trash":
      if (confirm("「" + project.name + "」を削除しますか？")) {
        state.projects = state.projects.filter((a) => a !== project);
        save();
        filter();
      }
      break;
    case "clear":
      if (
        confirm(
          "このブラウザの工房の教材、写真、登録カードをすべて削除します。元に戻せません。削除しますか？",
        )
      ) {
        const clean = empty();
        if (await save(clean)) {
          state = clean;
          location.reload();
        }
      }
      break;
    case "saveAs":
      modal(
        "別名で保存",
        '<div class="fields"><label>新しい教材名<input id="newName" maxlength="120" value="' +
          esc(p.name) +
          '"></label><label class="tick"><input type="checkbox" id="asTemplate">マイテンプレートとして保存</label>' +
          b("confirmSave", "コピーを保存", "save", "primary") +
          "</div>",
      );
      break;
    case "confirmSave": {
      const next = duplicate(p);
      next.name = $("#newName").value || "無題";
      next.template = $("#asTemplate").checked;
      if (next.template) {
        state.projects.unshift(next);
        save();
        exit();
        notify("保存した教材に追加しました");
      } else openProject(next, true);
      break;
    }
    case "undo":
      restore(history, future);
      break;
    case "redo":
      restore(future, history);
      break;
    case "pick": {
      const v = p.cards[i].id;
      if (!multi) selected = [v];
      else if (!selected.includes(v)) selected.push(v);
      else if (selected.length > 1) selected = selected.filter((n) => n !== v);
      rail();
      settings();
      update();
      $('[data-act="pick:' + i + '"]').focus({ preventScroll: true });
      break;
    }
    case "many":
      multi = !multi;
      if (!multi) selected = [selected.at(-1)];
      rail();
      settings();
      update();
      break;
    case "all":
      selected = p.cards.map((a) => a.id);
      rail();
      settings();
      update();
      break;
    case "tab":
      tab = i;
      settings();
      $('[data-act="tab:' + i + '"]').focus({ preventScroll: true });
      break;
    case "add":
      insert([newCard()]);
      break;
    case "batch":
      modal(
        "文字を一括追加",
        '<label>1行に1枚ずつ入力<textarea rows="8" id="lines"></textarea></label><br>' +
          b("insertLines", "追加する", "add", "primary"),
      );
      break;
    case "insertLines": {
      const lines = $("#lines")
        .value.split("\n")
        .filter((x) => x.trim());
      if (!lines.length || lines.some((l) => l.length > 500))
        throw Error("1行につき1〜500文字で入力してください。");
      addSet(lines.map((text) => ({ ...newCard(), text })));
      exit();
      break;
    }
    case "clone":
      insert(chosen().map(copy));
      break;
    case "delete":
      if (selected.length < p.cards.length) {
        change(() => {
          let j = p.cards.indexOf(current());
          p.cards = p.cards.filter((a) => !selected.includes(a.id));
          selected = [p.cards[Math.min(j, p.cards.length - 1)].id];
          multi = false;
        });
      }
      break;
    case "earlier":
    case "later":
      change(() => {
        const d = k === "earlier" ? -1 : 1,
          arr = chosen();
        for (let a of d === 1 ? arr.reverse() : arr) {
          let j = p.cards.indexOf(a);
          p.cards.splice(j, 1);
          p.cards.splice(j + d, 0, a);
        }
      });
      reveal();
      break;
    case "renumber":
      change(() => p.cards.forEach((a, i) => (a.num = String(i + 1))));
      break;
    case "apply":
      change(() => {
        const a = current();
        for (const v of p.cards) for (const key of styleKeys) v[key] = a[key];
      });
      break;
    case "resetImg":
      assign({ x: 0, y: 0, zoom: 100, fit: "全体" });
      break;
    case "removeImg":
      assign({ src: "", alt: "" });
      break;
    case "choose":
      showLibrary(true);
      break;
    case "photo":
    case "upload":
      photoMode = k === "photo";
      $("#photos").click();
      break;
    case "fav": {
      const v = key(m);
      state.favorites = state.favorites.includes(v)
        ? state.favorites.filter((x) => x !== v)
        : [v, ...state.favorites];
      save();
      filter();
      break;
    }
    case "mark":
      picked.has(i) ? picked.delete(i) : picked.add(i);
      filter();
      break;
    case "addPicked":
      addSet(
        [...picked].map((n) => {
          const mat = library[n];
          remember(mat);
          return { ...newCard(), src: mat.src, text: mat.name, alt: mat.name };
        }),
      );
      exit();
      break;
    case "use":
      remember(m);
      if (choosing) {
        exit();
        replace(m);
      } else {
        let next = make(0);
        next.name = m.name.slice(0, 120);
        Object.assign(next.cards[0], { text: m.name, alt: m.name, src: m.src });
        openProject(next, true);
      }
      break;
    case "modify": {
      const name = prompt("素材名", m.name);
      if (!name) break;
      const cat = prompt("分類", m.category);
      if (!cat) break;
      const tags = prompt("検索用タグ・読み", m.tags);
      if (tags === null) break;
      Object.assign(m, {
        name: name.slice(0, 120),
        category: cat.slice(0, 100),
        tags: tags.slice(0, 500),
      });
      save();
      showLibrary(choosing);
      break;
    }
    case "drop":
      if (confirm("素材を削除しますか？ 配置済みの画像は残ります。")) {
        state.assets = state.assets.filter((a) => a !== m);
        for (const f of ["favorites", "recent"])
          state[f] = state[f].filter((x) => x !== m.id);
        save();
        showLibrary(choosing);
      }
      break;
    case "clip":
      state.clips.unshift(...chosen().map(copy));
      save();
      notify("カードを登録しました");
      break;
    case "clips":
      clips();
      break;
    case "reuseStyle":
      assign(Object.fromEntries(styleKeys.map((k) => [k, state.clips[i][k]])));
      exit();
      break;
    case "reuse":
      if (p) addSet([copy(state.clips[i])]);
      else {
        const doc = make(0);
        doc.cards = [copy(state.clips[i])];
        openProject(doc, true);
      }
      exit();
      break;
    case "delclip":
      if (confirm("登録カードを削除しますか？")) {
        state.clips.splice(i, 1);
        save();
        clips();
      }
      break;
    case "retry":
      if (!db) {
        try {
          db = await openDb();
        } catch {
          fail("ブラウザの保存設定を確認してください。");
          break;
        }
      }
      await save();
      break;
    case "import":
      $("#json").click();
      break;
    case "assetBackup":
      backup({ ...empty(), assets: state.assets }, "ユーザー素材");
      break;
    case "backup":
      backup(state, "視覚教材工房バックアップ");
      break;
    case "projectJson":
    case "export":
      backup({ ...empty(), projects: [project || p] }, (project || p).name);
      break;
    case "download": {
      let blob = new Blob([JSON.stringify(pending.data)], {
        type: "application/json",
      });
      if (blob.size > 150000000)
        throw Error("150MBを超えています。教材単体で書き出してください。");
      download(blob, pending.name + ".json");
      exit();
      break;
    }
    case "preview":
      try {
        await preview();
      } catch (e) {
        modal(
          "用紙設定の確認",
          "<p>" +
            esc(e.message) +
            "</p><br>" +
            b("layout", "用紙・配置を調整する", "edit", "primary") +
            b("projectJson", "JSON保存", "down"),
        );
      }
      break;
    case "layout":
      exit();
      tab = 2;
      settings();
      $(".settings").scrollIntoView({ block: "nearest" });
      break;
    case "next":
    case "prev":
      await preview(previewIndex + (k === "next" ? 1 : -1));
      break;
    case "one":
    case "png":
    case "whole":
      await png(k);
      break;
    case "print":
    case "test":
      await printAll(k === "test");
      break;
  }
}
document.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-act]");
  if (!el || el.disabled || el.hasAttribute("aria-busy")) return;
  el.setAttribute("aria-busy", "true");
  try {
    await action(el.dataset.act, el);
  } catch (e) {
    fail(e);
  } finally {
    el.removeAttribute("aria-busy");
  }
});
document.addEventListener("keydown", (e) => {
  if (p && !dlg.open && (e.metaKey || e.ctrlKey)) {
    if (e.key.toLowerCase() === "z" && !e.target.matches("textarea,input")) {
      e.preventDefault();
      restore(...(e.shiftKey ? [future, history] : [history, future]));
    }
    if (e.key === "p") {
      e.preventDefault();
      preview().catch(fail);
    }
  }
});
try {
  db = await openDb();
  state = (await transaction(db)) || empty();
} catch {
  problem =
    "ブラウザ保存を利用できません。作業後に必ずJSONを書き出してください。";
  db = null;
}
go("home");
