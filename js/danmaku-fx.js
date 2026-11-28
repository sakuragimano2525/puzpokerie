// ============================================================
// ★ 敵の弾幕演出（白い玉の連なりが、編み込むように降ってくる）★
//
//   これまでは弾が1発ずつ飛ぶだけでしたが、弾幕の技では次の流れで動きます。
//     ① 予告   … 降ってくる位置の上に光がともり、うっすらとレーンが見える
//     ② 発射   … 白い玉の連なり（2本1組）が上から生えるように現れ、波を描きながら降りる
//                 2本が交わって「ひし形」の編み目になる。組は左右にずれて3波、重なりながら流れる
//     ③ 着弾   … 玉がHPバーを通るたびに被ダメージ（1ヒットごとに白い玉がはじける）
//     ④ 消える … 連なりの尾が細くなりながら画面の下へ抜けていく
//
//   ■ 弾幕にする技
//       ・技名に「弾幕」を含める（例：「弾幕攻撃」「全方位弾幕」）
//       ・または行動に  fx: 'danmaku'  を付ける（ダンジョン設定ツールの「攻撃の演出」でも選べます）
//
//   ■ 調整したいとき（ここの数字）
//       WAVES    … 波の数（多いほど長く・濃くなる）
//       STAGGER  … 波と波の間隔（秒）
//       ORB      … 玉の大きさ（画面幅に対する割合）
//       QUALITY  … 玉の量（1＝標準。重いなら 0.7 など）
//
//   ※ game.js の後に読み込む。公開しているのは window.EnemyDanmaku だけ：
//       wants(技名, 行動)   … この技を弾幕で出すか
//       play({...})        … 弾幕を再生。終わると true（出せなかったときは false → 従来の弾で続行）
//     このファイルが読み込めなくても game.js は従来の弾で動きます。
// ============================================================
(function () {
  'use strict';

  const WAVES   = 3;      // 波の数
  const STAGGER = 0.74;   // 波と波の間隔（秒）
  const LEAD    = 0.34;   // 予告の長さ（秒）
  const ORB     = 0.0135; // 玉の半径（画面幅に対する割合）
  const QUALITY = 1;      // 玉の量

  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  // 立ち上がり a→b、維持 →c、減衰 →d の 0〜1 の包絡線
  const env = (t, a, b, c, d) => t <= a ? 0 : t < b ? (t - a) / (b - a) : t <= c ? 1 : t < d ? 1 - (t - c) / (d - c) : 0;

  // 玉のふちの光の色（属性ごと。玉そのものは白）
  const GLOW = { fire: '255,150,70', water: '110,190,255', wood: '140,255,160', light: '255,240,120', dark: '200,150,255' };
  const GLOW_DEFAULT = '255,255,255';
  const NAME_RE = /弾幕|ダンマク|danmaku/i;

  const S = { cv: null, g: null, W: 0, H: 0, px: 1, plays: [], parts: [], running: false, last: 0, spr: {} };

  // ------------------------------------------------------------
  // キャンバス（演出ごとに作らず、1枚を共有）
  // ------------------------------------------------------------
  function ensureCanvas() {
    if (!S.cv) {
      const c = document.createElement('canvas');
      c.id = 'danmaku-fx-canvas';
      // ダメージ数字（z-index:240）より下、被弾フラッシュ（140）より上
      c.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;z-index:156;pointer-events:none;display:none;';
      document.body.appendChild(c);
      S.cv = c; S.g = c.getContext('2d');
    }
    const w = window.innerWidth, h = window.innerHeight;
    const px = Math.min(window.devicePixelRatio || 1, 2);
    if (S.W !== w || S.H !== h || S.px !== px) {
      S.W = w; S.H = h; S.px = px;
      S.cv.width = Math.max(1, Math.round(w * px)); S.cv.height = Math.max(1, Math.round(h * px));
    }
  }

  // 玉の絵（白いリング＋暗いふち＋ふちの光）を先に1回だけ作って、あとは貼るだけにする
  function orbSprite(attr) {
    const key = GLOW[attr] ? attr : '_';
    if (S.spr[key]) return S.spr[key];
    const N = 56, m = N / 2, c = document.createElement('canvas');
    c.width = c.height = N;
    const g = c.getContext('2d'), rgb = GLOW[attr] || GLOW_DEFAULT;
    const gr = g.createRadialGradient(m, m, 9, m, m, m);
    gr.addColorStop(0, `rgba(${rgb},.34)`); gr.addColorStop(.5, `rgba(${rgb},.08)`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, N, N);
    const disc = (r, f) => { g.fillStyle = f; g.beginPath(); g.arc(m, m, r, 0, TAU); g.fill(); };
    disc(14, 'rgba(10,0,20,.88)');       // 暗いふち（ほかの絵の上でも玉の形が見えるように）
    disc(12, '#ffffff');                 // 白いリング
    disc(5.2, 'rgba(22,8,34,.96)');      // 中のあな
    disc(2.2, 'rgba(255,255,255,.55)');  // あなの中心の小さな光
    S.spr[key] = c;
    return c;
  }

  // 予告の光（にじむ丸い光。玉の絵とは別にして、輪っかに見えないようにする）
  function glowSprite(attr) {
    const key = 'g' + (GLOW[attr] ? attr : '_');
    if (S.spr[key]) return S.spr[key];
    const N = 64, m = N / 2, c = document.createElement('canvas');
    c.width = c.height = N;
    const g = c.getContext('2d'), rgb = GLOW[attr] || GLOW_DEFAULT;
    const gr = g.createRadialGradient(m, m, 0, m, m, m);
    gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.22, `rgba(${rgb},.55)`);
    gr.addColorStop(.6, `rgba(${rgb},.14)`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, N, N);
    S.spr[key] = c;
    return c;
  }

  // ------------------------------------------------------------
  // 1回の弾幕の組み立て
  // ------------------------------------------------------------
  function build(o) {
    const F = o.field;                             // { left, width, top, bottom }
    const W = Math.max(200, F.width), H = Math.max(220, F.bottom - F.top);
    const L = F.left, T = F.bottom - H;
    const r = clamp(W * ORB, 3.6, 8);              // 玉の半径(px)
    const spacing = r * 1.75;                      // 玉と玉の間隔
    const nCols = clamp(Math.round(W / 74), 4, 6); // 組（2本1組）の数
    const colW = W / nCols;
    const amp = colW * 0.4;                        // 波の振れ幅（隣の組と肩が触れ合うくらい）
    const lam = clamp(H * 0.66, 150, 300);         // 波の長さ（ひし形1つ分＝半波長。縦長のひし形になる）
    const chain = H * 0.86;                        // 連なりの長さ（ひし形が1〜2段つながる）
    const n = Math.max(8, Math.round(chain / spacing * QUALITY));
    const step = chain / n;
    const v0 = H / 1.45, acc = H / 2.1;            // 降りはじめはゆっくり→だんだん速く（落ちてくる感じ）
    const headY = (tau) => T - 6 + v0 * tau + .5 * acc * tau * tau;
    const tReach = (y) => { const d = Math.max(0, y - (T - 6)); return (-v0 + Math.sqrt(v0 * v0 + 2 * acc * d)) / acc; };

    const waves = [];
    for (let w = 0; w < WAVES; w++) {
      const shift = w % 2;                         // 1波ごとに左右へ半組ずれて、編み目がかみ合う
      const strands = [];
      const cols = shift ? nCols - 1 : nCols;
      for (let j = 0; j < cols; j++) {
        const cx = L + (shift ? (j + 1) : (j + .5)) * colW;
        const ph = w * 1.9 + j * 1.15;
        strands.push({ cx, s: 1, ph }, { cx, s: -1, ph });
      }
      waves.push({ t: LEAD + w * STAGGER, strands, drift: (w % 2 ? -.55 : .55) });
    }
    const last = waves[waves.length - 1];
    const total = last.t + tReach(T + H + 24 + chain);

    // ヒットは「玉の連なりがHPバーに届いてから、全体が抜けるまで」に均等に並べる
    const hits = Math.max(0, o.hits | 0);
    const tA = waves[0].t + tReach(clamp(o.ty, T, T + H)), tB = Math.max(tA + .25, total - .55);
    const hitList = [];
    for (let i = 0; i < hits; i++) hitList.push({ t: lerp(tA, tB, (i + .5) / hits), i, done: false });

    return { o, T, L, W, H, r, spacing, k: TAU / lam, amp, n, step, chain, headY, tReach, waves, hitList, total, spr: orbSprite(o.attr), glow: glowSprite(o.attr), t0: 0, fin: false };
  }

  // ------------------------------------------------------------
  // 描画
  // ------------------------------------------------------------
  function drawPlay(g, P, t) {
    const spr = P.spr, r = P.r;

    // 画面を少し暗くして、白い玉を際立たせる（上下はぼかして自然に）
    const dimA = .46 * env(t, 0, .3, P.total - .6, P.total - .1);
    if (dimA > .01) {
      const y0 = P.T - 26, y1 = P.T + P.H + 22, gr = g.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0, 'rgba(6,0,14,0)'); gr.addColorStop(.12, `rgba(6,0,14,${dimA})`);
      gr.addColorStop(.88, `rgba(6,0,14,${dimA})`); gr.addColorStop(1, 'rgba(6,0,14,0)');
      g.fillStyle = gr; g.fillRect(0, y0, S.W, y1 - y0);
    }

    for (const wv of P.waves) {
      // ① 予告：これから降ってくる位置に光がともり、細いレーンが見える
      const u = (t - (wv.t - LEAD)) / LEAD;
      if (u > 0 && u < 1) {
        const a = Math.sin(Math.PI * u);
        g.globalCompositeOperation = 'lighter';
        for (const st of wv.strands) {
          const x = st.cx + st.s * P.amp * Math.sin(st.ph);
          g.globalAlpha = .9 * a;
          const sz = r * (2.6 + 3.4 * u);
          g.drawImage(P.glow, x - sz, P.T + 2 - sz, sz * 2, sz * 2);
        }
        g.globalCompositeOperation = 'source-over';
        g.globalAlpha = .1 * a;
        g.fillStyle = '#fff';
        for (let i = 0; i < wv.strands.length; i += 2) {
          const cx = wv.strands[i].cx;
          g.fillRect(cx - P.amp - r, P.T, (P.amp + r) * 2, P.H);
        }
        g.globalAlpha = 1;
      }

      // ② 発射：連なりを上から送り出す
      const tau = t - wv.t;
      if (tau < 0) continue;
      const hy = P.headY(tau);
      if (hy - P.chain > P.T + P.H + 24) continue;     // この波は下へ抜けた
      const breath = 1 + .1 * Math.sin(tau * 3.1);     // 編み目がゆっくり呼吸する
      for (const st of wv.strands) {
        const ph = st.ph + wv.drift * tau;
        for (let i = 0; i < P.n; i++) {
          const d = i * P.step, y = hy - d;
          if (y < P.T - 4 || y > P.T + P.H + 18) continue;
          const born = smooth(P.T - 4, P.T + 34, y);                    // 上から生えるように現れる
          const tail = 1 - .5 * smooth(.76, 1, i / P.n);                // 尾に向かって細くなる
          const x = st.cx + st.s * P.amp * breath * Math.sin(P.k * d + ph) + Math.sin(i * .9 + t * 8) * .55;
          const pop = born < 1 ? born * (1 + .55 * (1 - born)) : 1;     // 生まれた瞬間に少し大きく
          const sz = r * 2.5 * tail * pop;
          if (sz < .5) continue;
          g.globalAlpha = Math.min(1, born * 1.4);
          g.drawImage(spr, x - sz, y - sz, sz * 2, sz * 2);
        }
      }
    }
    g.globalAlpha = 1;
  }

  function drawParts(g, dt) {
    for (let i = S.parts.length - 1; i >= 0; i--) {
      const p = S.parts[i];
      p.life -= dt;
      if (p.life <= 0) { S.parts.splice(i, 1); continue; }
      p.vy += 560 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      const u = p.life / p.max, sz = p.sz * (.45 + .55 * u);
      g.globalAlpha = Math.min(1, u * 1.6);
      g.drawImage(p.spr, p.x - sz, p.y - sz, sz * 2, sz * 2);
    }
    g.globalAlpha = 1;
  }

  // 着弾：白い玉が小さくはじける
  function splash(P) {
    const n = Math.round(6 * (S.parts.length > 160 ? .4 : 1));
    for (let i = 0; i < n; i++) {
      S.parts.push({
        x: P.o.tx + rnd(-P.W * .22, P.W * .22), y: P.o.ty + rnd(-8, 8),
        vx: rnd(-170, 170), vy: -rnd(90, 260), life: 0, max: 0, sz: P.r * rnd(1.2, 2),
        spr: P.spr
      });
      const p = S.parts[S.parts.length - 1]; p.life = p.max = rnd(.32, .55);
    }
  }

  function finish(P) {
    if (P.fin) return;
    P.fin = true;
    for (const h of P.hitList) if (!h.done) { h.done = true; try { P.o.onHit && P.o.onHit(h.i); } catch (e) { console.error(e); } }
    if (P.resolve) { const r = P.resolve; P.resolve = null; r(true); }
  }

  function loop(now) {
    ensureCanvas();
    const g = S.g, dt = Math.min(.05, Math.max(0, (now - S.last) / 1000));
    S.last = now;
    g.setTransform(S.px, 0, 0, S.px, 0, 0);
    g.clearRect(0, 0, S.W, S.H);

    for (let i = S.plays.length - 1; i >= 0; i--) {
      const P = S.plays[i], t = (now - P.t0) / 1000;
      for (const h of P.hitList) {
        if (!h.done && t >= h.t) {
          h.done = true;
          splash(P);
          try { P.o.onHit && P.o.onHit(h.i); } catch (e) { console.error(e); }
        }
      }
      if (t >= P.total - .35 && P.resolve) { const r = P.resolve; P.resolve = null; r(true); }   // 尾が抜けきる前に、ゲームは次へ進める
      if (t >= P.total) { P.fin = true; S.plays.splice(i, 1); continue; }
      drawPlay(g, P, t);
    }
    drawParts(g, dt);

    if (S.plays.length || S.parts.length) requestAnimationFrame(loop);
    else { S.running = false; S.cv.style.display = 'none'; g.clearRect(0, 0, S.W, S.H); }
  }

  function kick() {
    ensureCanvas();
    if (S.running) return;
    S.running = true; S.last = performance.now(); S.cv.style.display = 'block';
    requestAnimationFrame(loop);
  }

  // ------------------------------------------------------------
  // 公開
  // ------------------------------------------------------------
  window.EnemyDanmaku = {
    wants(name, action) {
      if (action && (action.fx === 'danmaku' || action.danmaku === true)) return true;
      return NAME_RE.test(String(name || ''));
    },
    // o: { attr, field:{left,width,top,bottom}, tx, ty, hits, onHit(i) }
    //   field … 弾幕が降る範囲（敵の上のほう〜HPバーの下まで） / tx,ty … 着弾点（HPバーの中心）
    play(o) {
      return new Promise((resolve) => {
        try {
          if (!o || !o.field || !document.body) { resolve(false); return; }
          ensureCanvas();
          const P = build(o);
          P.resolve = resolve;
          P.t0 = performance.now();
          S.plays.push(P);
          kick();
          // 保険：画面が裏に回って描画が止まっても、ダメージ表示とゲームの進行は必ず完了させる
          setTimeout(() => finish(P), (P.total + .9) * 1000);
        } catch (e) { console.error('EnemyDanmaku.play', e); resolve(false); }
      });
    }
  };
})();
