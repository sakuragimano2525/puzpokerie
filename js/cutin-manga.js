// ============================================================
// ★ 漫画コマ割りカットイン（モンスターエディターで「漫画コマ割りカットイン」にチェックしたモンスター用）★
//
//   パズドラ本家のコラボ演出のような、漫画のコマ割りで魅せるカットインです。
//
//     ① 敵エリアが暗くなり、斜めに切れた「コマ」が2枚、左と右からスッと入る
//        ・左のコマ＝キャラの体（武器や手のあたり）／右のコマ＝キャラの顔のアップ
//        ・どちらも mp{ID}.png を、白黒の漫画（網点＋墨の線）に変えて、藍色の網点のグラデを重ねたもの
//     ② コマが白く光って、青白いスピード線がバッと走る
//     ③ スピード線の下から、キャラ（mp{ID}.png）が大きいところから引いて登場。後ろには顔の白黒アップ
//     ④ スキル名が、右から縦書き2列で「ドン」と入る（右の列＝名前の前半（大きめ）／左の列＝後半（小さめ）。斜めに傾く）
//        例）『日差しの穂先 スピアダブサンレイズ』→ 右の列「日差しの穂先」（大）／左の列「スピアダブサンレイズ」（小）
//     ⑤ すっと消えて終わり
//
//   ・色は属性で変わります：闇＝藍（本家と同じ）／水＝水色／火＝赤橙／木＝緑／光＝金
//   ・スキル名の分け方：名前に「スペース」「・」「／」があれば、そこで2列に分けます（例『エレガント チェイン』）。
//     無ければ、ちょうど半分くらい（前半が少し長め）で、文字の種類が変わるところを優先して分けます。
//     4文字以下は1列（大きい文字）になります。
//   ・軽量化（iPhone でも落ちにくい作り）：コマ・背景・スピード線・文字は、最初に canvas へ1回だけ描き、
//     あとは位置・透明度・大きさだけを動かします。動いているものに filter / clip-path / blur は使いません。
//     白黒の網点に変える計算は少しだけ重いので、同じモンスター・同じ属性なら2回目からは作り置きを使います。
//   ・絵が読めない環境（file:// など）でも、色を落として網点を重ねるだけの簡易版で動きます。
//
//   ■ 調整したいとき（下の「調整用の数字」）
//       STAGE_H … 舞台の高さ（画面幅に対する割合）／ SKEW … コマの斜めの角度（大きいほど傾く）
//       FACE_HEAD … 縦長キャラの頭の大きさ ／ NAME_SMALL … 右の列（前半）の文字の大きさ（左の列に対する割合）
//       ROT_DEG … スキル名の傾き（度）／ SHOW_NAME … false にするとスキル名を出さない
//
//   ※ js/cutin.js から呼ばれます。単体では何もしません。
//       CutInManga.run({ host, W, DH, T, theme, name, info, face, IOS, shake }, onDone) → 途中で止める関数
// ============================================================
(function () {
  'use strict';

  const TAU = Math.PI * 2;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const FONT = "'Hiragino Kaku Gothic ProN','Hiragino Sans','Noto Sans JP','Noto Sans CJK JP','Yu Gothic','YuGothic','Meiryo','Source Han Sans JP',sans-serif";
  // スキル名の文字：太いゴシック体（Google Fonts「Noto Sans JP」の Black）。読み込めていない時（オフライン・初回など）は、端末のゴシック体で描く
  const WEB_FAMILY = '"Noto Sans JP"';
  const WEB_SAMPLE = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽぁぃぅぇぉっゃゅょアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポァィゥェォッャュョヴー・' +
    '王の剣槍刃閃光火水木闇雷龍竜神聖天地終焉極大小破星月日陽影風氷炎黒白赤青緑金銀虹空海山森花雪夢鬼魔姫騎士戦斬撃突連舞歌祈願覚醒解放絶対無限永遠運命時間世界創造滅亡獄界門鎖牙爪翼角冠杖盾弓矢砲銃拳蹴衝波嵐雨霧霊魂命力技術式陣印紋輝煌烈華桜蓮菊鳥獣虎狼蛇鳳凰麒麟三叉穂先差愛心真誠勇気希望未来過去現在新旧初最高低中上下左右前後内外';
  const webFont = { ready: false, link: null };
  function loadWebFont(text) {
    try {
      if (!document.fonts || !document.fonts.load) return;
      if (!webFont.link) {
        const l = document.createElement('link'); l.rel = 'stylesheet';
        l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@900&display=swap';
        l.onload = () => loadWebFont(WEB_SAMPLE);
        (document.head || document.documentElement).appendChild(l); webFont.link = l;
      }
      document.fonts.load('900 40px ' + WEB_FAMILY, text || WEB_SAMPLE).then(f => { if (f && f.length) webFont.ready = true; }).catch(() => {});
    } catch (e) {}
  }
  function webFontOk(text) { try { return webFont.ready && document.fonts.check('900 40px ' + WEB_FAMILY, text); } catch (e) { return false; } }
  let useWeb = false;   // この回のスキル名に Web フォントを使うか（run() の最初で決める）
  loadWebFont(WEB_SAMPLE);   // 先に読み込んでおく（カットインが出る頃には読み終わっている）

  // ── 調整用の数字 ──────────────────────────────
  const SHOW_NAME   = true;    // スキル名を出す
  const OUT_MS      = 300;     // 消える時間
  const STAGE_H     = 0.52;    // 舞台の高さ（画面幅に対する割合）
  const STAGE_MAX   = 0.92;    // 舞台の高さの上限（敵エリアの高さに対する割合）
  const CENTER_Y    = 0.48;    // 舞台の真ん中の縦位置（敵エリアの高さに対する割合）
  const SKEW        = 0.27;    // コマの斜めの角度（横ずれ÷高さ。0.27 ≒ 15度）
  const PANEL_H     = 0.633;   // コマの高さ（舞台の高さに対する割合）
  const A_TOP       = 0.285;   // 左のコマの上端（舞台の高さに対する割合）
  const B_TOP       = 0.116;   // 右のコマの上端
  const A_EDGE      = 0.378;   // 左のコマの右の縁の位置（画面幅に対する割合・高さの真ん中で）
  const B_EDGE      = 0.515;   // 右のコマの左の縁の位置
  const FACE_HEAD   = 0.30;    // 縦長キャラ：頭の高さ（舞台の高さに対する割合）
  const FACE_X      = 0.25;    // 縦長キャラ：顔を置く横位置（画面幅に対する割合）
  const FACE_Y      = 0.36;    // 縦長キャラ：顔を置く縦位置（舞台の高さに対する割合）
  const NAME_SMALL  = 0.60;    // 右の列（名前の前半）の文字の大きさ（左の列に対する割合）
  const NAME_MAX    = 0.19;    // 左の列の文字の最大の大きさ（舞台の高さに対する割合）
  const SKEW_Y      = 0.26;    // 文字ひとつひとつの斜体（横線が右上がりになる。0で斜体なし）
  const ROT_DEG     = 12;      // スキル名の傾き（度。右に倒れる）

  // 属性ごとの色
  //  ink＝網点のインク（濃い）/ paper＝網点の紙（鮮やかな色）/ bg＝舞台の地（外側・まん中の帯）
  //  streak＝スピード線（白・明るい色・主な色）/ glow＝光 / txt＝文字グラデ（上→下）/ edge＝文字の外ぶち / hue＝絵の中で色を残す色相
  const PAL = {
    dark:  { ink: '#12124a', paper: '#3a3fd0', bg: ['#09080f', '#1d1d4e'], streak: ['#ffffff', '#a7f5fe', '#5e7de7'], glow: '#8fb4ff', txt: ['#1b47dc', '#2d68f0', '#3a92f6', '#48d4ff'], edge: '#0a1238', hue: 200 },
    water: { ink: '#06264a', paper: '#1f8ae0', bg: ['#050c14', '#0e2c52'], streak: ['#ffffff', '#c4f6ff', '#38b0ff'], glow: '#7fdcff', txt: ['#0c64cc', '#1d8cf0', '#3cbfff', '#80e8ff'], edge: '#042444', hue: 200 },
    fire:  { ink: '#4a0c08', paper: '#e0501c', bg: ['#100604', '#4a1a10'], streak: ['#ffffff', '#ffe0a8', '#ff7a2a'], glow: '#ffb070', txt: ['#cc1c0e', '#ee4a18', '#ff8426', '#ffc24a'], edge: '#3a0c04', hue: 25 },
    wood:  { ink: '#06300f', paper: '#2fb04a', bg: ['#040e06', '#123c1c'], streak: ['#ffffff', '#d8ffb8', '#4cd05a'], glow: '#9cff9c', txt: ['#0c8228', '#22ac3c', '#54d04a', '#a8f27a'], edge: '#06280c', hue: 120 },
    light: { ink: '#5a3c04', paper: '#e8b420', bg: ['#100c04', '#403410'], streak: ['#ffffff', '#fff4b0', '#ffc83a'], glow: '#ffe888', txt: ['#d08a00', '#f0b010', '#ffd23a', '#fff08c'], edge: '#4a3004', hue: 50 }
  };

  function mkCanvas(w, h, dpr) {
    const cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.ceil(w * dpr)); cv.height = Math.max(1, Math.ceil(h * dpr));
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    const g = cv.getContext('2d');
    if (g) g.scale(dpr, dpr);
    return { cv, g };
  }
  function hex2rgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function rgba(hex, a) { const c = hex2rgb(hex); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function mixHex(a, b, t) { const A = hex2rgb(a), B = hex2rgb(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')'; }
  function el(tag, cls) { const e = document.createElement(tag); if (cls) e.className = cls; return e; }

  // ── 絵を切り出す（画像のはみ出しを避けて、縦横比を合わせる）──
  function cropRect(info, c, aspect) {
    const nw = info.nw, nh = info.nh;
    let sh = Math.max(8, c.ch), sw = sh * aspect;
    if (sw > nw) { sw = nw; sh = sw / aspect; }
    if (sh > nh) { sh = nh; sw = sh * aspect; }
    return { sx: clamp(c.cx - sw / 2, 0, nw - sw), sy: clamp(c.cy - sh / 2, 0, nh - sh), sw, sh };
  }
  function cropCanvasPad(info, c, pw, ph) {
    const sh = Math.max(8, c.ch), sw = sh * pw / ph, sx = c.cx - sw / 2, sy = c.cy - sh / 2;
    const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
    const g = cv.getContext('2d');
    const x0 = Math.max(0, sx), y0 = Math.max(0, sy), x1 = Math.min(info.nw, sx + sw), y1 = Math.min(info.nh, sy + sh);
    if (x1 > x0 && y1 > y0) { try { g.drawImage(info.im, x0, y0, x1 - x0, y1 - y0, (x0 - sx) / sw * pw, (y0 - sy) / sh * ph, (x1 - x0) / sw * pw, (y1 - y0) / sh * ph); } catch (e) {} }
    return cv;
  }
  function cropCanvas(info, c, pw, ph) {
    if (c.pad) return cropCanvasPad(info, c, pw, ph);
    const r = cropRect(info, c, pw / ph);
    const cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
    const g = cv.getContext('2d');
    try { g.drawImage(info.im, r.sx, r.sy, r.sw, r.sh, 0, 0, pw, ph); } catch (e) {}
    return cv;
  }
  // 3か所の切り出し位置（画像の px）。A＝体（武器や手のあたり）／B＝顔のアップ／F＝背景の大きな顔
  function pickCrops(info, face) {
    const nw = info.nw, nh = info.nh, bx0 = info.bx0 || 0, by0 = info.by0 || 0, bw = info.bw || nw, bh = info.bh || nh;
    const bcx = bx0 + bw / 2;
    if (face) {
      const fx = face.fx * nw, fy = face.fy * nh, hh = face.headH;
      return {
        B: { cx: fx, cy: fy - hh * .02, ch: hh * 1.1 },
        F: { cx: fx + hh * .05, cy: fy + hh * .04, ch: hh * 1.05 },
        A: { cx: bcx, cy: fy + hh * 1.9, ch: hh * 1.9 }
      };
    }
    return {
      B: { cx: bcx, cy: by0 + bh * .3, ch: bh * .46 },
      F: { cx: bcx, cy: by0 + bh * .36, ch: bh * .36 },
      A: { cx: bcx, cy: by0 + bh * .68, ch: bh * .5 }
    };
  }

  // ── 白黒の漫画に変える（網点＋墨の線）──
  //   src … 絵を描いた canvas。mode … 'A'（左のコマ：上下が藍・まん中が白く光る）／'B'（右のコマ：絵の外は藍）／'bg'（背景：絵の外は黒）／'gray'（灰色の濃淡をそのまま網点に）
  //   pitch … 網点の間隔（作業解像度の px）。読み取れない時は null を返す（→ 簡易版）
  function glowA(ny) {   // 左のコマの地：上下が濃く、まん中（0.40〜0.70）が真っ白
    if (ny < .40) return .14 + .86 * Math.pow(smooth(0, 1, ny / .40), 1.15);
    if (ny < .70) return 1;
    return 1 - .82 * smooth(0, 1, (ny - .70) / .30);
  }
  function toneCanvas(src, pal, mode, pitch) {
    const pw = src.width, ph = src.height;
    let d;
    try { d = src.getContext('2d').getImageData(0, 0, pw, ph).data; } catch (e) { return null; }
    const out = document.createElement('canvas'); out.width = pw; out.height = ph;
    const og = out.getContext('2d');
    const n = pw * ph, gray = mode === 'gray';
    const L = new Float32Array(n), Al = new Float32Array(n), P = new Float32Array(n);
    for (let i = 0, j = 0; i < n; i++, j += 4) {
      L[i] = (d[j] * .299 + d[j + 1] * .587 + d[j + 2] * .114) / 255;
      Al[i] = gray ? 1 : d[j + 3] / 255;
      P[i] = L[i] * Al[i];
    }
    const img = og.createImageData(pw, ph), o = img.data;
    const ip = TAU / pitch, c45 = Math.SQRT1_2, K = Math.max(3, pitch * .75);
    const ink0 = [14, 14, 24], inkP = hex2rgb(pal.ink), papP = hex2rgb(pal.paper), hue0 = pal.hue;
    const tinted = mode === 'A' || mode === 'B' || mode === 'F', fine = mode === 'F';
    for (let y = 0; y < ph; y++) {
      const ny = y / (ph - 1 || 1);
      for (let x = 0; x < pw; x++) {
        const i = y * pw + x, j = i * 4;
        const a = Al[i];
        let l = clamp((L[i] - .1) / .82, 0, 1);
        l = (l * l * (3 - 2 * l)) * .6 + l * .4;
        if (fine) l = .66 + .34 * l;
        // 墨の線（明るさの急な変わり目）
        let e = 0;
        if (!gray && x > 0 && y > 0 && x < pw - 1 && y < ph - 1) {
          const p00 = P[i - pw - 1], p01 = P[i - pw], p02 = P[i - pw + 1], p10 = P[i - 1], p12 = P[i + 1], p20 = P[i + pw - 1], p21 = P[i + pw], p22 = P[i + pw + 1];
          const gx = (p02 + 2 * p12 + p22) - (p00 + 2 * p10 + p20), gy = (p20 + 2 * p21 + p22) - (p00 + 2 * p01 + p02);
          e = clamp((Math.hypot(gx, gy) - (fine ? .3 : .5)) / .9, 0, 1) * (fine ? 1 : .75);
        }
        // 絵の外の地の明るさ
        let bgv = 0;
        if (mode === 'A') bgv = glowA(ny);
        else if (mode === 'B') bgv = .3 + .2 * ny;
        else if (fine) bgv = .9;
        const v = (a * l + (1 - a) * bgv) * (fine ? 1 : 1 - e);
        const c = 1 - v;
        // 網点：45度の格子。ドットの中心ほどしきい値が低い（＝先に墨がのる）
        const u = (x + y) * c45 * ip, w = (y - x) * c45 * ip;
        const th = .5 - .25 * (Math.cos(u) + Math.cos(w));
        const dot = clamp((c - th) * K + .5, 0, 1);
        // 色：紙は白→属性色、インクは墨→藍
        const tp = tinted ? (1 - a) * (1 - bgv) + a * .1 : 0;
        const ti = tinted ? (1 - a) + a * (.2 + .4 * (1 - l)) : 0;
        const pr = 255 + (papP[0] - 255) * tp, pg = 255 + (papP[1] - 255) * tp, pb = 255 + (papP[2] - 255) * tp;
        const ir = ink0[0] + (inkP[0] - ink0[0]) * ti, ig = ink0[1] + (inkP[1] - ink0[1]) * ti, ib = ink0[2] + (inkP[2] - ink0[2]) * ti;
        let R = pr + (ir - pr) * dot, G = pg + (ig - pg) * dot, B = pb + (ib - pb) * dot;
        if (fine) { const k2 = e * a; R += (ink0[0] - R) * k2; G += (ink0[1] - G) * k2; B += (ink0[2] - B) * k2; }   // 背景の顔：輪郭線は網点にせず、くっきり墨で引く
        // 目や宝石のような「鮮やかな属性の色」だけ、元の色を残す
        if (!gray && !fine && a > .6) {
          const r = d[j], g2 = d[j + 1], b = d[j + 2];
          const mx = Math.max(r, g2, b), mn = Math.min(r, g2, b);
          if (mx > 115 && mx - mn > .5 * mx) {
            const df = mx - mn;
            let h = mx === r ? 60 * (((g2 - b) / df + 6) % 6) : mx === g2 ? 60 * ((b - r) / df + 2) : 60 * ((r - g2) / df + 4);
            let dh = Math.abs(h - hue0); if (dh > 180) dh = 360 - dh;
            if (dh < 38) {
              const k = (1 - dh / 38) * clamp(((mx - mn) / mx - .5) / .3, 0, 1) * (1 - e);
              R += (r - R) * k; G += (g2 - G) * k; B += (b - B) * k;
            }
          }
        }
        o[j] = R; o[j + 1] = G; o[j + 2] = B; o[j + 3] = 255;
      }
    }
    og.putImageData(img, 0, 0);
    return out;
  }
  // 絵が読み取れない時の簡易版：色を落として、網点の模様を重ねるだけ
  function softTone(src, pal, mode, pitch) {
    const pw = src.width, ph = src.height;
    const out = document.createElement('canvas'); out.width = pw; out.height = ph;
    const g = out.getContext('2d');
    const bgc = mode === 'bg' || mode === 'gray' ? '#000' : mixHex('#ffffff', pal.paper, .8);
    g.fillStyle = bgc; g.fillRect(0, 0, pw, ph);
    try {
      g.drawImage(src, 0, 0);
      g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, pw, ph);
      g.globalCompositeOperation = 'multiply';
      const t = document.createElement('canvas'); const s = Math.max(3, Math.round(pitch)); t.width = s; t.height = s;
      const tg = t.getContext('2d'); tg.fillStyle = '#fff'; tg.fillRect(0, 0, s, s);
      tg.fillStyle = '#7a7a8a'; tg.beginPath(); tg.arc(s / 2, s / 2, s * .3, 0, TAU); tg.fill();
      g.fillStyle = g.createPattern(t, 'repeat'); g.fillRect(0, 0, pw, ph);
    } catch (e) {}
    g.globalCompositeOperation = 'source-over';
    return out;
  }
  function makeTone(info, crop, cw, ch, wr, pal, mode, pitch) {
    const pw = Math.max(8, Math.ceil(cw * wr)), ph = Math.max(8, Math.ceil(ch * wr));
    const src = cropCanvas(info, crop, pw, ph);
    return toneCanvas(src, pal, mode, pitch) || softTone(src, pal, mode, pitch);
  }

  // ── コマ（縁どり＋絵）──
  //   A＝左のコマ（左へはみ出す）／B＝右のコマ（右へはみ出す）。戻り値：キャンバスと、舞台の中での位置
  function buildPanel(side, W, Hs, pal, dpr, wr, info, crop, pitch) {
    const k = SKEW, ph = Hs * PANEL_H, top = Hs * (side === 'A' ? A_TOP : B_TOP);
    const bwB = Math.max(3, W * .0085), hl = Math.max(1, W * .0026), wl = Math.max(1.5, W * .0035);
    const tot = hl + bwB + wl, dx = Math.sqrt(1 + k * k);
    const margin = W * .08, s = k * ph / 2;
    const xe = (side === 'A' ? A_EDGE : B_EDGE) * W;
    const cx0 = side === 'A' ? -margin : xe - s - tot * dx - 2;
    const cx1 = side === 'A' ? xe + s + tot * dx + 2 : W + margin;
    const cw = cx1 - cx0, cy0 = top - tot - 2, ch = ph + (tot + 2) * 2;
    const { cv, g } = mkCanvas(cw, ch, dpr);
    if (!g) return { cv, left: cx0, top: cy0, w: cw, h: ch };
    const poly = d => {   // 外へ d 広げた形
      const hh = ph + 2 * d, ss = k * hh / 2, y0 = top - d - cy0;
      g.beginPath();
      if (side === 'A') {
        const xr = xe - cx0 + d * dx;
        g.moveTo(-60, y0); g.lineTo(xr - ss, y0); g.lineTo(xr + ss, y0 + hh); g.lineTo(-60, y0 + hh);
      } else {
        const xl = xe - cx0 - d * dx;
        g.moveTo(xl - ss, y0); g.lineTo(cw + 60, y0); g.lineTo(cw + 60, y0 + hh); g.lineTo(xl + ss, y0 + hh);
      }
      g.closePath();
    };
    poly(tot); g.fillStyle = '#9b99aa'; g.fill();            // いちばん外の細い灰色の線
    poly(tot - hl); g.fillStyle = '#04040a'; g.fill();       // 黒い太い帯
    poly(wl); g.fillStyle = '#ecebf6'; g.fill();             // 絵の外側の白い線
    // 絵（斜めの四角の中だけ）
    const contLeft = side === 'A' ? 0 : xe - s - cx0;
    const contW = side === 'A' ? xe - cx0 + s : cw - contLeft;
    const tl = top - cy0;
    g.save(); poly(0); g.clip();
    const tone = makeTone(info, crop, contW, ph, wr, pal, side, pitch);
    try { g.drawImage(tone, contLeft, tl, contW, ph); } catch (e) {}
    g.restore();
    return { cv, left: cx0, top: cy0, w: cw, h: ch };
  }

  // ── 舞台の地（暗い灰紺＋まん中の藍の帯＋ぼんやり光る粒） ──
  function paintBase(W, H, pal, dpr) {
    const { cv, g } = mkCanvas(W, H, dpr);
    if (!g) return cv;
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, pal.bg[0]); gr.addColorStop(.36, mixHex(pal.bg[0], pal.bg[1], .75)); gr.addColorStop(.56, pal.bg[1]);
    gr.addColorStop(.8, mixHex(pal.bg[0], pal.bg[1], .5)); gr.addColorStop(1, mixHex(pal.bg[0], '#2a282c', .5));
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // 光る粒（ぼやけた丸）
    const dots = Math.round(clamp(W / 26, 10, 22));
    for (let i = 0; i < dots; i++) {
      const x = rnd(.02, .98) * W, y = rnd(.08, .92) * H, r = rnd(1.6, 5.2) * (W / 390 > 1 ? 1.2 : 1);
      const rg = g.createRadialGradient(x, y, 0, x, y, r * 2.2);
      rg.addColorStop(0, 'rgba(255,255,255,' + rnd(.6, .95).toFixed(2) + ')'); rg.addColorStop(.35, rgba(pal.glow, .55)); rg.addColorStop(1, rgba(pal.glow, 0));
      g.fillStyle = rg; g.beginPath(); g.arc(x, y, r * 2.2, 0, TAU); g.fill();
    }
    return cv;
  }
  // ── 2つめの地（黒＋右に大きな顔の白黒＋左に白い網点のバースト）──
  function paintBg2(W, H, pal, dpr, wr, info, crops, pitch) {
    const { cv, g } = mkCanvas(W, H, dpr);
    if (!g) return cv;
    g.fillStyle = '#020204'; g.fillRect(0, 0, W, H);
    // 顔の大きな白黒（右半分。左はぼかして消す）
    const fw = W * .66, fh = H;
    const cF = Object.assign({}, crops.F), bhA = info.bh || info.nh, minCh = Math.min(bhA * 1.05, fh * wr / 3);
    if (cF.ch < minCh) {   // 小さいドット絵などは、顔だけ切ると何十倍にもぼやけて何か分からなくなる → 見える範囲を広げて、キャラ全体に近づける
      const t = clamp((minCh - cF.ch) / Math.max(1, bhA - cF.ch), 0, 1);
      cF.cy += ((info.by0 || 0) + bhA / 2 - cF.cy) * t; cF.ch = minCh; cF.pad = true;
    }
    const tone = makeTone(info, cF, fw, fh, wr, pal, 'F', pitch);
    const tc = mkCanvas(fw, fh, dpr);
    if (tc.g) {
      try { tc.g.drawImage(tone, 0, 0, fw, fh); } catch (e) {}
      tc.g.globalCompositeOperation = 'destination-in';
      const m = tc.g.createLinearGradient(0, 0, fw, 0);
      m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(.3, 'rgba(0,0,0,.85)'); m.addColorStop(1, 'rgba(0,0,0,1)');
      tc.g.fillStyle = m; tc.g.fillRect(0, 0, fw, fh);
      g.globalAlpha = .95; g.drawImage(tc.cv, W - fw, 0, fw, fh); g.globalAlpha = 1;
    }
    // 左下の白い網点のバースト（斜めの黒い鋭い影つき）
    const bw = W * .46, bh = H;
    const bs = document.createElement('canvas'); bs.width = Math.ceil(bw * wr); bs.height = Math.ceil(bh * wr);
    const bg = bs.getContext('2d'), sx = bs.width, sy = bs.height;
    bg.fillStyle = '#000'; bg.fillRect(0, 0, sx, sy);
    const rg = bg.createRadialGradient(sx * .1, sy * .52, 0, sx * .1, sy * .52, sx * .95);
    rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.55, 'rgba(255,255,255,.6)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    bg.fillStyle = rg; bg.fillRect(0, 0, sx, sy);
    const bt = toneCanvas(bs, pal, 'gray', pitch) || softTone(bs, pal, 'gray', pitch);
    const bc = mkCanvas(bw, bh, dpr);
    if (bc.g) {
      try { bc.g.drawImage(bt, 0, 0, bw, bh); } catch (e) {}
      bc.g.globalCompositeOperation = 'destination-in';
      const m2 = bc.g.createLinearGradient(0, 0, bw, 0);
      m2.addColorStop(0, 'rgba(0,0,0,1)'); m2.addColorStop(.6, 'rgba(0,0,0,.7)'); m2.addColorStop(1, 'rgba(0,0,0,0)');
      bc.g.fillStyle = m2; bc.g.fillRect(0, 0, bw, bh);
      g.globalAlpha = .8; g.drawImage(bc.cv, 0, 0, bw, bh); g.globalAlpha = 1;
    }
    // 横のカットイン：うっすら色づく帯（上）＋ 右へ向かって強く光る細い線
    const ib = g.createLinearGradient(0, H * .2, 0, H * .28);
    ib.addColorStop(0, rgba(pal.paper, 0)); ib.addColorStop(.5, rgba(pal.paper, .4)); ib.addColorStop(1, rgba(pal.paper, 0));
    g.fillStyle = ib; g.fillRect(0, H * .2, W, H * .08);
    const lh = Math.max(2, H * .011), ly = H * .37;
    const ln = g.createLinearGradient(W * .22, 0, W, 0);
    ln.addColorStop(0, 'rgba(255,230,150,0)'); ln.addColorStop(.45, 'rgba(255,233,160,.8)'); ln.addColorStop(1, '#ffffff');
    g.globalAlpha = .28; g.fillStyle = ln; g.fillRect(W * .22, ly - lh * 2.2, W * .78, lh * 4.4);
    g.globalAlpha = 1; g.fillRect(W * .22, ly - lh / 2, W * .78, lh);
    // 上下を少し暗く
    const vg = g.createLinearGradient(0, 0, 0, H);
    vg.addColorStop(0, 'rgba(0,0,0,.55)'); vg.addColorStop(.18, 'rgba(0,0,0,0)'); vg.addColorStop(.82, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    // 光る粒
    for (let i = 0; i < 12; i++) {
      const x = rnd(.02, .98) * W, y = rnd(.1, .92) * H, r = rnd(1.6, 5) * 2;
      const r2 = g.createRadialGradient(x, y, 0, x, y, r);
      r2.addColorStop(0, 'rgba(255,255,255,.85)'); r2.addColorStop(.4, rgba(pal.glow, .5)); r2.addColorStop(1, rgba(pal.glow, 0));
      g.fillStyle = r2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
    return cv;
  }

  // ── スピード線（横に流れる、先の細い光の筋。まん中に太い白い帯）──
  function paintStreaks(W, H, pal, dpr) {
    const { cv, g } = mkCanvas(W, H, dpr);
    if (!g) return cv;
    const st = pal.streak;
    const cg = g.createLinearGradient(0, H * .3, 0, H * .72);
    cg.addColorStop(0, rgba(st[1], 0)); cg.addColorStop(.35, rgba(st[0], .95)); cg.addColorStop(.65, rgba(st[0], .95)); cg.addColorStop(1, rgba(st[1], 0));
    const hg = g.createLinearGradient(0, 0, W, 0);
    hg.addColorStop(0, 'rgba(255,255,255,1)'); hg.addColorStop(.55, 'rgba(255,255,255,.8)'); hg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = cg; g.fillRect(0, H * .3, W, H * .42);
    g.globalCompositeOperation = 'destination-in'; g.fillStyle = hg; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
    const n = 56;
    for (let i = 0; i < n; i++) {
      const y = H * rnd(.02, .98), len = W * rnd(.35, 1.25), x0 = W * rnd(-.3, .75);
      const th = i % 7 === 0 ? H * rnd(.03, .06) : rnd(1.2, H * .022);
      const col = [st[0], st[1], st[2], st[2]][i % 4];
      const lg = g.createLinearGradient(x0, 0, x0 + len, 0);
      lg.addColorStop(0, rgba(col, 0)); lg.addColorStop(.25, rgba(col, rnd(.55, .95))); lg.addColorStop(.7, rgba(col, rnd(.5, .9))); lg.addColorStop(1, rgba(col, 0));
      g.fillStyle = lg; g.beginPath(); g.ellipse(x0 + len / 2, y, len / 2, th / 2, 0, 0, TAU); g.fill();
    }
    return cv;
  }

  // ── スキル名：2つの縦書きの列（右の列＝前半・小さめ／左の列＝後半・大きめ）──
  const NO_HEAD = /^[ーッャュョァィゥェォヮっゃゅょぁぃぅぇぉゎ゛゜、。，．」』）!！?？…ン]/;
  const PARTICLE = /^[のはがをにでへもと]/;
  const kindOf = c => /[ァ-ヺー]/.test(c) ? 'k' : /[ぁ-ゟ]/.test(c) ? 'h' : /[一-龥々]/.test(c) ? 'j' : /[A-Za-z0-9Ａ-Ｚａ-ｚ０-９]/.test(c) ? 'a' : 'o';
  // スキル名によく出る言葉（この言葉の途中では分けない）
  const WORDS = ['ストライク', 'スラッシュ', 'ブレイク', 'バースト', 'ブレード', 'ソード', 'スピア', 'ランス', 'シールド', 'ファイア', 'フレア', 'フレイム', 'ブリザード',
    'ライトニング', 'サンダー', 'ストーム', 'ヒール', 'ブレス', 'スマッシュ', 'クラッシュ', 'キャノン', 'カノン', 'ショット', 'アロー', 'バレット', 'ダンス', 'ジャッジメント',
    'レクイエム', 'ノヴァ', 'エレガント', 'チェイン', 'ブラスト', 'ウォール', 'バリア', 'ミラージュ', 'フォース', 'ストリーム', 'ウェーブ', 'ハリケーン', 'カーニバル',
    'パレード', 'エクスプロージョン', 'オーバー', 'ラッシュ', 'インパクト', 'ドライブ', 'ホーリー', 'ダーク', 'ライト', 'ゴッド', 'メテオ', 'ドラゴン', 'ファング', 'クロス',
    'フィールド', 'ガーディアン', 'レイン', 'ブルーム', 'ロード', 'キング', 'クイーン', 'ナイト', 'エンジェル', 'デーモン', 'ハート', 'スター', 'ムーン', 'サン', 'シャイン'];
  function splitName(name) {
    const s = String(name || '').replace(/\s+/g, ' ').trim();
    const chars = Array.from(s.replace(/ /g, ''));
    const dm = /^(.+?)[ 　\/／|｜・･]+(.+)$/.exec(s);
    if (dm) { const a = dm[1].trim(), b = dm[2].replace(/[ 　\/／|｜・･]+/g, '').trim(); if (a && b) return { a, b }; }
    const n = chars.length;
    if (n <= 4) return { a: '', b: chars.join('') };
    const joined = chars.join('');
    const inWord = new Array(n + 1).fill(false);   // inWord[i]＝「i文字目の手前で分ける」と言葉の途中になる
    WORDS.forEach(w => {
      let at = joined.indexOf(w);
      while (at >= 0) {
        const wl = Array.from(w).length, st = Array.from(joined.slice(0, at)).length;
        for (let i = st + 1; i < st + wl; i++) inWord[i] = true;
        at = joined.indexOf(w, at + 1);
      }
    });
    const half = Math.ceil(n / 2);
    let best = null;
    for (let i = 2; i <= n - 2; i++) {
      let sc = i >= half ? (i - half) * .9 : (half - i) * 1.1;   // 前半（右の列）が少し長いほうを好む
      if (NO_HEAD.test(chars[i])) sc += 3;
      if (PARTICLE.test(chars[i])) sc += 1.2;
      if (inWord[i]) sc += 3;
      const k0 = kindOf(chars[i - 1]), k1 = kindOf(chars[i]);
      if (k0 !== k1 && k0 !== 'o' && k1 !== 'o') sc -= 1.3;
      if (!best || sc < best.sc) best = { sc, i };
    }
    return { a: chars.slice(0, best.i).join(''), b: chars.slice(best.i).join('') };
  }
  const ROT_CH = /[ー～〜―─—\-「」『』（）()\[\]<>＜＞《》〈〉]/;
  const SMALL_CH = /[ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮ]/;
  const PUNC_CH = /[、。，．]/;
  function drawGlyph(g, ch, x, y, fs, stroke) {
    g.save(); g.translate(x, y); g.transform(1, -SKEW_Y, 0, 1, 0, 0);
    if (ROT_CH.test(ch)) g.rotate(Math.PI / 2);
    else if (SMALL_CH.test(ch)) g.translate(fs * .17, -fs * .17);
    else if (PUNC_CH.test(ch)) g.translate(fs * .34, -fs * .34);
    if (stroke) g.strokeText(ch, 0, 0); else g.fillText(ch, 0, 0);
    g.restore();
  }
  // 縦書き1列を canvas に描く（光の外ぶち → 濃い紺のふち → 白いふち → 色グラデの文字 → 上半分のつや）。きらめき用に「塗りだけ」の canvas も作る
  function paintColumn(chars, fs, pf, pal, dpr, withTicks) {
    const padX = fs * .55, padY = fs * .5;
    const w = Math.ceil(fs * 1.1 + padX * 2), h = Math.ceil(chars.length * fs * pf + padY * 2);
    const A = mkCanvas(w, h, dpr), S = mkCanvas(w, h, dpr);
    const g = A.g, sg = S.g;
    if (!g) return { cv: A.cv, shine: S.cv, w, h };
    const setup = c => { c.font = '900 ' + fs + 'px ' + (useWeb ? WEB_FAMILY + ',' : '') + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'miter'; c.miterLimit = 3; };
    setup(g); setup(sg);
    const cx = w / 2, y0 = padY + fs * pf / 2;
    const ys = chars.map((c, i) => y0 + i * fs * pf);
    const each = (c, fn) => chars.forEach((ch, i) => { if (ch.trim()) fn(ch, cx, ys[i]); });
    const gr = g.createLinearGradient(0, padY, 0, h - padY);
    gr.addColorStop(0, pal.txt[0]); gr.addColorStop(.33, pal.txt[1]); gr.addColorStop(.68, pal.txt[2]); gr.addColorStop(1, pal.txt[3]);
    const tickShape = (c, x, y, len, ang) => {   // 小さな斜めの飾り（'〝' のような短い斜線）
      c.save(); c.translate(x, y); c.rotate(ang);
      c.beginPath(); c.moveTo(-len * .5, -fs * .045); c.lineTo(len * .5, 0); c.lineTo(-len * .5, fs * .045); c.closePath(); c.restore();
    };
    const ticks = [];
    if (withTicks) { ticks.push([w * .2, padY * .55, fs * .42, -1.0]); ticks.push([w * .82, h - padY * .4, fs * .42, -1.0]); }
    // 外ぶち（光をまとう）
    g.save(); g.shadowColor = pal.glow; g.shadowBlur = fs * .3; g.lineWidth = fs * .22; g.strokeStyle = pal.edge;
    each(g, (ch, x, y) => drawGlyph(g, ch, x, y, fs, true)); g.restore();
    g.lineWidth = fs * .22; g.strokeStyle = pal.edge; each(g, (ch, x, y) => drawGlyph(g, ch, x, y, fs, true));
    g.lineWidth = fs * .1; g.strokeStyle = '#ffffff'; each(g, (ch, x, y) => drawGlyph(g, ch, x, y, fs, true));
    g.fillStyle = gr; each(g, (ch, x, y) => drawGlyph(g, ch, x, y, fs, false));
    // 上半分に白いつや
    g.save(); g.globalAlpha = .1; g.fillStyle = '#fff';
    chars.forEach((ch, i) => { if (!ch.trim()) return; g.save(); g.beginPath(); g.rect(cx - fs, ys[i] - fs * .62, fs * 2, fs * .5); g.clip(); drawGlyph(g, ch, cx, ys[i], fs, false); g.restore(); });
    g.restore();
    ticks.forEach(t => {
      tickShape(g, t[0], t[1], t[2], t[3]); g.lineWidth = fs * .2; g.strokeStyle = pal.edge; g.stroke();
      tickShape(g, t[0], t[1], t[2], t[3]); g.fillStyle = '#fff'; g.fill();
    });
    // きらめき用：塗りだけ（クリーム色）
    const sgr = sg.createLinearGradient(0, padY, 0, h - padY);
    sgr.addColorStop(0, '#fffdf0'); sgr.addColorStop(.5, '#fff6c8'); sgr.addColorStop(1, '#ffe38a');
    sg.fillStyle = sgr; each(sg, (ch, x, y) => drawGlyph(sg, ch, x, y, fs, false));
    return { cv: A.cv, shine: S.cv, w, h };
  }
  function planName(name, W, Hs) {
    const sp = splitName(name);
    const ca = sp.a ? Array.from(sp.b) : [], cb = Array.from(sp.a || sp.b);   // 右の列＝前半（大きい）／左の列＝後半（小さい）
    const PF = 1.06, availH = Hs * .86;
    const th = ROT_DEG * Math.PI / 180, cs = Math.cos(th), sn = Math.sin(th);
    const geo = fsB => {
      const offA = ca.length ? fsB * .35 : 0;
      const fsA = ca.length ? Math.min(fsB * NAME_SMALL, (availH - offA) / (ca.length * PF)) : 0;
      const wB = fsB * 1.1 + fsB * 1.1, wA = ca.length ? fsA * 1.1 + fsA * 1.1 : 0;
      const hB = cb.length * fsB * PF + fsB, hA = ca.length ? ca.length * fsA * PF + fsA + offA : 0;
      const gap = ca.length ? -fsB * .45 : 0;
      const bw = wA + gap + wB, bh = Math.max(hB, hA);
      return { fsA, fsB, wA, wB, hA, hB, offA, gap, bw, bh, rw: bw * cs + bh * sn, rh: bw * sn + bh * cs };
    };
    let fsB = Math.min(NAME_MAX * Hs, availH / (Math.max(1, cb.length) * PF));
    let g = geo(fsB);
    if (g.rh > Hs * .98) { fsB *= Hs * .98 / g.rh; g = geo(fsB); }
    return { ca, cb, PF, g };
  }

  // ── 縁の細い金属の線 ──
  function steelLine(w, h) {
    const e = el('div', 'cvm-steel');
    e.style.cssText = 'width:' + w + 'px;height:' + h + 'px;';
    return e;
  }

  // ── キャラの置き場所（舞台の中での位置と大きさ）──
  function layoutArt(info, face, W, H) {
    const nw = info.nw, nh = info.nh;
    if (face) {
      const sc = (FACE_HEAD * H) / face.headH, fw = nw * sc, fh = nh * sc;
      return { left: W * FACE_X - face.fx * fw, top: H * FACE_Y - face.fy * fh, w: fw, h: fh, ox: face.fx * 100, oy: face.fy * 100 };
    }
    const bw = info.bw || nw, bh = info.bh || nh, bx0 = info.bx0 || 0, by0 = info.by0 || 0;
    const sc = Math.min(1.1 * H / bh, .56 * W / bw), fw = nw * sc, fh = nh * sc, vis = bh * sc;
    const top = (vis > H * .98 ? H * .01 : (H - vis) * .5) - by0 * sc;
    return { left: W * .3 - (bx0 + bw / 2) * sc, top, w: fw, h: fh, ox: (bx0 + bw / 2) / nw * 100, oy: (by0 + bh * .3) / nh * 100 };
  }

  // 作り置き（同じモンスター・同じ属性・同じ大きさなら、白黒の変換をやり直さない）
  const _cache = [];
  function cacheGet(key) { for (let i = 0; i < _cache.length; i++) if (_cache[i].key === key) return _cache[i]; return null; }
  function cachePut(rec) { _cache.push(rec); if (_cache.length > 3) _cache.shift(); }

  function run(o, onDone) {
    const host = o.host, W = o.W, DH = o.DH, T = o.T, IOS = !!o.IOS;
    const pal = PAL[o.theme] || PAL.dark;
    useWeb = webFontOk(String(o.name || ''));
    if (!useWeb) loadWebFont(String(o.name || ''));   // 今回は間に合わなくても、次回から使える
    const dpr = Math.min(IOS ? 2 : 2.5, Math.max(1, window.devicePixelRatio || 1));
    const wr = Math.min(IOS ? 1.5 : 2, dpr);                 // 網点を作る解像度
    const pitch = Math.max(3, W * wr * .0058);               // 網点の間隔（作業解像度の px）

    // 舞台（敵エリアの真ん中に、幅いっぱいの帯）
    //   幅に対する高さが基本。細長い敵エリア（横画面など）では、少し高くして文字が小さくなりすぎないようにする
    let Hs = Math.max(W * STAGE_H, Math.min(DH * .45, W * .9));
    Hs = Math.max(80, Math.round(Math.min(Hs, DH * STAGE_MAX)));
    let stageTop = Math.round(DH * CENTER_Y - Hs / 2);
    stageTop = Math.max(3, Math.min(stageTop, DH - Hs - 3));
    const lineH = Math.max(2, Math.round(W * .007));

    // 時刻（ミリ秒）
    const tA = 60, tB = 140, tFlash = 1000, tChar = 1180, tName = 1560;
    const total = Math.max(T, 3000);
    const f = ms => clamp(ms / total, 0, 1);
    const fOut = f(total - OUT_MS);

    const info = o.info, face = o.face;
    const crops = pickCrops(info, face);
    const ckey = [info.url, o.theme, W, Hs, dpr, wr].join('|');
    let rec = cacheGet(ckey);
    if (!rec) {
      rec = {
        key: ckey,
        base: paintBase(W, Hs, pal, dpr),
        pA: buildPanel('A', W, Hs, pal, dpr, wr, info, crops.A, pitch),
        pB: buildPanel('B', W, Hs, pal, dpr, wr, info, crops.B, pitch),
        bg2: paintBg2(W, Hs, pal, dpr, wr, info, crops, pitch),
        streaks: paintStreaks(W, Hs, pal, dpr)
      };
      cachePut(rec);
    }

    const root = el('div', 'cvm-root');
    const dim = el('div', 'cvm-dim'); root.appendChild(dim);
    const stage = el('div', 'cvm-stage');
    stage.style.cssText = 'top:' + stageTop + 'px;height:' + Hs + 'px;';
    root.appendChild(stage);

    // 1) 地 → 最初の灰色
    rec.base.className = 'cvm-cv'; rec.base.style.left = '0px'; rec.base.style.top = '0px';
    stage.appendChild(rec.base);
    const gray = el('div', 'cvm-fill cvm-gray'); stage.appendChild(gray);
    // 2) 2つめの地（黒＋顔の白黒）
    const bg2 = el('div', 'cvm-fill'); rec.bg2.className = 'cvm-cv'; rec.bg2.style.cssText += 'left:0;top:0;'; bg2.appendChild(rec.bg2); bg2.style.opacity = '0'; stage.appendChild(bg2);
    // 3) コマ2枚（A＝左、B＝右）
    const mkPanelEl = p => {
      const w = el('div', 'cvm-abs'); w.style.cssText = 'left:' + p.left + 'px;top:' + p.top + 'px;width:' + p.w + 'px;height:' + p.h + 'px;';
      p.cv.className = 'cvm-cv'; p.cv.style.left = '0px'; p.cv.style.top = '0px'; w.appendChild(p.cv); return w;
    };
    const panA = mkPanelEl(rec.pA), panB = mkPanelEl(rec.pB);
    panA.style.transformOrigin = '100% 50%';
    panB.style.transformOrigin = '0% ' + Math.round((B_TOP + PANEL_H / 2) * Hs - rec.pB.top) + 'px';
    // 右のコマが開く時の、白い光の筋
    const glintB = el('div', 'cvm-abs cvm-glintb');
    const gy = Math.round((B_TOP + PANEL_H / 2) * Hs);
    glintB.style.cssText = 'left:' + Math.round(W * .45) + 'px;top:' + (gy - Math.round(Hs * .05)) + 'px;width:' + Math.round(W * .6) + 'px;height:' + Math.round(Hs * .1) + 'px;opacity:0;background:linear-gradient(90deg,rgba(255,255,255,0),' + rgba(pal.streak[1], .9) + ' 30%,#fff 100%);';
    stage.appendChild(panA); stage.appendChild(panB); stage.appendChild(glintB);

    // 4) キャラ
    const L = layoutArt(info, face, W, Hs);
    const art = el('div', 'cvm-abs cvm-art');
    art.style.cssText = 'left:' + L.left + 'px;top:' + L.top + 'px;width:' + L.w + 'px;height:' + L.h + 'px;transform-origin:' + L.ox + '% ' + L.oy + '%;opacity:0;';
    const mon = el('img', 'cvm-mon'); mon.alt = ''; mon.draggable = false; mon.src = info.url;
    art.appendChild(mon); stage.appendChild(art);

    // 5) スピード線 → 白い閃光
    const streaks = rec.streaks; streaks.className = 'cvm-cv'; streaks.style.left = '0px'; streaks.style.top = '0px'; streaks.style.opacity = '0';
    stage.appendChild(streaks);
    const flash = el('div', 'cvm-fill cvm-flash');
    flash.style.background = 'radial-gradient(ellipse at 38% 50%,#fff 0%,' + mixHex('#ffffff', pal.streak[1], .35) + ' 55%,' + mixHex('#ffffff', pal.streak[2], .55) + ' 100%)';
    flash.style.opacity = '0'; stage.appendChild(flash);

    // 6) スキル名（右から縦2列。全体を右に傾ける）
    const ordered = [], shines = [];
    let nameWrap = null;
    if (SHOW_NAME && o.name) {
      const plan = planName(o.name, W, Hs), G = plan.g;
      const cxN = Math.max(W * .55, W * .985 - G.rw / 2);
      nameWrap = el('div', 'cvm-abs cvm-namewrap');
      nameWrap.style.cssText = 'left:' + Math.round(cxN - G.bw / 2) + 'px;top:' + Math.round(Hs / 2 - G.bh / 2) + 'px;width:' + Math.round(G.bw) + 'px;height:' + Math.round(G.bh) + 'px;transform:rotate(' + ROT_DEG + 'deg);';
      const addCol = (chars, fs, left, top, ticks) => {
        const p = paintColumn(chars, fs, plan.PF, pal, dpr, ticks);
        const w = el('div', 'cvm-abs cvm-col');
        w.style.cssText = 'left:' + Math.round(left) + 'px;top:' + Math.round(top) + 'px;width:' + p.w + 'px;height:' + p.h + 'px;transform-origin:100% 50%;';
        p.cv.className = 'cvm-cv'; p.cv.style.left = '0px'; p.cv.style.top = '0px';
        p.shine.className = 'cvm-cv'; p.shine.style.cssText += 'left:0;top:0;opacity:0;';
        w.append(p.cv, p.shine); nameWrap.appendChild(w); ordered.push(w); shines.push(p.shine);
      };
      // 右の列（前半・大きめ）は右端・上から。左の列（後半・小さめ）は左・少し下から
      addCol(plan.cb, G.fsB, G.bw - G.wB, 0, true);
      if (plan.ca.length) addCol(plan.ca, G.fsA, 0, G.offA, false);
      stage.appendChild(nameWrap);
    }
    // 7) 金色の細い光の線（スキル名が入る時に横切る）
    const flare = el('div', 'cvm-abs cvm-flare');
    flare.style.cssText = 'left:' + Math.round(W * .5) + 'px;top:' + Math.round(Hs * .37) + 'px;width:' + Math.round(W * .5) + 'px;height:' + Math.max(2, Math.round(Hs * .012)) + 'px;opacity:0;transform-origin:100% 50%;background:linear-gradient(90deg,rgba(255,226,140,0),#ffe9a0 25%,#fff 55%,#ffd45a 85%,rgba(255,210,90,0));';
    stage.appendChild(flare);
    // 8) きらきら（ぼんやり光る丸）
    const tws = [], TN = IOS ? 6 : 11;
    for (let i = 0; i < TN; i++) {
      const t = el('i', 'cvm-tw'), z = rnd(7, 17);
      t.style.cssText = 'left:' + rnd(2, 96).toFixed(1) + '%;top:' + rnd(8, 88).toFixed(1) + '%;width:' + z.toFixed(1) + 'px;height:' + z.toFixed(1) + 'px;opacity:0;';
      stage.appendChild(t); tws.push(t);
    }
    // 舞台の上下の縁の金属の線
    const sT = steelLine(W, lineH), sB = steelLine(W, lineH);
    sT.style.top = (stageTop - lineH) + 'px'; sB.style.top = (stageTop + Hs) + 'px';
    root.append(sT, sB);

    host.appendChild(root);

    // ── 動き ──
    let done = false, timer = 0;
    const finish = () => {
      if (done) return; done = true;
      clearTimeout(timer);
      root.remove();
      try { onDone && onDone(); } catch (e) {}
    };
    timer = setTimeout(finish, total);
    if (!root.animate) return finish;   // 古い環境：アニメ無しで時間だけ待つ

    const A = (e, kf, opt) => { try { return e.animate(kf, Object.assign({ fill: 'both' }, opt)); } catch (er) { return null; } };
    const OUT = 'cubic-bezier(.12,.9,.2,1)';

    // 全体：暗転 → 最後にすっと消える
    A(dim, [{ opacity: 0 }, { opacity: .92, offset: f(120) }, { opacity: .92, offset: fOut }, { opacity: 0 }], { duration: total });
    A(root, [{ opacity: 1 }, { opacity: 1, offset: fOut }, { opacity: 0 }], { duration: total });

    // 最初の灰色 → 暗い藍へ
    A(gray, [{ opacity: 1 }, { opacity: 1, offset: f(90) }, { opacity: 0, offset: f(460) }, { opacity: 0 }], { duration: total });

    // 左のコマ：左から滑り込む。少しずつ右へ流れて、白く光って消える
    const aX = W * .55;
    A(panA, [
      { opacity: 0, transform: 'translateX(' + (-aX) + 'px)' },
      { opacity: 0, transform: 'translateX(' + (-aX) + 'px)', offset: f(tA) },
      { opacity: 1, offset: f(tA + 120) },
      { opacity: 1, transform: 'translateX(0px)', offset: f(tA + 330), easing: OUT },
      { opacity: 1, transform: 'translateX(' + (W * .016) + 'px) scale(1)', offset: f(tFlash + 60) },
      { opacity: 0, transform: 'translateX(' + (W * .03) + 'px) scale(1.06)', offset: f(tFlash + 300) },
      { opacity: 0 }
    ], { duration: total });
    // 右のコマ：細い帯が開く（縦に広がる）
    A(panB, [
      { opacity: 0, transform: 'translateX(' + (W * .35) + 'px) scaleY(.08)' },
      { opacity: 0, transform: 'translateX(' + (W * .35) + 'px) scaleY(.08)', offset: f(tB) },
      { opacity: 1, transform: 'translateX(' + (W * .12) + 'px) scaleY(.1)', offset: f(tB + 90) },
      { opacity: 1, transform: 'translateX(' + (W * .05) + 'px) scaleY(.14)', offset: f(tB + 170), easing: 'ease-out' },
      { opacity: 1, transform: 'translateX(0px) scaleY(1)', offset: f(tB + 360), easing: OUT },
      { opacity: 1, transform: 'translateX(' + (-W * .014) + 'px) scaleY(1)', offset: f(tFlash + 60) },
      { opacity: 0, transform: 'translateX(' + (-W * .03) + 'px) scaleY(1.05)', offset: f(tFlash + 300) },
      { opacity: 0 }
    ], { duration: total });
    A(glintB, [
      { opacity: 0, transform: 'translateX(' + (W * .3) + 'px)' },
      { opacity: 0, transform: 'translateX(' + (W * .3) + 'px)', offset: f(tB + 20) },
      { opacity: 1, transform: 'translateX(' + (W * .1) + 'px)', offset: f(tB + 130) },
      { opacity: 0, transform: 'translateX(0px)', offset: f(tB + 400) },
      { opacity: 0 }
    ], { duration: total });

    // スピード線と閃光
    A(streaks, [
      { opacity: 0, transform: 'translateX(' + (-W * .35) + 'px)' },
      { opacity: 0, transform: 'translateX(' + (-W * .35) + 'px)', offset: f(tFlash) },
      { opacity: 1, transform: 'translateX(0px)', offset: f(tFlash + 190), easing: OUT },
      { opacity: 1, transform: 'translateX(' + (W * .03) + 'px)', offset: f(tFlash + 430) },
      { opacity: 0, transform: 'translateX(' + (W * .14) + 'px)', offset: f(tFlash + 800) },
      { opacity: 0 }
    ], { duration: total });
    A(flash, [
      { opacity: 0 }, { opacity: 0, offset: f(tFlash + 40) },
      { opacity: .95, offset: f(tFlash + 130) },
      { opacity: .35, offset: f(tFlash + 330) },
      { opacity: 0, offset: f(tFlash + 700) }, { opacity: 0 }
    ], { duration: total });

    // 2つめの地：閃光のうしろで切り替わる
    A(bg2, [{ opacity: 0 }, { opacity: 0, offset: f(tFlash + 150) }, { opacity: 1, offset: f(tFlash + 350) }, { opacity: 1 }], { duration: total });

    // キャラ：スピード線の下から、大きいところから引いて登場。そのあとゆっくり右へ
    A(art, [
      { opacity: 0, transform: 'translateX(-8%) scale(1.7)' },
      { opacity: 0, transform: 'translateX(-8%) scale(1.7)', offset: f(tChar) },
      { opacity: 1, offset: f(tChar + 150) },
      { opacity: 1, transform: 'translateX(0%) scale(1)', offset: f(tChar + 470), easing: OUT },
      { opacity: 1, transform: 'translateX(4%) scale(1.035)' }
    ], { duration: total });

    // スキル名：右の列 → 左の列の順に、右から「ドン」と入る
    ordered.forEach((w, i) => {
      A(w, [
        { opacity: 0, transform: 'translateX(' + (W * .2) + 'px) scale(1.5,.8)' },
        { opacity: 1, transform: 'translateX(-1.5%) scale(.96,1.06)', offset: .55, easing: 'ease-out' },
        { opacity: 1, transform: 'translateX(0) scale(1,1)' }
      ], { duration: 400, delay: tName + i * 70, easing: 'cubic-bezier(.2,.8,.3,1)' });
    });
    // 文字のきらめき（クリーム色の塗りが、すっと光って戻る）
    shines.forEach((s, i) => {
      A(s, [{ opacity: 0 }, { opacity: 0, offset: .1 }, { opacity: .95, offset: .3 }, { opacity: .15, offset: .55 }, { opacity: .8, offset: .8 }, { opacity: 0 }], { duration: 1400, delay: tName + 300 + i * 120 });
    });
    A(flare, [
      { opacity: 0, transform: 'scaleX(0)' },
      { opacity: 0, transform: 'scaleX(0)', offset: f(tName + 80) },
      { opacity: 1, transform: 'scaleX(1)', offset: f(tName + 210), easing: 'ease-out' },
      { opacity: 0, transform: 'scaleX(1)', offset: f(tName + 760) },
      { opacity: 0 }
    ], { duration: total });

    // きらきら
    tws.forEach(tw => {
      A(tw, [
        { opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1)', offset: .5 }, { opacity: 0, transform: 'scale(.3)' }
      ], { duration: rnd(700, 1300), delay: rnd(300, 1600), iterations: 3 });
    });

    // 名前が入った瞬間に、画面を揺らす
    const shake = typeof o.shake === 'function' ? o.shake : null;
    if (shake) setTimeout(() => { if (!done) { try { shake(6); } catch (e) {} } }, tName + 160);

    return finish;
  }

  window.CutInManga = { run, PAL, splitName };
})();
