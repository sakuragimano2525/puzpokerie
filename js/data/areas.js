// ============================================================
// ★ エリア設定（新しいエリアを足すときは、ここに1ブロック足すだけ） ★
//
//   キー = エリア番号
//     name : エリア名（ホームのマップ・ステージ選択に表示）
//     bg   : エリア背景画像（マップの帯・ステージ選択・出撃確認の上部）。省略すると dungeon{番号}.png
//     hue  : 背景画像がないときのグラデーション色相（0〜360）
//     hidden: true にすると「隠しエリア」。前のエリアのボスをクリアするまで、マップに一切表示されない（未開放の鍵マークも出ない）
//     color: エリアの大きな数字(1,2,3…)の色（省略可）。'赤' '青' '緑' '黄' '紫' '白' '黒'
//            （red blue green yellow purple white black や '#ff8800' などでもOK）
//
//   ◆ステージは js/data/dungeons.js のキーから自動で並びます（このファイルに書く必要なし）
//       "2-1" "2-2" "2-3" … 数字の順 / "2-boss" … 必ず最後（ボス）
//   ◆前のエリアの「-boss」をクリアすると、次のエリアが開放されます（進行はブラウザに保存）
//
//   ★新エリア追加の手順
//     1) このファイルに  3: { name:'炎の山道', bg:'dungeon3.png', hue:18 }  を足す
//     2) ダンジョン設定ツールで 3-1 〜 3-4 と 3-boss を作り、dungeons.js を差し替える
//     3) 背景画像 dungeon3.png をゲームのフォルダに置く
// ============================================================
const AREA_DATA = {
  1: { name: 'ハジマリ草原', bg: 'dungeon1.png', hue: 120, color: '白' },
  2: { name: 'コダマの森',   bg: 'dungeon2.png', hue: 150, color: '緑' },
  3: { name: 'ミズチビーチ', bg: 'dungeon3.png', hue: 50,  color: '青' },
  4: { name: 'メラメラ山道', bg: 'dungeon4.png', hue: 50,  color: '赤' },
  5: { name: '腐敗した森',   bg: 'dungeon5.png', hue: 150, color: '紫' },
  6: { name: 'ステラ砂漠',   bg: 'dungeon6.png', hue: 150, color: '黄' },
  7: { name: '竜の塔',       bg: 'dungeon7.png', hue: 150, color: '黒' },
  8: { name: 'ノノア遺跡',       bg: 'dungeon8.png', hue: 150, color: '赤' },
  9: { name: 'ユキノ海底洞窟',       bg: 'dungeon9.png', hue: 150, color: '青' },
  10: { name: 'レティア樹海',       bg: 'dungeon10.png', hue: 150, color: '緑' },
  11: { name: '無人発電所',       bg: 'dungeon11.png', hue: 150, color: '黄' },
  12: { name: '夜和洞窟',       bg: 'dungeon12.png', hue: 150, color: '紫' },
  13: { name: 'モモエ火山',       bg: 'dungeon13.png', hue: 150, color: '赤' },
  14: { name: 'ポケモンタワー',       bg: 'dungeon7.png', hue: 150, color: '白' },
  15: { name: 'ハナダの洞窟',       bg: 'dungeon15-1.png', hue: 150, color: '黒', hidden: true },   // 隠しエリア：前のエリア(14)のボスをクリアするまで、マップに存在すら出ない
  16: { name: 'ウインドビーチ', bg: 'dungeon3-3.png', hue: 50,  color: '紫' },
  17: { name: 'マオフォレスト', bg: 'dungeon2-3.png', hue: 50,  color: '黄' },
  18: { name: 'スイレーン草原', bg: 'dungeon1.png', hue: 50,  color: '緑' },
  19: { name: 'リリーエ庭園', bg: 'dungeon18.png', hue: 50,  color: '青' },
  20: { name: '太陽と月の城', bg: 'dungeon20.png', hue: 50,  color: '赤' },



};

// ============================================================
// ★ イベントステージ設定（新しいイベントを足すときは、ここに1ブロック足すだけ） ★
//
//   ホーム右上のボタンで「イベントステージ一覧」に切り替わります。
//   EVENT_UNLOCK_AREA のエリアのボスをクリアすると、ボタンが使えるようになります。
//
//   キー = イベントID（半角英数字。「-」は使わない）。メインのエリア番号の代わりに使います。
//     name       : イベント名（一覧とステージ選択に表示）
//     desc       : 一覧に出る短い説明（省略可）
//     bg         : ステージ選択・出撃準備の背景画像（省略するとステージの bgImg か dungeon1.png）
//     hue        : 背景画像がないときのグラデーション色相（0〜360）
//     stageNames : ステージ名を変えたいとき（省略可）  例 { 1:'はじめの広場', boss:'主の間' }
//     stageLevels: ステージ名の下に小さく出す文字（省略可）  例 { 1:'初級', 2:'中級', boss:'超級' }
//     entryItem  : 入るときに消費するアイテム（ITEM_DATA のキー。省略すると何も消費しない）  例 'ohuda1'
//     entryCost  : entryItem を何個消費するか（省略すると 1）
//     hidden     : true にすると、イベント一覧には出さない（日替わりダンジョン用。下の DAILY_DUNGEON から開く）
//     weekday    : 日替わりダンジョン用。この曜日（0=日 1=月 … 6=土）のダンジョンとして扱う
//
//   ◆ステージは js/data/dungeons.js のキー「イベントID-番号」から自動で並びます（メインと同じ）
//       "keiken-1" "keiken-2" … 数字の順 / "keiken-boss" … 必ず最後
//   ◆前のステージをクリアすると次のステージが開放されます。イベントは何度でも遊べて、次のエリアは開放されません。
//
//   ★新イベント追加の手順
//     1) このファイルに  event2: { name:'おカネパーク', desc:'エナがたくさん！', hue:45 }  を足す
//     2) ダンジョン設定ツールで  event2-1 〜 event2-3 などを作り、dungeons.js を差し替える
//     3) （任意）背景画像を bg に指定してゲームのフォルダに置く
//     ・バナーの名前を2行にしたいときは bannerName: 'ハッピー\nハロウィン' のように \n で区切る（無ければ name を1行で表示）
// ============================================================
const EVENT_UNLOCK_AREA = 6;   // このエリアのボスをクリアするとイベントステージが開放される
// ホームの「マルチ」ボタンで一覧に出すエリアID（EVENT_AREA_DATA のキー）。マルチ用ステージを足すときはここに足す
const MULTI_AREA_IDS = ['multi'];
const MULTI_BOTH_IDS = [];   // 「イベントとマルチ両方」のイベントID（下の both:true から自動で入る。ここは触らない）
// マルチダンジョンの解放条件（「エリア-ステージ」をクリアすると、そのマルチステージが一覧に出る。未解放のうちは一覧に表示されない＝存在も分からない）
//   書き方： マルチID: { マルチのステージ番号: 'クリアするステージ' }   例）1: '4-boss' = 4-BOSS をクリアで「マルチ1」が出現
//   ここに書いていないステージは、最初から出ている
const MULTI_UNLOCK_DATA = {
  multi: { 1: '4-boss', 2: '7-boss', 3: '10-3', 4: '11-boss', 5: '13-1', 6: '13-3', 7: '12-boss', 8: '13-boss' }
};
// 進化先の解放条件（「進化先のモンスターID: 'クリアするダンジョン'」。条件を満たすまで、その進化先は進化画面に出ない＝存在も分からない）
//   ダンジョンの書き方は「エリア-ステージ」。イベント・マルチも同じ（例：'kourin-boss' / 'multi-3' / '4-boss'）
//   ここに書いていない進化先は、最初から選べる
//   例）700: 'kourin-boss' = ニンフィア(700) への進化は、kourin-boss をクリアすると出現
const EVO_UNLOCK_DATA = {
212: 'kourinb-boss',
208: 'kourinc-boss',
230: 'kourine-boss',
199: 'kourine-boss',
5103: 'suguha-boss',
5127: 'BLLU-boss',
  700: 'kourin-boss'
};
const EVENT_AREA_DATA = {
  keiken: { name: 'けいけんパーク', desc: 'モンスターを育てよう！', bg: 'dungeon1.png', hue: 200, entryItem: 'ohuda1', entryCost: 1 },
  // ── miga-X：パーティーの強さを試す練習場（ボスのみ・おふだ不要） ──
  //   practice:true の効果（js/game.js）
  //     ・ボス表示なし（BOSSバナー／ボス登場演出／王冠・「B」表記なし）
  //     ・敵の属性は見た目だけ。ダメージの属性相性（弱点・半減）なし＝無属性扱い
  //     ・ダンジョン中メニュー →「ドロップを見る」の下に「SP最大」「攻撃設定」が出る
  miga: { name: '練習道場', desc: 'パーティーの強さを試そう！', bg: 'miga.png', hue: 200, practice: true, stageNames: { boss: '練習道場' } },
  halloween: { name: 'ハッピーハロウィン', bannerName: 'ハッピー\nハロウィン', desc: 'ゴーストタイプのポケモンが登場！', bg: 'dungeon5.png', hue: 200,stageNames: { 1: 'ハロウィン-1',boss: 'ハロウィン-2' } , stageLevels: { 1: '中級', boss: '上級' }},
  kourin: { multiOnly: true, name: 'ニンフィア降臨', desc: 'クリアでニンフィアが解放！', bg: 'daily_sun.png', hue: 200,stageNames: { boss: 'ニンフィア降臨'} , stageLevels: { boss: '上級' }},
  kourinb: { multiOnly: true, name: 'ハッサム降臨', desc: 'クリアでハッサムが解放！', bg: 'dungeon10.png', hue: 200,stageNames: { boss: 'ハッサム降臨'} , stageLevels: { boss: '中級' }},
kourinc: {both: true, name: 'ハガネール降臨', desc: 'クリアでハガネールが解放！', bg: 'dungeon12.png', hue: 200,stageNames: { boss: 'ハガネール降臨'} , stageLevels: { boss: '上級' }},
kourind: {both: true, name: 'クシャムシャ降臨', desc: '武者が現れる…', bg: 'kourina.png', hue: 200,stageNames: { boss: 'クシャムシャ降臨'} , stageLevels: { boss: '中〜超級' }},
kourine: {both: true, name: 'キングドラ降臨', desc: 'クリアでキングドラが解放！', bg: 'dungeon3.png', hue: 200,stageNames: { boss: 'キングドラ降臨'} , stageLevels: { boss: '上級' }},
kourinf: {name: '化石ポケモン降臨①', desc: 'カロス地方のポケモンが登場！', bg: 'dungeon13-1.png', hue: 200,stageNames: { boss: '化石ポケモン降臨'} , stageLevels: { boss: '超級' }},
kouring: {name: 'オンバーン降臨', desc: 'オンバーンが登場！', bg: 'dungeon7.png', hue: 200,stageNames: { boss: 'オンバーン降臨'} , stageLevels: { boss: '地獄級' }},
kourinh: {both: true,name: 'テラグリジア降臨', desc: '朧夜竜が登場！', bg: 'dungeon17.png', hue: 200,stageNames: { boss: 'テラグリジア降臨'} , stageLevels: { boss: '超級' }},
kourini: {both: true,name: 'クマティア降臨', desc: '氷獄熊が登場！', bg: 'dungeon9.png', hue: 200,stageNames: { boss: 'クマティア降臨'} , stageLevels: { boss: '超級' }},
kourinj: {both: true,name: 'ドラグーン降臨', desc: '翠翅竜が登場！', bg: 'dungeon2.png', hue: 200,stageNames: { boss: 'ドラグーン降臨'} , stageLevels: { boss: '超級' }},
kourink: {both: true,name: 'ロトルゲ降臨', desc: 'ロトルゲが登場！', bg: 'dungeon11.png', hue: 200,stageNames: { boss: 'ロトルゲ降臨'} , stageLevels: { boss: '超級' }},
kourinl: {both: true,name: 'ネ・ラ降臨', desc: '虚竜が登場！', bg: 'dungeon20-4.png', hue: 200,stageNames: { boss: 'ネ・ラ降臨'} , stageLevels: { boss: '地獄級' }},
kourinm: {both: true,name: 'ゲッコウガ降臨', desc: 'ゲッコウガが登場！', bg: 'dungeon9.png', hue: 200,stageNames: { boss: 'ゲッコウガ降臨'} , stageLevels: { boss: '超級' }},
epi: {both: true,name: '悪魔の刀', desc: 'エピローグが登場！', bg: 'epi.png', hue: 200,stageNames: { boss: 'エピローグ降臨'} , stageLevels: { boss: '地獄級' }},

denky: {both: true, name: 'イベルタル降臨', desc: 'イベルタルがドロップするチャンス！', bg: 'dungeon16.png', hue: 200,stageNames: { boss: '死の化身'} , stageLevels: { boss: '超級' }},
   ultra: {both: true, name: 'ウルトラホール', desc: 'ウルトラホールドロップするチャンス！', bg: 'ultra.png', hue: 200,stageNames: { boss: 'ウルトラホール'} , stageLevels: { boss: '上級' }},    
riza: { both: true, name: 'ライザのアトリエコラボ', desc: 'コラボキャラがドロップするチャンス！', bg: 'riza.png', hue: 200,stageNames: { boss: 'ライザのアトリエ'} , stageLevels: { boss: '上級' }},
rydie: { both: true, name: 'リディー&スールのアトリエコラボ', desc: 'コラボキャラがドロップするチャンス！', bg: 'riza.png', hue: 200,stageNames: { boss: 'リディー&スールのアトリエ'} , stageLevels: { boss: '超級' }},
soph: { name: 'ソフィーのアトリエコラボ', desc: 'コラボキャラがドロップするチャンス！', bg: 'riza.png', hue: 200,stageNames: { boss: 'ソフィーのアトリエ'} , stageLevels: { boss: '地獄級' }},

tou: { both: true, name: '東方コラボ', desc: 'コラボキャラがドロップするチャンス！', bg: 'campus.png', hue: 200,stageNames: { boss: '東方Project-1'} , stageLevels: { boss: '上級' }},
suguha: {name: 'ステラソラコラボ4', desc: 'コラボキャラがドロップするチャンス！', bg: 'dungeon20.png', hue: 200,stageNames: { boss: 'VS.スグハ'} , stageLevels: { boss: '地獄級' }},
under: { both: true, name: 'アンダーテールコラボ', desc: 'コラボキャラがドロップするチャンス！', bg: 'under.png', hue: 200,stageNames: { boss: 'アンダーテールコラボ'} , stageLevels: { boss: '???級' }},
monhan: { both: true, name: 'モンスターハンター', desc: 'コラボキャラがドロップするチャンス！', bg: 'stadium.png', hue: 200,stageNames: { 1: 'VS.ディノバルド',2: 'VS.ジンオウガ',3: 'VS.バルファルク',4: 'VS.ゴア・マガラ',5: 'VS.ブラキディオス,',boss: 'Vs.ブラキディオス+'} , stageLevels: { 1: '上級', 2: '上級',3: '上級',4: '超級',5: '超級',boss: '地獄級'}},
BLLU: { both: true, name: 'ブルーアーカイブコラボ', desc: 'ガチャコインがドロップするチャンス！', bg: 'stadium3.png', hue: 200,stageNames: { 1: 'ステージ1',2: 'ステージ2',boss: 'ステージ3'} , stageLevels: { 1: '上級', 2: '超級',boss: '超地獄級'}},

tosi: {both: true,name: '都市伝説MPL', desc: '都市伝説のMPLが登場！', bg: 'dungeon21.png', hue: 200,stageNames: { 1: '詠の哥', 2: '鸙の絲',3: '黯ノ夢'} , stageLevels: { 1: '固定チーム',2: '固定チーム', 3: '固定チーム'}},

  // ── 蓮ノ空コラボ（ホーム「イベント」の「蓮ノ空コラボ」ボタンから js/hasunosora.js の画面で遊ぶ。一覧には出さない = hidden） ──
  //   ダンジョンのキーは hasu-1 / hasu-2 / hasu-boss（ダンジョン設定ツールで作る）
  hasu: { hidden: true, name: '蓮ノ空コラボ', desc: '蓮ノ空女学院スクールアイドルクラブ', bg: 'hasu.png', hue: 330, stageNames: { 1: '蓮ノ空コラボ-1', 2: '蓮ノ空コラボ-2', boss: '蓮ノ空コラボ-BOSS' } },



  // ── マルチプレイダンジョン（ホーム右上「マルチ」ボタンの一覧に出る。イベント一覧には出さない = hidden） ──
  //   ダンジョンのキーは「multi-番号」。中身は js/data/dungeons.js の「multi-番号」（ダンジョン設定ツールでメイン・イベントと同じように編集・保存できる）
  multi: { name: 'マルチダンジョン', bannerName: 'マルチ\nダンジョン', desc: '協力プレイ', bg: 'dungeon1.png', hue: 175, hidden: true, stageNames: { 1: 'VSケンタロス', 2: 'VSカイリュー', 3: 'VSメタモン', 4: 'VSサンダー', 5: 'VSニドキング', 6: 'VSカビゴン', 7: 'VSフリーザー', 8: 'VSファイヤー' }, stageLevels: { 1: '初級', 2: '初級', 3: '初級', 4: '初級', 5: '中級', 6: '中級', 7: '上級', 8: '上級' }},

  // ── 日替わりダンジョン（月〜日の7つ。今日の曜日のものだけが、イベント一覧の「日替わりダンジョン」から遊べる） ──
  //   ダンジョンのキーは「イベントID-番号」。  例  daily_mon-1（月曜のステージ1） / daily_mon-boss
  //   bg = その曜日のバナー画像（ゲームのフォルダ直下に置く。無いときは hue の色のグラデーション）
  //   ステージを増やしたいときは、ダンジョン設定ツールで daily_mon-2 などを作るだけ（番号の順に並びます）
  daily_mon: { name: '月曜ダンジョン',   desc: '月曜日のダンジョン', bg: 'dungeon5.png', hue: 265, hidden: true, weekday: 1, entryItem: 'youbi', entryCost: 1, stageNames: { 1: '月の森-1',2: '月の森-2' } , stageLevels: { 1: '中級', 2: '上級' }},
  daily_tue: { name: '火曜ダンジョン',   desc: '火曜日のダンジョン', bg: 'dungeon13.png', hue: 8,   hidden: true, weekday: 2, entryItem: 'youbi', entryCost: 1, stageNames: { 1: '火の火山-1',2: '火の火山-2' } , stageLevels: { 1: '中級', 2: '上級' }},
  daily_wed: { name: '水曜ダンジョン',   desc: '水曜日のダンジョン', bg: 'dungeon9.png', hue: 210, hidden: true, weekday: 3, entryItem: 'youbi', entryCost: 1, stageNames: { 1: '水の洞窟-1',2: '水の洞窟-2' } , stageLevels: { 1: '中級', 2: '上級' }},
  daily_thu: { name: '木曜ダンジョン',     desc: '木曜日のダンジョン', bg: 'dungeon2.png', hue: 130, hidden: true, weekday: 4, entryItem: 'youbi', entryCost: 1, stageNames: { 1: '木の密林-1',2: '木の密林-2' } , stageLevels: { 1: '中級', 2: '上級' }},
  daily_fri: { name: '金曜ダンジョン',   desc: '金曜日のダンジョン', bg: 'dungeon6.png', hue: 45,  hidden: true, weekday: 5, entryItem: 'youbi', entryCost: 1, stageNames: { 1: '金の砂漠-1',2: '金の砂漠-2' } , stageLevels: { 1: '中級', 2: '上級' }},
  daily_sat: { name: 'エナスポットの森',   desc: '土曜日のダンジョン', bg: 'daily_sun.png', hue: 25,  hidden: true, weekday: 6, entryItem: 'youbi', entryCost: 1, stageNames: { 1: 'エナがいっぱい！', 2: 'エナがいっぱい！' }, stageLevels: { 1: '初級', 2: '中級' } },
  daily_sun: { name: 'エナスポットの森',     desc: '日曜日のダンジョン', bg: 'daily_sun.png', hue: 52,  hidden: true, weekday: 0, entryItem: 'youbi', entryCost: 1, stageNames: { 1: 'エナがいっぱい！', 2: 'エナがいっぱい！' }, stageLevels: { 1: '中級', 2: '上級' } },
};

// ★マルチ限定にする方法★
//   EVENT_AREA_DATA のイベントに  multiOnly: true  と書くだけ。
//     ・イベント一覧には出ない（hidden 扱い）／ホームの「マルチ」一覧に出る／入ると自動マッチング（協力プレイ）になる
//     ・ふつうのイベントに戻したいときは  multiOnly: true  を消す（または false）
//     ・出現条件を付けたいときは、上の MULTI_UNLOCK_DATA に  イベントID: { ステージ: 'クリアするステージ' }  を足す
//       例）MULTI_UNLOCK_DATA の中に   kourin: { boss: '13-boss' }
// ★イベントとマルチ「両方」に出す方法（ステージ共通）★
//   EVENT_AREA_DATA のイベントに  both: true  と書くだけ。
//     ・ホームの「イベント」一覧 と 「マルチ」一覧 の両方に同じイベントが出る
//     ・「イベント」から入る → ふつうのイベント（1人で挑戦）／「マルチ」から入る → 自動マッチング（協力プレイ）
//     ・ステージの中身（dungeons.js の「イベントID-番号」）・ステージ名・クリア状況は共通
//     ・マルチ一覧への出現条件を付けたいときは、MULTI_UNLOCK_DATA に  イベントID: { ステージ: 'クリアするステージ' }  を足す
//       （条件はマルチ一覧にだけ効く。イベント一覧の出方は変わらない）
//     ・戻したいときは  both: true  を消す
Object.keys(EVENT_AREA_DATA).forEach(function (id) {
  var ev = EVENT_AREA_DATA[id];
  if (ev && ev.both && !ev.multiOnly) {
    if (MULTI_AREA_IDS.indexOf(id) < 0) MULTI_AREA_IDS.push(id);   // マルチ一覧にも出す（イベント一覧からは消さない）
    if (MULTI_BOTH_IDS.indexOf(id) < 0) MULTI_BOTH_IDS.push(id);
    return;
  }
  if (!ev || !ev.multiOnly) return;
  ev.hidden = true;                                   // イベント一覧には出さない
  if (MULTI_AREA_IDS.indexOf(id) < 0) MULTI_AREA_IDS.push(id);   // マルチ一覧に出す
});

// ============================================================
// ★ 日替わりダンジョン ★
//   イベント一覧の一番上に「日替わりダンジョン」が出て、今日の曜日のダンジョンだけに挑戦できる。
//   ・バナー画像・ダンジョンの中身は、曜日ごとに変わる（日付が変わる 0:00 で切り替わる）
//   ・挑戦するたびに、item（ようびのおふだ）を cost 枚つかう（足りないと入れない）
//   ・今いくつ持っているかは、日替わりダンジョンのカードに表示される
//
//   days: 曜日（0=日 1=月 2=火 3=水 4=木 5=金 6=土）→ 上の EVENT_AREA_DATA のイベントID
//   ★ ダンジョンの中身は、ダンジョン設定ツールで「daily_mon-1」のように作って dungeons.js を差し替える
//   ★ 動作テスト: URL の末尾に ?dow=3 を付けて開くと、水曜日として動く（0〜6）。外すと今日の曜日に戻る
// ============================================================
const DAILY_DUNGEON = {
  name: '日替わりダンジョン',
  item: 'youbi',     // 挑戦に使うアイテム（ようびのおふだ）。各曜日の entryItem が優先される
  cost: 1,
  days: { 0: 'daily_sun', 1: 'daily_mon', 2: 'daily_tue', 3: 'daily_wed', 4: 'daily_thu', 5: 'daily_fri', 6: 'daily_sat' }
};
