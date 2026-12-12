import test from "node:test";
import assert from "node:assert/strict";
import {
  make,
  copy,
  templates,
  papers,
  duplicate,
  validate,
  empty,
} from "../app/model.js";
import { impose } from "../app/render.js";
import { materials } from "../app/art.js";
test("130 distinct assets", () => {
  assert.equal(materials.length, 130);
  assert.equal(new Set(materials.map((a) => a.src)).size, 130);
});
test("all templates have assets and validate", () => {
  const data = empty();
  templates.forEach(([t], i) => {
    const p = make(t, i);
    data.projects.push(p);
    assert(p.cards.every((c) => c.src));
    impose(p);
  });
  validate(JSON.parse(JSON.stringify(data)));
});
for (const [key, [w, h]] of Object.entries(papers))
  for (const wide of [false, true]) {
    test(key + (wide ? " 横" : " 縦"), () => {
      const p = make(0, 3);
      Object.assign(p.layout, {
        paper: key,
        wide,
        w: 50,
        h: 50,
        pages: true,
        cut: true,
      });
      const { pages, W, H } = impose(p);
      assert.deepEqual([W, H], wide ? [h, w] : [w, h]);
      assert.equal(pages.flat().length, 9);
      for (const a of pages.flat())
        assert(
          a.x >= 10 &&
            a.y >= 10 &&
            a.x + 50 <= W - 10 &&
            a.y + 50 <= H - 19 &&
            a.w === 50,
        );
    });
  }
test("500 cards, manual page and automatic pagination", () => {
  const p = make(0);
  p.cards = Array.from({ length: 500 }, () => copy(p.cards[0]));
  p.cards[2].page = true;
  const { pages } = impose(p);
  assert.equal(pages[0].length, 2);
  assert.equal(pages.length, 43);
  assert.equal(pages.flat().length, 500);
  validate({ ...empty(), projects: [p] });
});
test("unsafe dimensions fail and fit mode rescales", () => {
  const p = make(0);
  p.layout.w = 600;
  assert.throws(() => impose(p));
  p.layout.scale = true;
  assert.equal(impose(p).w, 190);
  p.layout.margin = 100;
  assert.throws(() => impose(p));
});
test("independent projects", () => {
  const p = make(0, 3),
    q = duplicate(p);
  q.cards[0].text = "変更";
  q.layout.w = 20;
  assert.equal(p.cards[0].text, "登校");
  assert.equal(p.layout.w, 60);
  validate({ ...empty(), projects: [p, q] });
});
for (const [name, fn] of Object.entries({
  duplicate: (d) => d.projects.push(d.projects[0]),
  version: (d) => d.version++,
  remote: (d) => (d.projects[0].cards[0].src = "https://example.org/"),
  svg: (d) => (d.projects[0].cards[0].src = "data:image/svg+xml,<svg/>"),
  dimension: (d) => (d.projects[0].layout.w = -1),
  extra: (d) => (d.projects[0].html = "<p>"),
  missing: (d) => (d.projects[0].cards = []),
  color: (d) => (d.projects[0].cards[0].color = "url(x)"),
  prototype: (d) => (d.assets = [JSON.parse('{"__proto__": {}}')]),
})) {
  test("reject " + name, () => {
    const d = { ...empty(), projects: [make(0)] };
    fn(d);
    assert.throws(() => validate(d));
  });
}
test("elementary and middle school subjects have separate names and illustrations", () => {
  const names = [
    "算数",
    "数学",
    "図工",
    "美術",
    "技術",
    "家庭科",
    "家庭",
    "技術・家庭",
    "保健",
    "保健体育",
    "道徳",
    "総合",
    "学活",
  ];
  const assets = names.map((name) =>
    materials.find((m) => m.category === "教科" && m.name === name),
  );
  assert.equal(new Set(assets.map((m) => m.src)).size, names.length);
});
test("middle school week prints in five columns and six rows on one A4 page", () => {
  const index = templates.findIndex(
    ([, name]) => name === "週間時間割（中学校）",
  );
  const doc = make(1, index);
  const { pages, cols, rows } = impose(doc);
  assert.deepEqual([pages.length, cols, rows, doc.cards.length], [1, 5, 6, 30]);
  assert.equal(doc.cards.map((c) => c.time).join(""), "月火水木金".repeat(6));
});
