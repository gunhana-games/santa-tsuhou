// サンタ、通報される の設定（数値・人・部屋・ことば）
const CFG = {
  volume: .85, bgmVol: .5,
  speed: 350,              // 歩く速さ
  night: 124,              // 夜明けまでの秒数（画面の時計は 0時→5時）
  maxCall: 3,              // この回数 通報されると 逮捕
  rush: 2.4,               // 足音がしている間に歩くと、この速さで 気づかれる
  calm: .80,               // 足音がしてから、歩いても ゆるされる秒数
  grace: .16,              // 戸が開いてから 見つかるまでの ゆとり
  house: [                 // rooms＝通る部屋の数（最後の1つと 子ども部屋は 2階） / warn＝足音から戸が開くまで / two＝同じ部屋で もう1人来る割合 / back＝もう一度のぞく割合 / safe＝平気な人が来る割合 / doubt＝うまく化けていても、いちど「……ん？」と うたがう割合
    { rooms: 2, warn: [1.7, 2.0], two: 0, back: 0, safe: 0, doubt: 0 },
    { rooms: 2, warn: [1.4, 1.8], two: .3, back: 0, safe: .35, doubt: .35 },
    { rooms: 3, warn: [1.2, 1.6], two: .3, back: .25, safe: .3, doubt: .3 },
    { rooms: 3, warn: [1.0, 1.4], two: .4, back: .35, safe: .3, doubt: .3 },
    { rooms: 3, warn: [1.0, 1.3], two: .55, back: .45, safe: .3, doubt: .35 },
  ],
  watch: [                 // 逆の夜。n＝物の数 / hold＝照らされて がまんできる秒 / leak＝見ていない時に 気がゆるむ間かく / peek＝顔が出ている秒 / time＝朝までの秒 / creep＝見ていない時に ずれる幅 / sway＝本物も ゆれる間かく（0＝なし）
    { n: 3, hold: [.8, 1.2], leak: [1.6, 2.4], peek: .62, time: 22, creep: 0, sway: 0 },
    { n: 4, hold: [1.1, 1.6], leak: [2.0, 3.0], peek: .50, time: 21, creep: 7, sway: 0 },
    { n: 5, hold: [1.4, 2.0], leak: [2.2, 3.4], peek: .42, time: 20, creep: 8, sway: 3.0 },
    { n: 6, hold: [1.6, 2.3], leak: [2.6, 3.8], peek: .36, time: 20, creep: 9, sway: 2.4 },
    { n: 6, hold: [1.9, 2.7], leak: [3.0, 4.4], peek: .30, time: 20, creep: 10, sway: 1.8 },
  ],
};
// 化ける物。d＝ボタンの場所（up 左・side まん中・down 右）（絵は SKIN） / eye＝目の場所と大きさ / h＝見た人が何をするか（e 手に持つ物、fx 動き、s 音）
const ITEM = {
  tree: { name: 'ツリー', d: 'up', eye: [0, -428, .9], mood: 'smile', s: 'deco' },
  coat: { name: 'コート掛け', d: 'up', eye: [0, -424, .85], mood: 'sleepy', s: 'off', h: { e: 'Coat', to: [118, -330], stay: 1, size: 170 } },
  lamp: { name: 'ランプ', d: 'up', eye: [0, -412, .8], mood: 'sleepy', s: 'click', fx: 'glow' },
  statue: { name: '石像', d: 'up', eye: [0, -446, .72], mood: 'smile', s: 'deco', h: { e: 'Sparkles', to: [0, -400], stay: 1, size: 120 } },
  armor: { name: 'よろい', d: 'up', eye: [0, -424, .76], mood: 'plain', s: 'deco', h: { e: 'Sparkles', to: [40, -260], stay: 1, size: 110 } },
  barrel: { name: 'たる', d: 'up', eye: [0, -257, .8], mood: 'smile', s: 'step_on', fx: 'squash' },
  plush: { name: 'ぬいぐるみ', d: 'side', eye: [0, -335, .9], mood: 'cry', s: 'hug' },
  washer: { name: '洗濯機', d: 'side', eye: [0, -140, .78], mood: 'sleepy', s: 'close', fx: 'spin', h: { e: 'Socks', to: [0, -140], stay: 1, size: 90 } },
  fridge: { name: '冷蔵庫', d: 'side', eye: [0, -424, .8], mood: 'smile', s: 'open', h: { e: 'Shortcake', eat: 1, to: [20, -210], stay: 1, size: 110 } },
  box: { name: '段ボール箱', d: 'side', eye: [0, -192, .62], mood: 'sleepy', s: 'land', fx: 'squash', h: { e: 'Package', to: [0, -340], stay: 1, size: 150 } },
  rug: { name: 'じゅうたん', d: 'down', eye: [153, -92, .7], mood: 'sleepy', s: 'step_on', fx: 'squash' },
  paper: { name: 'トイレの紙', d: 'down', eye: [0, -368, .78], mood: 'stare', s: 'down', fx: 'spin', h: { e: 'Roll of paper', eat: 1, to: [60, -250], stay: 1, size: 110 } },
  kotatsu: { name: 'こたつ', d: 'down', eye: [0, -108, .8], mood: 'smile', s: 'hug', h: { e: 'Tangerine', eat: 1, to: [60, -270], stay: 1, size: 90 } },
  sandbag: { name: 'サンドバッグ', d: 'down', eye: [0, -424, .8], mood: 'stare', s: 'step_on', fx: 'swing', h: { e: 'Boxing glove', punch: 1, to: [50, -330], stay: 1, size: 120 } },
};
// 部屋。k＝そこにあっても おかしくない物 / x＝いっしょに出る、おかしい物2つ / f＝入口の階だけの部屋 / only＝その家だけにある部屋
const ROOM = {
  ima: { name: '居間', k: 'tree', x: ['washer', 'paper'], f: 1 }, genkan: { name: '玄関', k: 'coat', x: ['fridge', 'paper'], f: 1 }, sofa: { name: 'ソファの部屋', k: 'lamp', x: ['washer', 'sandbag'] },
  asobi: { name: 'あそび部屋', k: 'plush', x: ['statue', 'paper'] }, ofuro: { name: 'おふろ', k: 'washer', x: ['tree', 'rug'] }, daidokoro: { name: '台所', k: 'fridge', x: ['armor', 'sandbag'], f: 1 },
  toire: { name: 'トイレ', k: 'paper', x: ['tree', 'fridge'] }, rouka: { name: 'ろうか', k: 'rug', x: ['statue', 'washer'] },
  washitsu: { name: 'たたみの部屋', k: 'kotatsu', x: ['statue', 'washer'], only: 1 }, chika: { name: '地下室', k: 'barrel', x: ['plush', 'paper'], only: 1 }, yaneura: { name: '屋根裏', k: 'box', x: ['statue', 'paper'], only: 1 },
  hiroma: { name: '大広間', k: 'statue', x: ['washer', 'paper'], v: 'boss', f: 1 }, shosai: { name: '書斎', k: 'armor', x: ['washer', 'sandbag'], v: 'boss' }, hakusei: { name: 'ぬいぐるみの間', k: 'plush', x: ['coat', 'paper'], v: 'boss' }, roka: { name: '長いろうか', k: 'rug', x: ['tree', 'fridge'], v: 'boss' },
  uketsuke: { name: '受付', k: 'tree', x: ['washer', 'paper'], v: 'police', f: 1 }, shoko: { name: '証拠品の部屋', k: 'box', x: ['tree', 'paper'], v: 'police' }, torishi: { name: '取調室', k: 'lamp', x: ['washer', 'rug'], v: 'police' }, dojo: { name: '道場', k: 'sandbag', x: ['tree', 'fridge'], v: 'police' },
};
// 家の形。ext＝外の絵 / at＝とびこむ口の場所 / in＝入った部屋 / plan＝間取り（flat 平ら・up 上がる・up2 二度上がる・down 下りる） / must＝最後に通る部屋 / pool＝ありそうな部屋 / goal＝ねている部屋
const HOUSE = {
  hira: { ext: 'h_hira', at: [555, 423], in: 'e_home', plan: 'flat', goal: 'kodomo' },
  nikai: { ext: 'h_nikai', at: [328, 236], in: 'e_home', plan: 'up', goal: 'kodomo' },
  sangai: { ext: 'h_sangai', at: [498, 49], in: 'e_home', plan: 'up2', must: 'yaneura', goal: 'g_yane' },
  chikatsuki: { ext: 'h_chikatsuki', at: [532, 257], in: 'e_home', plan: 'down', must: 'chika', goal: 'g_chika' },
  wa: { ext: 'h_wa', at: [430, 329], in: 'e_wa', plan: 'flat', must: 'washitsu', pool: ['rouka', 'daidokoro', 'toire', 'ofuro', 'genkan'], goal: 'g_wa' },
  danchi: { ext: 'h_danchi', at: [362, 497], in: 'e_danchi', plan: 'flat', pool: ['daidokoro', 'toire', 'ofuro', 'genkan', 'ima'], goal: 'g_danchi', balcony: 1 },
  yashiki: { v: 'boss', ext: 'h_yashiki', at: [646, 211], in: 'e_boss', goal: 'reijo' },
  keisatsu: { v: 'police', ext: 'h_keisatsu', at: [578, 305], in: 'e_police', goal: 'tochoku' },
};
// 入った時に見える口（場所・落ち始め・着く所・大きさ）
const ENTER = { e_home: { hole: [296, 520, 274, 286], y: [380, 800], s: .62 }, e_boss: { hole: [296, 520, 274, 286], y: [380, 800], s: .62 }, e_police: { hole: [0, 330, 860, 800], y: [330, 1035], s: 1 }, e_wa: { hole: [0, 0, 860, 1200], y: [-100, 1035], s: 1 }, e_danchi: { hole: [352, 220, 236, 586], y: [60, 800], s: .8 } };
// 化ける物の 別の姿。member＝月額メンバーの おまけ
const SKIN = {
  tree: [{ id: 'up_tree', name: 'ツリー' }, { id: 'up_white', name: '白いツリー' }, { id: 'up_kado', name: '門松', member: 1 }],
  coat: [{ id: 'd_coat', name: 'コート掛け' }, { id: 'x_coat', name: 'かかし', member: 1 }],
  lamp: [{ id: 'd_lamp', name: 'ランプ' }, { id: 'x_lamp', name: 'ちょうちん', member: 1 }],
  statue: [{ id: 'd_statue', name: '石像' }, { id: 'x_statue', name: '招き猫', member: 1 }],
  armor: [{ id: 'd_armor', name: 'よろい' }, { id: 'x_armor', name: 'ロボット', member: 1 }],
  barrel: [{ id: 'd_barrel', name: 'たる' }, { id: 'x_barrel', name: 'だるま', member: 1 }],
  plush: [{ id: 'side_bear', name: 'ぬいぐるみ' }, { id: 'side_rabbit', name: 'うさぎ' }, { id: 'side_frog', name: 'かえる', member: 1 }],
  washer: [{ id: 'd_washer', name: '洗濯機' }, { id: 'x_washer', name: 'ガチャガチャ', member: 1 }],
  fridge: [{ id: 'd_fridge', name: '冷蔵庫' }, { id: 'x_fridge', name: '自動販売機' }],
  box: [{ id: 'd_box', name: '段ボール箱' }, { id: 'x_box', name: '宝箱' }],
  rug: [{ id: 'down_red', name: 'じゅうたん' }, { id: 'down_stripe', name: 'しまの じゅうたん' }, { id: 'down_tiger', name: 'とらの 毛皮', member: 1 }],
  paper: [{ id: 'd_paper', name: 'トイレの紙' }, { id: 'x_paper', name: 'ソフトクリーム', member: 1 }],
  kotatsu: [{ id: 'd_kotatsu', name: 'こたつ' }, { id: 'x_kotatsu', name: 'たこ焼き屋', member: 1 }],
  sandbag: [{ id: 'd_sandbag', name: 'サンドバッグ' }, { id: 'x_sandbag', name: 'エビフライ', member: 1 }],
};
// サンタの服。who＝ニュースでの 呼び名 / red＝電話での 言われ方
const WEAR = [
  { id: 'aka', name: 'いつもの赤', who: '赤い服の男', red: '赤い人' }, { id: 'pajama', name: 'パジャマ', who: 'パジャマの男', red: 'パジャマの人' },
  { id: 'dorobo', name: 'どろぼう', who: 'どろぼう風の男', red: 'どろぼうが 本当に', member: 1 }, { id: 'ninja', name: '忍者', who: '忍者を名のる男', red: '忍者が', member: 1 },
  { id: 'tonakai', name: 'トナカイ', who: 'トナカイ姿の男', red: '二本足の トナカイが', member: 1 }, { id: 'tights', name: '全身タイツ', who: '全身タイツの男', red: '緑の つるつるが', member: 1 },
];
// 逆の夜：警察の人の ひとこと。COP＝サンタだった時 / まちがえた時は 物ごと
const COP = ['また あなたですか', 'ひげが 出てましたよ', '続きは 署で 聞きます', 'プレゼントは 自分で どうぞ', '去年も ここでしたね'];
const FALSE_ = { tree: '木ですね。署まで', coat: 'コートだけ、来てもらおう', lamp: '明るく 話して もらおう', statue: '石のように だまってるな', armor: '中に だれも いませんね', barrel: 'においますね。署まで', plush: '泣いても だめですよ', washer: '全部、洗って もらおう', fridge: '冷たい 態度だな', box: '中身は 空ですね', rug: '現行犯で 丸めます', paper: '長い話に なりそうだ', kotatsu: 'わたしが 出られなく なる', sandbag: 'なぐられても 言わないか' };
// 家の人。n＝そのままの姿を見た時 / ほか＝その物に だまされた時。safe＝見つかっても平気な人
const PEOPLE = {
  papa: { name: 'パパ', job: '会社員', n: 'もしもし、赤い人が います', tree: 'この木、去年より 太いな', plush: '会社、いきたくない……', rug: 'じゅうたん、あったかいな', coat: 'きょうも つかれた', lamp: '電気代、また 上がるな', washer: 'くつ下、かたほう ないな', fridge: 'ケーキ、1つなら ばれない', paper: '紙、買いすぎたな', kotatsu: 'もう ここで ねよう', barrel: 'ママに ないしょの 1本', box: '捨てられない 物ばかりだ' },
  mama: { name: 'ママ', job: '会社員', n: 'もしもし、知らない ひげが', tree: '木なのに ひげが ある', plush: 'あなたは だまって 聞いてくれる', rug: 'そろそろ 洗わなきゃ', coat: 'また ここに かけて', lamp: 'だれよ、つけっぱなし', washer: '洗濯は 夜中が 安いのよ', fridge: 'これは 味見、味見', paper: '安いと 思ったら 大きすぎ', kotatsu: 'だれか みかん 食べたわね', barrel: 'つけもの、いい かんじ', box: 'これ、いつ 捨てるの' },
  boy: { name: 'むすこ', job: '小学生', s: .76, n: 'サンタさんだ！ 通報しなきゃ', tree: 'あした、かざり 食べよう', plush: 'ぼくの テスト、うめておいて', rug: 'ジュース こぼした、ないしょ', coat: 'おばけかと 思った', lamp: 'あと 1ページだけ', washer: 'どろの くつ下、入れちゃえ', fridge: 'プリン、名前 書いてないもん', paper: 'ぜんぶ 引っぱって いい？', kotatsu: 'ゲームの つづき しよ', barrel: 'ここ、ひみつ基地に しよう', box: 'おばけ、出て こないで' },
  grandma: { name: 'おばあちゃん', job: '無職', safe: 1, n: 'あら たかし、大きくなって' },
  dorobo: { name: 'どろぼう', job: '自営業', safe: 1, n: '……おつかれさまです' },
  neko: { name: 'ねこ', job: 'ねこ', safe: 1, n: 'にゃー' },
  shacho: { name: '社長', job: '会社社長', v: 'boss', n: 'その ひげ、いくらだ', statue: 'わたしの 像に しては 太い', plush: '友だちに なってくれないか', rug: '札束の ほうが ふかふかだ', armor: 'きみ、月給は いくらだ' },
  fujin: { name: '社長夫人', job: '会社役員', v: 'boss', n: 'いやだ、主人が ふえたわ', statue: 'あら、安物', plush: '主人には ないしょよ', rug: 'くつの まま 失礼', armor: '主人より たよりに なる' },
  shitsuji: { name: 'しつじ', job: 'しつじ', v: 'boss', n: 'ご予約の ない 方ですね', statue: '鼻だけ みがいて おきます', plush: 'わたくしも 眠りたい', rug: 'しわが ございます', armor: '先輩、おつかれさまです' },
  keikan: { name: 'おまわりさん', job: '警察官', v: 'police', n: '自首ですか', tree: '異常なし！', box: '証拠品、また ふえたな', lamp: 'カツ丼、まだ ですか', sandbag: '始末書の ぶん！' },
  keiji: { name: '刑事', job: '刑事', v: 'police', n: 'その ひげ、見おぼえが ある', tree: 'この木、何か かくしてるな', box: 'はけ。中身は 何だ', lamp: 'まぶしいか。わたしも だ', sandbag: '上司の ぶん！' },
  nyukan: { name: '当直の人', job: '警察職員', v: 'police', n: '受付は 朝9時からです', tree: '残業、五日目です', box: 'ここで ねても いいですか', lamp: '消したら 帰れる 気がする', sandbag: '残業の ぶん！' },
};
const CAST = { home: ['papa', 'mama', 'boy'], boss: ['shacho', 'fujin', 'shitsuji'], police: ['keikan', 'keiji', 'nyukan'] }, SAFE = ['grandma', 'dorobo', 'neko'];
// ほしい物と、サンタが くつ下に入れた物
const GIFT = {
  home: [
    { e: 'Package', want: 'ゲーム機', give: 'ゲーム機の 箱' }, { e: 'Teddy bear', want: '弟', give: 'くま' }, { e: 'Hot dog', want: '犬', give: 'ホットドッグ' }, { e: 'Wheel', want: '自転車', give: 'タイヤ 1本' }, { e: 'Mirror', want: '友だち', give: '鏡' }, { e: 'Bone', want: '恐竜', give: '骨' },
    { e: 'Poultry leg', want: '空を とぶ 羽', give: '手羽先' }, { e: 'Candle', want: 'ケーキ', give: 'ろうそく 1本' }, { e: 'Abacus', want: 'パソコン', give: 'そろばん' }, { e: 'Telephone', want: 'スマホ', give: '黒電話' }, { e: 'Glass of milk', want: '背が のびる 薬', give: '牛乳' }, { e: 'Diamond suit', want: 'ダイヤ', give: 'トランプの ダイヤ' },
    { e: 'Rock', want: '月の 石', give: '庭の 石' }, { e: 'Broccoli', want: '大きな 木', give: 'ブロッコリー' }, { e: 'Alarm clock', want: 'もっと 寝たい', give: '目ざまし時計' }, { e: 'Calendar', want: '夏休み', give: 'カレンダー' },
  ],
  boss: [{ e: 'Coin', want: 'おこづかい 百万円', give: '1円' }, { e: 'Desert island', want: '島', give: '島の 模型' }, { e: 'Horse face', want: '白い馬', give: '馬の かぶり物' }, { e: 'Mirror', want: '王子さま', give: '鏡' }, { e: 'Onion', want: 'なみだの 感動', give: 'たまねぎ' }, { e: 'Rock', want: 'パパの 会社', give: '石' }],
  police: [{ e: 'Alarm clock', want: '8時間の 睡眠', give: '目ざまし時計' }, { e: 'Magnifying glass tilted left', want: '手がかり', give: '虫めがね' }, { e: 'Hiking boot', want: '犯人', give: '犯人の くつ' }, { e: 'Calendar', want: '休み', give: '仕事の カレンダー' }, { e: 'Doughnut', want: 'やせたい', give: 'ドーナツ' }, { e: 'Briefcase', want: '新しい 人手', give: '仕事 1か月分' }],
};
// 称号。[配った軒数, 通報がこの数以下] に合う最初の物
const TITLES_W = [[5, 0, '町の 名探偵'], [5, 2, 'ねむれない 住民'], [4, 0, 'ひげを 見ぬく目'], [4, 2, '近所の 目'], [3, 2, '半分は 気のせい'], [2, 2, '家具を うたがう人'], [1, 2, '1回だけ 起きた人'], [0, 2, 'ぐっすり 寝ていた人'], [0, 3, '家具の 敵']];
const TITLES = [[5, 0, '本物の サンタ'], [5, 3, 'だいたい サンタ'], [4, 0, '見えない 配達員'], [4, 3, 'ひげの 配達員'], [3, 3, '赤い服の 不審者'], [2, 3, '寝起きの 悪夢'], [1, 3, '1軒だけの 男'], [0, 3, 'ただの 侵入者']];
const WORDS = {
  start: 'しのびこむ', bonus: '★ おまけ', mode: { '': 'ふつうの家', boss: '社長の家', police: '警察署', gyaku: '逆の夜' }, go: '行き先', modeSub: { '': 'だれか来たら 化ける', boss: '金と つぼと 社長の像', police: '自分から 行く', gyaku: 'サンタを 見つけて 通報' }, dress: '服と 化ける物', wear: 'サンタの服', items: '化ける物', book: '集めた証言', close: 'とじる', top: '最初の画面', best: 'じこベスト',
  tipWalk: 'おさえている間だけ 歩く', oclock: (h, m) => `${h}時${m}分に`, tipDress: k => `「${k}」を おして化ける`, tipStay: '見られている間は 動かない',
  startW: '見はる', tipLight: '物を おして 照らす', tipCall: 'サンタだと 思ったら 通報', call1: n => `${n}を 通報する`, call0: 'どれが サンタ？', nthRoom: n => n + '部屋目',
  nth: n => n + '軒目', memberOnly: '月額メンバーの おまけです', memberWhere: '下の「月額メンバーの方はこちら」から', goshOnly: 'ごはんプランの おまけです',
  want: 'ほしい物', give: '入れた物', dawn: '夜明け', wrong: (room, k) => `${room}に ${k}が います`, arrest: '逮捕',
  news: '朝のニュース', cam: '防犯カメラの映像', supporter: '★ サポーター', record: '新記録', fresh: '新', head: (n, arrested, who) => arrested && !n ? `${who}、すぐに逮捕` : n ? `${who}、${n}軒に侵入` : `${who}、逃げまわる`, sub: (g, h) => (g ? `何も盗まず、${g}を置いて ` : '何も置かずに ') + h + '逃走', subA: g => g ? `「${g}を置いただけ」と供述` : '「道に迷った」と供述',
  headW: (n, wrong, arrested) => arrested ? `${wrong}を通報した住民、逮捕` : wrong ? `住民、${wrong}を通報` : n ? `住民、サンタを${n}回通報` : 'サンタ、だれにも気づかれず',
  subW: (n, c) => c && n ? `サンタも ${n}回 つかまえた` : c ? '「動いた気がした」と供述' : n === 5 ? '同じ男が 一晩で5回 つかまる' : n ? `ほかの${5 - n}部屋には プレゼントが` : '全部の部屋に プレゼントが', chipsW: ['逮捕', 'まちがい'], stateW: ['住民は無事', '住民も逮捕'], quiet: 'ぐっすり 寝ていました',
  shareW: q => `朝のニュースに 出ました\n「${q.head}」\n${q.sub}\n${q.who}「${q.quote}」\n称号：${q.title}\n#サンタ通報される`,
  place: { '': '', boss: '社長の家で ', police: '警察署に ' }, who: '自称サンタクロース（年齢不詳）', in: '侵入', call: '通報', state: ['逃走中', '逮捕'], unit: ['軒', '件', '人'],
  share: q => `朝のニュースに 出ました\n「${q.head}」\n${q.sub}\n目撃者「${q.quote}」\n称号：${q.title}\n#サンタ通報される`,
};
