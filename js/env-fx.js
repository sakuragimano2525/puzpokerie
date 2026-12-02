// ============================================================
// 天候・環境エフェクト（高グラフィックス版）   js/env-fx.js
//   ★ game.js の後に読み込む（currentDungeonKey / currentBattleIndex / DUNGEON_DATA を見るため）
//
//   ■ 使いかた
//     ダンジョン設定ツールの「天候・環境エフェクト」で選ぶだけ。
//       ・ダンジョン全体：DUNGEON_DATA["1-1"].env = 'volcano'
//       ・この階だけ変える：battles[2].env = 'cave'   （階ごとの設定がダンジョン全体より優先）
//     env を書かなければ今までどおり何も出ません。
//
//   ■ 環境のキー（46種類）
//     【基本の16種類】
//     volcano 火山 / snowfield 雪原 / forest 森 / autumn 秋の森 / grassland 草原 / desert 砂漠
//     wasteland 荒地 / swamp 沼地 / tower 塔 / cave 洞窟 / icecave 冷たい洞窟 / powerplant 発電所
//     beach ビーチ / mountain 山道 / crystal 水晶の洞窟 / arena 闘技場
//     【2026-12-02 追加の30種類】
//     天候・空   : rain 雨 / storm 嵐 / fog 濃霧 / blizzard 吹雪 / hail ひょう / sunset 夕暮れ / aurora オーロラ / nightsky 星月夜 / meteor 流星群
//     自然       : sakura 桜吹雪 / bamboo 竹林 / jungle 密林 / waterfall 滝つぼ / underwater 水中 / deepsea 深海 / ashfall 降灰
//     場所・戦場 : ruins 遺跡 / graveyard 墓地 / abyss 魔界 / sanctuary 聖域 / factory 工場 / battlefield 戦場 / skyrealm 雲海 / space 宇宙
//     白黒ノイズ・デジタル : static 砂嵐 / filmgrain 古いフィルム / monofog 白黒の霧 / glitch グリッチ / crt ブラウン管 / cyber サイバー空間
//       ※追加ぶんは、鳥・コウモリが横切る演出と、きらめき(star)の多用はしていません。
//       ※白黒ノイズ系(static/filmgrain/monofog/crt)は、敵の絵が見えなくならない濃さにしてあります（濃さは各環境の over の a で調整）
//
//   ■ 表示する場所（2026-11-19 変更）
//     ・敵モンスターが表示される中央のエリア（#dungeon）の中だけに描く。盤面・パーティー・ステータスバーには出ない
//     ・背景の色づけ（赤み・周辺の暗がり・地面の光・炎の明かり・虹色の光・稲妻/電気のフラッシュ）はやめた
//       （CFG.tint = true で昔の色づけが戻る）
//     ・粒・霧・光の筋・稲妻はすべて控えめ（CFG.countMul / alphaMul / mistMul / raysMul / boltMul で調整できる）
//
//   ■ 見た目の工夫（hasu-petals.js と同じ考え方）
//     ・粒の絵は最初に1回だけ作って使いまわす（葉・雪の結晶・蝶・水晶・火の粉・泡 など、すべてCanvasで描画）
//     ・奥の粒は小さく・ゆっくり・うすく、手前は大きく・速く（奥行き）
//     ・風（ときどき強くなる）／雲・霧・光の筋／地面の光／周辺の暗がり／ゆれる炎の明かり
//     ・稲妻・電気のアーク・波打ち際の泡・熱のゆらぎ・水滴の波紋・水晶のきらめき など環境ごとの専用演出
//     ・盤面の上では粒をうすくして、ドロップの色が見えにくくならないようにしている（CFG.boardDim）
//     ・敵の足もと（#enemy-area の下端）を「地面」として、霧・火の粉・波などをそこに合わせる
//
//   ■ 追加ぶんで増えた専用演出（環境の under=粒の下 / over=粒の上 に並べる）
//     noise 白黒ノイズ(砂嵐・粒) / film 古いフィルム(粒・縦傷・ほこり) / glitch グリッチ / crt ブラウン管(走査線・流れる帯)
//     code コード雨 / aurora オーロラ / caustics 水の光の網 / blasts 遠くの爆発
//     雨・ひょう・滝は地面に着くと波紋を出し、ひょうははねる。遺跡・戦場は砂ぼこり(rt.puff)が立つ
//
//   ■ 軽さの工夫
//     ・canvas は1枚。解像度は最大1.5倍まで。120Hz の画面でも描くのは最大60コマ/秒
//     ・ぼかし(blur)は使わない（光はあらかじめ作った「ぼんやり光る絵」を足し合わせている）
//     ・動きがカクつく端末では粒の数を自動で減らし、快調なら少しずつ戻す
//     ・バトル画面が出ていないとき／タブが裏のときは完全に止まる
//     ・設定画面の「天候エフェクト」で 切／軽量／標準／高 を切り替えられる（端末ごとに保存）
//
//   ■ コンソールで確認したいとき
//     EnvFx.force('volcano')   … どのダンジョンでもその環境を出す（バトル画面が出ているとき）
//     EnvFx.force(null)        … もとの自動判定に戻す
//     EnvFx.setLevel(3)        … 0=切 1=軽量 2=標準 3=高
//     EnvFx.stats()            … いまの粒数・1コマの計算時間などを見る
// ============================================================
(function () {
  'use strict';

  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const rnd = (a, b) => a + (b - a) * Math.random();
  const pick = a => a[(Math.random() * a.length) | 0];
  const RV = v => (Array.isArray(v) ? rnd(v[0], v[1]) : (v === undefined ? 0 : v));

  const CFG = {
    opacity: 1,        // 全体の濃さ（1 が標準）
    boardDim: 0.55,    // 盤面の上にある粒の濃さ（いまは敵エリアだけに描くので使われない）
    countMul: 0.7,     // 粒の数の倍率（全環境まとめて増減したいときに）          ※控えめ版：1.25 → 0.7
    sizeMul: 1,        // 粒の大きさの倍率                                        ※控えめ版：1.15 → 1
    alphaMul: 0.65,    // 粒の濃さの倍率                                          ※控えめ版：1.2 → 0.65
    mistMul: 0.45,     // 霧・雲・煙だけの濃さの倍率（広い範囲が色づいて見えるのを抑える）
    raysMul: 0.5,      // 光の筋の濃さの倍率
    boltMul: 0.6,      // 稲妻・電気の線の濃さの倍率
    birds: true,       // false にすると、ビーチ・洞窟・山道の「鳥／コウモリが横切る」演出だけを消す（ふだんは true＝今までどおり）
    tint: false,       // true にすると、昔の「背景の色づけ（赤み・周辺の暗がり・地面の光・炎の明かり・稲妻のフラッシュ）」が復活する
    z: 3,              // 重なり順（hasu-petals と同じ。スキル表示・ステータスバー・ドラッグ中のオーブの下）
    maxDpr: 1.5,       // 解像度の上限
    lsKey: 'pdlike_envfx_level',
  };
  const DENS = [0, 0.55, 1, 1.45];   // 切／軽量／標準／高 のときの粒の量
  function getLevel() {
    try { const n = parseInt(localStorage.getItem(CFG.lsKey), 10); if (!isNaN(n)) return clamp(n, 0, 3); } catch (e) {}
    return 2;
  }

  // ════════════════════════════════════════════════════════
  //  粒の絵（最初に1回だけ作って使いまわす）
  // ════════════════════════════════════════════════════════
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const rgba = (c, a) => 'rgba(' + c + ',' + a + ')';
  function mk(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; }
  function radial(g, cx, cy, r, stops) { const gr = g.createRadialGradient(cx, cy, 0, cx, cy, r); for (const s of stops) gr.addColorStop(s[0], s[1]); return gr; }
  function hsl(h) { const s = 0.85, l = 0.62, k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return Math.round(255 * f(0)) + ',' + Math.round(255 * f(8)) + ',' + Math.round(255 * f(4)); }

  const SP = {
    // ぼんやり光る玉（足し合わせ用）
    glow: ([c]) => mk(64, 64, g => { g.fillStyle = radial(g, 32, 32, 32, [[0, rgba(c, 1)], [.3, rgba(c, .5)], [1, rgba(c, 0)]]); g.fillRect(0, 0, 64, 64); }),
    // 芯が白く光る玉（火の粉・蛍・火花）
    core: ([c]) => mk(64, 64, g => { g.fillStyle = radial(g, 32, 32, 32, [[0, 'rgba(255,255,255,1)'], [.14, rgba(c, 1)], [.42, rgba(c, .38)], [1, rgba(c, 0)]]); g.fillRect(0, 0, 64, 64); }),
    // ふわっとした小さな玉（雪・花粉・砂・ほこり）
    soft: ([c]) => mk(32, 32, g => { g.fillStyle = radial(g, 16, 16, 16, [[0, rgba(c, 1)], [.5, rgba(c, .75)], [1, rgba(c, 0)]]); g.fillRect(0, 0, 32, 32); }),
    // 霧・雲・煙（いくつかの玉を重ねて、もくもくした形にする）
    fog: ([c]) => mk(128, 128, g => { const r = rng(7); for (let i = 0; i < 7; i++) { const x = 64 + (r() - .5) * 46, y = 64 + (r() - .5) * 30, rad = 24 + r() * 26; g.fillStyle = radial(g, x, y, rad, [[0, rgba(c, .5)], [.6, rgba(c, .22)], [1, rgba(c, 0)]]); g.fillRect(0, 0, 128, 128); } }),
    // 風のすじ（横長）
    streak: ([c]) => mk(128, 12, g => {
      const gr = g.createLinearGradient(0, 0, 128, 0); gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(.4, rgba(c, .8)); gr.addColorStop(.72, rgba(c, 1)); gr.addColorStop(1, rgba(c, 0));
      g.fillStyle = gr; g.fillRect(0, 0, 128, 12); g.globalCompositeOperation = 'destination-in';
      const v = g.createLinearGradient(0, 0, 0, 12); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(.5, '#000'); v.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = v; g.fillRect(0, 0, 128, 12);
    }),
    // 4方向にのびるきらめき
    star: ([c]) => mk(64, 64, g => {
      g.fillStyle = radial(g, 32, 32, 14, [[0, 'rgba(255,255,255,.95)'], [.4, rgba(c, .55)], [1, rgba(c, 0)]]); g.fillRect(0, 0, 64, 64);
      g.fillStyle = rgba(c, .95); g.beginPath(); g.moveTo(32, 1); g.quadraticCurveTo(34, 30, 63, 32); g.quadraticCurveTo(34, 34, 32, 63); g.quadraticCurveTo(30, 34, 1, 32); g.quadraticCurveTo(30, 30, 32, 1); g.fill();
      g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(32, 32, 3, 0, TAU); g.fill();
    }),
    // 雪の結晶
    flake: ([c]) => mk(64, 64, g => {
      g.translate(32, 32); g.strokeStyle = rgba(c, .95); g.lineCap = 'round'; g.shadowColor = rgba(c, .9); g.shadowBlur = 3;
      for (let i = 0; i < 6; i++) {
        g.save(); g.rotate(i * TAU / 6); g.lineWidth = 2.4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -27); g.stroke(); g.lineWidth = 1.7;
        for (const [y, l] of [[-12, 8], [-19, 6]]) { g.beginPath(); g.moveTo(0, y); g.lineTo(-l * .7, y - l * .7); g.moveTo(0, y); g.lineTo(l * .7, y - l * .7); g.stroke(); }
        g.restore();
      }
      g.fillStyle = rgba(c, 1); g.beginPath(); g.arc(0, 0, 3.2, 0, TAU); g.fill();
    }),
    // 葉っぱ（主脈・側脈・ほんのりツヤ）
    leaf: ([c1, c2]) => mk(48, 64, g => {
      const path = () => { g.beginPath(); g.moveTo(24, 62); g.bezierCurveTo(2, 50, 2, 16, 24, 2); g.bezierCurveTo(46, 16, 46, 50, 24, 62); g.closePath(); };
      const gr = g.createLinearGradient(0, 2, 0, 62); gr.addColorStop(0, rgba(c1, 1)); gr.addColorStop(1, rgba(c2, 1));
      path(); g.fillStyle = gr; g.fill();
      g.save(); path(); g.clip();
      const hl = g.createLinearGradient(0, 0, 48, 0); hl.addColorStop(0, 'rgba(255,255,255,.28)'); hl.addColorStop(.5, 'rgba(255,255,255,0)'); hl.addColorStop(1, 'rgba(0,0,0,.22)'); g.fillStyle = hl; g.fillRect(0, 0, 48, 64);
      g.restore();
      g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(24, 63); g.lineTo(24, 8); g.stroke();
      g.lineWidth = 1; g.strokeStyle = 'rgba(0,0,0,.16)';
      for (let k = 0; k < 4; k++) { const y = 52 - k * 11; g.beginPath(); g.moveTo(24, y + 4); g.lineTo(11 + k * 2, y - 6); g.moveTo(24, y + 4); g.lineTo(37 - k * 2, y - 6); g.stroke(); }
      path(); g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1; g.stroke();
    }),
    // 草の葉（細長い）
    blade: ([c1, c2]) => mk(24, 64, g => {
      g.beginPath(); g.moveTo(12, 63); g.bezierCurveTo(1, 44, 3, 18, 12, 1); g.bezierCurveTo(21, 18, 23, 44, 12, 63); g.closePath();
      const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, rgba(c1, 1)); gr.addColorStop(1, rgba(c2, 1)); g.fillStyle = gr; g.fill();
      g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1; g.beginPath(); g.moveTo(12, 62); g.lineTo(12, 6); g.stroke();
    }),
    // もみじ
    maple: ([c1, c2]) => mk(64, 64, g => {
      g.translate(32, 35);
      g.beginPath();
      for (let i = 0; i <= 120; i++) { const th = i / 120 * TAU, lob = Math.pow(Math.abs(Math.cos(2.5 * th)), .7), r = (.34 + .66 * lob) * 27 * (1 + .07 * Math.sin(th * 15)); const x = Math.sin(th) * r, y = -Math.cos(th) * r * ((th > Math.PI * .5 && th < Math.PI * 1.5) ? .85 : 1); i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.closePath(); g.fillStyle = radial(g, 0, -4, 28, [[0, rgba(c1, 1)], [1, rgba(c2, 1)]]); g.fill();
      g.strokeStyle = 'rgba(60,10,0,.35)'; g.lineWidth = 1.2;
      for (let i = 0; i < 5; i++) { const th = i * TAU / 5; g.beginPath(); g.moveTo(0, 2); g.lineTo(Math.sin(th) * 22, -Math.cos(th) * 22); g.stroke(); }
      g.lineWidth = 2; g.beginPath(); g.moveTo(0, 2); g.lineTo(0, 30); g.stroke();
    }),
    // いちょう
    ginkgo: ([c1, c2]) => mk(64, 64, g => {
      const path = () => { g.beginPath(); g.moveTo(32, 60); g.bezierCurveTo(24, 48, 4, 36, 3, 20); g.quadraticCurveTo(14, 6, 28, 10); g.lineTo(32, 19); g.lineTo(36, 10); g.quadraticCurveTo(50, 6, 61, 20); g.bezierCurveTo(60, 36, 40, 48, 32, 60); g.closePath(); };
      path(); g.fillStyle = radial(g, 32, 50, 46, [[0, rgba(c2, 1)], [1, rgba(c1, 1)]]); g.fill();
      g.save(); path(); g.clip(); g.strokeStyle = 'rgba(120,70,0,.28)'; g.lineWidth = 1;
      for (let i = 0; i < 11; i++) { const a = -Math.PI * .95 + i / 10 * Math.PI * .9; g.beginPath(); g.moveTo(32, 58); g.lineTo(32 + Math.cos(a) * 44, 58 + Math.sin(a) * 44); g.stroke(); }
      g.restore();
    }),
    // 灰・砂利のかけら
    ash: ([c, s]) => mk(32, 32, g => {
      const r = rng(+s || 1); g.translate(16, 16); g.beginPath();
      for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, rr = 6 + r() * 9; i ? g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      g.closePath(); g.fillStyle = radial(g, -3, -3, 16, [[0, rgba(c, .95)], [1, rgba(c, .6)]]); g.fill(); g.strokeStyle = 'rgba(255,255,255,.12)'; g.stroke();
    }),
    pebble: ([c]) => mk(24, 24, g => {
      const r = rng(5); g.translate(12, 12); g.beginPath();
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, rr = 7 + r() * 4; i ? g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      g.closePath(); g.fillStyle = radial(g, -3, -3, 12, [[0, rgba(c, 1)], [1, rgba(c, .7)]]); g.fill(); g.strokeStyle = 'rgba(0,0,0,.3)'; g.stroke();
    }),
    // たんぽぽの綿毛
    fluff: () => mk(64, 64, g => {
      g.translate(32, 40); g.lineCap = 'round'; g.lineWidth = 1;
      for (let i = 0; i < 17; i++) {
        const a = -Math.PI + i / 16 * Math.PI, L = 21 + (i % 2) * 3, x = Math.cos(a) * L, y = Math.sin(a) * L;
        g.strokeStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(x, y); g.stroke();
        g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(x, y, 1.6, 0, TAU); g.fill();
      }
      g.strokeStyle = 'rgba(170,150,100,.95)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 18); g.stroke();
      g.fillStyle = 'rgba(120,90,50,1)'; g.beginPath(); g.ellipse(0, 20, 2, 3.5, 0, 0, TAU); g.fill();
    }),
    // 蝶（左右の羽をまとめて描いて、羽ばたきは横幅の伸び縮みで見せる）
    butterfly: ([c1, c2]) => mk(64, 48, g => {
      g.translate(32, 24);
      for (const sgn of [-1, 1]) {
        g.save(); g.scale(sgn, 1);
        g.beginPath(); g.moveTo(1, -2); g.bezierCurveTo(8, -26, 30, -24, 29, -8); g.bezierCurveTo(28, 0, 14, 4, 1, 1); g.closePath();
        g.fillStyle = radial(g, 8, -4, 26, [[0, rgba(c2, 1)], [.6, rgba(c1, 1)], [1, rgba(c1, .9)]]); g.fill(); g.strokeStyle = 'rgba(30,20,20,.7)'; g.lineWidth = 1.4; g.stroke();
        g.beginPath(); g.moveTo(1, 1); g.bezierCurveTo(16, 2, 24, 8, 20, 18); g.bezierCurveTo(14, 24, 3, 14, 1, 4); g.closePath(); g.fillStyle = rgba(c1, .95); g.fill(); g.stroke();
        g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(19, -10, 2.4, 0, TAU); g.fill();
        g.restore();
      }
      g.strokeStyle = 'rgba(40,25,20,.95)'; g.lineWidth = 2.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -8); g.lineTo(0, 12); g.stroke();
      g.lineWidth = 1; g.beginPath(); g.moveTo(0, -8); g.quadraticCurveTo(-3, -14, -6, -15); g.moveTo(0, -8); g.quadraticCurveTo(3, -14, 6, -15); g.stroke();
    }),
    // 泡
    bubble: () => mk(48, 48, g => {
      g.fillStyle = radial(g, 24, 24, 21, [[0, 'rgba(200,235,255,0)'], [.75, 'rgba(200,235,255,.12)'], [1, 'rgba(220,245,255,.5)']]); g.beginPath(); g.arc(24, 24, 21, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(235,250,255,.85)'; g.lineWidth = 1.6; g.beginPath(); g.arc(24, 24, 20, 0, TAU); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 2.4; g.beginPath(); g.arc(24, 24, 14, Math.PI * 1.1, Math.PI * 1.45); g.stroke();
    }),
    // 水滴
    drop: ([c]) => mk(24, 40, g => {
      g.beginPath(); g.moveTo(12, 1); g.bezierCurveTo(14, 12, 22, 20, 22, 28); g.arc(12, 28, 10, 0, Math.PI, false); g.bezierCurveTo(2, 20, 10, 12, 12, 1); g.closePath();
      const gr = g.createLinearGradient(0, 0, 0, 40); gr.addColorStop(0, rgba(c, .5)); gr.addColorStop(1, rgba(c, 1)); g.fillStyle = gr; g.fill();
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1; g.stroke(); g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.ellipse(8, 28, 2, 4, .3, 0, TAU); g.fill();
    }),
    // 水晶のかけら（面ごとに明るさを変えて立体に見せる）
    shard: ([c]) => mk(40, 64, g => {
      const P = [[20, 1], [35, 16], [31, 50], [20, 63], [9, 50], [5, 16]];
      const poly = (idx, fill) => { g.beginPath(); idx.forEach((i, n) => n ? g.lineTo(P[i][0], P[i][1]) : g.moveTo(P[i][0], P[i][1])); g.closePath(); g.fillStyle = fill; g.fill(); };
      g.fillStyle = radial(g, 20, 32, 30, [[0, rgba(c, .5)], [1, rgba(c, 0)]]); g.fillRect(0, 0, 40, 64);
      poly([0, 5, 4, 3], rgba(c, .8)); poly([0, 1, 2, 3], rgba(c, .95)); poly([0, 3, 2], 'rgba(0,0,0,.22)'); poly([0, 1, 5], 'rgba(255,255,255,.38)'); poly([5, 4, 3], 'rgba(255,255,255,.12)');
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.2; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = .8; g.beginPath(); g.moveTo(20, 1); g.lineTo(20, 63); g.moveTo(5, 16); g.lineTo(35, 16); g.stroke();
    }),
    // 鳥・コウモリのシルエット
    bird: ([c]) => mk(64, 32, g => {
      g.fillStyle = rgba(c, .92); g.beginPath(); g.moveTo(32, 20); g.bezierCurveTo(26, 6, 12, 2, 1, 9); g.bezierCurveTo(14, 8, 24, 14, 30, 26); g.lineTo(34, 26); g.bezierCurveTo(40, 14, 50, 8, 63, 9); g.bezierCurveTo(52, 2, 38, 6, 32, 20); g.closePath(); g.fill();
      g.beginPath(); g.ellipse(32, 21, 3, 5, 0, 0, TAU); g.fill();
    }),
    // 転がる枯れ草
    weed: () => mk(64, 64, g => {
      const r = rng(11); g.translate(32, 32); g.lineCap = 'round';
      for (let i = 0; i < 30; i++) {
        const a = r() * TAU, b = a + (r() - .5) * 3.2, r1 = 8 + r() * 22, r2 = 8 + r() * 22;
        g.strokeStyle = 'rgba(' + (120 + (r() * 50 | 0)) + ',' + (88 + (r() * 30 | 0)) + ',50,' + (.55 + r() * .4) + ')'; g.lineWidth = .9 + r() * 1.2;
        g.beginPath(); g.moveTo(Math.cos(a) * r1, Math.sin(a) * r1); g.quadraticCurveTo(0, 0, Math.cos(b) * r2, Math.sin(b) * r2); g.stroke();
      }
    }),
    // 光の筋（縦長・上が強く下へ消える・横はふちが消える）
    shaft: ([c]) => mk(64, 256, g => {
      const v = g.createLinearGradient(0, 0, 0, 256); v.addColorStop(0, rgba(c, 1)); v.addColorStop(.45, rgba(c, .45)); v.addColorStop(1, rgba(c, 0)); g.fillStyle = v; g.fillRect(0, 0, 64, 256);
      g.globalCompositeOperation = 'destination-in';
      const h = g.createLinearGradient(0, 0, 64, 0); h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(.3, '#000'); h.addColorStop(.7, '#000'); h.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = h; g.fillRect(0, 0, 64, 256);
    }),
    // 波打ち際の泡（左右がつながる帯）
    foam: () => mk(512, 56, g => {
      const top = x => 14 + Math.sin(x / 512 * TAU * 4) * 5 + Math.sin(x / 512 * TAU * 9 + 1) * 2.5;
      const gr = g.createLinearGradient(0, 6, 0, 56); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.25, 'rgba(238,252,255,.6)'); gr.addColorStop(1, 'rgba(190,236,250,0)');
      g.fillStyle = gr; g.beginPath(); g.moveTo(0, 56); for (let x = 0; x <= 512; x += 4) g.lineTo(x, top(x)); g.lineTo(512, 56); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2; g.beginPath(); for (let x = 0; x <= 512; x += 4) { const y = top(x); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
      const r = rng(3); g.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(r() * 512, 18 + r() * 28, .8 + r() * 2.2, 0, TAU); g.fill(); }
    }),

    // ─── 2026-12-02 追加ぶん ───────────────────────────────
    // 雨すじ（細い線。進む向き＝右端がいちばん明るい。align:true で落ちる向きに合わせる）
    rain: ([c]) => mk(96, 6, g => {
      const gr = g.createLinearGradient(0, 0, 96, 0); gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(.55, rgba(c, .4)); gr.addColorStop(1, rgba(c, 1));
      g.fillStyle = gr; g.fillRect(0, 2, 96, 2); g.globalAlpha = .32; g.fillRect(0, 1, 96, 1); g.fillRect(0, 4, 96, 1);
    }),
    // ひょう（つぶ）
    hail: ([c]) => mk(24, 24, g => {
      g.fillStyle = radial(g, 9, 8, 13, [[0, 'rgba(255,255,255,1)'], [.55, rgba(c, 1)], [1, rgba(c, .78)]]); g.beginPath(); g.arc(12, 12, 9.5, 0, TAU); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.ellipse(8.5, 8, 2.4, 1.5, -.6, 0, TAU); g.fill();
    }),
    // 桜の花びら（先がちょっと割れている）
    petal: ([c1, c2]) => mk(40, 48, g => {
      const path = () => { g.beginPath(); g.moveTo(20, 46); g.bezierCurveTo(5, 38, -1, 17, 8, 5); g.quadraticCurveTo(14, 1, 20, 10); g.quadraticCurveTo(26, 1, 32, 5); g.bezierCurveTo(41, 17, 35, 38, 20, 46); g.closePath(); };
      const gr = g.createLinearGradient(0, 4, 0, 46); gr.addColorStop(0, rgba(c1, 1)); gr.addColorStop(1, rgba(c2, 1));
      path(); g.fillStyle = gr; g.fill();
      g.save(); path(); g.clip();
      g.strokeStyle = rgba(c2, .45); g.lineWidth = 1; g.beginPath(); g.moveTo(20, 44); g.quadraticCurveTo(19, 30, 20, 14); g.moveTo(20, 40); g.quadraticCurveTo(13, 30, 10, 16); g.moveTo(20, 40); g.quadraticCurveTo(27, 30, 30, 16); g.stroke();
      const hl = g.createLinearGradient(0, 0, 40, 0); hl.addColorStop(0, 'rgba(255,255,255,.32)'); hl.addColorStop(.6, 'rgba(255,255,255,0)'); g.fillStyle = hl; g.fillRect(0, 0, 40, 48);
      g.restore();
    }),
    // 白い羽根（軸と細かい羽枝）
    feather: ([c]) => mk(36, 72, g => {
      const vane = () => { g.beginPath(); g.moveTo(18, 70); g.bezierCurveTo(-4, 52, 0, 18, 22, 2); g.bezierCurveTo(36, 16, 34, 50, 18, 70); g.closePath(); };
      const gr = g.createLinearGradient(0, 0, 36, 0); gr.addColorStop(0, 'rgba(255,255,255,.98)'); gr.addColorStop(.5, 'rgba(255,255,255,1)'); gr.addColorStop(1, rgba(c, .95));
      vane(); g.fillStyle = gr; g.fill();
      g.save(); vane(); g.clip(); g.strokeStyle = rgba(c, .5); g.lineWidth = .8;
      for (let i = 0; i < 16; i++) { const y = 8 + i * 3.8; g.beginPath(); g.moveTo(19, y); g.lineTo(-2, y + 7); g.moveTo(19, y); g.lineTo(38, y + 7); g.stroke(); }
      g.restore();
      g.strokeStyle = rgba(c, .9); g.lineWidth = 1.4; g.lineCap = 'round'; g.beginPath(); g.moveTo(18, 71); g.quadraticCurveTo(14, 36, 22, 3); g.stroke();
    }),
    // 笹の葉（細くて先がとがる）
    bleaf: ([c1, c2]) => mk(20, 64, g => {
      const path = () => { g.beginPath(); g.moveTo(9, 63); g.bezierCurveTo(1, 48, 0, 20, 12, 1); g.bezierCurveTo(19, 20, 18, 48, 9, 63); g.closePath(); };
      const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, rgba(c1, 1)); gr.addColorStop(1, rgba(c2, 1));
      path(); g.fillStyle = gr; g.fill();
      g.save(); path(); g.clip(); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, 0, 9, 64); g.restore();
      g.strokeStyle = 'rgba(255,255,230,.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(9, 62); g.quadraticCurveTo(8, 30, 12, 4); g.stroke();
    }),
    // 人魂（頭が明るく、しっぽが下へ消える）
    wisp: ([c]) => mk(48, 72, g => {
      const t = g.createLinearGradient(0, 22, 0, 72); t.addColorStop(0, rgba(c, .7)); t.addColorStop(1, rgba(c, 0));
      g.fillStyle = t; g.beginPath(); g.moveTo(14, 24); g.quadraticCurveTo(20, 50, 24, 71); g.quadraticCurveTo(30, 48, 34, 24); g.closePath(); g.fill();
      g.fillStyle = radial(g, 24, 20, 22, [[0, 'rgba(255,255,255,1)'], [.22, rgba(c, 1)], [.55, rgba(c, .4)], [1, rgba(c, 0)]]); g.fillRect(0, 0, 48, 48);
    }),
    // 雲（上が明るく、下がうすい影）
    cloud: ([c]) => mk(192, 96, g => {
      for (const [x, y, rad] of [[30, 58, 20], [52, 46, 26], [76, 38, 30], [102, 40, 30], [126, 46, 26], [150, 56, 22], [64, 60, 22], [96, 60, 24], [130, 60, 22], [100, 30, 22]]) {
        g.fillStyle = radial(g, x, y, rad, [[0, rgba(c, 1)], [.65, rgba(c, .75)], [1, rgba(c, 0)]]); g.fillRect(0, 0, 192, 96);
      }
      g.globalCompositeOperation = 'source-atop';
      const sh = g.createLinearGradient(0, 22, 0, 82); sh.addColorStop(0, 'rgba(255,255,255,.35)'); sh.addColorStop(.55, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(40,52,84,.42)'); g.fillStyle = sh; g.fillRect(0, 0, 192, 96);
    }),
    // 流れ星・火球（右端が頭、左へ尾が消える）
    comet: ([c]) => mk(128, 16, g => {
      const t = g.createLinearGradient(0, 0, 112, 0); t.addColorStop(0, rgba(c, 0)); t.addColorStop(.6, rgba(c, .35)); t.addColorStop(1, rgba(c, .95));
      g.fillStyle = t; g.beginPath(); g.moveTo(0, 8); g.lineTo(112, 4); g.lineTo(112, 12); g.closePath(); g.fill();
      g.fillStyle = radial(g, 112, 8, 8, [[0, 'rgba(255,255,255,1)'], [.35, rgba(c, 1)], [1, rgba(c, 0)]]); g.fillRect(96, 0, 32, 16);
    }),
    // 月（ほんのり光るかさ付き）
    moon: () => mk(96, 96, g => {
      g.fillStyle = radial(g, 48, 48, 48, [[0, 'rgba(255,248,224,.5)'], [.38, 'rgba(255,248,224,.16)'], [1, 'rgba(255,248,224,0)']]); g.fillRect(0, 0, 96, 96);
      g.fillStyle = radial(g, 42, 42, 20, [[0, 'rgba(255,252,238,1)'], [1, 'rgba(238,228,196,1)']]); g.beginPath(); g.arc(48, 48, 16, 0, TAU); g.fill();
      g.fillStyle = 'rgba(190,176,140,.35)'; for (const [x, y, r] of [[43, 44, 4], [54, 51, 3.2], [47, 56, 2.2], [53, 41, 2]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
    }),
    // オーロラのカーテン1本ぶん（下のふちが明るく、上へ消える）
    curtain: ([c]) => mk(16, 256, g => {
      const v = g.createLinearGradient(0, 0, 0, 256); v.addColorStop(0, rgba(c, 0)); v.addColorStop(.4, rgba(c, .16)); v.addColorStop(.82, rgba(c, .85)); v.addColorStop(.96, rgba(c, .5)); v.addColorStop(1, rgba(c, 0));
      g.fillStyle = v; g.fillRect(0, 0, 16, 256); g.globalCompositeOperation = 'destination-in';
      const h = g.createLinearGradient(0, 0, 16, 0); h.addColorStop(0, 'rgba(0,0,0,0)'); h.addColorStop(.5, '#000'); h.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = h; g.fillRect(0, 0, 16, 256);
    }),
    // ブラウン管の流れる帯
    band: () => mk(8, 64, g => { const v = g.createLinearGradient(0, 0, 0, 64); v.addColorStop(0, 'rgba(255,255,255,0)'); v.addColorStop(.5, 'rgba(255,255,255,1)'); v.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(0, 0, 8, 64); }),
    // デジタルの四角いかけら
    pix: ([c]) => mk(16, 16, g => { g.fillStyle = rgba(c, .9); g.fillRect(4, 4, 8, 8); g.strokeStyle = rgba(c, .5); g.lineWidth = 1; g.strokeRect(1.5, 1.5, 13, 13); }),
  };
  const SPR = {};
  function spr(key) {
    let s = SPR[key];
    if (!s) {
      const i = key.indexOf(':'), n = i < 0 ? key : key.slice(0, i), a = i < 0 ? [] : key.slice(i + 1).split('|');
      s = SPR[key] = (SP[n] || SP.soft)(a.length ? a : ['255,255,255']);
    }
    return s;
  }

  // ─── 白黒ノイズ・フィルムの粒・水の光の網目・コード雨の文字（使うときに1回だけ作る） ───
  const NZ = {};
  function noiseTiles(fam) {
    if (NZ[fam]) return NZ[fam];
    const r = rng(fam === 'tv' ? 20261202 : 1202), out = [];
    for (let n = 0; n < 5; n++) {
      out.push(mk(160, 160, (g, w, h) => {
        const im = g.createImageData(w, h), d = im.data;
        for (let y = 0; y < h; y++) {
          const row = fam === 'tv' ? .8 + .4 * r() : 1;   // 砂嵐は1行ごとに明るさを少しずらす（アナログっぽいスジ）
          for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            if (fam === 'tv') { const v = Math.min(255, (r() * 255 * row) | 0); d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
            else { const v = r() < .5 ? 0 : 255, q = r(); d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = (q * q * q * 255) | 0; }   // フィルムの粒：白黒のぶつぶつ（ほとんどはうすい）
          }
        }
        g.putImageData(im, 0, 0);
      }));
    }
    return (NZ[fam] = out);
  }
  function causticTile(ph) {
    return mk(128, 128, (g, w, h) => {
      const im = g.createImageData(w, h), d = im.data, K = TAU / w;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const X = x * K, Y = y * K;
        const a = Math.sin(X * 2 + Math.sin(Y * 3 + ph) * 1.3) + Math.sin(Y * 2 + Math.sin(X * 3 - ph * 1.3) * 1.3);
        const b = Math.sin(X * 3 + Y + Math.sin(Y * 2 + ph * .7) * 1.1) + Math.sin(Y * 3 - X + Math.sin(X * 2 - ph) * 1.1);
        const l = Math.pow(1 - Math.abs(a) * .5, 6) + Math.pow(1 - Math.abs(b) * .5, 6) * .7, i = (y * w + x) * 4;
        d[i] = 255; d[i + 1] = 255; d[i + 2] = 255; d[i + 3] = Math.min(255, (l * 255) | 0);
      }
      g.putImageData(im, 0, 0);
    });
  }
  const CT = [];
  function causticTiles() { return CT.length ? CT : (CT.push(causticTile(0), causticTile(2.1)), CT); }
  const GL = {};
  function glyphAtlas(c) {
    if (GL[c]) return GL[c];
    const chars = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789:=+*<>'.split(''), gw = 16, gh = 20;
    return (GL[c] = { n: chars.length, gw, gh, cv: mk(gw * chars.length, gh * 2, g => {
      g.font = 'bold 15px "Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic",monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
      chars.forEach((ch, i) => { g.fillStyle = rgba(c, 1); g.fillText(ch, i * gw + gw / 2, gh / 2); g.fillStyle = 'rgb(232,255,244)'; g.fillText(ch, i * gw + gw / 2, gh * 1.5); });
    }) });
  }

  // ════════════════════════════════════════════════════════
  //  16 の環境
  //   w      : 風 [ふだんの強さ, ゆれ幅]（粒が横に流される）
  //   layers : 背景の色づけ（wash=上下のグラデ / vig=周辺の暗がり / ground=敵の足もとの光
  //            rays=光の筋 / torch=ゆれる炎の明かり / cycle=虹色に変わる光 / sweep=ときどき走るきらめき）
  //   em     : 粒（n=画面あたりの数 / spr=絵 / dir=出てくる向き / size,vx,vy… は [最小,最大]）
  //   専用演出: lightning / arcs / waves / shimmer / ripples
  // ════════════════════════════════════════════════════════
  const MOTE = (extra) => Object.assign({ n: 24, spr: ['soft:255,248,190', 'core:255,244,170'], blend: 'lighter', dir: 'free', y0: .05, y1: 1, size: [4, 9], vx: [-6, 6], vy: [-14, -4], amp: [6, 14], pw: [.6, 1.4], a: [.5, .9], life: [5, 9], fi: .3, fo: .4, tw: .5, twf: 2.4, rot: false, delay: [0, 2] }, extra || {});
  const MIST = (c, n, extra) => Object.assign({ n, spr: 'fog:' + c, dir: 'right', yg: [-.12, .06], size: [240, 380], vx: [8, 22], a: [.2, .34], rot: false, depth: false, sway: false, wk: .2 }, extra || {});
  const STREAK = (c, n, extra) => Object.assign({ n, spr: 'streak:' + c, dir: 'right', y0: 0, y1: .95, size: [110, 230], vx: [420, 700], vy: [10, 50], a: [.2, .42], rot: false, align: true, wk: 0, sway: false }, extra || {});

  // ── 2026-12-02 追加ぶんの部品 ──
  // 雨すじ：落ちる先（地面の高さ）をばらつかせて奥行きを出し、地面に着くと小さな波紋を出して上から降り直す
  //   ro: { lo, hi（着地する高さ＝敵の足もと＋この割合×画面の高さ）, sc（波紋の大きさ）, rp（波紋を出す確率）, slant（横へ流れる速さ） }
  const RAIN = (c, n, ro, extra) => {
    ro = Object.assign({ lo: -.03, hi: .12, sc: .4, rp: 1, slant: [60, 100] }, ro || {});
    const spawn = (p, rt, first) => { p.x = rnd(-.3, 1.05) * rt.W; p.land = Math.min(rt.gy + rnd(ro.lo, ro.hi) * rt.H, rt.H - 3); p.y = first ? rnd(-.05, 1) * rt.H : -rnd(10, rt.H * .25); };
    return Object.assign({
      n, spr: 'rain:' + c, dir: 'down', size: [30, 52], vy: [560, 780], vx: ro.slant, a: [.4, .8], align: true, rot: false, sway: false, wk: .5, gust: .3,
      init(p, first, rt) { spawn(p, rt, first); },
      post(p, dt, t, rt) { if (p.y >= p.land) { if (ro.sc && Math.random() < ro.rp) rt.ripple(p.x, p.land, ro.sc, .5); spawn(p, rt, false); } },
    }, extra || {});
  };
  // 空の雲（うえの方を横にながれる）
  const SKY = (c, n, extra) => Object.assign({ n, spr: 'cloud:' + c, dir: 'right', y0: 0, y1: .2, size: [260, 420], sy: .5, vx: [8, 22], a: [.24, .36], rot: false, depth: false, sway: false, wk: .2 }, extra || {});
  // 流れ星（ときどき空を斜めに走る）
  const SHOOT = (c, n, extra) => Object.assign({
    n, keep: true, spr: 'comet:' + c, blend: 'lighter', dir: 'right', size: [70, 130], vx: [420, 560], vy: [130, 200], align: true, a: [.7, 1], life: [.6, 1], fi: .1, fo: .6, delay: [3, 9], rot: false, depth: false, sway: false, wk: 0,
    init(p, first, rt) { p.x = rnd(-.05, .6) * rt.W; p.y = rnd(0, .3) * rt.H; },
  }, extra || {});
  // ひょう：落ちて、はねて、3回目で消える
  const hailSpawn = (p, rt, first) => { p.nb = 0; p.x = rnd(-.1, 1.15) * rt.W; p.land = Math.min(rt.gy + rnd(-.02, .12) * rt.H, rt.H - 4); p.y = first ? rnd(-.05, 1) * rt.H : -rnd(10, rt.H * .3); p.vy = rnd(260, 420) * (.7 + .6 * p.z); p.vx = rnd(-60, -20); };
  // 両はしに落ちる滝
  const sideX = rt => (Math.random() < .5 ? rnd(0, .17) : rnd(.83, 1)) * rt.W;

  const ENVS = {
    volcano: {
      label: '火山', w: [18, 10],
      layers: [
        { k: 'wash', c1: '40,0,0', a1: .16, c2: '255,70,10', a2: .2 },
        { k: 'ground', c: '255,90,20', a: .5, h: .42, pulse: [1.3, .22] },
        { k: 'vig', c: '30,0,0', a: .5 },
      ],
      em: [
        { n: 6, spr: 'fog:70,48,46', dir: 'up', yg: [0, .12], vy: [-34, -18], vx: [-6, 10], size: [150, 260], a: [.16, .26], life: [6, 10], fi: .3, fo: .5, grow: .5, rot: false, depth: false, delay: [0, 3], sway: false },
        { n: 30, spr: ['ash:150,140,135|1', 'ash:120,112,108|2', 'ash:170,160,150|3'], dir: 'down', size: [6, 13], vy: [20, 46], vx: [-6, 6], amp: [8, 20], pw: [1, 2.2], rv: [-1.5, 1.5], tv: [1.5, 3.5], a: [.45, .8], wk: .5 },
        { n: 36, spr: ['core:255,170,60', 'core:255,120,30', 'core:255,210,110'], blend: 'lighter', dir: 'up', yg: [0, .1], size: [8, 18], vy: [-140, -50], vx: [-14, 22], amp: [6, 18], pw: [2, 5], a: [.7, 1], tw: .35, twf: 4, rot: false, wk: .8 },
        { n: 12, spr: 'core:255,210,120', blend: 'lighter', dir: 'up', yg: [0, .04], size: [5, 10], vy: [-330, -170], vx: [-70, 70], grav: 260, a: [.8, 1], life: [1, 1.9], delay: [.3, 3.2], fi: .05, fo: .5, rot: false, depth: false, wk: 0, sway: false },
      ],
    },
    snowfield: {
      label: '雪原', w: [40, 35],
      layers: [
        { k: 'wash', c1: '210,230,255', a1: .1, c2: '235,245,255', a2: .12 },
        { k: 'ground', c: '235,245,255', a: .38, h: .3 },
        { k: 'vig', c: '90,140,210', a: .3 },
      ],
      em: [
        MIST('230,240,255', 6, { size: [220, 360], vx: [14, 34], a: [.16, .26] }),
        { n: 44, spr: 'soft:255,255,255', dir: 'down', size: [4, 8], vy: [26, 52], vx: [-4, 4], amp: [6, 14], pw: [1, 2], a: [.55, .9], rot: false },
        { n: 16, spr: ['flake:230,243,255', 'flake:215,235,255', 'soft:255,255,255'], dir: 'down', size: [14, 30], vy: [44, 80], amp: [14, 30], pw: [1, 2], rv: [-1, 1], tv: [1, 2], a: [.7, 1] },
        STREAK('240,248,255', 9, { vx: [420, 700], a: [.12, .26], gust: .8 }),
      ],
    },
    forest: {
      label: '森', w: [10, 8],
      layers: [
        { k: 'wash', c1: '10,40,12', a1: .12, c2: '60,110,50', a2: .08 },
        { k: 'rays', c: '255,244,190', n: 4, a: .22, w: 84, skew: -.38, sp: .45 },
        { k: 'vig', c: '0,22,0', a: .38 },
      ],
      em: [
        MIST('185,226,178', 5, { a: [.14, .22] }),
        { n: 18, spr: ['leaf:112,196,84|46,128,52', 'leaf:150,214,96|70,150,56', 'leaf:78,160,70|34,100,44'], dir: 'down', size: [16, 30], vy: [30, 64], amp: [18, 36], pw: [1, 2.2], rv: [-1.2, 1.2], tv: [1.6, 3.2], a: [.75, 1] },
        MOTE(),
      ],
    },
    autumn: {
      label: '秋の森', w: [34, 26],
      layers: [
        { k: 'wash', c1: '70,25,0', a1: .1, c2: '255,150,40', a2: .1 },
        { k: 'rays', c: '255,196,120', n: 3, a: .2, w: 90, skew: -.3, sp: .4 },
        { k: 'vig', c: '45,14,0', a: .34 },
      ],
      em: [
        MIST('255,206,160', 3, { a: [.1, .16] }),
        { n: 30, spr: ['maple:215,56,34|146,24,22', 'maple:244,138,34|192,84,22', 'maple:248,206,60|204,146,32', 'ginkgo:250,222,76|222,172,42', 'maple:180,40,30|110,20,20'], dir: 'down', size: [16, 32], vy: [36, 76], amp: [24, 52], pw: [1, 2.4], rv: [-1.6, 1.6], tv: [1.8, 3.6], a: [.8, 1], wk: .9 },
        MOTE({ n: 12, spr: ['soft:255,214,150', 'core:255,200,120'] }),
      ],
    },
    grassland: {
      label: '草原', w: [22, 12],
      layers: [
        { k: 'wash', c1: '120,190,255', a1: .07, c2: '255,255,190', a2: .08 },
        { k: 'rays', c: '255,255,214', n: 4, a: .2, w: 100, skew: -.3, sp: .4 },
        { k: 'ground', c: '190,255,150', a: .22, h: .22 },
      ],
      em: [
        MOTE({ n: 34, spr: ['soft:255,255,200', 'soft:255,240,170', 'core:255,250,190'], size: [5, 10], vx: [4, 14], vy: [-10, 4], a: [.6, 1] }),
        { n: 16, spr: 'fluff', dir: 'right', y0: .05, y1: .8, size: [18, 34], vx: [26, 58], vy: [-8, 10], amp: [10, 24], pw: [.8, 1.6], rot0: [-.3, .3], rv: [-.3, .3], a: [.8, 1], wk: 1.2 },
        { n: 14, spr: ['blade:128,204,84|78,150,52', 'blade:170,220,100|100,160,60'], dir: 'right', y0: .1, y1: .8, size: [14, 26], vx: [80, 170], vy: [-20, 30], amp: [8, 16], pw: [2, 4], rv: [-4, 4], tv: [3, 6], a: [.8, 1], wk: 1 },
        {
          n: 3, keep: true, spr: ['butterfly:255,150,56|255,226,120', 'butterfly:112,166,255|228,238,255', 'butterfly:255,120,170|255,220,235'], dir: 'free', y0: .1, y1: .7, size: [26, 34], life: [9, 16], fi: .15, fo: .2, tv: [13, 17], rot: false, depth: false, a: [.9, 1], wk: .3, sway: false, delay: [0, 5],
          post(p, dt, t) { p.vx = Math.cos(t * .55 + p.ph0) * 55 + 10; p.vy = Math.sin(t * .9 + p.ph0 * 1.7) * 34 - 6; p.rot = clamp(p.vx * .003, -.35, .35); },
        },
      ],
    },
    desert: {
      label: '砂漠', w: [60, 40],
      layers: [
        { k: 'wash', c1: '255,196,90', a1: .12, c2: '255,160,60', a2: .12 },
        { k: 'ground', c: '255,214,140', a: .36, h: .3, pulse: [.6, .12] },
        { k: 'vig', c: '110,60,10', a: .28 },
      ],
      em: [
        MIST('232,190,124', 6, { size: [280, 460], vx: [26, 60], a: [.24, .38], yg: [-.14, .1], gust: .7, wk: 0 }),
        STREAK('244,206,140', 30, { size: [80, 200], vx: [300, 560], vy: [8, 40], a: [.28, .55], gust: .6 }),
        { n: 60, spr: 'soft:236,192,120', dir: 'right', y0: 0, y1: 1, size: [4, 8], vx: [220, 420], vy: [8, 50], amp: [2, 6], pw: [4, 8], a: [.6, .95], rot: false, wk: 0, gust: .4 },
      ],
      shimmer: true,
    },
    wasteland: {
      label: '荒地', w: [44, 34],
      layers: [
        { k: 'wash', c1: '70,36,20', a1: .16, c2: '150,96,52', a2: .12 },
        { k: 'ground', c: '170,110,60', a: .3, h: .26 },
        { k: 'vig', c: '25,10,4', a: .46 },
      ],
      em: [
        MIST('166,118,80', 8, { size: [260, 440], vx: [16, 40], yg: [-.16, .12], a: [.26, .4], gust: .5 }),
        STREAK('196,150,108', 16, { size: [90, 210], vx: [240, 420], a: [.25, .5], gust: .7 }),
        { n: 24, spr: ['ash:150,120,90|11', 'ash:118,96,72|12', 'pebble:140,120,100'], dir: 'right', y0: .05, y1: 1, size: [8, 17], vx: [110, 250], vy: [-20, 40], amp: [8, 20], pw: [2, 5], rv: [-4, 4], tv: [2, 5], a: [.6, .95], wk: .5 },
        {
          n: 1, keep: true, spr: 'weed', dir: 'right', y0: .3, y1: .4, size: [40, 54], vx: [120, 170], a: [.95, 1], depth: false, delay: [3, 9], wk: 0, sway: false,
          post(p, dt, t, rt) { p.rot += dt * p.vx / (p.s * .5); p.y = rt.gy - p.s * .45 - Math.abs(Math.sin(p.age * 3.2)) * p.s * .7; },
        },
      ],
      lightning: { c: '255,180,130', gap: [9, 20], bolt: false, flash: .14 },
    },
    swamp: {
      label: '沼地', w: [8, 6],
      layers: [
        { k: 'wash', c1: '14,44,28', a1: .16, c2: '70,100,40', a2: .14 },
        { k: 'ground', c: '120,170,100', a: .3, h: .26, pulse: [.5, .15] },
        { k: 'vig', c: '2,16,8', a: .5 },
      ],
      em: [
        MIST('150,192,140', 9, { spr: ['fog:150,192,140', 'fog:176,200,130'], yg: [-.2, .1], size: [240, 420], vx: [8, 20], a: [.16, .28], depth: true }),
        { n: 11, spr: ['core:170,255,140', 'core:196,255,170', 'core:196,140,255'], blend: 'lighter', dir: 'free', y0: .1, y1: .9, size: [16, 30], vx: [-10, 10], vy: [-12, 6], amp: [10, 24], pw: [.5, 1.1], a: [.7, 1], life: [6, 11], fi: .3, fo: .35, tw: .45, twf: 1.6, rot: false, delay: [0, 4], wk: .1 },
        { n: 10, spr: 'core:255,240,120', blend: 'lighter', dir: 'free', y0: .1, y1: .95, size: [6, 11], vx: [-18, 18], vy: [-14, 14], amp: [16, 30], pw: [1.2, 2.6], a: [.8, 1], life: [4, 8], fi: .25, fo: .3, tw: .9, twf: 5, rot: false, delay: [0, 3], wk: 0 },
        { n: 9, spr: 'bubble', dir: 'up', yg: [0, .14], size: [10, 20], vy: [-52, -26], vx: [-4, 4], amp: [3, 8], pw: [2, 3], a: [.55, .85], life: [2.2, 4.5], fi: .1, fo: .25, rot: false, delay: [0, 2.5], wk: 0 },
      ],
    },
    tower: {
      label: '塔', w: [70, 40],
      layers: [
        { k: 'wash', c1: '24,24,70', a1: .14, c2: '100,110,180', a2: .1 },
        { k: 'rays', c: '255,236,196', n: 3, a: .1, w: 70, skew: .3, sp: .3 },
        { k: 'vig', c: '6,6,36', a: .4 },
      ],
      em: [
        { n: 8, spr: 'fog:226,230,248', dir: 'right', y0: 0, y1: .9, size: [240, 420], sy: .6, vx: [60, 120], a: [.24, .38], rot: false, sway: false, wk: 0 },
        STREAK('230,236,255', 10, { size: [120, 260], vx: [500, 820], vy: [4, 24], a: [.1, .22], y1: .95 }),
        MOTE({ n: 22, spr: 'soft:255,236,196', size: [3, 7], vx: [8, 22], vy: [-14, -6], amp: [6, 12], pw: [.8, 1.6], twf: 2.6, y1: .9, delay: [0, 2.5] }),
      ],
      lightning: { c: '200,214,255', gap: [6, 13], bolt: true, flash: .2, zone: .4 },
    },
    cave: {
      label: '洞窟', w: [0, 0],
      layers: [
        { k: 'wash', c1: '0,0,12', a1: .22, c2: '8,10,22', a2: .26 },
        { k: 'vig', c: '0,0,10', a: .62 },
        { k: 'torch', x: .07, y: .16, c: '255,150,60', a: .26, r: .5 },
        { k: 'torch', x: .93, y: .16, c: '255,150,60', a: .26, r: .5 },
      ],
      em: [
        MIST('118,128,150', 4, { yg: [-.08, .08], size: [260, 420], vx: [6, 14], a: [.12, .2] }),
        MOTE({ n: 24, spr: 'soft:212,200,178', size: [3, 6], vx: [-4, 4], vy: [-6, 6], a: [.3, .6], tw: .4 }),
        {
          n: 5, keep: true, spr: 'drop:170,208,238', dir: 'down', ys: [0, .25], size: [10, 16], vy: [260, 420], a: [.8, 1], rot: false, depth: false, delay: [.3, 3], wk: 0, sway: false,
          init(p, first, rt) { p.land = rnd(-.02, .05) * rt.H; p.hide = false; },
          post(p, dt, t, rt) { if (!p.hide && p.y >= rt.gy + p.land) { p.hide = true; rt.ripple(p.x, rt.gy + p.land); } },
        },
        {
          n: 2, keep: true, spr: 'bird:20,16,30', dir: 'right', y0: .06, y1: .4, size: [40, 56], vx: [150, 230], vy: [-10, 10], amp: [18, 40], pw: [1.5, 2.5], tv: [16, 22], flap: 'y', a: [.8, .95], delay: [4, 12], depth: false, rot: false, wk: 0,
        },
      ],
      ripples: true,
    },
    icecave: {
      label: '冷たい洞窟', w: [6, 5],
      layers: [
        { k: 'wash', c1: '90,150,240', a1: .12, c2: '150,220,255', a2: .12 },
        { k: 'rays', c: '150,228,255', n: 3, a: .1, w: 110, skew: -.2, sp: .35 },
        { k: 'ground', c: '170,224,255', a: .3, h: .24, pulse: [.7, .12] },
        { k: 'vig', c: '6,34,86', a: .5 },
      ],
      em: [
        MIST('166,214,255', 6, { size: [240, 400], a: [.14, .22] }),
        { n: 36, spr: 'soft:206,236,255', dir: 'down', size: [3, 6], vy: [10, 26], amp: [4, 9], pw: [1, 2], a: [.5, .85], rot: false },
        { n: 9, spr: ['shard:172,224,255', 'shard:206,240,255', 'shard:138,200,250'], dir: 'down', size: [14, 26], vy: [18, 40], amp: [6, 14], pw: [.8, 1.6], rv: [-.8, .8], tv: [.8, 1.8], a: [.7, .95] },
        { n: 34, spr: ['star:206,238,255', 'star:255,255,255', 'star:150,214,255'], blend: 'lighter', dir: 'free', y0: .04, y1: 1, size: [10, 22], vx: [-3, 3], vy: [-4, 4], a: [.7, 1], life: [1.2, 3.2], fi: .35, fo: .45, rot0: [-.2, .2], rv: [-.3, .3], delay: [0, 2], wk: 0, sway: false },
      ],
    },
    powerplant: {
      label: '発電所', w: [0, 0],
      layers: [
        { k: 'wash', c1: '0,40,60', a1: .14, c2: '18,70,96', a2: .12 },
        { k: 'wash', c1: '255,255,210', a1: 0, c2: '255,255,210', a2: .07, flick: true },
        { k: 'ground', c: '80,220,255', a: .18, h: .2, pulse: [3, .35] },
        { k: 'vig', c: '0,10,22', a: .5 },
      ],
      em: [
        { n: 6, spr: 'fog:204,218,228', dir: 'up', yg: [0, .1], size: [130, 230], vy: [-48, -24], vx: [-8, 12], a: [.22, .34], life: [4, 7], fi: .25, fo: .5, grow: .7, rot: false, depth: false, delay: [0, 3], sway: false },
        { n: 34, spr: ['core:255,240,150', 'core:140,232,255'], blend: 'lighter', dir: 'free', y0: .1, y1: .9, size: [6, 12], vx: [-90, 90], vy: [-160, -40], grav: 300, life: [.5, 1.3], delay: [.2, 3], fi: .03, fo: .5, a: [.8, 1], depth: false, rot: false, wk: 0, sway: false },
      ],
      arcs: { c: '150,236,255', gap: [.35, 1.5] },
    },
    beach: {
      label: 'ビーチ', w: [24, 12],
      layers: [
        { k: 'wash', c1: '110,206,255', a1: .07, c2: '255,238,196', a2: .09 },
        { k: 'rays', c: '255,250,224', n: 3, a: .13, w: 110, skew: -.28, sp: .4 },
      ],
      em: [
        STREAK('255,240,200', 6, { size: [90, 190], vx: [260, 420], a: [.08, .16], y0: .3, y1: .9 }),
        { n: 24, spr: ['star:255,255,244', 'star:255,244,200', 'star:212,244,255'], blend: 'lighter', dir: 'free', y0: .05, y1: .95, size: [12, 26], life: [.9, 2.2], delay: [0, 2], a: [.8, 1], fi: .3, fo: .5, rot0: [-.2, .2], depth: false, wk: 0, sway: false },
        { n: 26, spr: 'soft:230,250,255', dir: 'up', yg: [-.02, .02], size: [3, 7], vy: [-260, -120], vx: [-40, 40], grav: 240, life: [.9, 1.9], delay: [.2, 2.6], a: [.7, 1], fi: .05, fo: .5, rot: false, depth: false, wk: .2, sway: false },
        { n: 7, spr: 'bubble', dir: 'up', yg: [0, .12], size: [10, 20], vy: [-40, -18], vx: [-4, 8], amp: [4, 9], pw: [1.5, 2.5], a: [.5, .85], life: [3, 6], fi: .15, fo: .3, rot: false, delay: [0, 3], wk: 0 },
        { n: 2, keep: true, spr: 'bird:250,250,252', dir: 'right', y0: .03, y1: .3, size: [36, 50], vx: [60, 100], vy: [-6, 6], amp: [10, 22], pw: [.6, 1], tv: [5, 8], flap: 'y', a: [.9, 1], delay: [5, 12], depth: false, rot: false, wk: 0 },
      ],
      waves: true,
    },
    mountain: {
      label: '山道', w: [40, 24],
      layers: [
        { k: 'wash', c1: '140,170,214', a1: .09, c2: '206,216,236', a2: .07 },
        { k: 'rays', c: '255,246,214', n: 3, a: .18, w: 120, skew: -.3, sp: .35 },
        { k: 'vig', c: '30,42,66', a: .26 },
      ],
      em: [
        MIST('232,240,250', 8, { spr: ['fog:232,240,250', 'fog:214,226,244'], yg: [-.25, .1], size: [260, 440], vx: [14, 34], a: [.26, .4], depth: true, wk: 0 }),
        STREAK('244,248,255', 10, { vx: [400, 700], a: [.1, .2], gust: .6 }),
        { n: 14, spr: ['leaf:150,190,90|90,130,50', 'blade:128,174,76|80,120,44', 'leaf:196,176,84|130,104,40'], dir: 'right', y0: .05, y1: .85, size: [12, 24], vx: [90, 190], vy: [-24, 34], amp: [10, 24], pw: [2, 4], rv: [-3, 3], tv: [2, 4.5], a: [.75, 1], wk: .8 },
        MOTE({ n: 14, spr: 'soft:206,192,164', blend: 'source-over', size: [3, 6], vx: [20, 50], vy: [-6, 8], a: [.3, .6] }),
        { n: 3, keep: true, spr: 'bird:52,56,66', dir: 'right', y0: .04, y1: .34, size: [22, 32], vx: [50, 90], vy: [-4, 4], amp: [6, 14], pw: [.5, .9], tv: [4, 6.5], flap: 'y', a: [.7, .9], delay: [3, 10], depth: false, rot: false, wk: 0 },
      ],
    },
    crystal: {
      label: '水晶の洞窟', w: [0, 0],
      layers: [
        { k: 'wash', c1: '56,18,98', a1: .14, c2: '16,66,108', a2: .12 },
        { k: 'cycle', a: .15 },
        { k: 'vig', c: '8,4,38', a: .52 },
        { k: 'sweep', a: .2, period: 7 },
      ],
      em: [
        { n: 28, spr: ['soft:210,170,255', 'soft:150,230,255', 'soft:255,190,240'], blend: 'lighter', dir: 'up', size: [4, 9], vy: [-30, -12], vx: [-5, 5], amp: [6, 14], pw: [.7, 1.4], a: [.5, .9], tw: .5, twf: 2.4, rot: false },
        { n: 14, spr: ['shard:200,160,255', 'shard:140,220,255', 'shard:255,170,230', 'shard:168,255,220', 'shard:255,230,150'], dir: 'free', y0: .05, y1: .95, size: [16, 34], vx: [-5, 5], vy: [-8, 8], amp: [5, 12], pw: [.5, 1.1], rv: [-.5, .5], tv: [.6, 1.4], a: [.75, 1], life: [7, 13], fi: .25, fo: .3, delay: [0, 3], wk: 0 },
        { n: 32, spr: ['star:255,255,255', 'star:210,170,255', 'star:150,230,255', 'star:255,190,240'], blend: 'lighter', dir: 'free', y0: .03, y1: .98, size: [10, 24], life: [.8, 2.2], delay: [0, 2], a: [.8, 1], fi: .3, fo: .5, rot0: [-.3, .3], wk: 0, sway: false },
      ],
    },
    arena: {
      label: '闘技場', w: [16, 10],
      layers: [
        { k: 'wash', c1: '70,34,10', a1: .14, c2: '160,104,52', a2: .12 },
        { k: 'ground', c: '230,180,110', a: .26, h: .24 },
        { k: 'rays', c: '255,236,180', n: 2, a: .16, w: 90, sweep: .5, sp: .6 },
        { k: 'vig', c: '24,8,0', a: .5 },
        { k: 'torch', x: .04, y: .24, c: '255,150,60', a: .3, r: .55 },
        { k: 'torch', x: .96, y: .24, c: '255,150,60', a: .3, r: .55 },
      ],
      em: [
        { n: 6, spr: 'fog:218,184,134', dir: 'up', yg: [-.02, .1], size: [150, 270], vy: [-30, -14], vx: [8, 28], a: [.14, .24], life: [5, 9], fi: .3, fo: .5, grow: .45, rot: false, depth: false, delay: [0, 3], sway: false },
        { n: 16, spr: 'soft:232,196,140', dir: 'right', y0: .3, y1: 1, size: [3, 6], vx: [30, 90], vy: [-18, 10], amp: [3, 8], pw: [2, 4], a: [.4, .8], rot: false, wk: .3 },
        { n: 16, spr: ['core:255,170,70', 'core:255,130,40'], blend: 'lighter', dir: 'up', size: [6, 13], vy: [-100, -40], vx: [-8, 20], amp: [5, 14], pw: [2, 4], a: [.7, 1], tw: .35, twf: 4, life: [1.6, 3.4], delay: [0, 2], rot: false, depth: false, wk: .4, init(p, first, rt) { p.x = rnd(.02, .09) * rt.W; p.y = rt.H * rnd(.22, .3); } },
        { n: 16, spr: ['core:255,170,70', 'core:255,130,40'], blend: 'lighter', dir: 'up', size: [6, 13], vy: [-100, -40], vx: [-20, 8], amp: [5, 14], pw: [2, 4], a: [.7, 1], tw: .35, twf: 4, life: [1.6, 3.4], delay: [0, 2], rot: false, depth: false, wk: .4, init(p, first, rt) { p.x = rnd(.91, .98) * rt.W; p.y = rt.H * rnd(.22, .3); } },
        { n: 10, spr: ['star:255,255,255', 'star:255,240,200'], blend: 'lighter', dir: 'free', y0: .02, y1: .3, size: [14, 28], life: [.14, .3], delay: [.2, 2.5], a: [.8, 1], fi: .1, fo: .6, rot: false, depth: false, wk: 0, sway: false },
      ],
    },

    // ════════════════════════════════════════════════════════
    //  ここから 2026-12-02 追加の30種類
    //   ・鳥やコウモリが横切る演出は入れていません（場面に合わない生き物が出ないように）
    //   ・きらめき(star)は使わず、やわらかい粒・霧・光の筋が中心です（水晶の洞窟ほどキラキラしない）
    //   ・over / under … 粒とは別の専用演出（ノイズ・オーロラ・コード雨 など）。under は粒の下、over は粒の上
    // ════════════════════════════════════════════════════════

    // ───────────── 天候・空 ─────────────
    rain: {
      label: '雨', w: [8, 6], ripples: true,
      layers: [
        { k: 'wash', c1: '20,30,52', a1: .2, c2: '40,56,84', a2: .16 },
        { k: 'ground', c: '150,180,220', a: .2, h: .2 },
        { k: 'vig', c: '4,10,24', a: .46 },
      ],
      em: [
        SKY('110,124,148', 3, { a: [.26, .38] }),
        RAIN('170,192,222', 190, { lo: -.05, hi: .02, sc: .22, rp: .5, slant: [60, 90] }, { size: [20, 34], vy: [440, 600], a: [.4, .7] }),
        RAIN('208,226,250', 100, { lo: 0, hi: .15, sc: .42, slant: [70, 110] }, { size: [36, 60], vy: [680, 880], a: [.6, .95] }),
        MIST('150,166,190', 4, { yg: [-.1, .08], size: [260, 400], vx: [8, 18], a: [.12, .2] }),
      ],
    },
    storm: {
      label: '嵐', w: [90, 60], ripples: true,
      layers: [
        { k: 'wash', c1: '14,20,40', a1: .26, c2: '34,44,66', a2: .2 },
        { k: 'vig', c: '2,6,18', a: .56 },
      ],
      em: [
        SKY('62,72,94', 4, { a: [.34, .48], vx: [26, 60], size: [300, 480] }),
        RAIN('168,190,222', 220, { lo: -.05, hi: .03, sc: .22, rp: .4, slant: [200, 270] }, { size: [24, 40], vy: [520, 700], a: [.4, .65], wk: 1 }),
        RAIN('212,230,252', 120, { lo: 0, hi: .16, sc: .45, slant: [230, 310] }, { size: [42, 70], vy: [760, 980], a: [.6, .95], wk: 1 }),
        { n: 14, spr: ['leaf:112,150,70|62,100,44', 'leaf:170,150,70|110,90,40', 'blade:128,170,76|80,120,44'], dir: 'right', y0: .05, y1: .9, size: [12, 24], vx: [300, 520], vy: [-40, 80], amp: [10, 24], pw: [3, 6], rv: [-7, 7], tv: [3, 6], a: [.7, 1], wk: 1.2 },
        STREAK('226,234,248', 14, { size: [90, 220], vx: [520, 900], vy: [60, 160], a: [.12, .24], gust: .9 }),
      ],
      lightning: { c: '200,214,255', gap: [3.5, 8], bolt: true, flash: .22, zone: .45 },
    },
    fog: {
      label: '濃霧', w: [10, 8],
      layers: [
        { k: 'wash', c1: '120,130,140', a1: .2, c2: '150,158,166', a2: .24 },
        { k: 'rays', c: '236,240,244', n: 2, a: .1, w: 120, skew: -.2, sp: .2 },
        { k: 'vig', c: '30,34,40', a: .4 },
      ],
      em: [
        MIST('196,204,212', 7, { size: [340, 540], vx: [4, 10], yg: [-.55, .15], a: [.3, .42], depth: false }),
        MIST('214,220,226', 6, { size: [420, 640], vx: [18, 34], yg: [-.35, .22], a: [.22, .34], depth: true }),
        MIST('176,186,196', 6, { size: [300, 460], sy: .55, vx: [8, 18], yg: [-.08, .12], a: [.3, .42] }),
        { n: 26, spr: 'soft:232,238,244', dir: 'free', y0: 0, y1: 1, size: [2, 4], vx: [-3, 5], vy: [-3, 3], amp: [3, 8], pw: [.4, 1], a: [.25, .55], life: [6, 11], fi: .3, fo: .4, rot: false, delay: [0, 3], wk: .1 },
      ],
    },
    blizzard: {
      label: '吹雪', w: [170, 90],
      layers: [
        { k: 'wash', c1: '200,220,255', a1: .16, c2: '226,238,255', a2: .2 },
        { k: 'vig', c: '120,150,200', a: .36 },
      ],
      em: [
        MIST('232,240,255', 9, { size: [320, 520], vx: [80, 160], yg: [-.55, .2], a: [.34, .5], gust: .5, wk: 1 }),
        { n: 260, spr: 'soft:255,255,255', dir: 'right', y0: 0, y1: 1, size: [3.5, 8], vx: [190, 330], vy: [30, 100], amp: [4, 12], pw: [2, 5], a: [.55, .95], rot: false, wk: 1.2, gust: .35 },
        { n: 60, spr: ['flake:232,244,255', 'flake:214,234,255', 'soft:255,255,255'], dir: 'right', y0: 0, y1: 1, size: [12, 26], vx: [150, 270], vy: [40, 110], amp: [10, 22], pw: [2, 4], rv: [-2, 2], tv: [2, 4], a: [.7, 1], wk: 1.2, gust: .3 },
        STREAK('240,248,255', 44, { size: [120, 260], vx: [560, 960], vy: [40, 120], a: [.2, .42], gust: .8 }),
      ],
    },
    hail: {
      label: 'ひょう', w: [30, 20], ripples: true,
      layers: [
        { k: 'wash', c1: '40,54,80', a1: .2, c2: '70,86,114', a2: .16 },
        { k: 'vig', c: '6,14,32', a: .46 },
      ],
      em: [
        SKY('92,104,126', 3, { a: [.28, .4] }),
        {
          n: 130, spr: ['hail:226,240,255', 'hail:206,226,248', 'hail:240,248,255'], dir: 'down', size: [4, 8.5], vy: [260, 420], vx: [-60, -20], grav: 1000, a: [.8, 1], rot: false, sway: false, wk: .3,
          init(p, first, rt) { hailSpawn(p, rt, first); },
          post(p, dt, t, rt) {
            if (p.y >= p.land && p.vy > 0) {
              p.nb++; rt.ripple(p.x, p.land, .3, .4);
              if (p.nb >= 3) hailSpawn(p, rt, false); else { p.vy = -p.vy * .42; p.vx *= .75; p.y = p.land - 1; }
            }
          },
        },
        MIST('176,196,220', 4, { sy: .5, yg: [-.06, .1], size: [260, 400], vx: [10, 24], a: [.16, .26] }),
      ],
    },
    sunset: {
      label: '夕暮れ', w: [14, 8],
      layers: [
        { k: 'wash', c1: '255,120,60', a1: .1, c2: '255,190,120', a2: .12 },
        { k: 'rays', c: '255,190,120', n: 4, a: .48, w: 120, skew: -.5, sp: .28 },
        { k: 'rays', c: '255,150,100', n: 3, a: .3, w: 190, skew: -.5, sp: .2 },
        { k: 'vig', c: '60,16,0', a: .3 },
      ],
      em: [
        { n: 1, keep: true, spr: 'glow:255,196,120', blend: 'lighter', dir: 'free', size: [300, 300], vx: [0, 0], vy: [0, 0], a: [.55, .55], tw: .12, twf: .8, pw: [.5, .5], rot: false, depth: false, sway: false, wk: 0, init(p, first, rt) { p.x = rt.W * .08; p.y = rt.H * .02; } },
        SKY('255,176,130', 4, { y1: .3, a: [.24, .36], sy: .4, vx: [6, 14] }),
        { n: 150, spr: ['soft:255,214,150', 'soft:255,230,180'], blend: 'lighter', dir: 'free', y0: .05, y1: 1, size: [2.5, 6.5], vx: [8, 22], vy: [-8, 6], amp: [4, 10], pw: [.5, 1.2], a: [.35, .8], life: [6, 11], fi: .3, fo: .4, tw: .35, twf: 1.8, rot: false, delay: [0, 3] },
        MIST('255,196,150', 3, { a: [.1, .16], yg: [-.1, .06] }),
      ],
    },
    aurora: {
      label: 'オーロラ', w: [6, 4],
      layers: [
        { k: 'wash', c1: '6,20,40', a1: .2, c2: '10,40,60', a2: .14 },
        { k: 'vig', c: '0,8,22', a: .4 },
      ],
      under: [
        { k: 'aurora', a: .3, rib: [
          { c: '90,255,180', y: .38, h: .5, f: 5.2, sp: .5, amp: .05 },
          { c: '110,200,255', y: .32, h: .42, f: 4.1, sp: -.38, amp: .06 },
          { c: '190,130,255', y: .27, h: .34, f: 6.3, sp: .3, amp: .045 },
        ] },
      ],
      em: [
        { n: 46, spr: 'soft:220,240,255', dir: 'down', size: [2, 4], vy: [8, 20], vx: [-3, 3], amp: [3, 8], pw: [.6, 1.4], a: [.25, .6], rot: false, tw: .4, twf: 2 },
        MIST('150,200,230', 3, { a: [.1, .16], yg: [-.15, .08] }),
      ],
    },
    nightsky: {
      label: '星月夜', w: [8, 6],
      layers: [
        { k: 'wash', c1: '4,8,30', a1: .2, c2: '14,20,56', a2: .16 },
        { k: 'vig', c: '0,2,16', a: .4 },
      ],
      em: [
        { n: 90, spr: ['soft:255,255,255', 'soft:206,224,255', 'soft:255,236,206'], dir: 'free', y0: .02, y1: .8, size: [2, 4.2], vx: [0, 0], vy: [0, 0], pw: [.4, 1.4], a: [.4, .95], tw: .6, twf: 2.4, rot: false, depth: false, sway: false, wk: 0 },
        { n: 1, keep: true, spr: 'moon', dir: 'free', size: [66, 66], vx: [0, 0], vy: [0, 0], a: [.95, .95], rot: false, depth: false, sway: false, wk: 0, init(p, first, rt) { p.x = rt.W * .84; p.y = rt.H * .14; } },
        SHOOT('206,226,255', 2),
        MIST('120,140,190', 3, { a: [.08, .14], yg: [-.35, -.05] }),
      ],
    },
    meteor: {
      label: '流星群', w: [10, 6],
      layers: [
        { k: 'wash', c1: '30,10,10', a1: .18, c2: '90,40,20', a2: .14 },
        { k: 'vig', c: '14,2,2', a: .46 },
      ],
      em: [
        MIST('130,64,44', 5, { size: [260, 420], vx: [8, 20], yg: [-.35, .1], a: [.14, .22] }),
        {
          n: 6, keep: true, spr: ['comet:255,176,80', 'comet:255,140,60', 'comet:255,206,120'], blend: 'lighter', dir: 'down', size: [110, 190], vx: [260, 380], vy: [340, 500], align: true, a: [.8, 1], rot: false, depth: false, sway: false, wk: 0, delay: [.3, 3.4],
          init(p, first, rt) { p.x = rnd(-.45, .85) * rt.W; if (!first) p.y = -rnd(40, rt.H * .3); },
        },
        { n: 34, spr: ['core:255,160,60', 'core:255,120,40'], blend: 'lighter', dir: 'down', size: [3, 6], vy: [24, 60], vx: [-4, 10], amp: [4, 10], pw: [1, 2.4], a: [.5, 1], tw: .4, twf: 3, rot: false, wk: .5 },
        { n: 30, spr: ['ash:96,60,48|91', 'ash:70,44,38|92'], dir: 'down', size: [4, 9], vy: [20, 46], amp: [4, 12], pw: [.8, 1.8], rv: [-1.5, 1.5], a: [.4, .75], wk: .6 },
      ],
    },

    // ───────────── 自然 ─────────────
    sakura: {
      label: '桜吹雪', w: [34, 24],
      layers: [
        { k: 'wash', c1: '255,200,216', a1: .1, c2: '255,226,236', a2: .1 },
        { k: 'rays', c: '255,232,238', n: 3, a: .16, w: 100, skew: -.3, sp: .35 },
        { k: 'vig', c: '90,30,50', a: .24 },
      ],
      em: [
        MIST('255,226,236', 3, { a: [.08, .14] }),
        { n: 170, spr: ['petal:255,224,234|250,172,198', 'petal:255,238,242|246,190,210', 'petal:255,206,222|240,150,184', 'petal:255,246,248|250,206,222'], dir: 'down', size: [11, 22], vy: [26, 58], vx: [8, 22], amp: [14, 34], pw: [.8, 2], rv: [-2.2, 2.2], tv: [1.6, 3.6], a: [.8, 1], wk: 1.1 },
        { n: 30, spr: 'soft:255,214,228', dir: 'down', size: [3, 6], vy: [20, 44], vx: [6, 18], amp: [6, 14], pw: [.8, 1.6], a: [.4, .7], rot: false, wk: 1 },
        STREAK('255,240,244', 6, { a: [.08, .16], gust: 1 }),
      ],
    },
    bamboo: {
      label: '竹林', w: [18, 12],
      layers: [
        { k: 'wash', c1: '14,48,22', a1: .12, c2: '90,140,60', a2: .08 },
        { k: 'rays', c: '232,255,190', n: 5, a: .26, w: 70, skew: -.2, sp: .4 },
        { k: 'vig', c: '0,24,4', a: .36 },
      ],
      em: [
        MIST('204,232,196', 5, { a: [.14, .22], yg: [-.25, .08] }),
        { n: 120, spr: ['bleaf:132,190,76|74,128,44', 'bleaf:166,206,92|100,146,50', 'bleaf:96,160,70|52,104,40', 'bleaf:204,200,98|150,140,56'], dir: 'down', size: [16, 32], vy: [34, 70], vx: [10, 30], amp: [16, 40], pw: [.9, 2.2], rv: [-1.8, 1.8], tv: [1.8, 3.6], a: [.8, 1], wk: .9 },
        MOTE({ n: 22, spr: 'soft:236,255,190', size: [2.5, 5], a: [.3, .6] }),
      ],
    },
    jungle: {
      label: '密林', w: [6, 5], ripples: true,
      layers: [
        { k: 'wash', c1: '6,40,16', a1: .16, c2: '70,120,40', a2: .1 },
        { k: 'rays', c: '255,246,176', n: 5, a: .3, w: 90, skew: -.34, sp: .45 },
        { k: 'vig', c: '0,20,2', a: .46 },
      ],
      em: [
        MIST('176,214,170', 10, { a: [.26, .4], yg: [-.4, .1], depth: true }),
        { n: 36, spr: ['leaf:70,150,60|30,92,40', 'leaf:96,174,70|40,108,44', 'leaf:60,128,70|26,80,44'], dir: 'down', size: [26, 48], vy: [20, 44], amp: [14, 30], pw: [.7, 1.4], rv: [-.8, .8], tv: [1, 2], a: [.8, 1] },
        {
          n: 9, keep: true, spr: 'drop:180,220,240', dir: 'down', ys: [0, .1], size: [8, 14], vy: [280, 420], a: [.7, .95], rot: false, depth: false, delay: [.3, 3], wk: 0, sway: false,
          init(p, first, rt) { p.land = rt.gy + rnd(-.04, .1) * rt.H; p.hide = false; },
          post(p, dt, t, rt) { if (!p.hide && p.y >= p.land) { p.hide = true; rt.ripple(p.x, p.land, .55, .7); } },
        },
        MOTE({ n: 44, spr: ['soft:255,250,170', 'soft:214,255,176'], size: [3, 6.5], a: [.45, .85] }),
      ],
    },
    waterfall: {
      label: '滝つぼ', w: [4, 4], ripples: true,
      layers: [
        { k: 'wash', c1: '20,60,90', a1: .12, c2: '120,190,220', a2: .1 },
        { k: 'rays', c: '220,244,255', n: 3, a: .16, w: 100, skew: -.2, sp: .3 },
        { k: 'vig', c: '4,24,44', a: .36 },
      ],
      em: [
        { n: 14, spr: 'fog:230,244,252', dir: 'up', yg: [0, .08], size: [200, 320], vy: [-26, -12], vx: [-10, 10], a: [.34, .5], life: [4, 7], fi: .3, fo: .5, grow: .6, delay: [0, 2], sway: false, depth: false, rot: false, init(p, first, rt) { p.x = sideX(rt); } },
        {
          n: 190, spr: 'rain:236,248,255', dir: 'down', size: [60, 120], sy: .36, vy: [620, 860], vx: [0, 0], a: [.45, .85], align: true, rot: false, sway: false, wk: 0,
          init(p, first, rt) { p.x = sideX(rt); p.land = Math.min(rt.gy + rnd(-.02, .1) * rt.H, rt.H - 3); p.y = first ? rnd(-.05, 1) * rt.H : -rnd(10, rt.H * .3); },
          post(p, dt, t, rt) { if (p.y >= p.land) { rt.ripple(p.x, p.land, .5, .6); p.x = sideX(rt); p.land = Math.min(rt.gy + rnd(-.02, .1) * rt.H, rt.H - 3); p.y = -rnd(10, rt.H * .3); } },
        },
        { n: 90, spr: 'soft:240,250,255', dir: 'up', yg: [-.02, .06], size: [3, 7], vy: [-170, -60], vx: [-40, 40], grav: 220, life: [.8, 1.6], delay: [.1, 1.8], a: [.5, .9], fi: .05, fo: .5, rot: false, depth: false, wk: 0, sway: false, init(p, first, rt) { p.x = sideX(rt); } },
        MIST('214,236,248', 4, { sy: .5, yg: [-.04, .1], size: [260, 400], vx: [8, 18], a: [.14, .22] }),
      ],
    },
    underwater: {
      label: '水中', w: [0, 0],
      layers: [
        { k: 'wash', c1: '10,60,100', a1: .2, c2: '20,110,150', a2: .16 },
        { k: 'rays', c: '150,230,255', n: 5, a: .3, w: 90, sweep: .35, sp: .4 },
        { k: 'vig', c: '0,22,50', a: .5 },
      ],
      under: [{ k: 'caustics', a: .11 }],
      em: [
        MIST('90,170,200', 5, { a: [.12, .2], yg: [-.4, .1] }),
        { n: 46, spr: 'bubble', dir: 'up', size: [8, 22], vy: [-60, -26], vx: [-6, 6], amp: [4, 10], pw: [1.2, 2.4], a: [.5, .85], rot: false, delay: [0, 3], wk: 0 },
        { n: 130, spr: 'soft:210,244,255', dir: 'free', y0: 0, y1: 1, size: [1.8, 3.4], vx: [-8, 8], vy: [-6, 6], amp: [4, 10], pw: [.5, 1.2], a: [.3, .65], life: [5, 10], fi: .3, fo: .4, delay: [0, 2], rot: false, wk: 0 },
      ],
    },
    deepsea: {
      label: '深海', w: [0, 0],
      layers: [
        { k: 'wash', c1: '0,10,40', a1: .26, c2: '0,26,66', a2: .22 },
        { k: 'rays', c: '50,130,220', n: 3, a: .12, w: 140, skew: 0, sp: .2 },
        { k: 'vig', c: '0,2,16', a: .6 },
      ],
      em: [
        MIST('20,60,120', 6, { a: [.22, .32], yg: [-.4, .1] }),
        { n: 190, spr: 'soft:210,230,255', dir: 'down', size: [2, 4.2], vy: [8, 22], vx: [-4, 6], amp: [2, 7], pw: [.5, 1.3], a: [.25, .6], rot: false, wk: .2 },
        { n: 36, spr: ['glow:60,200,255', 'glow:90,255,200', 'glow:140,120,255'], blend: 'lighter', dir: 'free', y0: .1, y1: .95, size: [30, 70], vx: [-5, 5], vy: [-9, -3], amp: [8, 18], pw: [.3, .7], a: [.4, .75], life: [7, 13], fi: .35, fo: .4, tw: .4, twf: 1.2, rot: false, delay: [0, 4], wk: 0 },
        { n: 9, spr: 'bubble', dir: 'up', size: [6, 14], vy: [-34, -16], vx: [-4, 4], amp: [3, 7], pw: [1, 2], a: [.35, .65], rot: false, delay: [0, 5], wk: 0 },
      ],
    },
    ashfall: {
      label: '降灰', w: [24, 16],
      layers: [
        { k: 'wash', c1: '40,34,32', a1: .22, c2: '90,80,74', a2: .16 },
        { k: 'vig', c: '14,10,8', a: .5 },
      ],
      em: [
        SKY('64,58,56', 3, { a: [.3, .42] }),
        MIST('86,78,74', 8, { size: [300, 480], vx: [8, 22], yg: [-.5, .12], a: [.3, .44] }),
        { n: 200, spr: ['ash:150,142,136|21', 'ash:182,174,166|22', 'ash:120,114,108|23'], dir: 'down', size: [4, 9], vy: [22, 48], vx: [-2, 8], amp: [6, 16], pw: [.8, 1.8], rv: [-1.8, 1.8], tv: [1.5, 3.5], a: [.45, .85], wk: .7 },
        { n: 40, spr: ['ash:196,188,180|31', 'ash:170,162,154|32'], dir: 'down', size: [10, 18], vy: [30, 60], vx: [0, 10], amp: [8, 20], pw: [.6, 1.4], rv: [-1.2, 1.2], tv: [1, 2.4], a: [.4, .7], wk: .8 },
        { n: 14, spr: ['core:255,150,60', 'core:255,110,40'], blend: 'lighter', dir: 'down', size: [4, 8], vy: [20, 50], vx: [0, 8], amp: [4, 10], pw: [.8, 1.8], a: [.55, 1], tw: .4, twf: 3, rot: false, wk: .6 },
      ],
    },

    // ───────────── 場所・戦場 ─────────────
    ruins: {
      label: '遺跡', w: [0, 0], puffC: '176,160,132',
      layers: [
        { k: 'wash', c1: '40,34,24', a1: .16, c2: '90,76,52', a2: .12 },
        { k: 'rays', c: '255,236,196', n: 3, a: .4, w: 70, skew: .3, sp: .3 },
        { k: 'vig', c: '14,10,4', a: .5 },
      ],
      em: [
        MIST('176,164,142', 4, { a: [.1, .18], yg: [-.1, .08] }),
        { n: 170, spr: ['soft:236,222,190', 'soft:214,200,170'], blend: 'lighter', dir: 'free', y0: .05, y1: 1, size: [2, 5], vx: [-3, 5], vy: [-5, 3], amp: [3, 8], pw: [.4, 1], a: [.3, .75], life: [6, 12], fi: .3, fo: .4, tw: .3, twf: 1.4, rot: false, delay: [0, 3], wk: 0 },
        {
          n: 4, keep: true, spr: ['pebble:148,138,122', 'pebble:122,112,100'], dir: 'down', ys: [0, .05], size: [5, 9], vy: [180, 300], grav: 600, rv: [-4, 4], a: [.9, 1], depth: false, delay: [2.5, 8], wk: 0, sway: false,
          init(p, first, rt) { p.land = rt.gy + rnd(-.03, .1) * rt.H; p.hide = false; },
          post(p, dt, t, rt) { if (!p.hide && p.y >= p.land) { p.hide = true; rt.puff(p.x, p.land, .55); } },
        },
        {
          n: 3, keep: true, spr: 'rain:214,196,150', dir: 'down', ys: [0, .02], size: [50, 90], sy: .5, vy: [170, 240], vx: [0, 0], align: true, a: [.5, .8], rot: false, depth: false, delay: [1, 5], wk: 0, sway: false,
          init(p, first, rt) { p.land = rt.gy + rnd(-.03, .1) * rt.H; p.hide = false; },
          post(p, dt, t, rt) { if (!p.hide && p.y >= p.land) { p.hide = true; rt.puff(p.x, p.land, .35); } },
        },
      ],
    },
    graveyard: {
      label: '墓地', w: [8, 6],
      layers: [
        { k: 'wash', c1: '10,16,34', a1: .2, c2: '40,56,84', a2: .14 },
        { k: 'rays', c: '184,206,255', n: 2, a: .14, w: 110, skew: -.25, sp: .25 },
        { k: 'vig', c: '2,4,16', a: .52 },
      ],
      em: [
        MIST('176,196,222', 16, { spr: ['fog:176,196,222', 'fog:150,170,200'], sy: .6, size: [320, 500], yg: [-.18, .12], vx: [5, 14], a: [.34, .5], depth: true }),
        { n: 14, spr: ['wisp:150,222,255', 'wisp:176,200,255', 'wisp:140,255,220'], blend: 'lighter', dir: 'up', yg: [-.04, .12], size: [24, 40], vy: [-34, -16], vx: [-6, 6], amp: [10, 24], pw: [.4, .9], a: [.5, .85], life: [6, 11], fi: .3, fo: .4, tw: .3, twf: 1.6, rot: false, delay: [0, 4], wk: .2 },
        { n: 34, spr: ['leaf:120,98,56|70,54,30', 'leaf:96,80,48|56,44,26', 'leaf:140,110,60|90,66,34'], dir: 'down', size: [11, 20], vy: [20, 42], vx: [10, 24], amp: [10, 24], pw: [.8, 1.8], rv: [-1.4, 1.4], tv: [1.2, 2.6], a: [.7, .95], wk: .9 },
      ],
    },
    abyss: {
      label: '魔界', w: [6, 6],
      layers: [
        { k: 'wash', c1: '30,0,50', a1: .22, c2: '70,10,60', a2: .2 },
        { k: 'rays', c: '190,90,255', n: 3, a: .32, w: 110, skew: .2, sp: .3 },
        { k: 'vig', c: '14,0,26', a: .56 },
      ],
      em: [
        { n: 12, spr: ['fog:56,18,84', 'fog:84,16,70'], dir: 'up', yg: [0, .1], vy: [-30, -14], vx: [-8, 12], size: [220, 360], a: [.5, .72], life: [6, 10], fi: .3, fo: .5, grow: .5, rot: false, depth: false, delay: [0, 3], sway: false },
        { n: 6, spr: ['fog:150,50,220', 'fog:200,40,140'], blend: 'lighter', dir: 'right', y0: .05, y1: 1, size: [260, 420], vx: [4, 12], a: [.34, .5], rot: false, depth: false, sway: false, wk: 0 },
        { n: 70, spr: ['core:214,100,255', 'core:255,80,150', 'core:150,100,255'], blend: 'lighter', dir: 'up', size: [5, 12], vy: [-70, -28], vx: [-8, 12], amp: [8, 22], pw: [1, 2.4], a: [.55, 1], tw: .4, twf: 3, rot: false, wk: .5 },
        { n: 24, spr: ['ash:70,50,96|41', 'ash:96,60,110|42'], dir: 'down', size: [4, 9], vy: [14, 34], amp: [4, 12], pw: [.8, 1.8], rv: [-1.4, 1.4], a: [.4, .75], wk: .5 },
      ],
      arcs: { c: '190,100,255', gap: [1.2, 3.2] },
    },
    sanctuary: {
      label: '聖域', w: [8, 6],
      layers: [
        { k: 'wash', c1: '255,246,214', a1: .1, c2: '255,255,240', a2: .12 },
        { k: 'rays', c: '255,246,210', n: 4, a: .36, w: 110, skew: -.15, sp: .3 },
        { k: 'vig', c: '120,100,50', a: .22 },
      ],
      em: [
        MIST('255,250,235', 3, { a: [.1, .16] }),
        { n: 44, spr: ['feather:196,206,228', 'feather:224,214,196'], dir: 'down', size: [20, 36], vy: [18, 38], vx: [0, 8], amp: [18, 34], pw: [.6, 1.2], rv: [-.6, .6], tv: [.8, 1.6], a: [.8, 1], wk: .5 },
        { n: 60, spr: ['soft:255,240,190', 'soft:255,250,214'], blend: 'lighter', dir: 'up', size: [4, 9], vy: [-18, -6], vx: [-4, 4], amp: [4, 10], pw: [.5, 1.1], a: [.4, .8], tw: .4, twf: 1.8, rot: false, wk: .3 },
      ],
    },
    factory: {
      label: '工場', w: [0, 0],
      layers: [
        { k: 'wash', c1: '30,26,24', a1: .2, c2: '60,50,44', a2: .16 },
        { k: 'rays', c: '255,170,90', n: 3, a: .26, w: 100, skew: .2, sp: .3 },
        { k: 'vig', c: '10,8,6', a: .5 },
      ],
      em: [
        { n: 16, spr: 'fog:216,220,224', dir: 'up', yg: [0, .1], size: [140, 240], vy: [-60, -28], vx: [-10, 14], a: [.55, .8], life: [2.4, 4.4], fi: .15, fo: .5, grow: .9, rot: false, depth: false, delay: [0, 4], sway: false, wk: .3 },
        { n: 8, spr: 'fog:64,60,60', dir: 'up', yg: [0, .08], size: [160, 280], vy: [-36, -18], vx: [-6, 12], a: [.5, .7], life: [4, 7], fi: .25, fo: .5, grow: .6, rot: false, depth: false, delay: [0, 3], sway: false, wk: .3 },
        { n: 60, spr: ['core:255,200,100', 'core:255,150,60'], blend: 'lighter', dir: 'free', y0: .1, y1: .9, size: [5, 10], vx: [-120, 120], vy: [-210, -60], grav: 430, life: [.5, 1.2], delay: [.3, 3.8], fi: .03, fo: .5, a: [.8, 1], depth: false, rot: false, wk: 0, sway: false },
        { n: 70, spr: ['ash:60,56,54|51', 'ash:84,78,74|52'], dir: 'down', size: [3.5, 8], vy: [12, 30], amp: [4, 10], pw: [.8, 1.8], rv: [-1.4, 1.4], a: [.45, .8], wk: .3 },
      ],
    },
    battlefield: {
      label: '戦場', w: [30, 20], puffC: '120,106,92',
      layers: [
        { k: 'wash', c1: '50,24,10', a1: .18, c2: '120,70,40', a2: .14 },
        { k: 'rays', c: '255,150,90', n: 3, a: .3, w: 110, skew: -.3, sp: .3 },
        { k: 'vig', c: '20,8,2', a: .5 },
      ],
      em: [
        MIST('104,92,82', 10, { size: [300, 500], vx: [12, 32], yg: [-.5, .12], a: [.42, .58] }),
        { n: 70, spr: ['core:255,172,70', 'core:255,128,40'], blend: 'lighter', dir: 'up', size: [5, 10], vy: [-70, -28], vx: [-8, 24], amp: [6, 16], pw: [1.4, 3], a: [.6, 1], tw: .4, twf: 3.4, rot: false, wk: .8 },
        { n: 110, spr: ['ash:132,124,116|61', 'ash:100,94,88|62'], dir: 'down', size: [4, 9.5], vy: [20, 46], vx: [4, 14], amp: [4, 12], pw: [.8, 1.8], rv: [-1.6, 1.6], tv: [1, 2.4], a: [.4, .75], wk: .8 },
      ],
      over: [{ k: 'blasts', gap: [1.8, 4.5] }],
    },
    skyrealm: {
      label: '雲海', w: [50, 30],
      layers: [
        { k: 'wash', c1: '120,170,240', a1: .1, c2: '230,240,255', a2: .12 },
        { k: 'rays', c: '255,248,220', n: 3, a: .32, w: 120, skew: -.3, sp: .3 },
      ],
      em: [
        { n: 18, spr: 'cloud:244,248,255', dir: 'right', y0: -.02, y1: .98, size: [240, 400], sy: .8, vx: [14, 30], a: [.5, .7], rot: false, sway: false, wk: .3 },
        { n: 6, spr: 'cloud:255,255,255', dir: 'right', y0: .5, y1: 1, size: [400, 600], sy: .8, vx: [70, 130], a: [.36, .5], rot: false, depth: false, sway: false, wk: .5 },
        STREAK('255,255,255', 12, { size: [100, 240], vx: [460, 780], a: [.1, .22], gust: .8 }),
      ],
    },
    space: {
      label: '宇宙', w: [0, 0],
      layers: [
        { k: 'wash', c1: '4,2,20', a1: .24, c2: '12,6,40', a2: .2 },
        { k: 'vig', c: '0,0,10', a: .5 },
      ],
      em: [
        { n: 8, spr: ['fog:120,70,210', 'fog:60,120,230', 'fog:200,70,170'], blend: 'lighter', dir: 'right', y0: .05, y1: .95, size: [300, 480], vx: [2, 6], a: [.5, .7], rot: false, depth: false, sway: false, wk: 0 },
        { n: 170, spr: ['soft:255,255,255', 'soft:206,224,255', 'soft:255,226,206'], dir: 'right', y0: 0, y1: 1, size: [1.8, 3.6], vx: [4, 14], vy: [0, 0], pw: [.5, 1.4], a: [.4, .95], tw: .5, twf: 2.2, rot: false, sway: false, wk: 0 },
        { n: 8, spr: ['ash:120,116,128|71', 'pebble:112,108,120', 'ash:150,142,160|72'], dir: 'right', y0: .05, y1: .9, size: [8, 18], vx: [16, 40], vy: [-6, 6], rv: [-1.2, 1.2], a: [.8, 1], wk: 0, sway: false },
        SHOOT('220,230,255', 1, { delay: [5, 14] }),
      ],
    },

    // ───────────── 白黒ノイズ・デジタル ─────────────
    static: {
      label: '砂嵐', w: [0, 0], em: [],
      over: [
        { k: 'noise', fam: 'tv', a: .22, cell: 2, fps: 24, flick: .25, burst: { gap: [2.2, 6], dur: [.1, .26], a: .3 }, bar: { a: .5, h: .12, sp: .22 } },
        { k: 'crt', scan: .1, roll: .08, rh: .22, rs: .12, jitter: true },
      ],
    },
    filmgrain: {
      label: '古いフィルム', w: [0, 0], em: [],
      over: [{ k: 'film', a: .38, cell: 2, fps: 18, flick: .06 }],
    },
    monofog: {
      label: '白黒の霧', w: [14, 10],
      layers: [
        { k: 'wash', c1: '30,30,30', a1: .16, c2: '150,150,150', a2: .14 },
        { k: 'rays', c: '255,255,255', n: 3, a: .12, w: 110, skew: -.2, sp: .25 },
        { k: 'vig', c: '0,0,0', a: .5 },
      ],
      em: [
        MIST('226,226,226', 8, { size: [320, 520], vx: [10, 26], yg: [-.55, .15], a: [.42, .58] }),
        MIST('112,112,112', 7, { size: [320, 520], vx: [6, 18], yg: [-.45, .12], a: [.45, .6] }),
        { n: 70, spr: ['ash:220,220,220|81', 'ash:150,150,150|82', 'ash:60,60,60|83'], dir: 'down', size: [3, 8], vy: [14, 38], vx: [0, 10], amp: [4, 12], pw: [.8, 1.8], rv: [-1.4, 1.4], tv: [1, 2.4], a: [.5, .9], wk: .6 },
      ],
      over: [{ k: 'noise', fam: 'grain', a: .34, cell: 2, fps: 12 }],
    },
    glitch: {
      label: 'グリッチ', w: [0, 0],
      em: [
        { n: 40, spr: ['pix:80,255,230', 'pix:255,80,160', 'pix:255,255,255'], blend: 'lighter', dir: 'free', y0: 0, y1: 1, size: [4, 9], vx: [0, 0], vy: [0, 0], a: [.5, .9], life: [.25, .8], fi: .05, fo: .3, delay: [.4, 3], rot: false, depth: false, sway: false, wk: 0 },
      ],
      over: [{ k: 'glitch', a: .8, base: .05 }],
    },
    crt: {
      label: 'ブラウン管', w: [0, 0], em: [],
      over: [{ k: 'crt', scan: .3, roll: .12, rh: .26, rs: .09, crawl: 8, jitter: true, noise: .035 }],
    },
    cyber: {
      label: 'サイバー空間', w: [0, 0],
      layers: [
        { k: 'wash', c1: '0,20,24', a1: .2, c2: '0,40,40', a2: .16 },
        { k: 'vig', c: '0,6,10', a: .5 },
      ],
      em: [
        MIST('40,200,170', 3, { a: [.1, .16], yg: [-.35, .05] }),
        { n: 40, spr: ['pix:80,255,200', 'pix:120,220,255'], blend: 'lighter', dir: 'up', size: [4, 8], vy: [-40, -14], vx: [-4, 4], a: [.3, .7], tw: .5, twf: 3, rot: false, sway: false, wk: 0 },
      ],
      over: [{ k: 'code', c: '70,255,170', a: .8 }, { k: 'crt', scan: .07, roll: 0 }],
    },
  };

  // ダンジョンツールのプルダウン用のグループ分け（EnvFx.groups() で取り出せる）
  const GROUPS = [
    ['基本の16種類', ['volcano', 'snowfield', 'forest', 'autumn', 'grassland', 'desert', 'wasteland', 'swamp', 'tower', 'cave', 'icecave', 'powerplant', 'beach', 'mountain', 'crystal', 'arena']],
    ['天候・空', ['rain', 'storm', 'fog', 'blizzard', 'hail', 'sunset', 'aurora', 'nightsky', 'meteor']],
    ['自然', ['sakura', 'bamboo', 'jungle', 'waterfall', 'underwater', 'deepsea', 'ashfall']],
    ['場所・戦場', ['ruins', 'graveyard', 'abyss', 'sanctuary', 'factory', 'battlefield', 'skyrealm', 'space']],
    ['白黒ノイズ・デジタル', ['static', 'filmgrain', 'monofog', 'glitch', 'crt', 'cyber']],
  ];

  // ════════════════════════════════════════════════════════
  //  1枚の canvas に描くエンジン（ゲーム画面にも、エディタのプレビューにも使う）
  // ════════════════════════════════════════════════════════
  const RUNNERS = [];

  function boltPts(x0, y0, x1, y1, rough) {
    const pts = [[x0, y0], [x1, y1]];
    for (let it = 0; it < 5; it++) {
      for (let i = pts.length - 1; i > 0; i--) {
        const a = pts[i - 1], b = pts[i], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, off = (Math.random() - .5) * l * rough;
        pts.splice(i, 0, [(a[0] + b[0]) / 2 - dy / l * off, (a[1] + b[1]) / 2 + dx / l * off]);
      }
    }
    return pts;
  }

  function createRunner(host, o) {
    o = o || {};
    const rt = { W: 0, H: 0, dpr: 1, sizeK: 1, areaK: 1, gy: 0, bd: null };
    let cv = null, ctx = null, env = null, key = '', reqKey = '', wantKey = '', am = 0, time = 0, raf = 0, lastDraw = 0;
    let quality = 1, ivSum = 0, msSum = 0, ivN = 0, goodN = 0, mc = 0, lastMs = 0, level = o.level !== undefined ? o.level : getLevel(), dead = false;

    rt.ripple = (x, y, sc, dur) => { if (env && env.s.rip.length < 24) env.s.rip.push({ x, y, age: 0, sc: sc || 1, dur: dur || .9 }); };   // 水面の波紋（sc=大きさ, dur=消えるまでの秒）
    rt.puff = (x, y, sc) => { if (env && env.s.puff.length < 16) env.s.puff.push({ x, y, age: 0, sc: sc || 1 }); };   // 砂ぼこりのふわっとした煙

    function ensure() {
      if (dead || !host) return false;
      if (cv && cv.parentNode === host) return true;
      cv = document.createElement('canvas'); cv.className = 'env-fx-canvas'; cv.setAttribute('aria-hidden', 'true');
      cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;display:none;z-index:' + (o.z !== undefined ? o.z : CFG.z);
      host.appendChild(cv); ctx = cv.getContext('2d'); rt.W = rt.H = 0;
      if (window.ResizeObserver) { try { new ResizeObserver(() => { if (env || am > 0) resize(); }).observe(host); } catch (e) {} }
      return true;
    }
    function measure() {
      const hr = host.getBoundingClientRect(); let gy = rt.H * (o.gy || .8), bd = null;
      if (o.groundSel) { const e = host.querySelector(o.groundSel); if (e) { const r = e.getBoundingClientRect(); if (r.height > 4) gy = r.bottom - hr.top; } }
      if (o.boardSel) { const e = host.querySelector(o.boardSel); if (e) { const r = e.getBoundingClientRect(); if (r.width > 20 && r.height > 20) bd = { x0: r.left - hr.left, x1: r.right - hr.left, y0: r.top - hr.top, y1: r.bottom - hr.top }; } }
      const ch = Math.abs(gy - rt.gy) > 4; rt.gy = gy; rt.bd = bd; return ch;
    }
    function resize() {
      if (!cv) return false;
      const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return false;
      rt.dpr = Math.min(window.devicePixelRatio || 1, CFG.maxDpr);
      const cw = Math.round(w * rt.dpr), ch = Math.round(h * rt.dpr);
      if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
      rt.W = w; rt.H = h; rt.sizeK = clamp(w / 390, .55, 1.3); rt.areaK = clamp(w * h / (390 * 844), o.minArea || .35, 2.2);
      measure(); if (env) { fitPools(); bake(); }
      return true;
    }

    // ── 粒 ──
    function initP(em, p, first) {
      const d = em.def, dep = d.depth !== false, z = dep ? Math.random() : .5;
      const zk = dep ? .65 + .7 * z : 1, sk = dep ? .7 + .6 * z : 1;
      p.z = z; p.s = RV(d.size || 10) * zk * rt.sizeK * CFG.sizeMul;
      p.vx = RV(d.vx) * sk; p.vy = RV(d.vy) * sk;
      p.amp = RV(d.amp) * rt.sizeK; p.pw = RV(d.pw || 1.5); p.ph = rnd(0, TAU); p.ph0 = rnd(0, TAU);
      p.rot = d.rot0 !== undefined ? RV(d.rot0) : (d.rot === false ? 0 : rnd(0, TAU)); p.rv = RV(d.rv);
      p.tum = rnd(0, TAU); p.tv = RV(d.tv) * (Math.random() < .5 ? -1 : 1);
      p.a = RV(d.a === undefined ? 1 : d.a) * (dep ? .55 + .45 * z : 1);
      const sk0 = pick(Array.isArray(d.spr) ? d.spr : [d.spr]);
      p.sp = spr(sk0); p.fog = sk0.indexOf('fog') === 0 || sk0.indexOf('cloud') === 0;   // 霧・雲・煙の粒は別枠でうすくする（CFG.mistMul）
      p.life = d.life ? RV(d.life) : 0; p.age = 0; p.wait = 0; p.hide = false;
      const W = rt.W, H = rt.H, m = p.s * 1.6 + 24, dir = d.dir || 'down';
      const yR = () => d.yg ? rt.gy + RV(d.yg) * H : (d.y0 !== undefined ? rnd(d.y0, d.y1 === undefined ? 1 : d.y1) * H : rnd(0, H));
      if (dir === 'down') { p.x = rnd(-.1, 1.1) * W; p.y = first ? rnd(-.05, 1.05) * H : (d.ys ? rnd(d.ys[0], d.ys[1]) * H : -m - rnd(0, H * .12)); }
      else if (dir === 'up') { p.x = rnd(-.05, 1.05) * W; p.y = first ? rnd(0, 1.02) * H : (d.yg ? rt.gy + RV(d.yg) * H : H + m); }
      else if (dir === 'right') { p.x = first ? rnd(-.1, 1.1) * W : -m - rnd(0, W * .25); p.y = yR(); }
      else if (dir === 'left') { p.x = first ? rnd(-.1, 1.1) * W : W + m + rnd(0, W * .25); p.y = yR(); }
      else { p.x = rnd(.02, .98) * W; p.y = yR(); }
      if (p.life && first) p.age = rnd(0, p.life * .9);
      if (d.delay) { if (!first) p.wait = RV(d.delay); else if (Math.random() < .6) p.wait = rnd(0, d.delay[1]); }
      if (d.init) d.init(p, first, rt);
    }
    function stepP(em, p, dt, t, wind, G) {
      if (p.wait > 0) { p.wait -= dt; return false; }
      const d = em.def, dir = d.dir || 'down', wk = d.wk === undefined ? .6 : d.wk;
      p.age += dt; p.ph += p.pw * dt;
      if (d.grav) p.vy += d.grav * dt;
      p.x += (p.vx + wind * wk * (.4 + .8 * p.z) + (d.sway === false ? 0 : Math.cos(p.ph) * p.amp * p.pw)) * dt;
      p.y += p.vy * dt; p.rot += p.rv * dt; p.tum += p.tv * dt;
      if (d.post) d.post(p, dt, t, rt, G);
      if (d.align) p.rot = Math.atan2(p.vy, p.vx + wind * wk);
      const m = p.s * 2 + 60;
      if ((dir !== 'right' && p.x < -m) || (dir !== 'left' && p.x > rt.W + m) || (dir !== 'down' && p.y < -m) || (dir !== 'up' && p.y > rt.H + m)) return true;
      return !!(p.life && p.age > p.life);
    }
    function drawP(em, p, a0, G) {
      const d = em.def; let a = p.a;
      if (p.life) { const f = p.age / p.life; a *= Math.min(1, f / (d.fi || .2), (1 - f) / (d.fo || .3)); }
      if (d.tw) a *= 1 - d.tw + d.tw * (.5 + .5 * Math.sin(p.ph * (d.twf || 3)));
      if (d.gust) a *= 1 - d.gust + d.gust * (.2 + .8 * G);
      const bd = rt.bd; if (bd && p.x > bd.x0 && p.x < bd.x1 && p.y > bd.y0 && p.y < bd.y1) a *= CFG.boardDim;
      if (p.fog) a *= CFG.mistMul;
      a *= a0 * CFG.alphaMul; if (a < .012) return;
      const sp = p.sp; let s = p.s; if (d.grow) s *= 1 + d.grow * (p.life ? p.age / p.life : 0);
      const k = s * rt.dpr / Math.max(sp.width, sp.height);
      let xs = k, ys = k * (d.sy || 1);
      if (d.flap === 'y') ys *= .3 + .7 * Math.abs(Math.cos(p.tum)); else if (d.tv) xs *= Math.max(.2, Math.abs(Math.cos(p.tum)));
      const c = Math.cos(p.rot), sn = Math.sin(p.rot);
      ctx.setTransform(c * xs, sn * xs, -sn * ys, c * ys, p.x * rt.dpr, p.y * rt.dpr);
      ctx.globalAlpha = a > 1 ? 1 : a; ctx.drawImage(sp, -sp.width / 2, -sp.height / 2);
    }
    function fitPools() {
      if (!env) return; const dens = DENS[level] || 0;
      for (const em of env.ems) {
        const d = em.def, max = d.keep ? Math.max(1, Math.round(d.n * (dens >= 1 ? 1 : .6))) : Math.max(1, Math.round(d.n * CFG.countMul * rt.areaK * dens));
        while (em.list.length < max) { const p = {}; initP(em, p, true); em.list.push(p); }
        em.list.length = Math.min(em.list.length, max); em.max = max;
      }
      applyQuality();
    }
    function applyQuality() { if (!env) return; for (const em of env.ems) em.active = em.def.keep ? em.max : Math.max(1, Math.ceil(em.max * quality)); }

    // ── 背景の色づけ（ゆるやかな絵は半分の大きさで1回だけ作る） ──
    function bake() {
      if (!env) return;
      const w = Math.max(2, Math.round(rt.W / 2)), h = Math.max(2, Math.round(rt.H / 2)), gy = rt.gy / 2;
      for (const L of env.layers) {
        if (L.k !== 'wash' && L.k !== 'vig' && L.k !== 'ground') continue;
        const c = L.cv || document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
        if (L.k === 'wash') {
          const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, rgba(L.c1, L.a1)); gr.addColorStop(1, rgba(L.c2, L.a2)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
        } else if (L.k === 'vig') {
          const r0 = Math.min(w, h) * .3, r1 = Math.hypot(w, h) * .55, gr = g.createRadialGradient(w / 2, h * .48, r0, w / 2, h * .48, r1);
          gr.addColorStop(0, rgba(L.c, 0)); gr.addColorStop(.6, rgba(L.c, L.a * .35)); gr.addColorStop(1, rgba(L.c, L.a)); g.fillStyle = gr; g.fillRect(0, 0, w, h);
        } else {
          const hh = L.h * h;
          let gr = g.createLinearGradient(0, gy, 0, gy - hh); gr.addColorStop(0, rgba(L.c, L.a)); gr.addColorStop(1, rgba(L.c, 0)); g.fillStyle = gr; g.fillRect(0, gy - hh, w, hh);
          gr = g.createLinearGradient(0, gy, 0, gy + hh * .4); gr.addColorStop(0, rgba(L.c, L.a)); gr.addColorStop(1, rgba(L.c, 0)); g.fillStyle = gr; g.fillRect(0, gy, w, hh * .4);
        }
        L.cv = c;
      }
      env.bakedGy = rt.gy;
    }
    function drawLayer(L, i, t, a0) {
      const dpr = rt.dpr;
      if (L.k === 'rays') {
        const hh = rt.H * .9, sp = spr('shaft:' + L.c);
        ctx.globalCompositeOperation = 'lighter';
        for (let j = 0; j < L.n; j++) {
          const w = L.w * rt.sizeK * (1 + .35 * Math.sin(j * 2.7 + t * .17));
          const x = (j + .5) / L.n * rt.W * 1.15 - rt.W * .08 + Math.sin(t * .1 + j * 2.3) * rt.W * .03 + (L.sweep ? Math.sin(t * L.sweep + j * 2.1) * rt.W * .25 : 0);
          const sk = L.sweep ? Math.sin(t * L.sweep * .8 + j * 1.3) * .5 : L.skew;
          const al = L.a * (.55 + .45 * Math.sin(t * (L.sp || .4) + j * 1.9)) * a0 * CFG.raysMul; if (al < .006) continue;
          ctx.globalAlpha = al; ctx.setTransform(w / 64 * dpr, 0, sk * hh / 256 * dpr, hh / 256 * dpr, x * dpr, 0); ctx.drawImage(sp, -32, 0);
        }
        ctx.globalCompositeOperation = 'source-over'; return;
      }
      if (L.k === 'torch') {
        const fl = clamp(.78 + .22 * Math.sin(t * 13 + i) + .14 * Math.sin(t * 23 + i * 2) * Math.sin(t * 5), .35, 1.1), r = L.r * rt.W;
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(L.a * fl * a0, 0, 1); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.drawImage(spr('glow:' + L.c), L.x * rt.W - r, L.y * rt.H - r, r * 2, r * 2); ctx.globalCompositeOperation = 'source-over'; return;
      }
      if (L.k === 'cycle') {
        const P = [[.18, .5], [.84, .38], [.5, .8]];
        ctx.globalCompositeOperation = 'lighter'; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        for (let j = 0; j < 3; j++) {
          const hue = (Math.round(((t * 14 + j * 120) % 360) / 6) * 6) % 360, r = (.5 + .08 * Math.sin(t * .5 + j)) * rt.W;
          ctx.globalAlpha = clamp(L.a * a0 * (.75 + .25 * Math.sin(t * .8 + j * 2)), 0, 1); ctx.drawImage(spr('glow:' + hsl(hue)), P[j][0] * rt.W - r, P[j][1] * rt.H - r, r * 2, r * 2);
        }
        ctx.globalCompositeOperation = 'source-over'; return;
      }
      if (L.k === 'sweep') {
        const P = L.period || 7, ph = (t % P) / P, dur = .26; if (ph > dur) return;
        const f = ph / dur, x = -.3 * rt.W + f * 1.6 * rt.W, w = 110 * rt.sizeK, hh = rt.H;
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(a0 * L.a * Math.sin(f * Math.PI), 0, 1);
        ctx.setTransform(w / 64 * dpr, 0, .55 * hh / 256 * dpr, hh / 256 * dpr, x * dpr, 0); ctx.drawImage(spr('shaft:255,255,255'), -32, 0); ctx.globalCompositeOperation = 'source-over'; return;
      }
      if (!L.cv) return;
      let m = 1; if (L.pulse) m += L.pulse[1] * Math.sin(t * L.pulse[0] + i);
      if (L.flick) m = .3 + .7 * Math.abs(Math.sin(t * 29) * Math.sin(t * 6.3 + i));
      ctx.globalAlpha = clamp(a0 * m, 0, 1); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(L.cv, 0, 0, cv.width, cv.height);
    }

    // ── 環境ごとの専用演出（座標は CSS px） ──
    function strokeBolt(pts, c, al) {
      al *= CFG.boltMul; if (al <= .01) return; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      for (const [w, a, col] of [[8 * rt.sizeK, .16, c], [4 * rt.sizeK, .4, c], [1.8 * rt.sizeK, 1, '255,255,255']]) {
        ctx.lineWidth = w; ctx.strokeStyle = rgba(col, clamp(a * al, 0, 1)); ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
      }
    }
    function fxLightning(o2, dt, S) {
      if (S.lt === undefined) { S.lt = rnd(o2.gap[0] * .4, o2.gap[1] * .8); S.fl = 0; S.bl = 0; S.re = 0; }
      S.lt -= dt;
      if (S.lt <= 0) {
        S.lt = rnd(o2.gap[0], o2.gap[1]); S.fl = 1; S.re = rnd(.14, .26);
        if (o2.bolt) {
          const x0 = rnd(.12, .88) * rt.W; S.bolt = boltPts(x0, -8, x0 + rnd(-.18, .18) * rt.W, rnd(.22, o2.zone || .4) * rt.H, .5);
          const mid = S.bolt[(S.bolt.length * .45) | 0]; S.br = boltPts(mid[0], mid[1], mid[0] + rnd(-.2, .2) * rt.W * .5, mid[1] + rnd(.08, .18) * rt.H, .5); S.bl = 1;
        }
      }
      if (S.re > 0) { S.re -= dt; if (S.re <= 0) S.fl = Math.max(S.fl, .75); }
      if (S.fl > 0) { S.fl = Math.max(0, S.fl - dt * 3.4); if (CFG.tint) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(o2.flash * S.fl * am, 0, 1); ctx.fillStyle = 'rgb(' + o2.c + ')'; ctx.fillRect(0, 0, rt.W, rt.H); } }   // 画面の色が変わるフラッシュは tint のときだけ
      if (S.bl > 0 && S.bolt) { S.bl = Math.max(0, S.bl - dt * 4.5); strokeBolt(S.bolt, o2.c, S.bl * am); strokeBolt(S.br, o2.c, S.bl * am * .7); }
      ctx.globalCompositeOperation = 'source-over';
    }
    function fxArcs(o2, dt, S) {
      S.arcs = S.arcs || []; S.next = (S.next === undefined ? rnd(.3, 1) : S.next) - dt;
      if (S.next <= 0) {
        S.next = rnd(o2.gap[0], o2.gap[1]); S.flare = 1;
        for (let i = 0, n = Math.random() < .35 ? 2 : 1; i < n; i++) {
          const x0 = rnd(.06, .94) * rt.W, y0 = rnd(.04, .34) * rt.H, ang = rnd(0, TAU), len = rnd(70, 190) * rt.sizeK;
          S.arcs.push({ pts: boltPts(x0, y0, x0 + Math.cos(ang) * len, y0 + Math.sin(ang) * len, .55), life: rnd(.09, .2), age: 0 });
        }
      }
      if (S.flare > 0) { S.flare = Math.max(0, S.flare - dt * 6); if (CFG.tint) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(.07 * S.flare * am, 0, 1); ctx.fillStyle = 'rgb(' + o2.c + ')'; ctx.fillRect(0, 0, rt.W, rt.H); } }
      for (let i = S.arcs.length - 1; i >= 0; i--) {
        const a = S.arcs[i]; a.age += dt; if (a.age > a.life) { S.arcs.splice(i, 1); continue; }
        if (Math.random() < .22) continue;
        const al = (1 - a.age / a.life) * am; strokeBolt(a.pts, o2.c, al);
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(al * .8, 0, 1); const r = 26 * rt.sizeK, g = spr('glow:' + o2.c);
        for (const p of [a.pts[0], a.pts[a.pts.length - 1]]) ctx.drawImage(g, p[0] - r, p[1] - r, r * 2, r * 2);
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    function fxWaves(t) {
      const f = spr('foam');
      for (const L of [{ sp: 22, ph: 0, amp: 10, al: .6, sc: 1, dy: -6 }, { sp: -15, ph: 1.7, amp: 7, al: .42, sc: 1.4, dy: -20 }]) {
        const w = 512 * L.sc, h = 56 * L.sc, off = (((t * L.sp) % w) + w) % w, y = rt.gy + L.dy + Math.sin(t * .8 + L.ph) * L.amp;
        ctx.globalAlpha = clamp(am * L.al * .6 * (.78 + .22 * Math.sin(t * .6 + L.ph)), 0, 1);
        for (let x = -off; x < rt.W; x += w) ctx.drawImage(f, x, y, w, h);
      }
    }
    function fxShimmer(t) {
      ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (let i = 0; i < 5; i++) {
        const ph = (t * 14 + i * 46) % 230, a = am * .07 * Math.sin(Math.PI * ph / 230); if (a < .004) continue;
        const base = rt.gy - ph; ctx.strokeStyle = 'rgba(255,236,190,' + a + ')'; ctx.beginPath();
        for (let x = 0; x <= rt.W + 20; x += 20) { const y = base + Math.sin(x * .035 + t * 2.2 + i * 1.7) * 4; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
    }
    function fxRipples(S, dt) {
      const R = S.rip; if (!R.length) return;
      for (let i = R.length - 1; i >= 0; i--) {
        const r = R[i]; r.age += dt; const f = r.age / (r.dur || .9); if (f >= 1) { R.splice(i, 1); continue; }
        ctx.lineWidth = (r.sc || 1) < .8 ? 1 : 1.6;
        for (let k = 0; k < 2; k++) {
          const ff = f - k * .22; if (ff <= 0) continue; const rad = (6 + 34 * ff) * rt.sizeK * (r.sc || 1);
          ctx.strokeStyle = 'rgba(200,230,250,' + (am * .55 * (1 - ff)) + ')'; ctx.beginPath(); ctx.ellipse(r.x, r.y, rad, rad * .32, 0, 0, TAU); ctx.stroke();
        }
      }
    }
    // 砂ぼこり・爆煙のふわっとした広がり（rt.puff で出す）
    function fxPuffs(S, dt, c) {
      const P = S.puff; if (!P.length) return; const sp = spr('fog:' + (c || '170,160,150'));
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]; p.age += dt; const f = p.age / 1.1; if (f >= 1) { P.splice(i, 1); continue; }
        const s = (36 + 90 * Math.sqrt(f)) * p.sc * rt.sizeK;
        ctx.globalAlpha = clamp(am * .8 * (1 - f) * Math.min(1, f * 8) * CFG.opacity, 0, 1); ctx.drawImage(sp, p.x - s / 2, p.y - s * .62 - f * 10, s, s * .8);
      }
    }

    // ── ノイズ・オーロラ・コード雨などの専用演出（env の under / over に並べて使う。座標は CSS px） ──
    function noiseFill(tile, x, y, w, h, al, cell, ox, oy, full) {
      if (al < .004) return;
      const ts = tile.width * cell; ctx.save(); ctx.globalAlpha = al > 1 ? 1 : al; ctx.imageSmoothingEnabled = false;
      if (!full) { ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); }
      const sx = x - (((ox % ts) + ts) % ts), sy = y - (((oy % ts) + ts) % ts);
      for (let yy = sy; yy < y + h; yy += ts) for (let xx = sx; xx < x + w; xx += ts) ctx.drawImage(tile, xx, yy, ts, ts);
      ctx.restore();
    }
    const FX = {
      // 白黒ノイズ（fam:'tv'=砂嵐 / 'grain'=フィルムの粒）。ときどき濃くなる(burst)・下へ流れる濃い帯(bar)
      noise(o, dt, t, S) {
        const A = am * CFG.opacity; if (A < .01) return;
        const tiles = noiseTiles(o.fam || 'tv'), cell = o.cell || 2;
        S.acc = (S.acc || 0) + dt;
        if (S.idx === undefined || S.acc >= 1 / ((o.fps || 20) * (level >= 2 ? 1 : .6) * Math.max(.5, quality))) {
          S.acc = 0; let n = (Math.random() * tiles.length) | 0; if (n === S.idx) n = (n + 1) % tiles.length;
          S.idx = n; S.ox = rnd(0, 999); S.oy = rnd(0, 999); S.fl = o.flick ? 1 + rnd(-o.flick, o.flick) : 1;
          S.tear = S.bd > 0 ? [rnd(0, 1), rnd(0, 1), rnd(0, 1), rnd(0, 1)] : null;
        }
        let b = 0;
        if (o.burst) {
          S.bt = (S.bt === undefined ? rnd(o.burst.gap[0], o.burst.gap[1]) : S.bt) - dt;
          if (S.bt <= 0) { S.bt = rnd(o.burst.gap[0], o.burst.gap[1]); S.bd = rnd(o.burst.dur[0], o.burst.dur[1]); }
          if (S.bd > 0) { S.bd -= dt; b = o.burst.a; }
        }
        const tile = tiles[S.idx];
        noiseFill(tile, 0, 0, rt.W, rt.H, (o.a * S.fl + b) * A, cell, S.ox, S.oy, true);
        if (o.bar) {
          const bh = rt.H * o.bar.h, y = (((t * o.bar.sp) % 1.4) - .2) * rt.H;
          noiseFill(tile, 0, y, rt.W, bh, o.bar.a * A, cell, S.ox + 77, S.oy + 31, false);
          ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = A * .14; ctx.fillStyle = '#fff'; ctx.fillRect(0, y, rt.W, 1.5); ctx.globalCompositeOperation = 'source-over';
        }
        if (S.tear) { ctx.fillStyle = '#fff'; ctx.globalAlpha = A * .4; for (const r of S.tear) ctx.fillRect(0, r * rt.H, rt.W, 1); }
      },
      // 古いフィルム：粒・ちらつき・縦の傷・ほこり・髪の毛
      film(o, dt, t, S) {
        const A = am * CFG.opacity; if (A < .01) return;
        const W = rt.W, H = rt.H, tiles = noiseTiles('grain');
        S.acc = (S.acc || 0) + dt;
        if (!S.sc || S.acc >= 1 / ((o.fps || 16) * (level >= 2 ? 1 : .6))) {
          S.acc = 0; let n = (Math.random() * tiles.length) | 0; if (n === S.idx) n = (n + 1) % tiles.length;
          S.idx = n; S.ox = rnd(0, 999); S.oy = rnd(0, 999); S.fl = rnd(-1, 1);
          S.sc = (S.sc || []).filter(s => --s.n > 0);
          if (Math.random() < .2) { const x = rnd(.04, .96) * W, y0 = rnd(0, .4) * H; S.sc.push({ x, xm: x + rnd(-1.2, 1.2), y0, y1: y0 + rnd(.5, 1.1) * H, w: rnd(.6, 1.5), dark: Math.random() < .3, a: rnd(.3, .65), n: 2 + ((Math.random() * 5) | 0) }); }
          S.sp = []; for (let i = 0, k = (Math.random() * 4) | 0; i < k; i++) S.sp.push({ x: rnd(0, W), y: rnd(0, H), rx: rnd(.7, 2.4), ry: rnd(.7, 2), dark: Math.random() < .6, a: rnd(.4, .8) });
          if (Math.random() < .07) S.hair = { x: rnd(.1, .9) * W, y: rnd(.1, .9) * H, a: rnd(0, TAU), l: rnd(8, 18), c: rnd(-6, 6), dark: Math.random() < .6, n: 2 + ((Math.random() * 3) | 0) };
          else if (S.hair && --S.hair.n <= 0) S.hair = null;
        }
        noiseFill(tiles[S.idx], 0, 0, W, H, o.a * A, o.cell || 2, S.ox, S.oy, true);
        ctx.globalAlpha = Math.abs(S.fl) * (o.flick || .05) * A; ctx.fillStyle = S.fl > 0 ? '#fff' : '#000'; ctx.fillRect(0, 0, W, H);
        ctx.lineCap = 'round';
        for (const s of S.sc) { ctx.globalAlpha = s.a * A; ctx.strokeStyle = s.dark ? '#000' : '#fff'; ctx.lineWidth = s.w; ctx.beginPath(); ctx.moveTo(s.x, s.y0); ctx.lineTo(s.xm, (s.y0 + s.y1) / 2); ctx.lineTo(s.x, s.y1); ctx.stroke(); }
        for (const d of S.sp) { ctx.globalAlpha = d.a * A; ctx.fillStyle = d.dark ? '#000' : '#fff'; ctx.beginPath(); ctx.ellipse(d.x, d.y, d.rx, d.ry, 0, 0, TAU); ctx.fill(); }
        if (S.hair) { const h = S.hair, ca = Math.cos(h.a), sa = Math.sin(h.a); ctx.globalAlpha = .7 * A; ctx.strokeStyle = h.dark ? '#000' : '#fff'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.quadraticCurveTo(h.x + ca * h.l * .5 - sa * h.c, h.y + sa * h.l * .5 + ca * h.c, h.x + ca * h.l, h.y + sa * h.l); ctx.stroke(); }
      },
      // グリッチ：ときどき数十分の1秒だけ、ノイズの帯・白黒の線・赤青のズレ線が走る
      glitch(o, dt, t, S) {
        const A = am * CFG.opacity; if (A < .01) return;
        const W = rt.W, H = rt.H, tiles = noiseTiles('tv');
        if (S.next === undefined) { S.next = rnd(.5, 1.6); S.dur = 0; S.sub = 0; S.bars = []; S.idx = 0; S.ox = 0; S.oy = 0; S.acc = 0; }
        S.next -= dt; S.acc += dt;
        if (S.dur <= 0 && S.next <= 0) { S.dur = rnd(.14, .5); S.next = rnd(1.4, 3.8); S.sub = 0; }
        if (S.acc > 1 / 14) { S.acc = 0; S.idx = (Math.random() * tiles.length) | 0; S.ox = rnd(0, 999); S.oy = rnd(0, 999); }
        const on = S.dur > 0;
        if (on) {
          S.dur -= dt; S.sub -= dt;
          if (S.sub <= 0) {
            S.sub = rnd(.03, .08); S.bars = [];
            for (let i = 0, n = 3 + ((Math.random() * 6) | 0); i < n; i++) {
              const h = pick([2, 3, 5, 8, 14, 26]) * rnd(.8, 1.2), full = Math.random() < .55, w = full ? W : rnd(.25, .8) * W, r = Math.random();
              S.bars.push({ x: full ? 0 : rnd(0, W - w), y: rnd(0, H), w, h, type: r < .36 ? 0 : r < .5 ? 1 : r < .64 ? 2 : r < .86 ? 3 : 4 });
            }
          }
        } else S.bars = [];
        noiseFill(tiles[S.idx], 0, 0, W, H, (on ? .12 : (o.base || .04)) * A, 2, S.ox, S.oy, true);
        const L = A * (o.a || .8);
        for (const b of S.bars) {
          if (b.type === 0) noiseFill(tiles[S.idx], b.x, b.y, b.w, b.h, .6 * L, 2, S.ox + b.y, S.oy, false);
          else if (b.type === 1) { ctx.globalAlpha = .35 * L; ctx.fillStyle = '#fff'; ctx.fillRect(b.x, b.y, b.w, b.h); }
          else if (b.type === 2) { ctx.globalAlpha = .5 * L; ctx.fillStyle = '#000'; ctx.fillRect(b.x, b.y, b.w, b.h); }
          else if (b.type === 3) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .4 * L; ctx.fillStyle = '#00e5ff'; ctx.fillRect(b.x, b.y, b.w, Math.max(1.5, b.h * .45)); ctx.fillStyle = '#ff2a8a'; ctx.fillRect(b.x + 3, b.y + b.h * .5, b.w, Math.max(1.5, b.h * .35)); ctx.globalCompositeOperation = 'source-over'; }
          else { noiseFill(tiles[S.idx], b.x, b.y, Math.min(b.w, 70), Math.max(8, b.h), .75 * L, 2, S.ox, S.oy + b.x, false); ctx.globalAlpha = .3 * L; ctx.fillStyle = '#fff'; ctx.fillRect(b.x, b.y + b.h, Math.min(b.w, 70) * 1.6, 1); }
        }
      },
      // ブラウン管：走査線・流れる帯・ちらつく線・うっすらノイズ
      crt(o, dt, t, S) {
        const A = am * CFG.opacity; if (A < .01) return; const W = rt.W, H = rt.H;
        if (o.scan) {
          if (!S.pat) S.pat = ctx.createPattern(mk(1, 4, g => { g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, 1, 1, 1); g.fillStyle = '#000'; g.fillRect(0, 2, 1, 2); }), 'repeat');
          ctx.save(); ctx.globalAlpha = A * o.scan * (.88 + .12 * Math.sin(t * 37)); ctx.fillStyle = S.pat; ctx.translate(0, ((t * (o.crawl || 5)) % 4) - 4); ctx.fillRect(0, 0, W, H + 4); ctx.restore();
        }
        if (o.roll) {
          const y = (((t * (o.rs || .1)) % 1.5) - .3) * H;
          ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = A * o.roll; ctx.drawImage(spr('band'), 0, y, W, H * (o.rh || .22)); ctx.globalCompositeOperation = 'source-over';
        }
        if (o.noise) {
          const tiles = noiseTiles('grain'); S.acc = (S.acc || 0) + dt;
          if (S.idx === undefined || S.acc > 1 / 20) { S.acc = 0; S.idx = (Math.random() * tiles.length) | 0; S.ox = rnd(0, 999); S.oy = rnd(0, 999); }
          noiseFill(tiles[S.idx], 0, 0, W, H, o.noise * 4 * A, 2, S.ox, S.oy, true);
        }
        if (o.jitter) {
          S.jt = (S.jt === undefined ? rnd(.6, 2) : S.jt) - dt;
          if (S.jt <= 0) { S.jt = rnd(.8, 3.2); S.jy = rnd(.05, .95) * H; S.jl = .09; }
          if (S.jl > 0) { S.jl -= dt; ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = '#fff'; ctx.globalAlpha = A * .22; ctx.fillRect(0, S.jy, W, 1.6); ctx.globalAlpha = A * .09; ctx.fillRect(0, S.jy + 3, W, 4); ctx.globalCompositeOperation = 'source-over'; }
        }
      },
      // コード雨（緑の文字が縦に流れる。先頭だけ白っぽい）
      code(o, dt, t, S) {
        const A = am * CFG.opacity; if (A < .01) return;
        const W = rt.W, H = rt.H, at = glyphAtlas(o.c || '70,255,170'), gs = 13 * rt.sizeK, gh = gs * 1.3;
        const want = Math.max(4, Math.round(W / (gs * 1.35) * (DENS[level] || 1) * Math.max(.5, quality)));
        const mkcol = (x, first) => { const L = 6 + ((Math.random() * 10) | 0); return { x, y: first ? rnd(-.4, 1) * H : -rnd(0, 60), v: rnd(90, 230) * rt.sizeK, len: L, sc: rnd(.75, 1.1), wait: first ? rnd(0, 4) : rnd(.4, 4), a: rnd(.55, 1), g: Array.from({ length: L }, () => (Math.random() * at.n) | 0) }; };
        if (!S.cols || S.W !== W || S.cols.length !== want) { S.W = W; S.cols = []; for (let i = 0; i < want; i++) S.cols.push(mkcol((i + .5) / want * W + rnd(-3, 3), true)); }
        ctx.globalCompositeOperation = 'lighter';
        for (const c of S.cols) {
          if (c.wait > 0) { c.wait -= dt; continue; }
          c.y += c.v * dt; if (Math.random() < dt * 8) c.g[(Math.random() * c.len) | 0] = (Math.random() * at.n) | 0;
          const ch = gh * c.sc, cw = gs * c.sc;
          if (c.y - c.len * ch > H) { Object.assign(c, mkcol(c.x, false)); continue; }
          for (let i = 0; i < c.len; i++) {
            const y = c.y - i * ch; if (y < -ch || y > H) continue;
            const f = 1 - i / c.len; ctx.globalAlpha = A * (o.a || .8) * c.a * (i === 0 ? 1 : f * f) * .85;
            ctx.drawImage(at.cv, c.g[i] * at.gw, i === 0 ? at.gh : 0, at.gw, at.gh, c.x - cw / 2, y - ch / 2, cw, ch);
          }
        }
        ctx.globalCompositeOperation = 'source-over';
      },
      // オーロラ（カーテンを何十本も並べて、ゆらゆら波打たせる）
      aurora(o, dt, t, S) {
        const A = am * CFG.opacity; if (A < .01) return; const W = rt.W, H = rt.H;
        const N = Math.round(44 * Math.max(.6, DENS[level] || 1) * (quality < .6 ? .7 : 1)), sw = (W + 60) / (N - 1) * 4;   // 三角形のふちを「間隔の4倍」の幅で重ねると、ちょうど縦すじが出ない
        ctx.globalCompositeOperation = 'lighter';
        o.rib.forEach((r, j) => {
          const sp = spr('curtain:' + r.c);
          for (let i = 0; i < N; i++) {
            const u = i / (N - 1), x = u * (W + 60) - 30, ph = u * r.f + t * r.sp + j * 1.7;
            const yb = (r.y + Math.sin(ph) * r.amp + Math.sin(ph * 2.3 + t * .4) * r.amp * .4) * H;
            const hh = r.h * H * (.62 + .38 * Math.sin(u * r.f * 1.7 - t * .5 * (r.sp > 0 ? 1 : -1) + j));
            ctx.globalAlpha = o.a * A * (.35 + .65 * Math.pow(.5 + .5 * Math.sin(u * r.f * 2.3 + t * .7 + j * 2.1), 1.5));
            ctx.drawImage(sp, x - sw / 2, yb - hh, sw, hh);
          }
        });
        ctx.globalCompositeOperation = 'source-over';
      },
      // 水の底に揺れる光の網（2枚のもようを逆向きに動かして重ねる）
      caustics(o, dt, t, S) {
        const A = am * CFG.opacity; if (A < .01) return; const W = rt.W, H = rt.H, tl = causticTiles(), ts = 280 * Math.max(.8, rt.sizeK);
        ctx.globalCompositeOperation = 'lighter';
        [[0, 11, 7, .7], [1, -8, 9, .3]].forEach(([k, vx, vy, af], j) => {
          const ox = (((t * vx) % ts) + ts) % ts, oy = (((t * vy) % ts) + ts) % ts;
          ctx.globalAlpha = o.a * A * af * (.7 + .3 * Math.sin(t * .8 + j * 2));
          for (let yy = -oy; yy < H; yy += ts) for (let xx = -ox; xx < W; xx += ts) ctx.drawImage(tl[k], xx, yy, ts, ts);
        });
        ctx.globalCompositeOperation = 'source-over';
      },
      // 遠くの爆発（ぽっと光って、砂煙と破片が飛ぶ）
      blasts(o, dt, t, S) {
        const A = am * CFG.opacity; if (A < .01) return;
        S.next = (S.next === undefined ? rnd(.8, 2) : S.next) - dt; S.fl = S.fl || []; S.db = S.db || [];
        if (S.next <= 0) {
          S.next = rnd(o.gap[0], o.gap[1]); const x = rnd(.08, .92) * rt.W, y = rt.gy + rnd(-.03, .09) * rt.H;
          S.fl.push({ x, y, age: 0 }); rt.puff(x, y - 4, rnd(.9, 1.5));
          for (let i = 0; i < 8; i++) S.db.push({ x, y, vx: rnd(-130, 130), vy: rnd(-280, -100), age: 0, life: rnd(.6, 1.1), r: rnd(2.5, 5), rot: rnd(0, TAU), rv: rnd(-8, 8) });
        }
        ctx.globalCompositeOperation = 'lighter';
        for (let i = S.fl.length - 1; i >= 0; i--) {
          const f = S.fl[i]; f.age += dt; if (f.age > .35) { S.fl.splice(i, 1); continue; }
          const r = (46 + f.age * 110) * rt.sizeK; ctx.globalAlpha = A * .36 * (1 - f.age / .35); ctx.drawImage(spr('glow:255,170,80'), f.x - r, f.y - r * .8, r * 2, r * 1.6);
        }
        ctx.globalCompositeOperation = 'source-over'; const pb = spr('pebble:96,86,76');
        for (let i = S.db.length - 1; i >= 0; i--) {
          const d = S.db[i]; d.age += dt; if (d.age > d.life) { S.db.splice(i, 1); continue; }
          d.vy += 560 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.rot += d.rv * dt; const s = d.r * 2 * rt.sizeK;
          ctx.globalAlpha = A * .9 * (1 - d.age / d.life); ctx.save(); ctx.translate(d.x, d.y); ctx.rotate(d.rot); ctx.drawImage(pb, -s / 2, -s / 2, s, s); ctx.restore();
        }
      },
    };
    function runFx(arr, pre, dt, t, S) {
      ctx.setTransform(rt.dpr, 0, 0, rt.dpr, 0, 0);
      for (let i = 0; i < arr.length; i++) { const f = arr[i], k = pre + i; ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; if (FX[f.k]) FX[f.k](f, dt, t, S[k] || (S[k] = {})); }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }

    // ── 1コマの描画 ──
    function render(dt) {
      const t = time, def = env.def, a0 = am * CFG.opacity, S = env.s;
      const wind = def.w ? def.w[0] + def.w[1] * (.6 * Math.sin(t * .37) + .4 * Math.sin(t * .91 + 1.3)) : 0;
      const G = Math.pow(Math.max(0, Math.sin(t * .19 + 1.2)), 2.5);
      for (let i = 0; i < env.layers.length; i++) drawLayer(env.layers[i], i, t, a0);
      if (def.under) runFx(def.under, 'u', dt, t, S);   // 粒より下に描く専用演出（オーロラ・水の光 など）
      for (const em of env.ems) {
        ctx.globalCompositeOperation = em.def.blend || 'source-over';
        for (let i = 0, L = em.list, n = em.active; i < n; i++) {
          const p = L[i];
          if (stepP(em, p, dt, t, wind, G)) { initP(em, p, false); continue; }
          if (p.wait > 0 || p.hide) continue;
          drawP(em, p, a0, G);
        }
      }
      ctx.globalCompositeOperation = 'source-over'; ctx.setTransform(rt.dpr, 0, 0, rt.dpr, 0, 0); ctx.globalAlpha = 1;   // ← 直前の粒の透明度を持ち越さない
      if (def.waves) fxWaves(t);
      if (def.shimmer) fxShimmer(t);
      if (def.ripples) fxRipples(S, dt);
      if (S.puff.length) fxPuffs(S, dt, def.puffC);
      if (def.lightning) fxLightning(def.lightning, dt, S);
      if (def.arcs) fxArcs(def.arcs, dt, S);
      if (def.over) runFx(def.over, 'o', dt, t, S);   // 粒より上に描く専用演出（白黒ノイズ・コード雨 など）
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    function buildEnv(k) {
      const def = ENVS[k];
      // 背景の色づけ（wash/vig/ground/torch/cycle/sweep）は CFG.tint が true のときだけ。ふだんは光の筋(rays)だけ残す
      env = { key: k, def, layers: (def.layers || []).filter(l => CFG.tint || l.k === 'rays').map(l => Object.assign({}, l)), ems: (def.em || []).filter(d => CFG.birds || !(typeof d.spr === 'string' && d.spr.indexOf('bird') === 0)).map(d => ({ def: d, list: [], max: 0, active: 0 })), s: { rip: [], puff: [] }, bakedGy: 0 };
      measure(); fitPools(); bake(); return env;
    }

    function frame(now) {
      raf = 0; if (dead || document.hidden) return;
      const iv = now - lastDraw;
      if (iv < 14) { raf = requestAnimationFrame(frame); return; }
      const t0 = performance.now(); lastDraw = now; const dt = Math.min(.05, iv / 1000); time += dt;
      if (!rt.W && !resize()) { setTimeout(schedule, 250); return; }
      if (wantKey !== key) {
        am = Math.max(0, am - dt / .6);
        if (am <= 0) { key = wantKey; env = (key && ENVS[key]) ? buildEnv(key) : null; if (!env) env = null; }
      } else if (env) am = Math.min(1, am + dt / 1.5);
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, cv.width, cv.height);
      if (env && am > 0) {
        if (++mc % 40 === 0 && measure() && Math.abs(rt.gy - env.bakedGy) > 4) bake();
        render(dt);
      }
      const ms = performance.now() - t0; ivSum += iv; msSum += ms; ivN++;
      if (ivN >= 60) {
        const ivAvg = ivSum / ivN; lastMs = msSum / ivN;
        if (ivAvg > 26 || lastMs > 5) { goodN = 0; if (quality > .36) { quality = Math.max(.35, quality - .15); applyQuality(); } }
        else if (ivAvg < 19 && lastMs < 2.5) { if (++goodN >= 10 && quality < 1) { quality = Math.min(1, quality + .1); goodN = 0; applyQuality(); } }
        else goodN = 0;
        ivSum = 0; msSum = 0; ivN = 0;
      }
      if (env || am > 0 || wantKey !== key) raf = requestAnimationFrame(frame);
      else cv.style.display = 'none';
    }
    function schedule() { if (raf || document.hidden || dead) return; lastDraw = performance.now(); ivSum = 0; msSum = 0; ivN = 0; raf = requestAnimationFrame(frame); }
    function apply() {
      wantKey = (level > 0 && reqKey && ENVS[reqKey]) ? reqKey : '';
      if (!wantKey && !env && am <= 0) return;
      if (!ensure()) return;
      if (wantKey) { cv.style.display = 'block'; if (!rt.W) resize(); }
      schedule();
    }
    const self = {
      set(k) { reqKey = k || ''; apply(); },
      relevel() { level = o.level !== undefined ? o.level : getLevel(); if (env) fitPools(); apply(); },
      resume() { if (env || am > 0) schedule(); },
      stats() { return { env: key, want: wantKey, alpha: +am.toFixed(2), quality: +quality.toFixed(2), ms: +lastMs.toFixed(2), canvas: cv ? cv.width + '×' + cv.height : '-', gy: Math.round(rt.gy), particles: env ? env.ems.reduce((s, e) => s + e.active, 0) : 0 }; },
      destroy() { dead = true; if (raf) cancelAnimationFrame(raf); if (cv && cv.parentNode) cv.parentNode.removeChild(cv); const i = RUNNERS.indexOf(self); if (i >= 0) RUNNERS.splice(i, 1); },
    };
    RUNNERS.push(self);
    return self;
  }

  // ════════════════════════════════════════════════════════
  //  ゲーム画面とのつなぎ（バトル画面が出ている間、ダンジョン／階の env を見て自動で出す）
  // ════════════════════════════════════════════════════════
  let GR = null, forced = null;
  function curKey() {
    try {
      if (typeof currentDungeonKey === 'undefined' || currentDungeonKey == null) return '';
      const d = (typeof DUNGEON_DATA !== 'undefined') ? DUNGEON_DATA[currentDungeonKey] : null;
      let k = (d && d.env) || '';
      if (typeof currentDungeonBattles !== 'undefined' && currentDungeonBattles) {
        const b = currentDungeonBattles[typeof currentBattleIndex !== 'undefined' ? currentBattleIndex : 0];
        if (b && b.env) k = b.env;
      }
      return k;
    } catch (e) { return ''; }
  }
  function poll() {
    const g = document.getElementById('game');
    const dg = document.getElementById('dungeon');   // 敵モンスターが表示される中央のエリア（盤面・パーティー・ステータスバーは含まない）
    const shown = !!(g && g.style.display && g.style.display !== 'none');
    let k = '';
    if (shown) k = forced !== null ? forced : curKey();
    if (!GR) { if (!k || !dg) return; GR = createRunner(dg, { z: CFG.z, groundSel: '#enemy-area', gy: .8 }); }
    GR.set(k);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) RUNNERS.forEach(r => r.resume()); });
  function start() { if (document.getElementById('game')) { if (window.PowerSave) PowerSave.every(poll, 250, 1000, PowerSave.gameShown); else setInterval(poll, 250); } }   // バトル画面が出ていないときは間隔をあける（js/power-save.js）
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  window.EnvFx = {
    cfg: CFG,
    list() { return Object.keys(ENVS).map(k => [k, ENVS[k].label]); },
    groups() { return GROUPS.map(g => [g[0], g[1].filter(k => ENVS[k]).map(k => [k, ENVS[k].label])]); },   // ツールのプルダウン用：[[グループ名, [[key, 名前], …]], …]
    mount(host, opts) { const r = createRunner(host, opts); return { set: r.set, destroy: r.destroy, stats: r.stats, runner: r }; },
    force(v) { forced = (v === null || v === undefined || v === '') ? null : String(v); poll(); },
    getLevel,
    setLevel(n) { try { localStorage.setItem(CFG.lsKey, String(clamp(parseInt(n, 10) || 0, 0, 3))); } catch (e) {} RUNNERS.forEach(r => r.relevel()); },
    stats() { return GR ? GR.stats() : null; },
  };
})();
