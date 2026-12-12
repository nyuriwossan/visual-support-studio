// Original illustrations. Each symbol has a 100-unit square viewBox.
const ink = "#314956",
  white = "#fff",
  red = "#fa7260",
  orange = "#ffa960",
  yellow = "#ffcf50",
  mint = "#56c5a7",
  green = "#85c669",
  blue = "#74baf7",
  sky = "#cceaff",
  purple = "#b39be9",
  pink = "#ffa4ba",
  gray = "#dbe4e6",
  brown = "#bf8057";
const p = (d, f = "none", s = ink, w = 3) =>
  `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const r = (x, y, w, h, f, a = 5, s = ink, b = 3) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${f}" stroke="${s}" stroke-width="${b}"/>`;
const c = (x, y, a, f, s = ink, w = 3) =>
  `<circle cx="${x}" cy="${y}" r="${a}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const t = (v, size = 44, x = 50, y = 67, f = ink) =>
  `<text x="${x}" y="${y}" font-family="sans-serif" font-weight="bold" font-size="${size}" text-anchor="middle" fill="${f}" stroke="none">${v}</text>`;
const g = (d, x = 0, y = 0, a = 1, b = 0) =>
  `<g transform="translate(${x} ${y}) scale(${a}) rotate(${b} 50 50)">${d}</g>`;
const svg = (d, w = 100, h = 100) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const apple =
  p("M50 36Q51 20 42 12", "none", ink, 5) +
  p("M51 29Q52 6 79 10Q74 32 51 29", green) +
  p(
    "M50 34C14 14 4 56 26 83Q35 95 50 88Q69 96 79 76C97 40 77 19 50 34Z",
    "#ff6154",
  ) +
  p("M29 54Q29 45 37 44", "none", white, 5);
const clock =
  c(50, 50, 41, blue) +
  c(50, 50, 33, white) +
  p("M50 28V51L66 60M50 19v3M50 78v3M19 50h3M78 50h3", "none", ink, 4) +
  c(50, 50, 3, red);
const pencil =
  p("M40 70V23H60V70L50 90Z", yellow) +
  r(40, 10, 20, 18, pink) +
  r(39, 22, 22, 8, gray, 1) +
  p("M40 70L50 92L60 70Z", "#ffe0ae") +
  p("M46 84h8l-4 8Z", ink) +
  p("M49 32V66", "none", orange, 4);
const bag =
  p("M35 20Q35 0 65 12L67 25", orange) +
  r(7, 57, 86, 31, orange, 7) +
  r(16, 18, 68, 73, "#ffac45", 23) +
  r(26, 56, 48, 33, "#ffcb54", 8) +
  p("M27 65H73M64 65V71") +
  r(40, 34, 20, 12, white, 4) +
  p("M25 45Q25 33 32 30", "none", "#ffda82", 4);
const school =
  p("M50 30V5l22 6-22 7", red) +
  r(9, 43, 82, 45, "#ffedba", 1) +
  r(5, 38, 90, 9, red, 2) +
  p("M31 85V39L50 24L69 39V85", "#fff5d6") +
  p("M26 41L50 20L74 41", "none", ink, 9) +
  p("M26 41L50 20L74 41", "none", red, 5) +
  g(clock, 36, 31, 0.28) +
  r(41, 63, 18, 23, blue, 1) +
  p("M50 64V85") +
  [15, 74]
    .map((x) => [53, 69].map((y) => r(x, y, 11, 10, sky, 1)).join(""))
    .join("") +
  r(5, 85, 90, 5, mint, 2);
const check = p("M23 48L43 68L79 27", "none", mint, 12);
const shirt =
  p(
    "M36 14L20 20L5 42L22 53L28 45V88H72V45L78 53L95 42L80 20L64 14Q50 33 36 14Z",
    blue,
  ) + p("M35 15Q50 48 65 15M53 43H66V55Q59 60 53 55Z", white);
const sun =
  c(50, 50, 26, yellow) +
  Array.from({ length: 8 }, (_, i) =>
    g(p("M50 6v9", "none", orange, 5), 0, 0, 1, 45 * i),
  ).join("");
const drop =
  p("M50 6Q86 52 81 66A32 32 0 0 1 19 66Q14 52 50 6Z", blue) +
  p("M31 60Q29 71 40 75", "none", white, 5);
const book = (f, label) =>
  r(17, 13, 66, 79, white) +
  r(17, 8, 66, 76, f) +
  p("M29 9V83M20 87h60") +
  t(label, 30, 56, 56);
const note = (f) =>
  r(17, 10, 66, 80, f) +
  [22, 37, 52, 67, 82].map((y) => p("M11 " + y + "h13")).join("") +
  p("M36 32H70M36 47H70M36 62H59");
const board =
  r(16, 15, 68, 78, orange) +
  r(22, 22, 56, 65, white, 2) +
  r(33, 8, 34, 17, yellow) +
  [35, 54, 73]
    .map(
      (y) =>
        p("M31 " + y + "l4 4 7-9", "none", "#199b80", 4) +
        p("M50 " + y + "h17"),
    )
    .join("");
const tree =
  p("M48 55V88", "none", brown, 10) +
  p("M27 66Q-1 58 22 34C20 4 70 0 74 30Q105 57 69 67Z", green) +
  p("M48 76V45M48 59L35 49M48 65L61 51");
const home =
  p("M19 45V87H81V45", "#ffedb0") +
  p("M6 46L50 9L94 46H78L50 25L22 46Z", red) +
  r(30, 51, 15, 16, sky, 1) +
  r(54, 54, 18, 33, brown, 1);
const face = (d, eyes = p("M35 42v5M65 42v5", "none", ink, 5), f = yellow) =>
  c(50, 50, 40, f) + eyes + p(d, "none", ink, 4);
const cross = (f) => p("M39 16H61V39H84V61H61V84H39V61H16V39H39Z", f);
const dish = (f = white) =>
  p("M14 49Q17 84 50 84Q83 84 86 49", mint) +
  p("M11 49Q18 42 22 31Q29 23 36 25Q48 16 61 23Q72 20 78 33L89 49Z", f) +
  r(35, 83, 30, 6, white, 1);
const cup = (f) =>
  p("M68 35Q102 30 87 56L69 69", white) + p("M16 23H73L68 83H22Z", f);
const bottle =
  r(31, 22, 38, 70, mint, 10) +
  r(35, 8, 30, 19, yellow) +
  r(31, 42, 38, 33, white, 2) +
  g(drop, 37, 45, 0.26);
const ball =
  c(50, 50, 41, white) +
  p("M50 33L68 46L60 65H40L32 46Z", ink) +
  p(
    "M50 33V19L38 11H62L50 19M32 46L17 39L14 31L10 54L17 39M68 46L84 39L86 30L90 55L84 39M40 65L29 80H24L43 90L29 80M60 65L71 80H77L58 90L71 80",
    ink,
  );
const brush =
  r(9, 49, 83, 13, blue) +
  r(10, 30, 36, 19, white, 1) +
  p("M20 32v10M29 32v10M38 32v10");
const transport = (f, rail = false) =>
  (rail ? p("M31 74L13 95M69 74L87 95M22 86H78") : r(17, 66, 66, 24, ink)) +
  r(12, 11, 76, 68, f, 12) +
  r(20, 26, 60, 30, sky) +
  p("M33 19H67M50 27V55") +
  c(26, 67, 5, white) +
  c(74, 67, 5, white);
const hand = p(
  "M27 79L9 52Q10 39 22 46L30 54V18Q36 8 42 18V42V10Q49 2 55 11V41V16Q61 7 67 16V46V28Q77 18 80 30V64Q79 92 52 91Q34 90 27 79Z",
  "#ffdaaa",
);
const chair =
  p("M24 88V53H77V88", "none", ink, 6) +
  r(15, 44, 70, 15, orange) +
  r(13, 11, 15, 43, yellow);
const shoe =
  p("M11 35Q31 49 41 25L68 49Q93 50 92 74H9Z", white) +
  p("M9 68H92V77H9ZM36 34L52 49L43 58L24 40", blue) +
  p("M53 36L46 42M62 44L55 50");
const star = p(
  "M50 6L63 35L95 38L70 60L78 91L50 74L22 91L30 60L5 38L37 35Z",
  yellow,
);
const cloud = p(
  "M22 73C-3 68 7 38 25 42C31 9 75 16 75 43C98 41 100 72 78 73Z",
  sky,
);
const moon = p("M70 10A41 41 0 1 0 91 65Q29 75 70 10Z", yellow);
const sign = (s, f) => r(9, 9, 82, 82, f, 18) + t(s, 52, 50, 68);
const bin =
  p("M20 27H80L73 90H27Z", gray) +
  r(12, 20, 76, 10, blue) +
  r(36, 10, 28, 10, gray) +
  p("M38 44V77M50 44V77M62 44V77");
const wash =
  g(hand, 6, 32, 0.64, -34) +
  g(drop, 41, 4, 0.42) +
  c(79, 63, 9, sky) +
  c(85, 42, 5, sky);
const bed =
  r(8, 54, 84, 22, blue) +
  r(7, 26, 10, 65, brown) +
  r(83, 47, 10, 44, brown) +
  r(18, 42, 24, 13, white);
const bike =
  c(22, 65, 17, white) +
  c(78, 65, 17, white) +
  p(
    "M22 65L36 38H70L50 65H22M50 65L32 27H22M78 65L64 21H78",
    "none",
    "#247a80",
    5,
  );
const glasses =
  c(28, 52, 19, sky) +
  c(72, 52, 19, sky) +
  p("M47 48H53M9 48L18 22H28M91 48L82 22H72");
const plant =
  r(24, 53, 52, 11, orange) +
  p("M27 64H73L68 90H32Z", brown) +
  p("M50 53Q48 18 81 12Q81 42 50 44Q16 43 14 21Q46 17 50 44", green);
const play = g(ball, 11, 34, 0.56) + g(sun, 44, 3, 0.51);
const milk =
  p("M26 34L39 10H63L76 34V89H26Z", white) +
  p("M26 34H76L63 10H39L51 34V88H26Z", blue) +
  t("乳", 16, 64, 65);
const broom =
  p("M72 7L43 58", "none", ink, 9) +
  p("M72 7L43 58", "none", brown, 5) +
  p("M32 44L57 57L47 94L6 72Z", yellow) +
  p("M27 53L55 67M18 78L28 66M30 84L36 74");
const ruler =
  p("M8 23H91V77H8ZM26 42V60H60Z", yellow) +
  p("M20 24v9M33 24v7M46 24v9M59 24v7M72 24v9");
const badge =
  c(50, 55, 35, pink) +
  p("M28 26L17 9L40 18L50 4L62 18L84 9L72 26Z", green) +
  g(star, 28, 33, 0.44);
const talk =
  p("M38 73L21 90L24 69Q5 62 7 40Q8 11 51 11Q94 11 94 43Q92 76 38 73Z", sky) +
  t("•••", 27, 50, 51);
const lineperson = (body) => c(50, 19, 12, orange) + p(body, "none", ink, 9);
// Subject symbols remain separate from elementary-level materials.
const technology =
  r(11, 14, 78, 71, mint, 10) +
  p("M12 32H32V52H55M12 66H25M89 33H70V55M54 85V68H88", "none", white, 4) +
  r(36, 28, 28, 28, ink) +
  p("M43 32V52M56 32V52M40 37H60M40 47H60", "none", yellow, 3) +
  c(26, 66, 6, yellow) +
  c(71, 55, 6, yellow) +
  c(54, 68, 5, white);
const homeEconomics =
  p("M50 8V26M32 10L38 25M68 10L62 25", "none", ink, 4) +
  r(5, 46, 90, 10, gray) +
  r(16, 39, 68, 44, orange, 12) +
  r(41, 25, 18, 10, ink) +
  r(12, 33, 76, 11, yellow) +
  p("M40 59H60", "none", white, 5);
const health =
  p("M50 87Q0 48 10 26Q24 3 50 27Q76 3 90 26Q100 48 50 87Z", red) +
  p("M22 47H37L44 34L54 62L62 47H78", "none", white, 5);
const catalog = {
  学校生活: [
    ["登校 とうこう 学校 がっこう", school],
    ["朝の会 あさのかい", g(sun, 6, 9, 0.55) + g(talk, 40, 39, 0.55)],
    [
      "給食 きゅうしょく 昼食 ひるごはん",
      g(dish, 1, 23, 0.68) + g(milk, 50, 12, 0.57),
    ],
    ["掃除 そうじ ほうき", broom],
    ["休み時間 やすみじかん 休憩", play],
    ["下校 げこう 帰る かえる", g(home, 1, 5, 0.76) + g(bag, 46, 44, 0.53)],
    ["帰りの会 かえりのかい", g(talk, 3, 5, 0.7) + g(clock, 46, 42, 0.54)],
    [
      "宿題 しゅくだい",
      g(note("#ffebbe"), 2, 7, 0.9) + g(pencil, 33, 27, 0.7, 30),
    ],
    [
      "発表 はっぴょう",
      g(talk, 35, 0, 0.62) +
        g(lineperson("M50 41V89M17 67L50 45L81 17"), 3, 30, 0.7),
    ],
    [
      "読書 どくしょ 読む よむ",
      p("M50 31Q30 14 6 21V77Q31 71 50 85Q73 71 94 77V21Q71 14 50 31Z", white) +
        p("M50 31V85M14 37L39 41M14 48L39 52M61 41L85 37M61 52L85 48"),
    ],
  ],
  教科: [
    ["国語 こくご 中学校 ちゅうがっこう", book(pink, "あ")],
    ["算数 さんすう 小学校", book(blue, "＋")],
    ["英語 えいご 外国語 中学校 ちゅうがっこう", book(yellow, "A")],
    [
      "理科 りか 中学校 ちゅうがっこう",
      p("M38 12H62V41L88 83Q91 90 81 90H19Q9 90 12 83L38 41Z", sky) +
        p("M31 54H69L87 84Q88 90 81 90H19Q10 90 13 84Z", mint) +
        c(49, 65, 5, white) +
        c(62, 76, 4, white),
    ],
    [
      "社会 しゃかい 地球 中学校 ちゅうがっこう",
      c(50, 50, 41, blue) +
        p(
          "M14 31L36 12L57 29L44 45L25 41L19 57ZM52 60L76 40L89 60L74 78L53 85Z",
          green,
        ),
    ],
    ["体育 たいいく サッカー", ball],
    [
      "音楽 おんがく 中学校 ちゅうがっこう",
      p("M27 72V23L79 12V63M28 37L78 26", "none", ink, 6) +
        c(16, 74, 11, purple) +
        c(68, 65, 11, purple),
    ],
    [
      "図工 ずこう 図画工作 小学校",
      p(
        "M60 86C2 109-14 17 46 10Q89 4 92 45Q93 61 71 59Q53 61 60 86Z",
        "#ffe4b9",
      ) +
        c(27, 48, 8, blue) +
        c(43, 29, 8, red) +
        c(68, 33, 8, yellow),
    ],
    [
      "家庭科 かていか",
      p("M32 15Q50 6 68 15V34L84 83H16L32 34Z", pink) +
        r(36, 44, 28, 22, white),
    ],
    [
      "数学 すうがく 中学校 ちゅうがっこう 方程式 関数",
      r(10, 9, 80, 82, sky) +
        p("M20 47H80M50 16V82") +
        p("M18 20Q50 140 82 20", "none", "#1268b1", 5) +
        c(50, 80, 4, yellow),
    ],
    [
      "美術 びじゅつ 中学校 ちゅうがっこう 絵画 デッサン",
      p("M16 91L50 8L84 91M50 10V87", "none", brown, 7) +
        r(11, 21, 78, 54, white, 3) +
        c(65, 36, 8, orange) +
        p("M19 64L40 36L55 54L66 46L81 64Z", mint) +
        r(7, 73, 86, 7, yellow, 2),
    ],
    ["技術 ぎじゅつ 中学校 ちゅうがっこう 技術科 回路", technology],
    ["家庭 かてい 中学校 ちゅうがっこう 調理実習", homeEconomics],
    [
      "技術・家庭 ぎじゅつかてい ぎじゅつ・かてい 技術家庭 技家 ぎか 中学校 ちゅうがっこう",
      g(technology, 0, 1, 0.66) + g(homeEconomics, 34, 36, 0.65),
    ],
    ["保健 ほけん 中学校 ちゅうがっこう 健康", health],
    [
      "保健体育 ほけんたいいく 保体 ほたい 中学校 ちゅうがっこう",
      g(health, 0, 0, 0.7) + g(ball, 36, 36, 0.64),
    ],
    [
      "道徳 どうとく 中学校 ちゅうがっこう 道徳科",
      p("M50 56Q30 42 7 48V83Q30 77 50 92Q70 77 93 83V48Q70 42 50 56Z", sky) +
        p("M50 56V92") +
        p("M50 49Q13 23 30 11Q39 4 50 17Q61 4 70 11Q87 23 50 49Z", pink),
    ],
    [
      "総合 そうごう 総合的な学習の時間 探究 中学校 ちゅうがっこう",
      g(tree, 10, 7, 0.8) +
        p("M63 63L88 88", "none", ink, 12) +
        p("M63 63L88 88", "none", yellow, 6) +
        c(42, 41, 33, "none", ink, 6),
    ],
    [
      "学活 がっかつ 学級活動 がっきゅうかつどう ホームルーム 中学校 ちゅうがっこう",
      g(talk, 20, 0, 0.6) +
        [21, 50, 79]
          .map(
            (x, i) =>
              c(x, 62, 10, [yellow, mint, pink][i]) +
              p("M" + (x - 13) + " 91q0-30 26 0Z", [yellow, mint, pink][i]),
          )
          .join(""),
    ],
    ["自立活動 じりつかつどう 中学校 ちゅうがっこう", plant],
    ["生活 せいかつ", tree],
    [
      "情報 じょうほう パソコン",
      r(12, 15, 76, 56, sky) + p("M12 71H88L97 84H3Z", gray),
    ],
  ],
  学校行事: [
    ["入学式 にゅうがくしき", badge],
    ["運動会 うんどうかい 体育祭", p("M24 89V12L89 30L24 54", red, ink, 5)],
    [
      "文化祭 ぶんかさい",
      p("M5 21Q50 40 95 21M9 24L16 55L33 30Z", red) +
        p("M37 31L50 65L63 31Z", yellow) +
        p("M67 30L84 55L91 24Z", mint),
    ],
    [
      "遠足 えんそく",
      p("M4 80L34 24L54 54L69 32L96 80Z", green) + g(sun, 44, 0, 0.34),
    ],
    [
      "避難訓練 ひなんくんれん ヘルメット",
      p("M12 60Q13 16 50 16Q88 16 88 60Z", yellow) +
        r(5, 58, 90, 12, yellow) +
        g(cross(mint), 32, 22, 0.36),
    ],
  ],
  場所: [
    [
      "教室 きょうしつ 黒板",
      r(6, 17, 88, 64, brown) +
        r(11, 22, 78, 54, "#368276", 1) +
        p("M55 72h16", white, white, 5) +
        t("あ", 31, 42, 59, white),
    ],
    ["保健室 ほけんしつ", bed + g(cross(red), 32, 0, 0.52)],
    [
      "図書室 としょしつ 図書館",
      r(12, 17, 23, 70, red) +
        r(35, 17, 20, 70, blue) +
        g(r(57, 17, 20, 70, yellow), 6, 0, 1, -14) +
        p("M8 88H93"),
    ],
    ["体育館 たいいくかん", g(home, 1, 4, 0.9) + g(ball, 44, 42, 0.53)],
    [
      "トイレ といれ お手洗い",
      r(12, 9, 24, 44, white) +
        p("M16 53H88Q84 78 61 78L67 90H21L27 72Z", sky) +
        p("M33 46H87"),
    ],
    ["家 いえ 自宅 うち", home],
    ["公園 こうえん", g(tree, 2, 3, 0.84) + g(chair, 49, 44, 0.5)],
    [
      "職員室 しょくいんしつ",
      r(10, 48, 80, 14, brown) +
        p("M17 62V89M83 62V89", "none", ink, 6) +
        r(19, 15, 45, 33, sky) +
        g(cup(orange), 63, 19, 0.32),
    ],
  ],
  持ち物: [
    ["かばん 鞄 ランドセル らんどせる リュック", bag],
    ["教科書 きょうかしょ", book(mint, "本")],
    ["ノート のーと", note(sky)],
    [
      "筆箱 ふでばこ ペンケース",
      r(7, 31, 86, 39, yellow, 12) + p("M8 45H92M70 45V56"),
    ],
    ["水筒 すいとう", bottle],
    ["体操服 たいそうふく シャツ", shirt],
    ["上履き うわばき 靴 くつ", shoe],
    ["鉛筆 えんぴつ", g(pencil, 0, 0, 1, 42)],
    [
      "消しゴム けしごむ",
      g(
        r(28, 10, 44, 80, white) + r(27, 40, 46, 48, blue, 2) + p("M35 48H63"),
        0,
        0,
        1,
        32,
      ),
    ],
    ["定規 じょうぎ", ruler],
    ["連絡帳 れんらくちょう", book(orange, "連")],
    ["眼鏡 めがね", glasses],
    [
      "傘 かさ 雨 あめ",
      p("M50 8V78Q40 99 31 79", "none", ink, 5) +
        p("M5 50Q50 -23 95 50Q75 41 64 50Q49 41 34 50Q17 41 5 50Z", purple),
    ],
    [
      "タオル たおる ハンカチ",
      r(15, 11, 70, 78, pink) + p("M15 69H85M15 78H85"),
    ],
    [
      "マスク ますく",
      p("M22 25Q-3 27 19 65M78 25Q103 27 81 65") +
        r(18, 23, 64, 53, sky) +
        p("M27 37H73M27 49H73M27 61H73"),
    ],
  ],
  日常生活: [
    ["起床 きしょう 起きる おきる", g(sun, 27, 0, 0.56) + g(bed, 1, 27, 0.8)],
    ["睡眠 すいみん 寝る ねる", moon + t("Z", 23, 74, 40)],
    ["食事 しょくじ ごはん 食べる たべる", dish()],
    [
      "着替え きがえ",
      g(shirt, 0, 3, 0.72) + p("M57 50H90V90H78L74 67L70 90H57Z", purple),
    ],
    ["歯磨き はみがき", g(brush, 0, 0, 1, -25)],
    ["手洗い てあらい", wash],
    [
      "入浴 にゅうよく お風呂 おふろ",
      p("M8 50H92L80 84H20Z", sky) +
        p("M29 39q-9-7 0-22M50 39q-9-7 0-22M71 39q-9-7 0-22"),
    ],
    [
      "洗濯 せんたく",
      r(14, 6, 72, 88, white) + c(50, 55, 27, sky) + p("M24 17H47M66 17H76"),
    ],
    [
      "料理 りょうり 調理",
      r(6, 40, 88, 10, gray) +
        r(15, 38, 70, 42, orange) +
        r(38, 21, 24, 12, ink) +
        r(12, 30, 76, 10, gray),
    ],
    ["ごみ捨て ごみすて ゴミ箱", bin],
    ["りんご 林檎 果物", apple],
    ["牛乳 ぎゅうにゅう ミルク", milk],
    ["水 みず", drop],
    [
      "パン ぱん 朝食",
      p("M19 42Q-9 14 50 9Q109 14 81 42V88H19Z", orange) +
        r(27, 28, 46, 52, "#ffefc6", 10),
    ],
    ["お茶 おちゃ 飲む のむ", cup(mint)],
    [
      "おにぎり お弁当 おべんとう",
      p("M12 62L39 17Q50 5 61 17L88 62Q100 85 74 85H26Q0 85 12 62Z", white) +
        r(35, 51, 30, 34, ink, 1),
    ],
    [
      "石けん せっけん ソープ",
      r(22, 33, 56, 58, pink, 15) +
        p("M49 32V14H30M42 14H65", "none", ink, 6) +
        c(50, 60, 12, white),
    ],
    [
      "洗顔 せんがん 顔を洗う",
      g(face("M40 62Q50 71 60 62", p("M26 43H40M60 43H74")), 12, 12, 0.76) +
        g(drop, 2, 2, 0.32) +
        g(drop, 62, 40, 0.36),
    ],
    [
      "片付け かたづけ 箱",
      p("M12 42H88V88H12Z", orange) +
        p("M12 42L22 20H78L88 42M50 21V42") +
        r(32, 55, 36, 13, white),
    ],
  ],
  行動: [
    ["座る すわる 椅子 いす", chair],
    ["立つ たつ", lineperson("M50 39V62L34 90M50 62L66 90M25 58L50 39L75 58")],
    [
      "歩く あるく",
      lineperson("M54 37L43 61L23 88M43 61L68 74V91M20 55L54 37L76 53"),
    ],
    [
      "聞く きく 耳 みみ",
      p("M27 35C26 -5 90 4 74 44Q51 60 51 79Q33 98 24 68", "#ffcf99") +
        p("M38 36Q45 13 61 34Q63 45 48 48L43 60"),
    ],
    [
      "見る みる 目 め",
      p("M5 50Q50 -9 95 50Q50 109 5 50Z", white) +
        c(50, 50, 20, blue) +
        c(50, 50, 10, ink) +
        c(44, 45, 4, white, white),
    ],
    ["書く かく", p("M10 82Q20 65 28 82T46 82") + g(pencil, 26, 1, 0.91, 29)],
    [
      "待つ まつ",
      p("M20 10H80Q80 35 54 50Q80 65 80 90H20Q20 65 46 50Q20 35 20 10Z", sky) +
        p("M36 30H64L50 44ZM30 82L50 64L70 82Z", yellow),
    ],
    ["話す はなす", talk],
    ["手をあげる 挙手 きょしゅ", hand],
    [
      "切る きる はさみ",
      p("M17 10L71 71M83 10L29 71", "none", ink, 6) +
        c(23, 78, 13, red) +
        c(77, 78, 13, red) +
        c(50, 48, 5, gray),
    ],
  ],
  感情: [
    ["楽しい たのしい 嬉しい うれしい", face("M30 57Q50 91 70 57Z")],
    ["悲しい かなしい", face("M35 73Q50 57 65 73") + g(drop, 60, 45, 0.29)],
    ["不安 ふあん 心配", face("M37 68l8-5 10 6 8-5M24 35L40 28M60 28L76 35")],
    ["怒り いかり おこる", face("M31 70Q50 53 69 70M24 30L41 39M59 39L76 30")],
    ["疲れた つかれた", face("M40 68H60", p("M24 42H42M58 42H76"))],
  ],
  意思表示: [
    ["手伝って てつだって 助けて", g(hand, 0, 9, 0.85) + t("!", 46, 80, 44)],
    [
      "休みたい やすみたい",
      g(cup(orange), 0, 20, 0.84) + p("M26 33q-6-9 1-19M45 33q-6-9 1-19"),
    ],
    ["分からない わからない", sign("？", yellow)],
    ["やめて ストップ", c(50, 50, 42, red) + g(hand, 16, 16, 0.68)],
    ["はい 同意", c(50, 50, 32, white, "#187358", 10)],
    ["いいえ 拒否", p("M21 21L79 79M21 79L79 21", "none", red, 12)],
  ],
  "体調・身体": [
    [
      "頭痛 ずつう あたまがいたい",
      g(face("M36 70Q50 55 64 70"), 3, 11, 0.86) +
        p("M54 5L33 29H51L43 47L73 18H58Z", red),
    ],
    ["腹痛 ふくつう おなかがいたい", shirt + g(star, 28, 46, 0.44)],
    [
      "眠い ねむい 眠気",
      face("M41 68Q50 53 59 68Z", p("M24 39Q34 50 44 39M56 39Q66 50 76 39")) +
        t("Z", 28, 81, 25),
    ],
    ["暑い あつい 晴れ はれ", sun],
    [
      "寒い さむい 雪 ゆき",
      [0, 60, 120, 180, 240, 300]
        .map((a) =>
          g(p("M50 9V50M36 18L50 31L64 18", "none", "#488cc2", 5), 0, 0, 1, a),
        )
        .join(""),
    ],
    [
      "体温 たいおん 熱 ねつ",
      r(40, 9, 20, 66, white, 10) +
        c(50, 75, 15, red) +
        p("M50 73V37", "none", red, 8),
    ],
  ],
  社会生活: [
    [
      "買い物 かいもの 店",
      p("M7 13H21L31 65H80L92 30H25", mint) +
        c(38, 80, 8, gray) +
        c(73, 80, 8, gray),
    ],
    ["バス ばす", transport(yellow)],
    ["電車 でんしゃ", transport(mint, true)],
    [
      "病院 びょういん",
      r(13, 18, 74, 72, white) +
        g(cross(red), 21, 16, 0.58) +
        r(37, 65, 26, 25, sky),
    ],
    ["お金 おかね 金銭", c(50, 50, 39, yellow) + t("¥", 47)],
    ["自転車 じてんしゃ", bike],
    [
      "信号 しんごう",
      r(6, 31, 88, 38, gray, 16) +
        [mint, yellow, red].map((f, i) => c(23 + i * 27, 50, 10, f)).join(""),
    ],
  ],
  "時間・順序": [
    ["今 いま 時刻 とけい 時計", clock],
    ["次 つぎ", sign("次", sky)],
    ["後で あとで", g(clock, 4, 6, 0.8) + t("…", 34, 73, 84)],
    ["終了 しゅうりょう おわり", sign("終", mint)],
    ["変更 へんこう", p("M11 36H87L66 16M89 64H13L34 84", "none", ink, 8)],
    ["中止 ちゅうし", sign("中止", pink).replace("52", "33")],
  ],
  記号: [
    ["矢印 やじるし", p("M9 38H54V14L93 50L54 86V62H9Z", blue)],
    ["チェック ちぇっく", check],
    ["注意 ちゅうい", p("M50 7L96 88H4Z", yellow) + t("!", 46, 50, 75)],
    [
      "禁止 きんし",
      c(50, 50, 37, white, red, 8) + p("M24 24L76 76", "none", red, 8),
    ],
    ["星 ほし", star],
    ["くもり 曇り", cloud],
    ...[1, 2, 3, 4, 5].map((n) => [
      n + " 数字 すうじ",
      c(50, 50, 38, white) + t(n),
    ]),
  ],
};
export const materials = Object.entries(catalog).flatMap(([category, items]) =>
  items.map(([tags, d]) => ({
    category,
    name: tags.split(" ")[0],
    tags,
    src: "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(d)),
  })),
);
const paper = (w, h, color = white) =>
  r(2, 5, w, h, "#273d4718", 8, "none") + r(0, 0, w, h, color, 8, ink, 2.4);
const rings = [20, 42, 64]
  .map((x) => r(x, -6, 5, 15, white, 2, ink, 2))
  .join("");
const calendar =
  paper(88, 76) +
  p("M0 22V8Q0 0 8 0H80Q88 0 88 8V22Z", blue, ink, 2.4) +
  rings +
  Array.from({ length: 12 }, (_, i) =>
    r(
      12 + (i % 4) * 18,
      30 + Math.floor(i / 4) * 14,
      10,
      8,
      [2, 5].includes(i) ? orange : "#d5e6f7",
      2,
      "none",
    ),
  ).join("");
const landscape =
  r(9, 10, 61, 48, sky, 5, "none") +
  c(52, 23, 8, yellow, "none") +
  p("M9 46L25 28L45 50L56 37L70 50V58H9Z", mint, "none");
const step = (i, y, d) =>
  g(
    paper(104, 32) +
      c(16, 16, 9, orange, "none") +
      t(i, 14, 16, 21) +
      g(d, 30, 1, 0.3) +
      p("M66 12h27M66 20h18", "none", "#8f9a9e", 3),
    0,
    y,
  );
const shine = (x, y, f, a = 1) =>
  g(p("M0 -12Q1 0 11 0Q1 1 0 12Q-1 1 -11 0Q-1 -1 0 -12Z", f, f), x, y, a);
const accent = (x, y, f) =>
  g(p("M0 10L-6 0M8 8L9 -4M15 11L23 5", "none", f, 3), x, y);
export const covers = [
  g(
    paper(79, 84) + landscape + p("M21 71h36", "none", "#97a9a8", 4),
    107,
    23,
    1,
    12,
  ) +
    g(
      paper(78, 86) +
        g(apple, 6, 1, 0.67) +
        p("M23 74h32", "none", "#97a9a8", 4),
      55,
      35,
      1,
      -11,
    ) +
    accent(55, 20, "#209b86") +
    shine(195, 94, "#ffb534", 0.7),
  g(calendar, 58, 31, 1.12, -6) +
    g(clock, 127, 59, 0.75, 9) +
    accent(184, 34, "#529bdb") +
    shine(43, 88, "#ffa936", 0.65),
  g(step(1, 0, shirt) + step(2, 38, bag) + step(3, 76, shoe), 74, 16, 1, -5) +
    accent(64, 24, "#ed9151") +
    g(check, 167, 48, 0.48, -5) +
    shine(49, 91, "#ffad40", 0.6),
  g(
    board
      .replace(orange, purple)
      .replace(yellow, "#d4bff6")
      .replaceAll("#199b80", "#8864c8"),
    54,
    7,
    1.3,
    -9,
  ) +
    g(pencil, 126, 25, 1.12, 28) +
    accent(169, 16, "#9472cc") +
    shine(49, 69, "#a27adb", 0.65),
].map((v) => svg(v, 250, 144));
const leaf = p("M4 36Q-5 3 30 1Q32 32 4 36Z", "#67c3a0") + p("M0 47L15 19");
const sprig =
  p("M0 116Q25 67 45 0", "none", "#276958", 3) +
  p(
    "M14 84Q-17 76 -7 41Q17 50 14 84M30 46Q7 23 22 2Q40 13 30 46M13 89Q23 54 62 60Q53 87 13 89M34 34Q52 0 78 11Q64 38 34 34",
    "#72c4a1",
    "#33685c",
    2,
  );
const bigCard =
  paper(162, 161) +
  r(12, 13, 138, 111, "#dcf4fe", 7, "none") +
  g(sun, 21, 17, 0.44) +
  p(
    "M12 101Q38 64 82 95Q122 59 150 97V118Q150 124 144 124H18Q12 124 12 118Z",
    "#a7d78a",
    "none",
  ) +
  g(school, 28, 15, 1.04) +
  p("M51 142H111", "none", "#93b4ba", 6);
export const hero = svg(
  p(
    "M40 174Q13 100 120 82C190 71 229-2 316 25C389 46 395 102 443 126Q522 203 405 223H123Q56 221 40 174",
    "#c6eee2",
    "none",
  ) +
    g(sprig, 411, 75, 0.99, 9) +
    g(sprig, 89, 122, 0.74, -56) +
    g(paper(140, 145, "#88cebb"), 126, 46, 1, -16) +
    g(bigCard, 201, 28, 1.08, 9) +
    g(
      paper(116, 122) +
        g(apple, 10, 1, 0.96) +
        p("M37 106H79", "none", "#a3b7ba", 5),
      99,
      99,
      1,
      -12,
    ) +
    g(pencil, 291, 41, 2.06, 36) +
    shine(76, 69, "#ffba33", 1.05) +
    shine(401, 46, "#ffba33", 0.88) +
    shine(248, 221, "#ffa44d", 0.72) +
    shine(23, 114, "#5ab8a4", 0.55) +
    accent(130, 24, "#279e8c") +
    c(465, 169, 5, "#fff", "none") +
    c(309, 12, 4, "#5bb89a", "none") +
    c(55, 218, 5, "#ffba33", "none"),
  520,
  250,
);
