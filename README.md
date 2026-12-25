# サンタ、通報される

夜中の家にしのびこみ、くつ下にプレゼントを入れて回るゲーム。見つかると通報され、朝のニュースに出ます。`index.html` をダブルクリックで遊べます。公開先（予定）：https://gunhana.com/santa-tsuhou/

## 遊び方
- 家の形は6つ（平屋・二階建て・三階建て・団地・昔の日本の家・地下室のある家）。入り方と間取りがちがう
- おさえている間だけ歩く。足音がして戸の窓が明るくなったら、下の3つのボタンで物に化ける（歩く指を置いたまま、別の指で押してもよい）
- 足音がしている間も歩き続けると、物音で早く戸が開く。走り抜けることはできない
- パソコンのキーも使える（画面には出さない）：→（D・スペース）で歩く、↑←↓（W A S・1 2 3）で化ける、Enter で 始める・もう1回、M で 音、Esc で 戻る
- 化ける物は14種類。画面に出るのは、いつも3つだけで、部屋ごとに入れかわる
- その部屋にあってもおかしくない物に化ける。台所なら冷蔵庫、おふろなら洗濯機。トイレにツリーがあると通報される
- 戸の窓に映る人かげで、だれが来るか分かる。おばあちゃん・どろぼう・ねこは、見つかっても平気
- うまく化けていても、いちど「……ん？」と うたがわれることがある（割合は `CFG.house` の `doubt`）。動かなければ だいじょうぶ
- 夜明けまでに5軒。通報3回で逮捕

## ファイル
- `index.html` 本体 / `scenes.js` 数値・化ける物・部屋・家の形・人・ことば / `img.js` `img_m.js`（おまけの絵。メンバーの時だけ読む）`font.js` `audio.js` 埋めこんだ絵・書体・効果音
- `bgm1.mp3` しのび足 / `bgm2.mp3` 朝のニュース
- `tools/`（公開しない）`run3d.sh`（`blend3d.py`。部屋は `room`＝夜 と `lit`＝戸が開いた時 の2枚、`santa`＝サンタと化ける物。`ONLY=名前,名前` を前に付けると その絵だけ描く。`house`＝家の外。飛びこむ口の場所も書き出すので `HOUSE` の `at` に入れる）→ `build_img.py`、`get_emoji.py`、`build_audio.py`、`build_bgm.py`、`build_font.py`、`ogp.html`（カード画像）。直したら `index.html` の `?v=` を増やす

## 難しさを測る
開発者ツールで `DBG.bot({react:.6, late:.5, miss:.08, jit:.3, go:.35}, 60, 'boss')`（react＝気づくまでの秒 / late＝戸が開く何秒前に化けるか / miss＝まちがえる割合。最後は 空・`boss`・`police`）。`{run:1}` にすると、化けずに走り続ける。`?seed=数字` で同じ展開になる。

直した後は、でたらめな操作で落ちないかも試す：`(0,eval)(await(await fetch('/tools/fuzz.js')).text()); fuzz('', 8000)`（最初は 空・`boss`・`police`・`gyaku`、後ろは ミリ秒）。`err` が空ならよい。

## 素材
| 素材 | 作者 | ライセンス | 出どころ |
|---|---|---|---|
| 入れた物などの絵（Fluent Emoji 3D） | Microsoft | MIT（全文は `assets/`） | https://github.com/microsoft/fluentui-emoji |
| 楽器の録音（VSCO 2 Community Edition） | Versilian Studios | CC0 | https://versilian-studios.com/vsco-community/ |
| 効果音 | 効果音ラボ | 商用利用可・表示は不要・素材だけの再配布は禁止 | https://soundeffect-lab.info/ |
| 書体 Yusei Magic / Dela Gothic One / Shippori Mincho B1 / Zen Maru Gothic | 各プロジェクトの作者 | SIL Open Font License 1.1 | Google Fonts（全文は `assets/`） |

曲は、権利の切れた「金平糖の踊り」（チャイコフスキー）と「ジングルベル」を、このゲームのために編曲したものです。サンタ・家の人・部屋は、Blender で作りました。

## 服・別の姿・逆の夜
- `WEAR`＝サンタの服（絵は `服_立ち方`）、`SKIN`＝化ける物の別の姿（絵は `x_名前`）。`member: 1` が おやつプランのおまけ。どれも2種類以上は無料
- 逆の夜（ごはんプラン）：住民になり、物を押して照らし、顔が出た物を「通報する」。数値は `CFG.watch`、本物の家具の絵は `n_名前`
- 難しさは `DBG.botW({dwell:1.3,see:.65,react:.6,wrong:.02},60)`、`{rand:1}` は見ないで通報する遊び方
