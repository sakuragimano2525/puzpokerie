// ============================================================
// ★ 敵の必殺技カットイン（技名に ⚠️ が付いている行動）★
//
//   ・⚠️付きの技は、青いスキルウインドウの代わりに、パズドラ本家のコラボ演出のような
//     カットイン（ギザギザの白枠＋敵の大写し＋斜めの技名帯）を出します。
//   ・カットインが終わったあとは、いつもどおり（自己強化の演出 → 攻撃の弾 → ダメージ／妨害）。
//   ・色は敵の属性で変わります（火＝赤 / 水＝青 / 木＝緑 / 光＝金 / 闇＝紫）。
//   ・効果音は cutin.mp3（game.js の BATTLE_SE の "cutin"）。
//
//   ■ 調整したいとき（ここの数字）
//       CUTIN_MIN_MS … 効果音の長さが取れない時のカットインの長さ（ミリ秒）
//       CUTIN_MAX_MS … cutin.mp3 が長くても、ここで頭打ち
//       ※ cutin.mp3 の長さが分かるときは、その長さにぴったり合わせて出します。
//
//   ■ iPhone（Safari）で重くて落ちないための軽量化（見た目は同じ）
//       ・ギザギザ枠は clip-path で「動いているものごと」切り抜かず、止まった枠（SVG）を上に重ねる
//       ・集中線は、巨大なマスクつきの回転レイヤーをやめて、小さな絵（canvas）にあらかじめ描いておく
//       ・敵の明るさフィルターは、効いている間だけ（そのあとは外す）
//       ・出番の終わった光・火の粉は、その場で消してレイヤーを減らす
//
//   ■ 縦長（全身）キャラの「顔」を自動でアップにする（味方のスキル・変身カットイン用）
//       show(…, { face:true }) で呼ぶと、縦長の画像は「お腹」ではなく「顔」が帯の上の空きに大きく入るようにします。
//       顔の位置は、画像の透明な余白を除いた大きさから自動で推定します（だいたい上から21％のあたり）。
//       ずれるキャラは、下の FACE_FOCUS に「モンスターID: { x:顔の横位置, y:顔の縦位置 }」を足してください
//       （x・y は画像全体を 0〜1 とした位置。例：画像の上から27％・左から59％なら { x:.59, y:.27 }）。
//
//   ■ ゆめかわふわカットイン（js/cutin-yume.js・css/cutin-yume.css）
//       モンスターエディターの「ゆめかわふわカットインにする」にチェック（skill.yumekawa === true）したモンスターは、
//       スキル発動・へんしんのカットインが、ID5000以降の新カットインや従来のカットインの代わりに「ゆめかわふわ」になります。
//       show(…, { yume:true, label:'モンスター名' }) で直接呼ぶこともできます。（チェックなしが初期状態）
//       ★ 同じフォルダ（mp{ID}.png と同じ場所）に cut{ID}.png があるモンスターは、2枚目の段が「少し大きめ」に開いて、
//         キャラの立ち絵の代わりに cut{ID}.png（カード絵・横長推奨）がドーンと出る「特殊演出」になります（スキル名はそのまま）。
//         cut{ID}.png が無ければ、今までのゆめかわふわのままです。
//
//   ■ レース額縁カットイン（js/cutin-lace.js・css/cutin-lace.css）
//       モンスターエディターの「レース額縁カットインにする」にチェック（skill.lace === true）したモンスターは、
//       スキル発動・へんしんのカットインが「金のレース柄の額縁 → 縞模様の窓に金の斬撃＋モンスター」になります。
//       show(…, { lace:true }) で直接呼ぶこともできます。（ゆめかわふわと両方チェックした時は、ゆめかわふわが優先）
//
//   ■ 漫画コマ割りカットイン（js/cutin-manga.js・css/cutin-manga.css）
//       モンスターエディターの「漫画コマ割りカットインにする」にチェック（skill.manga === true）したモンスターは、
//       スキル発動・へんしんのカットインが「斜めのコマ2枚（体／顔の白黒）→ 閃光＋スピード線 → キャラ登場 → 縦書き2列のスキル名」になります。
//       show(…, { manga:true }) で直接呼ぶこともできます。（優先順位：ゆめかわふわ ＞ レース額縁 ＞ 漫画コマ割り）
//
//   ※ game.js の後に読み込む。公開しているのは window.EnemyCutIn だけ：
//       EnemyCutIn.isCutin(技名, 行動)  … ⚠️付き（または 行動.cutin === true）なら true
//       EnemyCutIn.show(敵, 技名)       … カットインを出して、終わったら resolve する Promise
//     game.js 側の既存関数（playSE / battleShake / enemyList）が無くても壊れません。
// ============================================================
(function () {
  'use strict';

  const CUTIN_MIN_MS = 1890;   // 効果音の長さが分からない時の長さ（cutin.mp3 は約1.89秒）
  const CUTIN_MAX_MS = 3400;   // 効果音が長くても、これより長くはしない
  const IN_MS  = 300;          // 帯が滑り込む時間
  const OUT_MS = 260;          // 帯が滑り出る時間

  // 属性ごとの色（main＝帯の色 / deep＝濃い側 / dark＝背景 / glow＝光 / light＝いちばん明るい色）
  const THEMES = {
    fire:  { main:'#ff3d1e', deep:'#8a0c0c', dark:'#2b0606', glow:'#ff8a3d', light:'#ffe2b4' },
    water: { main:'#1e8cff', deep:'#0b3f9a', dark:'#04122f', glow:'#58c8ff', light:'#d6f2ff' },
    wood:  { main:'#2fbf4a', deep:'#0e6025', dark:'#041b0b', glow:'#86ff7e', light:'#e2ffd2' },
    light: { main:'#ffc414', deep:'#a06a00', dark:'#2f1e00', glow:'#fff27a', light:'#fffbe2', tglow:'#6b4500', tlight:'#ffffff' },
    dark:  { main:'#9b3cff', deep:'#43107f', dark:'#13051f', glow:'#cc84ff', light:'#f2dcff' }
  };

  // iPhone / iPad（iOS Safari は画面メモリが少なく、重い演出で落ちやすい）
  const IOS = /iP(hone|ad|od)/.test(navigator.userAgent || '') ||
              (navigator.platform === 'MacIntel' && (navigator.maxTouchPoints || 0) > 1);
  const STAR_N  = IOS ? 12 : 26;   // 星の数
  const EMBER_N = IOS ? 8  : 16;   // 火の粉の数

  // ── 縦長キャラの顔アップ ──
  const TALL_RATIO   = 1.3;    // 画像（透明な余白を除く）の 縦÷横 がこれ以上なら「縦長キャラ」として顔にズーム
  const AUTO_FACE_Y  = 0.21;   // 自動推定：顔の中心は、キャラの上端から全身の何割のところか
  const FACE_HEAD_H  = 0.327;  // 顔アップ時、頭の高さを演出の高さ(H)の何割にするか（寄りの動きが終わるとき約0.34）
  const FACE_AT_X    = 0.58;   // 顔を置く横位置（画面幅に対する割合）
  const FACE_AT_Y    = 0.27;   // 顔を置く縦位置（演出の高さに対する割合。帯の上の空きの真ん中あたり）
  // 顔の位置の手動指定（自動でずれるキャラ用）。キー＝モンスターID（画像 mp{ID}.png）、x・y＝画像全体に対する 0〜1 の位置
  const FACE_FOCUS = {
    5029: { x: 0.59, y: 0.275 },   // 傘を持った縦長キャラ（傘で上端が高いので自動推定より少し下）
    5031: { x: 0.54, y: 0.14 }     // 長いツインテの縦長キャラ
  };

  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // 技名の「⚠️」を見分ける／表示用に取り除く
  const WARN_HEAD = /^[\s　]*⚠/;
  const WARN_ALL  = /⚠️?/g;
  function isCutin(name, action) {
    if (action && (action.cutin === true || action.special === true)) return true;
    return typeof name === 'string' && WARN_HEAD.test(name);
  }
  function cleanName(name) {
    const s = String(name == null ? '' : name);
    return s.replace(WARN_ALL, '').replace(/^[\s　]+|[\s　]+$/g, '') || s.trim();
  }

  // ギザギザの帯の形：上辺・下辺それぞれの「ギザギザの高さ」を用意し、3枚（黒縁／白／中身）で同じ形をずらして使う
  function makeEdge(w, h) {
    const n = Math.max(16, Math.round(w / 18));
    const amp = Math.max(5, h * 0.05);
    const top = [], bot = [];
    for (let i = 0; i <= n; i++) {
      const x = (i / n) * w;
      const hi = i % 2 === 1;
      top.push([x, hi ? amp * rnd(.65, 1.15) : amp * rnd(0, .3)]);
      bot.push([x, hi ? amp * rnd(0, .3) : amp * rnd(.65, 1.15)]);
    }
    return { top, bot };
  }
  // 枠の輪郭（SVGのパス）。oyTop / oyBot：上辺・下辺をどれだけ内側（＋）／外側（−）にずらすか。y0＝レイヤー内での帯の上端
  // minY / maxY を渡すと、その範囲より外へはみ出さないように切りそろえる（中身の四角に合わせる用）
  function ringPath(edge, y0, hStage, oyTop, oyBot, minY, maxY) {
    const cl = y => (minY == null ? y : Math.max(minY, Math.min(maxY, y)));
    const pts = [];
    edge.top.forEach(p => pts.push(p[0].toFixed(1) + ' ' + cl(y0 + p[1] + oyTop).toFixed(1)));
    for (let i = edge.bot.length - 1; i >= 0; i--) {
      const p = edge.bot[i];
      pts.push(p[0].toFixed(1) + ' ' + cl(y0 + hStage - p[1] + oyBot).toFixed(1));
    }
    return 'M' + pts.join('L') + 'Z';
  }

  // cubic-bezier のイージング（敵の画像の明るさフィルターを、本来の動きのまま短い時間に写し取るのに使う）
  function bezierEase(x1, y1, x2, y2) {
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let lo = 0, hi = 1, t = x;
      for (let i = 0; i < 30; i++) {
        const cx = 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t;
        if (Math.abs(cx - x) < 1e-5) break;
        if (cx < x) lo = t; else hi = t;
        t = (lo + hi) / 2;
      }
      return 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
    };
  }
  const MON_EASE = bezierEase(.1, .7, .3, 1);   // 敵の寄りの動きのイージング（下の A(mon …) と同じもの）

  // 集中線：不規則な太さの放射状の線。
  //   以前は conic-gradient ＋ 巨大な radial-gradient のマスクを回していた（iPhoneで一番重い）。
  //   今は、同じ線（太さ・濃さ・中心から外へ薄くなる具合）を小さな canvas に1回だけ描き、それを回すだけ。
  function makeRays(RS, R0, scale) {
    const sc = Math.max(0.3, scale);
    const S = Math.max(64, Math.round(RS * sc));
    const cv = document.createElement('canvas');
    cv.width = cv.height = S;
    const ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return cv;
    const k = S / RS, c = S / 2, big = S;                 // k＝実寸→canvasの倍率 / big＝画面の外まで届く長さ
    const rad = d => (d - 90) * Math.PI / 180;             // conic-gradient は真上が0度・時計まわり
    let a = 0;
    while (a < 345) {
      const gap = rnd(3, 11), wid = rnd(1.5, 6), al = rnd(.12, .3);   // 乱数を引く順番は以前と同じ
      const a1 = a + gap, a2 = Math.min(360, a + gap + wid);
      if (a1 < 360) {
        ctx.fillStyle = 'rgba(255,255,255,' + al.toFixed(2) + ')';
        ctx.beginPath();
        ctx.moveTo(c, c);
        ctx.lineTo(c + Math.cos(rad(a1)) * big, c + Math.sin(rad(a1)) * big);
        ctx.lineTo(c + Math.cos(rad(a2)) * big, c + Math.sin(rad(a2)) * big);
        ctx.closePath();
        ctx.fill();
      }
      a += gap + wid;
    }
    // 中心は濃く、外へ向かって消える（以前の mask-image と同じ形）
    const g = ctx.createRadialGradient(c, c, 0, c, c, R0 * .68 * k);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(Math.min(1, .12 / .68), 'rgba(0,0,0,1)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalCompositeOperation = 'destination-in';
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    return cv;
  }

  let _active = null;   // 再生中のカットイン（二重に出さない）

  // ── カットイン音の増幅 ＆ BGMのダッキング ──────────────────────────────
  //   ・{ID}.mp3 は <audio> の音量が上限(1.0)なので、Web Audio のゲインでさらに大きくする（CUTIN_SE_GAIN 倍）
  //   ・カットイン音が鳴っている間だけ、BGM（道中／ボス／menu）の音量を BGM_DUCK 倍に下げ、終わったら戻す
  //   ※ file:// で開いていると増幅できない（無音になるのを避けるため、その場合は増幅だけ行わない）
  const CUTIN_SE_GAIN = 2.5;    // ← カットイン音の増幅倍率（もっと大きくしたい時は数字を上げる）
  const BGM_DUCK      = 0.25;   // ← カットイン音が鳴っている間のBGMの音量（0.25 = 25％）
  const DUCK_FADE_MS  = 150;

  let _boostCtx = null;
  function boostSE(au) {
    try {
      if (!/^https?:$/.test(location.protocol)) return;
      if (window.AudioFast && window.AudioFast.IS_IOS) return;   // iPhoneは増幅で音が途切れやすいので使わない
      if (au.__boosted) { au.__boosted.ctx.state === 'suspended' && au.__boosted.ctx.resume(); return; }
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ctx = _boostCtx || (_boostCtx = new AC());
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const src = ctx.createMediaElementSource(au);
      const g = ctx.createGain(); g.gain.value = CUTIN_SE_GAIN;
      const comp = ctx.createDynamicsCompressor();   // 大きくしても音割れしにくいように
      src.connect(g); g.connect(comp); comp.connect(ctx.destination);
      au.__boosted = { ctx, g };
    } catch (e) {}
  }

  function bgmEls() {
    const a = [];
    try { if (typeof dungeonBGMAudio !== 'undefined' && dungeonBGMAudio) a.push(dungeonBGMAudio); } catch (e) {}
    try { if (typeof menuAudio !== 'undefined' && menuAudio) a.push(menuAudio); } catch (e) {}
    return a;
  }
  let _duckEls = [], _duckTimer = null;
  function duckBGM() {
    unduckNow();
    _duckEls = bgmEls().filter(el => !el.paused);
    _duckEls.forEach(el => { el.__duckBase = el.volume; });
    fadeDuck(BGM_DUCK);
  }
  function fadeDuck(k) {
    clearInterval(_duckTimer);
    const t0 = performance.now(), els = _duckEls.slice();
    const from = els.map(el => el.__duckCur !== undefined ? el.__duckCur : 1);
    _duckTimer = setInterval(() => {
      const r = Math.min(1, (performance.now() - t0) / DUCK_FADE_MS);
      els.forEach((el, i) => {
        const m = from[i] + (k - from[i]) * r; el.__duckCur = m;
        try { el.volume = (el.__duckBase || 0) * m; } catch (e) {}
      });
      if (r >= 1) { clearInterval(_duckTimer); if (k >= 1) els.forEach(el => { el.__duckCur = undefined; }); }
    }, 30);
  }
  function unduck() { if (_duckEls.length) fadeDuck(1); }
  function unduckNow() {   // 前のダッキングが残っていたら即座に戻す
    clearInterval(_duckTimer);
    _duckEls.forEach(el => { try { if (el.__duckBase !== undefined) el.volume = el.__duckBase; } catch (e) {} el.__duckCur = undefined; });
    _duckEls = [];
  }

  // ── カットイン専用の効果音（モンスターID.mp3 など）を読み込む ──
  //   見つからない／読めない時は null（→ 通常の cutin.mp3 を鳴らす）。読み込みが遅い時は長さ不明のまま進める。
  const _seCache = {};
  function prepareSE(file) {
    if (!file) return Promise.resolve(null);
    if (_seCache[file]) return Promise.resolve(_seCache[file].bad ? null : _seCache[file]);
    return new Promise(res => {
      let fin = false;
      const done = v => { if (fin) return; fin = true; res(v); };
      try {
        const au = new Audio();
        au.preload = 'auto'; au.volume = 1;
        const rec = _seCache[file] = { au, bad: false };
        au.addEventListener('loadedmetadata', () => done(rec), { once: true });
        au.addEventListener('error', () => { rec.bad = true; done(null); }, { once: true });
        au.src = file;
        setTimeout(() => done(rec.bad ? null : rec), 500);
      } catch (e) { done(null); }
    });
  }

  // ── 敵／味方の画像の大きさと、透明な余白を除いた範囲を調べる（顔アップの計算用）──
  //   読めない時（file:// で開いている等）は、画像全体を使う。読み込みが遅い時は null（→ 従来の配置）。
  const _imgCache = {};
  function measureImg(im, url) {
    const nw = im.naturalWidth, nh = im.naturalHeight;
    const r = { url, nw, nh, bx0: 0, by0: 0, bw: nw, bh: nh, im };
    try {
      const k = Math.min(1, 160 / Math.max(nw, nh));
      const cw = Math.max(1, Math.round(nw * k)), ch = Math.max(1, Math.round(nh * k));
      const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
      const cx = cv.getContext('2d');
      cx.drawImage(im, 0, 0, cw, ch);
      const d = cx.getImageData(0, 0, cw, ch).data;
      let x0 = cw, y0 = ch, x1 = -1, y1 = -1;
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
        if (d[(y * cw + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      }
      if (x1 >= x0 && y1 >= y0) {
        r.bx0 = x0 / cw * nw; r.by0 = y0 / ch * nh;
        r.bw = (x1 + 1 - x0) / cw * nw; r.bh = (y1 + 1 - y0) / ch * nh;
      }
    } catch (e) {}
    return r;
  }
  function loadOne(url) {
    if (!url) return Promise.resolve(null);
    if (_imgCache[url] !== undefined) return Promise.resolve(_imgCache[url]);
    return new Promise(res => {
      const im = new Image();
      im.onload = () => { res(_imgCache[url] = (im.naturalWidth && im.naturalHeight) ? measureImg(im, url) : null); };
      im.onerror = () => res(null);   // 失敗は覚えない（あとで読めるかもしれない）
      im.src = url;
    });
  }
  function prepareImg(enemy) {
    const main = enemy && enemy.img, fb = enemy && enemy.imgFallback;
    let fin = false;
    return new Promise(res => {
      const done = v => { if (fin) return; fin = true; res(v); };
      setTimeout(() => done(null), 700);
      loadOne(main).then(r => r || (fb && fb !== main ? loadOne(fb) : null)).then(done, () => done(null));
    });
  }
  // ── ゆめかわふわの特殊演出用：cut{ID}.png（mp{ID}.png と同じフォルダ）を探して読み込む ──
  //   ある → { im, nw, nh, url }（ゆめかわふわが、立ち絵の代わりにこの絵を大きく出す）／ 無い・読めない → null（今までどおり）
  //   無かった場合は 30秒だけ覚えておく（毎回404を取りにいかないため。ファイルを足したあとは30秒で拾う）。読み込みが遅い時は、今回は今までどおり。
  const _cutCache = {};
  const _cutMiss = {};
  function cutUrlOf(enemy, opts) {
    let id = opts && opts.id != null ? String(opts.id) : '';
    const img = (enemy && enemy.img) || '';
    if (!/^\d+$/.test(id)) { const m = /(?:^|\/)mp(\d+)\.png/.exec(img); id = m ? m[1] : ''; }
    if (!id) return '';
    return img.replace(/[^\/]*$/, '').replace(/[?#].*$/, '') + 'cut' + id + '.png';
  }
  function prepareCut(enemy, opts) {
    const url = cutUrlOf(enemy, opts);
    if (!url) return Promise.resolve(null);
    if (_cutCache[url]) return Promise.resolve(_cutCache[url]);
    if (_cutMiss[url] && Date.now() - _cutMiss[url] < 30000) return Promise.resolve(null);
    return new Promise(res => {
      let fin = false;
      const done = v => { if (fin) return; fin = true; res(v); };
      setTimeout(() => done(null), 1500);   // 遅ければ今回は今までの演出（読み込み自体は続けて、次回から使える）
      try {
        const im = new Image();
        im.onload = () => {
          if (!(im.naturalWidth > 0 && im.naturalHeight > 0)) { _cutMiss[url] = Date.now(); done(null); return; }
          const r = _cutCache[url] = { im, nw: im.naturalWidth, nh: im.naturalHeight, url };
          done(r);
        };
        im.onerror = () => { _cutMiss[url] = Date.now(); done(null); };
        im.src = url;
      } catch (e) { done(null); }
    });
  }
  // 顔アップの配置を計算。縦長でなければ null（＝今までどおり）
  function faceLayout(info, focus) {
    if (!info || !(info.bw > 0) || !(info.bh > 0)) return null;
    const m = /mp(\d+)\.png/.exec(info.url || '');
    const f = focus || (m && FACE_FOCUS[m[1]]);   // 手動指定があれば、縦横比に関係なく顔アップ
    if (!f && info.bh / info.bw < TALL_RATIO) return null;
    const fx = f ? f.x : (info.bx0 + info.bw * 0.5) / info.nw;
    const fy = f ? f.y : (info.by0 + info.bh * AUTO_FACE_Y) / info.nh;
    // 頭の高さ（画像の px）：全身なら全身の約15％、半身ならもっと大きい。横幅からも見積もって、はみ出さない範囲に収める
    const headH = clamp(0.30 * info.bw, 0.12 * info.bh, 0.30 * info.bh);
    return { info, fx: clamp(fx, 0, 1), fy: clamp(fy, 0, 1), headH };
  }

  // ── 新カットインにするか：モンスターID（画像 mp{ID}.png の数字。opts.id があればそちら）が NEW_STYLE_MIN_ID 以上 ──
  const NEW_STYLE_MIN_ID = 5000;
  const NEW_STYLE_MIN_MS = 3000;   // 新カットインの最低の長さ（ミリ秒。短いと感じたら数字を上げる）
  const NEW_STYLE_SKILL_MS = 2000; // 味方のスキル発動の新カットインの長さ（ミリ秒）。音声あり・なしに関係なく全キャラこの長さ。長くしたい時はこの数字を上げる。変身・敵の技は上の数字のまま
  const YUME_MIN_MS = 3600;        // ゆめかわふわカットイン（js/cutin-yume.js）の最低の長さ（ミリ秒）
  const LACE_MIN_MS = 3000;        // レース額縁カットイン（js/cutin-lace.js）の最低の長さ（ミリ秒）
  const MANGA_MIN_MS = 3000;       // 漫画コマ割りカットイン（js/cutin-manga.js）の最低の長さ（ミリ秒）
  function isNewStyle(enemy, opts) {
    let id = opts && opts.id != null ? Number(opts.id) : NaN;
    if (!isFinite(id)) {
      const m = /(?:^|\/)mp(\d+)\.png/.exec((enemy && enemy.img) || '');
      id = m ? Number(m[1]) : NaN;
    }
    return isFinite(id) && id >= NEW_STYLE_MIN_ID;
  }

  // show(敵, 技名, { se:'5000.mp3', face:true, focus:{x,y} })
  //   se    … cutin.mp3 の代わりに鳴らす音（無ければ cutin.mp3）
  //   face  … true なら、縦長キャラは顔をアップにする（味方のスキル／変身用。敵の⚠️技は今までどおり）
  //   focus … 顔の位置を直接指定（画像全体を 0〜1 とした x・y）。省略すると FACE_FOCUS／自動推定
  function show(enemy, rawName, opts) {
    const file = opts && opts.se;
    const wantFace = !!(opts && opts.face);
    const ns = isNewStyle(enemy, opts);   // ID5000以降 → 新カットイン（js/cutin-v2.js）
    const ym = !!(opts && opts.yume);     // エディターで「ゆめかわふわカットイン」にチェック → js/cutin-yume.js（ID5000以降の新カットインより優先）
    const lc = !!(opts && opts.lace) && !ym;   // エディターで「レース額縁カットイン」にチェック → js/cutin-lace.js（ID5000以降の新カットインより優先。ゆめかわふわが先）
    const mg = !!(opts && opts.manga) && !ym && !lc;   // エディターで「漫画コマ割りカットイン」にチェック → js/cutin-manga.js（ゆめかわふわ・レース額縁の次に優先）
    const wantImg = wantFace || ns || ym || lc || mg;
    const shortSkill = !!(opts && opts.skill) && !file;   // 味方のスキル発動 ＋ オリジナル音声なし → 新カットインを短め（NEW_STYLE_SKILL_MS）に
    const isSkill = !!(opts && opts.skill);   // 味方のスキル発動（音声あり・なしに関係なく、新カットインの長さを同じにするための目印）
    // cut：cut{ID}.png（ゆめかわふわの特殊演出用。無ければ null）。cut だけあって mp 画像が無い時も、ゆめかわふわなら出せる
    const mkV2 = (img, face, cut) => ((img || (cut && window.CutInYume)) && (ns || ym || lc || mg)) ? { info: img, face, cut: ym ? (cut || null) : null, yume: ym, lace: lc, manga: mg, label: opts && opts.label, shortSkill, isSkill } : null;
    const AF = window.AudioFast;
    if (AF && AF.IS_IOS && AF.loadCutBuf) {
      // iPhone：<audio> ではなく AudioBuffer で鳴らす（前半の繰り返し・音切れ対策）
      const wait = ms => new Promise(r => setTimeout(() => r(null), ms));
      const pick = (file ? Promise.race([AF.loadCutBuf(file), wait(900)]) : Promise.resolve(null))
        .then(b => b ? { buf: b, gain: CUTIN_SE_GAIN, duck: true }
                     : Promise.race([AF.loadCutBuf('cutin.mp3'), wait(500)]).then(b2 => b2 ? { buf: b2, gain: 1, duck: false } : null));
      return Promise.all([pick, wantImg ? prepareImg(enemy) : null, ym ? prepareCut(enemy, opts) : null]).then(r => {
        const sb = r[0], face = r[1] ? faceLayout(r[1], opts && opts.focus) : null;
        const v2 = mkV2(r[1], face, r[2]);
        if (sb) return _show(enemy, rawName, null, face, sb, v2);
        return prepareSE(file).then(c => _show(enemy, rawName, c, face, null, v2));   // 読めなかった時は今までの方法
      });
    }
    if (!file && !wantImg) return _show(enemy, rawName, null, null);
    return Promise.all([prepareSE(file), wantImg ? prepareImg(enemy) : null, ym ? prepareCut(enemy, opts) : null])
      .then(r => {
        const face = r[1] ? faceLayout(r[1], opts && opts.focus) : null;
        return _show(enemy, rawName, r[0], face, null, mkV2(r[1], face, r[2]));
      });
  }

  function _show(enemy, rawName, customSE, face, seBuf, v2) {
    return new Promise(resolve => {
      if (_active) { try { _active(); } catch (e) {} }

      const host = document.getElementById('dungeon') || document.getElementById('game') || document.body;
      const hr = host.getBoundingClientRect();
      const W = Math.round(hr.width), DH = Math.round(hr.height);
      if (!W || !DH) { resolve(); return; }   // 画面が見えていない時は飛ばす

      // 主属性が「無」（none）のモンスターは、副属性（sub）の色にする。どちらも無ければ火（赤）
      const th = THEMES[enemy && enemy.attr] || THEMES[enemy && enemy.sub] || THEMES.fire;
      const name = cleanName(rawName);

      // ── 効果音（cutin.mp3）：鳴らせたら、その長さに合わせて表示時間を決める ──
      let T = CUTIN_MIN_MS;
      let _bufPlay = null;
      try {
        if (seBuf && window.AudioFast) {
          if (seBuf.duck) { duckBGM(); }
          _bufPlay = window.AudioFast.playGain(seBuf.buf, seBuf.gain, seBuf.duck ? unduck : null);
          if (_bufPlay) {
            if (isFinite(_bufPlay.duration) && _bufPlay.duration > 0) T = clamp(_bufPlay.duration * 1000, 1200, CUTIN_MAX_MS);
            if (seBuf.duck) setTimeout(unduck, T + 300);
          } else { if (seBuf.duck) unduck(); playSE('cutin'); }
        } else if (customSE && customSE.au) {
          const au = customSE.au;
          try { au.currentTime = 0; } catch (e) {}
          boostSE(au);   // 音を大きく
          duckBGM();     // 鳴っている間はBGMを小さく
          au.addEventListener('ended', unduck, { once: true });
          au.play().catch(() => { unduck(); });
          if (isFinite(au.duration) && au.duration > 0) T = clamp(au.duration * 1000, 1200, CUTIN_MAX_MS);
          setTimeout(unduck, T + 300);   // 念のため：終わりの通知が来なくても必ず戻す
        } else if (typeof playSE === 'function') {
          playSE('cutin');
          const st = typeof _seState !== 'undefined' && _seState.cutin;
          const au = st && st.pool && st.pool[(st.idx + st.pool.length - 1) % st.pool.length];
          if (au && isFinite(au.duration) && au.duration > 0) T = clamp(au.duration * 1000, 1200, CUTIN_MAX_MS);   // 効果音の長さにぴったり合わせる
        } else {
          const a = new Audio('cutin.mp3'); a.volume = 1; a.play().catch(() => {});
        }
      } catch (e) {}

      // ── ゆめかわふわカットイン（js/cutin-yume.js）。読み込めていない時は、下の新カットイン／従来のカットインにする ──
      if (v2 && v2.yume && window.CutInYume) {
        const key = THEMES[enemy && enemy.attr] ? enemy.attr : (THEMES[enemy && enemy.sub] ? enemy.sub : 'fire');
        const Ty = Math.max(T, YUME_MIN_MS);
        // 縦画面：敵エリア（#dungeon）の中だけでは盤面にはみ出せないので、画面全体（#game）に出す。
        //   敵エリアの上端・下端と盤面の上端の位置（anchor）を渡して、2枚目の段の下端が、盤面の一番上に少しかかるようにする。
        //   横画面（左に敵・右に盤面）は、従来どおり敵エリアの中に出す。
        let yHost = host, yW = W, yDH = DH, anchor = null;
        try {
          const g = document.getElementById('game');
          const land = window.matchMedia && window.matchMedia('(orientation: landscape)').matches;
          if (g && !land && g.contains(host)) {
            const gr = g.getBoundingClientRect(), dr = host.getBoundingClientRect();
            if (gr.width > 0 && gr.height > 0) {
              yHost = g; yW = Math.round(gr.width); yDH = Math.round(gr.height);
              const bwEl = document.getElementById('grid-wrap');   // 盤面
              const bwr = bwEl ? bwEl.getBoundingClientRect() : null;
              anchor = { top: dr.top - gr.top, bottom: dr.bottom - gr.top, board: bwr && bwr.height > 0 ? bwr.top - gr.top : null };
            }
          }
        } catch (e) {}
        const stopY = window.CutInYume.run({
          host: yHost, W: yW, DH: yDH, anchor, T: Ty, IOS, theme: key, name, label: v2.label, info: v2.info, face: v2.face, cut: v2.cut,
          shake: typeof battleShake === 'function' ? battleShake : null
        }, () => { if (_active === stopY) _active = null; resolve(); });
        _active = stopY;
        return;
      }

      // ── レース額縁カットイン（js/cutin-lace.js）。読み込めていない時は、下の新カットイン／従来のカットインにする ──
      if (v2 && v2.lace && window.CutInLace) {
        const key = THEMES[enemy && enemy.attr] ? enemy.attr : (THEMES[enemy && enemy.sub] ? enemy.sub : 'fire');
        const Tl = Math.max(T, LACE_MIN_MS);
        const stopL = window.CutInLace.run({
          host, W, DH, T: Tl, IOS, theme: key, name, info: v2.info, face: v2.face,
          shake: typeof battleShake === 'function' ? battleShake : null
        }, () => { if (_active === stopL) _active = null; resolve(); });
        _active = stopL;
        return;
      }

      // ── 漫画コマ割りカットイン（js/cutin-manga.js）。読み込めていない時は、下の新カットイン／従来のカットインにする ──
      if (v2 && v2.manga && window.CutInManga) {
        const key = THEMES[enemy && enemy.attr] ? enemy.attr : (THEMES[enemy && enemy.sub] ? enemy.sub : 'fire');
        const Tm = Math.max(T, MANGA_MIN_MS);
        const stopM = window.CutInManga.run({
          host, W, DH, T: Tm, IOS, theme: key, name, info: v2.info, face: v2.face,
          shake: typeof battleShake === 'function' ? battleShake : null
        }, () => { if (_active === stopM) _active = null; resolve(); });
        _active = stopM;
        return;
      }

      // ── ID5000以降：新カットイン（js/cutin-v2.js）。読み込めていない時だけ、下の従来のカットインにする ──
      if (v2 && window.CutInV2) {
        const key = THEMES[enemy && enemy.attr] ? enemy.attr : (THEMES[enemy && enemy.sub] ? enemy.sub : 'fire');
        // ★ 味方のスキル発動は、オリジナル音声の長さに関係なく、ぜんぶ NEW_STYLE_SKILL_MS（ミスティと同じ長さ）にそろえる。
        //    （以前は音声の長さに引っぱられて、コハク(正月)など一部のキャラだけ約1秒長くなっていた）
        //    変身・敵の技は今までどおり（NEW_STYLE_MIN_MS か、効果音がもっと長ければそちら）
        const Tn = v2.isSkill ? NEW_STYLE_SKILL_MS : Math.max(T, NEW_STYLE_MIN_MS);
        const stop = window.CutInV2.run({
          host, W, DH, T: Tn, IOS, theme: key, name, info: v2.info, face: v2.face,
          shake: typeof battleShake === 'function' ? battleShake : null
        }, () => { if (_active === stop) _active = null; resolve(); });
        _active = stop;
        return;
      }

      // ── 大きさ：画面幅いっぱいの帯。高さは幅の約46％（縦に収まらない時は縮める）──
      const H = Math.round(Math.min(W * 0.46, DH * 0.78));
      const stageTop = Math.max(4, Math.round(DH * 0.46 - H / 2));
      const stripH = Math.round(H * 0.38);
      const stripBottom = Math.round(H * 0.09);

      const root = document.createElement('div');
      root.className = 'cutin-root';
      Object.entries({ '--c-main': th.main, '--c-deep': th.deep, '--c-dark': th.dark, '--c-glow': th.glow, '--c-light': th.light, '--c-tglow': th.tglow || th.glow, '--c-tlight': th.tlight || th.light })
        .forEach(([k, v]) => root.style.setProperty(k, v));

      // 背景（暗転＋星＋フラッシュ）
      const dim = document.createElement('div'); dim.className = 'cutin-dim';
      const stars = document.createElement('div'); stars.className = 'cutin-stars';
      for (let i = 0; i < STAR_N; i++) {
        const s = document.createElement('i'), z = rnd(1, 3);
        s.style.cssText = `left:${rnd(0, 100)}%;top:${rnd(0, 100)}%;width:${z}px;height:${z}px;`;
        stars.appendChild(s);
        if (s.animate) s.animate([{ opacity: .15 }, { opacity: 1 }, { opacity: .15 }], { duration: rnd(500, 1300), delay: rnd(0, 600), iterations: Infinity });
      }
      const flash = document.createElement('div'); flash.className = 'cutin-flash';
      const halo = document.createElement('div'); halo.className = 'cutin-halo';
      halo.style.cssText = `top:${stageTop + H * 0.1}px;height:${H * 0.8}px;`;
      root.append(dim, stars, halo, flash);

      // 帯
      const stage = document.createElement('div'); stage.className = 'cutin-stage';
      stage.style.cssText = `top:${stageTop}px;height:${H}px;transform:translateX(-110%);`;
      const layerW = W + 8, layerH = H + 16;
      const edge = makeEdge(layerW, H);
      const bw = Math.max(5, Math.round(H * 0.035));   // 白い縁の太さ

      // ── 枠のつくり（軽量化）──
      //   中身は「ただの四角（overflow:hidden）」の中に入れる。ギザギザの形は、止まった SVG の枠（黒縁＋白）を中身の上に重ねて作る。
      //   四角は、いちばん深いギザギザの谷より内側にとってあるので、枠の外側に中身がはみ出すことはない。
      let maxTop = 0, maxBot = 0;
      edge.top.forEach(p => { if (p[1] > maxTop) maxTop = p[1]; });
      edge.bot.forEach(p => { if (p[1] > maxBot) maxBot = p[1]; });
      const Rtop = Math.ceil(8 - 3.5 + maxTop);              // 中身の四角の上端（レイヤー内の y）
      const Rbot = Math.floor(8 + H + 3.5 - maxBot);         // 中身の四角の下端

      const clip = document.createElement('div'); clip.className = 'cutin-clip';
      clip.style.cssText = `left:-4px;top:${Rtop - 8}px;width:${layerW}px;height:${Rbot - Rtop}px;`;

      const NS = 'http://www.w3.org/2000/svg';
      const frame = document.createElementNS(NS, 'svg');
      frame.setAttribute('class', 'cutin-frame');
      frame.setAttribute('width', layerW); frame.setAttribute('height', layerH);
      frame.setAttribute('viewBox', `0 0 ${layerW} ${layerH}`);
      frame.setAttribute('aria-hidden', 'true');
      const mkPath = (d, fill) => {
        const el = document.createElementNS(NS, 'path');
        el.setAttribute('d', d); el.setAttribute('fill', fill); el.setAttribute('fill-rule', 'evenodd');
        return el;
      };
      // 黒い縁（外側のギザギザ〜白の少し内側まで。白の縁の下に潜らせて、すきまが出ないようにする）
      frame.appendChild(mkPath(ringPath(edge, 8, H, -3.5, 3.5) + ringPath(edge, 8, H, 1.2, -1.2), '#000'));
      // 白い縁（紙）：外側のギザギザ〜中身の四角まで
      frame.appendChild(mkPath(ringPath(edge, 8, H, 0, 0) + ringPath(edge, 8, H, bw, -bw, Rtop, Rbot), '#fff'));
      stage.append(clip, frame);

      const content = document.createElement('div'); content.className = 'cutin-content';
      content.style.cssText = `left:4px;top:${8 - Rtop}px;width:${W}px;height:${H}px;`;
      clip.appendChild(content);

      const bg = document.createElement('div'); bg.className = 'cutin-bg';
      content.appendChild(bg);

      // 集中線（小さな canvas に描いてあるだけ。回すのは位置・大きさの指定のみ）
      const RS = Math.round(Math.max(W, H) * 1.5);
      const R0 = Math.max(W, H) * 2.2 * Math.SQRT1_2;   // 元の大きさ(2.2倍)のときのマスクの半径
      const rays = makeRays(RS, R0, IOS ? 0.7 : 1);
      rays.className = 'cutin-rays';
      rays.style.cssText = `width:${RS}px;height:${RS}px;left:${Math.round(W * 0.6 - RS / 2)}px;top:${Math.round(H * 0.38 - RS / 2)}px;`;
      content.appendChild(rays);

      const burst = document.createElement('div'); burst.className = 'cutin-burst';
      content.appendChild(burst);

      // 敵の画像（大写し）。下側は技名の帯に隠れるので、画像の「上〜真ん中あたり（顔・上半身）」が
      // 帯の上の空き（高さの約52%）にちょうど入るように、大きめにして上へずらして置く
      const monWrap = document.createElement('div'); monWrap.className = 'cutin-monwrap';
      monWrap.style.cssText = `left:${W * 0.27}px;width:${W * 0.62}px;top:${-H * 0.23}px;height:${H * 1.3}px;`;
      const mon = document.createElement('img'); mon.className = 'cutin-mon';
      if (face) {
        // 縦長キャラ：頭の高さが FACE_HEAD_H×H になる大きさに拡大し、顔が帯の上の空きの真ん中に来るよう置く。
        // 寄りの動き（scale）も顔を中心にかかる。
        const sc = (FACE_HEAD_H * H) / face.headH;
        const fw = face.info.nw * sc, fh = face.info.nh * sc;
        monWrap.style.cssText = `left:${W * FACE_AT_X - face.fx * fw}px;top:${H * FACE_AT_Y - face.fy * fh}px;width:${fw}px;height:${fh}px;`;
        mon.style.transformOrigin = `${face.fx * 100}% ${face.fy * 100}%`;
      }
      mon.alt = ''; mon.draggable = false;
      const fb = (enemy && enemy.imgFallback) || '';
      mon.onerror = function () { if (fb && this.getAttribute('src') !== fb) { this.src = fb; } else { this.style.display = 'none'; } };
      mon.src = (face && face.info.url) || (enemy && enemy.img) || fb;
      monWrap.appendChild(mon);
      content.appendChild(monWrap);

      const slash = document.createElement('div'); slash.className = 'cutin-slash';
      slash.style.width = Math.round(W * 0.2) + 'px';
      content.appendChild(slash);

      // 火の粉（下から舞い上がる光の粒）
      const embers = [];
      for (let i = 0; i < EMBER_N; i++) {
        const e = document.createElement('i'); e.className = 'cutin-ember';
        const z = rnd(3, 8);
        e.style.cssText = `left:${rnd(2, 98)}%;top:${H * rnd(.5, .95)}px;width:${z}px;height:${z}px;opacity:0;`;
        content.appendChild(e); embers.push(e);
      }

      // 技名の帯
      const strip = document.createElement('div'); strip.className = 'cutin-strip';
      strip.style.cssText = `bottom:${stripBottom}px;height:${stripH}px;`;
      const hit = document.createElement('div'); hit.className = 'cutin-hit';
      const nameEl = document.createElement('div'); nameEl.className = 'cutin-name';
      const chars = Array.from(name);
      const chEls = chars.map(c => {
        // 文字は最後に canvas（ただの絵）に描き替える。文字のまま動かすと iPhone で白が抜けて光だけ見えるため
        const s = document.createElement('span'); s.className = 'cutin-ch';
        s.textContent = c; nameEl.appendChild(s); return s;
      });
      strip.append(nameEl);   // 文字の下の白い光(hit)は「霧」に見えるのでやめた
      content.append(strip);

      root.appendChild(stage);
      host.appendChild(root);

      // 文字の大きさ：帯の高さに合わせ、横にはみ出す長い技名は縮める
      let fs = stripH * 0.74;
      nameEl.style.fontSize = fs + 'px';
      const maxW = W * 0.88;
      const nw = nameEl.offsetWidth;
      if (nw > maxW) { fs = Math.max(12, fs * maxW / nw); nameEl.style.fontSize = fs + 'px'; }

      // 1文字ずつ canvas に描く（黒い太フチ＋属性色の光＋白い文字）。以降は絵として動かすので描画が崩れない
      try {
        const cs = getComputedStyle(nameEl), rs = getComputedStyle(root);
        const glow = (rs.getPropertyValue('--c-tglow') || rs.getPropertyValue('--c-glow') || '#ff8a3d').trim();
        const tlight = (rs.getPropertyValue('--c-tlight') || rs.getPropertyValue('--c-light') || '#ffe0b0').trim();
        const dpr = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
        const pad = Math.ceil(fs * .2);
        const font = `900 ${fs}px ${cs.fontFamily}`;
        const GAP = fs * .12;   // 文字と文字のあいだ
        chEls.forEach((el, i) => {
          const ch = chars[i];
          const w = Math.max(1, el.offsetWidth - fs * .1);   // CSSの字間(.1em)ぶんを除いた文字の幅
          el.textContent = '';
          el.style.cssText += `;position:relative;display:inline-block;width:${w}px;height:${fs}px;margin-right:${GAP.toFixed(2)}px;letter-spacing:0;`;
          if (ch.trim() === '') return;
          const cv = document.createElement('canvas');
          cv.width = Math.ceil((w + pad * 2) * dpr); cv.height = Math.ceil((fs + pad * 2) * dpr);
          cv.style.cssText = `position:absolute;left:${-pad}px;top:${-pad}px;width:${w + pad * 2}px;height:${fs + pad * 2}px;pointer-events:none;`;
          const g = cv.getContext('2d');
          g.scale(dpr, dpr);
          g.font = font; g.textBaseline = 'middle'; g.textAlign = 'center'; g.lineJoin = 'round';
          const x = pad + w / 2, y = pad + fs * .52;
          // 黒い太フチ（光・霧は付けない）
          g.lineWidth = fs * .2;
          g.strokeStyle = '#000';
          g.strokeText(ch, x, y + fs * .04);
          g.strokeText(ch, x, y);
          // 白い文字（下側だけほんのり属性色）
          const gr = g.createLinearGradient(0, pad, 0, pad + fs);
          gr.addColorStop(0, '#fff'); gr.addColorStop(.56, '#fff'); gr.addColorStop(1, tlight);
          g.fillStyle = gr; g.fillText(ch, x, y);
          el.appendChild(cv);
        });
      } catch (e) { /* 失敗したら文字のまま表示 */ }

      // ── 動き ──
      let done = false, timer = 0;
      const finish = () => {
        if (done) return; done = true;
        clearTimeout(timer);
        if (_active === finish) _active = null;
        root.remove();
        resolve();
      };
      _active = finish;
      timer = setTimeout(finish, T);

      if (!root.animate) { setTimeout(finish, T); return; }   // 古い環境：アニメ無しで時間だけ待つ

      const fIn = IN_MS / T, fOut = 1 - OUT_MS / T;
      const A = (el, kf, opt) => { try { return el.animate(kf, Object.assign({ fill: 'both' }, opt)); } catch (e) { return null; } };

      // 暗転・星・光
      A(dim,   [{ opacity: 0 }, { opacity: 1, offset: fIn * .7 }, { opacity: 1, offset: fOut }, { opacity: 0 }], { duration: T });
      A(stars, [{ opacity: 0 }, { opacity: 1, offset: fIn }, { opacity: 1, offset: fOut }, { opacity: 0 }], { duration: T });
      A(halo,  [{ opacity: 0 }, { opacity: .75, offset: fIn }, { opacity: .5, offset: fOut }, { opacity: 0 }], { duration: T });
      const flashAn = A(flash, [{ opacity: .85 }, { opacity: 0 }], { duration: 260 });
      if (flashAn) flashAn.onfinish = () => flash.remove();   // 終わったら外す（全画面のレイヤーを残さない）

      // 帯：左から滑り込む（少し行き過ぎて戻る）→ 止まる → 右へ抜ける
      A(stage, [
        { offset: 0,   transform: 'translateX(-108%) scaleY(.7)', easing: 'cubic-bezier(.12,.85,.25,1)' },
        { offset: .8,  transform: 'translateX(1.6%) scaleY(1.05)', easing: 'ease-out' },
        { offset: 1,   transform: 'translateX(0) scaleY(1)' }
      ], { duration: IN_MS, fill: 'backwards' });
      A(stage, [
        { transform: 'translateX(0) scaleY(1)', easing: 'cubic-bezier(.6,0,.9,.5)' },
        { transform: 'translateX(108%) scaleY(.86)' }
      ], { duration: OUT_MS, delay: T - OUT_MS, fill: 'forwards' });
      stage.style.transform = '';   // 最初に画面の外へ置いていた指定を外す（入り終わったあとは、アニメなしで通常位置に止まる）

      // 敵：ぐっと寄ってから、ゆっくり引く（光ってから元の明るさへ）
      A(mon, [
        { transform: 'translateX(7%) scale(1.3)' },
        { transform: 'translateX(3%) scale(1.14)', offset: .22 },
        { transform: 'translateX(-1%) scale(1.04)' }
      ], { duration: T, easing: 'cubic-bezier(.1,.7,.3,1)' });
      // 明るさ・色のフィルター：以前と同じ変化を、ほぼ元の明るさに戻るところまで（約半分の時間）だけ再現し、そのあと外す。
      //   （フィルターを最後まで掛けっぱなしにすると、iPhoneは大きな画像を毎フレーム別に描き直して重くなるため）
      if (mon.animate) {
        const prog = x => {                       // 本来のキーフレーム（0 → .22 → 1）での進み具合
          const p = MON_EASE(x);
          return p < .22 ? [2.6 + (1.1 - 2.6) * p / .22, .4 + (1 - .4) * p / .22]
                         : [1.1 - .1 * (p - .22) / .78, 1];
        };
        let endX = .5;
        for (let x = .05; x <= .8; x += .01) { if (MON_EASE(x) >= .92) { endX = x; break; } }
        const FT = Math.round(T * endX), N = 18, fkf = [];
        for (let i = 0; i <= N; i++) {
          const o = (i / N) * (i / N), x = endX * o;   // 最初の「ぱっと光る」ところを細かく取る（時間 o ↔ 本来の時間 x）
          const v = i === N ? [1, 1] : prog(x);
          fkf.push({ offset: o, filter: `brightness(${v[0].toFixed(3)}) saturate(${v[1].toFixed(3)})` });
        }
        A(mon, fkf, { duration: FT, easing: 'linear', fill: 'none' });
      }

      // 集中線はゆっくり回り続ける／左の光は脈打つ
      A(rays,  [{ transform: 'rotate(0deg)' }, { transform: 'rotate(30deg)' }], { duration: T });
      A(burst, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: .95, transform: 'scale(1)', offset: .16 },
                { opacity: .55, transform: 'scale(1.06)', offset: .5 }, { opacity: .9, transform: 'scale(1)', offset: .75 },
                { opacity: .55, transform: 'scale(1.04)' }], { duration: T });

      // 斬撃のような光が左→右に走る（2本）。2本とも走り終わったら外す
      let slashLeft = 0;
      [0, 90].forEach((d, i) => {
        const an = A(slash, [
          { opacity: 0, transform: `translateX(${-W * .3}px) skewX(-24deg)` },
          { opacity: 1, offset: .15 },
          { opacity: 0, transform: `translateX(${W * 1.15}px) skewX(-24deg)` }
        ], { duration: 420, delay: IN_MS * .7 + d });
        if (an) { slashLeft++; an.onfinish = () => { if (--slashLeft <= 0) slash.remove(); }; }
      });

      // 火の粉
      embers.forEach(e => {
        const dx = rnd(-30, 60), dy = -rnd(H * .4, H * .9), dur = rnd(700, 1400);
        const an = A(e, [
          { opacity: 0, transform: 'translate(0,0) scale(.6)' },
          { opacity: 1, offset: .2 },
          { opacity: 0, transform: `translate(${dx}px,${dy}px) scale(1.1)` }
        ], { duration: dur, delay: rnd(IN_MS * .5, T * .55), iterations: 2 });
        if (an) an.onfinish = () => e.remove();   // 消えたあとは外す
      });

      // 技名：1文字ずつ「ドン！」と叩きつけるように入る
      const TEXT_AT = IN_MS * .75, STEP = Math.min(45, 340 / Math.max(1, chars.length));
      chEls.forEach((c, i) => {
        c.style.opacity = '0';   // 出番が来るまで隠す（アニメ開始で上書きされる）
        const an = A(c, [
          { opacity: 0, transform: `translate(${W * .05}px,${-stripH * .35}px) scale(2.8) skewX(-11deg)` },
          { opacity: 1, transform: 'translate(0,0) scale(.9) skewX(-11deg)', offset: .58 },
          { opacity: 1, transform: 'translate(0,0) scale(1) skewX(-11deg)' }
        ], { duration: 280, delay: TEXT_AT + i * STEP, easing: 'cubic-bezier(.2,.8,.3,1)' });
        if (an) an.onfinish = () => { try { c.style.transform = 'skewX(-11deg)'; c.style.opacity = '1'; an.cancel(); } catch (e) {} };
      });
      const landAt = TEXT_AT + 280 * .58;
      setTimeout(() => { if (!done && typeof battleShake === 'function') { try { battleShake(10); } catch (e) {} } }, landAt);
      // 最後の文字が入った瞬間にもう一度、帯が少し膨らむ
      A(strip, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(1.08)', offset: .35 }, { transform: 'scaleY(1)' }],
        { duration: 260, delay: TEXT_AT + (chars.length - 1) * STEP + 170, fill: 'none' });
    });
  }

  // ── 味方のスキル発動カットイン（全モンスター共通）──
  //   ・スキルを持つモンスターは、みんなカットインが出ます（スキル名が空の時だけ出さない）
  //   ・ID 5000 以降 → 新しいカットイン（cutin-v2.js）／それ未満 → 従来のカットイン
  //   ・エディターで「ゆめかわふわカットイン」にチェック（skill.yumekawa）→ ゆめかわふわカットイン（cutin-yume.js。上の2つより優先）
  //   ・エディターで「レース額縁カットイン」にチェック（skill.lace）→ レース額縁カットイン（cutin-lace.js。ゆめかわふわの次に優先）
  //   ・エディターで「漫画コマ割りカットイン」にチェック（skill.manga）→ 漫画コマ割りカットイン（cutin-manga.js。レース額縁の次に優先）
  //   ・画像は mp{ID}.png（無ければ通常の画像）
  //   ・効果音：モンスターエディターの「オリジナル音声」にチェック（skill.cutin === true）のモンスターは {ID}.mp3
  //             （{ID}.mp3 が無ければ cutin.mp3）。チェックが無いモンスターは、普通のカットイン音 cutin.mp3
  //   ※ game.js（自分のスキル）と multi-share.js（マルチ相手のスキル）から呼ばれる
  function showSkill(mon) {
    try {
      if (!mon || !mon.skill) return Promise.resolve();
      const name = String(mon.skill.name == null ? '' : mon.skill.name).trim();
      if (!name) return Promise.resolve();
      const fb = typeof monsterImg === 'function' ? monsterImg(mon) : '';
      const opts = { face: true, id: mon.id, skill: true };
      if (mon.skill.cutin === true) opts.se = mon.id + '.mp3';   // オリジナル音声あり
      if (mon.skill.yumekawa === true) { opts.yume = true; opts.label = mon.name; }   // ゆめかわふわカットイン（モンスター名のリボンつき）
      else if (mon.skill.lace === true) { opts.lace = true; }                          // レース額縁カットイン
      else if (mon.skill.manga === true) { opts.manga = true; }                        // 漫画コマ割りカットイン
      return show({ attr: mon.attr, sub: mon.sub, img: 'mp' + mon.id + '.png', imgFallback: fb }, name, opts);
    } catch (e) { return Promise.resolve(); }
  }

  window.EnemyCutIn = { show, showSkill, isCutin, cleanName, THEMES };
  // 使い方（味方のスキル）：EnemyCutIn.showSkill(MONSTER_DATA[id])
  //   （細かく指定したい時）EnemyCutIn.show({ attr, img:'mp5000.png', imgFallback:'m5000.png' }, 'スキル名', { se:'5000.mp3', face:true, id:5000 })
})();
