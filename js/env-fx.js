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
//   ■ 環境のキー（16種類）
//     volcano 火山 / snowfield 雪原 / forest 森 / autumn 秋の森 / grassland 草原 / desert 砂漠
//     wasteland 荒地 / swamp 沼地 / tower 塔 / cave 洞窟 / icecave 冷たい洞窟 / powerplant 発電所
//     beach ビーチ / mountain 山道 / crystal 水晶の洞窟 / arena 闘技場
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
  };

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

    rt.ripple = (x, y) => { if (env && env.s.rip.length < 24) env.s.rip.push({ x, y, age: 0 }); };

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
      p.sp = spr(sk0); p.fog = sk0.indexOf('fog') === 0;   // 霧・雲・煙の粒は別枠でうすくする（CFG.mistMul）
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
      const R = S.rip; if (!R.length) return; ctx.lineWidth = 1.6;
      for (let i = R.length - 1; i >= 0; i--) {
        const r = R[i]; r.age += dt; const f = r.age / .9; if (f >= 1) { R.splice(i, 1); continue; }
        for (let k = 0; k < 2; k++) {
          const ff = f - k * .22; if (ff <= 0) continue; const rad = (6 + 34 * ff) * rt.sizeK;
          ctx.strokeStyle = 'rgba(200,230,250,' + (am * .55 * (1 - ff)) + ')'; ctx.beginPath(); ctx.ellipse(r.x, r.y, rad, rad * .32, 0, 0, TAU); ctx.stroke();
        }
      }
    }

    // ── 1コマの描画 ──
    function render(dt) {
      const t = time, def = env.def, a0 = am * CFG.opacity, S = env.s;
      const wind = def.w ? def.w[0] + def.w[1] * (.6 * Math.sin(t * .37) + .4 * Math.sin(t * .91 + 1.3)) : 0;
      const G = Math.pow(Math.max(0, Math.sin(t * .19 + 1.2)), 2.5);
      for (let i = 0; i < env.layers.length; i++) drawLayer(env.layers[i], i, t, a0);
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
      if (def.lightning) fxLightning(def.lightning, dt, S);
      if (def.arcs) fxArcs(def.arcs, dt, S);
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    function buildEnv(k) {
      const def = ENVS[k];
      // 背景の色づけ（wash/vig/ground/torch/cycle/sweep）は CFG.tint が true のときだけ。ふだんは光の筋(rays)だけ残す
      env = { key: k, def, layers: def.layers.filter(l => CFG.tint || l.k === 'rays').map(l => Object.assign({}, l)), ems: def.em.map(d => ({ def: d, list: [], max: 0, active: 0 })), s: { rip: [] }, bakedGy: 0 };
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
    mount(host, opts) { const r = createRunner(host, opts); return { set: r.set, destroy: r.destroy, stats: r.stats, runner: r }; },
    force(v) { forced = (v === null || v === undefined || v === '') ? null : String(v); poll(); },
    getLevel,
    setLevel(n) { try { localStorage.setItem(CFG.lsKey, String(clamp(parseInt(n, 10) || 0, 0, 3))); } catch (e) {} RUNNERS.forEach(r => r.relevel()); },
    stats() { return GR ? GR.stats() : null; },
  };
})();
