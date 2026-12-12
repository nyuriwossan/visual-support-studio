# 視覚教材工房 — Visual Support Studio

一人ひとりに合った「わかる」をつくる。

特別支援教育、学級や家庭で使う視覚教材の作成ツール。無料・登録不要で、教材の入力内容や取り込んだ画像はブラウザ内で処理します。Phase 1・2 の受入確認用です。

## はじめに
ホームから白紙または15種類の見本を選びます。編集は自動保存され、「保存した教材」から開けます。

|種類|操作例|
|---|---|
|絵カード・写真カード|「素材を選ぶ」で検索して画像を選ぶか「画像を追加」で写真を取り込みます。＋で複数選択、または「文字を一括追加」で1行1枚にできます。|
|スケジュール・時間割|一日、週間、先に・次に、授業、変更の見本から時刻・見出し・状態を編集します。|
|手順書・工程表|手洗い、身支度、掃除、調理の見本を編集し、矢印で順番を変えたら番号を振り直します。|
|チェックリスト|持ち物、帰りの準備、宿題の項目を選び、紙に書き込むチェック欄を設定します。|

「内容」で補足やルビ、画像の拡大・位置、「書式」で見やすさ、「用紙・配置」でサイズと印刷を調整します。カードは最低1枚です。最後の1枚は内容を変更してください。複数選択した場合は最後のカードを基準に、変更した項目を一括適用します。前後移動は選択群の端が詰まっている方向には進めません。

「カードを登録」→他教材の「登録カード」でまるごと追加、または書式だけ再利用。「別名で保存」は複製を作成し、マイテンプレートにすると次回はコピーが開きます。保存済みの原本を変えたくないときは編集前に複製してください。

「印刷・出力」でプレビューし、印刷先でプリンターまたはPDFを選択します。100 mm テストで倍率を確認してください。PNGの全体出力は複数ページを縦に連結します。

## データの扱い
保存は同じブラウザ、同じプロファイル、同じオリジンに限られます。端末移行、サイトデータ消去、プレビュー終了の前に「保存した教材」→「全データのバックアップ」でJSONを保存します。個別教材は印刷画面から、写真集だけなら素材ライブラリから書き出せます。ホームの「ファイルを読み込む」で追加復元します。写真が含まれる場合は管理規程と保存先を確認してください。試用には架空データを推奨します。[情報保護](docs/PRIVACY_SECURITY.md)

## 開発と配置
Python 3.10以上でリポジトリ直下から次を実行します。開発用HTTPサーバーは全インターフェイスにバインドします。信頼できる環境で使用してください。

```sh
python preview.py
```

http://localhost:3000/visual-support-studio/ または http://localhost:3000/ を開きます。file URLには対応しません。ビルド・実行用npm依存はありません。GitHub Pagesへの配置は承認後、app/ 内のファイルだけを公開物のルートへコピーします。静的ESモジュールと相対パスを使用しています。開発ブランチは develop。自動公開は設定していません。

## 検証
Node.js 24 と Python 3.12 を使用。ブラウザ試験では別プロセスで上記サーバーを起動しておいてください。Chromiumの実行パスは環境変数 CHROMIUM で変更可能です。

```sh
node tests/model.test.mjs
python -m pip install -r tests/requirements.txt
python -m playwright install firefox webkit
python tests/browser.py
BROWSER=firefox python tests/browser.py
BROWSER=webkit python tests/browser.py
python tests/print_matrix.py
python tests/review.py
```

[検証結果と未確認事項](docs/TEST_REPORT.md) · [要求](docs/REQUIREMENTS.md) · [調査からの判断](docs/RESEARCH_FINDINGS.md) · [設計](docs/ARCHITECTURE.md) · [データ形式](docs/DATA_SCHEMA.md) · [デザイン](docs/DESIGN_SYSTEM.md) · [印刷](docs/PRINT_SPEC.md) · [素材追加](docs/ASSET_GUIDELINES.md) · [素材ライセンス](ASSET_LICENSES.md) · [今後の計画](docs/ROADMAP.md)
