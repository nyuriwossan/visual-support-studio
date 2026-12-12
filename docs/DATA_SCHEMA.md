# 保存と移行 v1
IndexedDB `visual-support-studio-v1` / `studio` に `v1`（下表のスナップショット）と `epoch`（競合検出用の書込世代）を同時に格納。別タブで世代が変わっていれば更新を中止する。保存エラー時はメモリに編集結果を残す。保存失敗中は再読み込み前に必ずバックアップ。

|キー|内容|
|---|---|
|version|数値1。DBの構造版とは独立|
|projects|id、type（絵0、予定1、工程2、チェック3）、name、created/updated（Unixミリ秒）、template、layout、cards|
|assets|id、name、category、tags、src の利用者素材|
|clips|再利用用のカードの配列|
|favorites / recent|内蔵名または素材IDの配列。カード表示には使わない|

各カードはid、text、ruby、sub、note、symbol、num、time、duration、check、改ページ指定page、alt、src、表示と書式を持つ。src は空文字、同梱SVGと一致するData URL、またはPNG/JPEGのData URL。画像位置は枠に対する百分率、zoomは元の収め方に対する百分率。layout は用紙・見出し・カードの共通寸法と配置。全キー・既定値・上限は app/model.js の card、make、limits、options が正本。1教材1〜500枚。文字は原則500 UTF-16単位、名称120。

教材・素材単位も同一のJSON封筒で不要な配列を空にする。重複ID、型違い、未知キー、範囲外、未知版、非許可画像を拒否。読み込みは別オブジェクトで検証・復号後、IDを振り直して既存データに追加。元を上書きせず同じファイルを再読込すると複製が増える。教材は素材や登録カードのIDを参照せず画像と内容を内包。別端末のフォントにより字形・折り返しは変わりうる。

次版では版ごとの読取検証 → 純粋な変換関数 → 新版の再検証 → 原子的な保存の順。内蔵SVG変更時には旧版の許可リストを維持し、未知のSVGを無条件に実行しない。v1のみ実装済み。
