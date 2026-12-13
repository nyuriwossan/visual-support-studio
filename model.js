import { materials } from "./art.js";
export const id = () =>
  crypto.randomUUID?.() ||
  [...crypto.getRandomValues(new Uint32Array(4))].join("-");
export const types = [
  "絵カード・写真カード",
  "スケジュール・時間割",
  "手順書・工程表",
  "チェックリスト",
];
export const hints = [
  "絵や写真と言葉を組み合わせる",
  "一日や一週間の予定を見える化",
  "作業の流れを順番に伝える",
  "持ち物ややることを確認する",
];
export const papers = {
  A4: [210, 297],
  A3: [297, 420],
  A5: [148, 210],
  "B4（JIS）": [257, 364],
  "B5（JIS）": [182, 257],
  自由: [210, 297],
};
export const sizes = [
  "60 × 60",
  "30 × 30",
  "40 × 40",
  "50 × 50",
  "70 × 70",
  "90 × 55",
  "180 × 36",
  "自由",
];
export const looks = {
  シンプル: ["#ffffff", "#203447", "#536577", 0.5, 2, false],
  やわらかい: ["#fffaf0", "#314a46", "#68ad9b", 0.8, 5, false],
  "ジュニア・ティーン": ["#eff5fb", "#1e3456", "#42639a", 0.8, 0, false],
  モノクロ: ["#ffffff", "#000000", "#000000", 0.5, 0, true],
  高コントラスト: ["#ffff00", "#000000", "#000000", 1.5, 1, false],
};
export function theme(k) {
  const [bg, color, line, weight, radius, mono] = looks[k];
  return { bg, color, line, weight, radius, mono };
}
export const templates = [
  [
    1,
    "一日の予定",
    "登校 朝の会 国語 休み時間 給食 掃除 下校",
    "8:30 8:45 9:00 10:00 12:00 13:00 15:00",
  ],
  [3, "持ち物チェック", "かばん 筆箱 教科書 ノート 水筒 体操服 上履き"],
  [
    2,
    "手洗いの手順",
    "水 石けん 手洗い 水 タオル",
    "",
    "手をぬらす 石けんをつける 指の間も洗う よく流す 手をふく",
  ],
  [
    0,
    "学校生活の絵カード",
    "登校 朝の会 国語 算数 体育 給食 掃除 休み時間 下校",
  ],
  [1, "先に・次に", "宿題 休み時間", "先に 次に"],
  [
    1,
    "週間時間割（小学校）",
    "国語 算数 理科 音楽 社会 体育 英語 家庭科 図工 自立活動",
    "月 火 水 木 金 月 火 水 木 金",
    "",
    "week",
  ],
  [2, "朝の身支度", "起床 着替え 食事 歯磨き かばん 登校"],
  [3, "帰りの準備", "連絡帳 宿題 筆箱 水筒 かばん"],
  [
    0,
    "教科カード（小学校）",
    "国語 算数 理科 社会 英語 体育 図工 音楽 自立活動",
  ],
  [1, "授業の流れ", "聞く 読書 書く 発表 終了", "はじめ ① ② ③ おわり"],
  [2, "掃除の手順", "片付け 掃除 ごみ捨て 手洗い"],
  [3, "宿題チェック（小学校）", "国語 算数 英語 読書"],
  [0, "気持ちを伝える", "手伝って 休みたい 分からない やめて はい いいえ"],
  [
    2,
    "おにぎり作り",
    "手洗い 食事 おにぎり 片付け",
    "",
    "手を洗う ごはんを用意する ラップで握る 片付ける",
  ],
  [1, "予定の変更", "変更 中止 終了", "変更 中止 終了"],
  [
    0,
    "教科カード（中学校）",
    "国語 数学 英語 理科 社会 音楽 美術 保健体育 技術 家庭 道徳 総合",
  ],
  [
    1,
    "週間時間割（中学校）",
    "国語 数学 社会 英語 理科 数学 英語 理科 国語 社会 英語 理科 国語 数学 美術 保健体育 音楽 数学 社会 英語 社会 技術 保健体育 家庭 国語 道徳 総合 音楽 総合 学活",
    Array(6).fill("月 火 水 木 金").join(" "),
    "",
    "week",
  ],
  [3, "宿題チェック（中学校）", "国語 数学 英語 理科 社会"],
];
export function card(type = 0, name = "") {
  const m = materials.find((v) => v.name === name);
  return {
    id: id(),
    text: name,
    src: m?.src || "",
    alt: name,
    ruby: "",
    sub: "",
    note: "",
    symbol: "",
    num: "",
    time: "",
    duration: "",
    check: type === 3,
    mode: "画像＋文字＋補助",
    position: type ? "左" : "上",
    fit: "全体",
    zoom: 100,
    x: 0,
    y: 0,
    ratio: type ? 23 : 67,
    size: type ? 18 : 21,
    font: "ゴシック",
    bold: true,
    align: type ? "左" : "中央",
    space: 0,
    leading: 1.25,
    pad: 3,
    border: true,
    ...theme("シンプル"),
    page: false,
  };
}
export function make(type, index = -1) {
  const [, name, words = "", times = "", texts = "", format] = templates[
    index
  ] || [type, types[type]];
  const pair = index === 4,
    week = format === "week",
    grid = !type || week || pair;
  const cards = words.split(" ").map((word, i) => {
    let a = card(type, word);
    a.time = times.split(" ")[i] || "";
    a.text = texts.split(" ")[i] || word;
    if (grid && type)
      Object.assign(a, {
        position: "上",
        align: "中央",
        ratio: 55,
        size: week ? 13 : 22,
      });
    if (type === 2) a.num = String(i + 1);
    return a;
  });
  return {
    id: id(),
    type,
    name,
    created: Date.now(),
    updated: Date.now(),
    template: false,
    cards,
    layout: {
      title: type ? name : "",
      caption: "",
      rule: false,
      w: pair ? 90 : week ? 34 : type ? 180 : 60,
      h: pair ? 96 : week ? (cards.length > 25 ? 40 : 48) : type ? 34 : 60,
      gap: 4,
      margin: 10,
      cols: 0,
      rows: 0,
      paper: "A4",
      wide: false,
      pw: 210,
      ph: 297,
      cut: false,
      pages: false,
      scale: false,
    },
  };
}
export function copy(a) {
  return { ...a, id: id() };
}
export function duplicate(a) {
  return {
    ...structuredClone(a),
    name: (a.name + " のコピー").slice(0, 120),
    created: Date.now(),
    updated: Date.now(),
    template: false,
    id: id(),
    cards: a.cards.map(copy),
  };
}
export const limits = {
  w: [10, 600],
  h: [10, 600],
  pw: [50, 600],
  ph: [50, 600],
  margin: [0, 100],
  gap: [0, 60],
  rows: [0, 50],
  cols: [0, 50],
  zoom: [10, 500],
  x: [-100, 100],
  y: [-100, 100],
  size: [6, 120],
  ratio: [10, 90],
  pad: [0, 40],
  space: [0, 10],
  leading: [1, 3],
  weight: [0.1, 6],
  radius: [0, 50],
  type: [0, 3],
  created: [0, 9e15],
  updated: [0, 9e15],
};
export const options = {
  paper: Object.keys(papers),
  font: ["ゴシック", "明朝", "丸ゴシック"],
  align: ["左", "中央", "右"],
  position: ["上", "左", "右", "下"],
  mode: ["画像＋文字＋補助", "画像＋文字", "画像のみ", "文字のみ"],
  fit: ["全体", "枠いっぱい"],
};
export const empty = () => ({
  version: 1,
  projects: [],
  assets: [],
  clips: [],
  favorites: [],
  recent: [],
});
export const builtins = new Set(materials.map((m) => m.src));
const asset = { id: "", name: "", category: "", tags: "", src: "" };
function ensure(test) {
  if (!test)
    throw Error(
      "形式、項目またはデータの版が正しくありません。工房で書き出したJSONを選んでください。",
    );
}
export function validate(data) {
  const ids = new Set(),
    images = new Set();
  function check(obj, sample) {
    ensure(obj && Object.keys(obj).length === Object.keys(sample).length);
    for (const [k, v] of Object.entries(sample)) {
      const a = obj[k];
      ensure(Object.hasOwn(obj, k) && typeof a === typeof v);
      if (k === "cards") {
        ensure(Array.isArray(a) && a.length >= 1 && a.length <= 500);
        a.forEach((x) => check(x, card()));
        continue;
      }
      if (k === "src") {
        if (a && !builtins.has(a)) {
          ensure(
            a.length < 12000000 &&
              /^data:image\/(png;base64,iVBORw0KGgo|jpeg;base64,\/9j\/)[A-Za-z0-9+/]+=*$/.test(
                a,
              ),
          );
          images.add(a);
        }
        continue;
      }
      if (typeof a === "object") {
        check(a, v);
        continue;
      }
      if (typeof a === "number") {
        let [lo, hi] = limits[k];
        ensure(a >= lo && a <= hi);
        if (["rows", "cols", "type"].includes(k)) ensure(Number.isInteger(a));
      }
      if (typeof a === "string") ensure(a.length <= (k === "name" ? 120 : 500));
      if (k === "id") {
        ensure(/^[a-z0-9-]{5,80}$/.test(a) && !ids.has(a));
        ids.add(a);
      }
      if (options[k]) ensure(options[k].includes(a));
      if (["color", "line", "bg"].includes(k))
        ensure(/^#[0-9a-f]{6}$/i.test(a));
    }
  }
  ensure(data?.version === 1 && Object.keys(data).length === 6);
  for (let [key, sample] of Object.entries({
    projects: make(0),
    clips: card(),
    assets: asset,
  })) {
    ensure(Array.isArray(data[key]));
    data[key].forEach((x) => check(x, sample));
  }
  for (let k of ["favorites", "recent"])
    ensure(
      Array.isArray(data[k]) &&
        data[k].every((v) => typeof v === "string" && v.length < 100),
    );
  return images;
}
export function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("visual-support-studio-v1", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("studio");
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
  });
}
// Read and compare the revision inside the same transaction as the write.
// A stale tab must never replace another tab's newer projects.
let epoch;
export function transaction(db, data) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction("studio", data ? "readwrite" : "readonly"),
      s = tx.objectStore("studio");
    const revision = s.get("epoch"),
      req = data ? null : s.get("v1");
    let next, reason;
    revision.onsuccess = () => {
      const previous = revision.result;
      if (!data) {
        next = previous;
        return;
      }
      if (previous !== epoch) {
        reason = Error("conflict");
        tx.abort();
        return;
      }
      next = id();
      try {
        s.put(data, "v1");
        s.put(next, "epoch");
      } catch (e) {
        reason = e;
        tx.abort();
      }
    };
    tx.oncomplete = () => {
      epoch = next;
      resolve(req?.result);
    };
    tx.onabort = () => reject(reason || tx.error);
  });
}
