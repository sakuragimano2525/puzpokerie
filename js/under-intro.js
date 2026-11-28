/* ============================================================
 * under-intro.js  ―  under-boss（アズゴア戦）の「登場 → 先制 → メニュー崩壊 → 通常バトル」演出
 *
 *  流れ（game.js から呼ばれる）
 *   ① 登場      … アズゴアは演出なしで、CONFIG.fadeMs（16秒）かけて通常の敵のように徐々にフェードイン
 *                  BGM（asgore.mp3）は同時に頭から流し、CONFIG.bgmStopSec（16秒）の位置で一旦止める
 *   ② 先制      … 既存の先制行動（ニンゲンよ… → きみと　であえて　よかった → さらばだ）をそのまま実行
 *   ③ 崩壊      … 「さらばだ」のあと、戦闘画面が真っ白 → メニューボタンがバラバラに砕けて消える（このバトル中は使えない）
 *   ④ 暗転      … 白 → 黒。少し待ってから、BGM再開と同時にアズゴアをフェードインなしで表示 → 通常のバトル
 *
 *  公開：window.UnderIntro = { config, isActive, holdsBgm, reset, markDone, menuBroken, playBreak }
 *   ・長さや枚数を変えたいときは、下の CONFIG を書き換えるだけです。
 * ============================================================ */
(function () {
  'use strict';

  const CONFIG = {
    fadeMs: 17500,           // ① アズゴアのフェードインの長さ（ミリ秒）
    bgmStopSec: 17.5,          // ① BGMを一旦止める位置（秒）
    resumeFromPause: true,   // ④ true＝止めた位置から再開 ／ false＝BGMを頭から流し直す

    whiteInMs: 420,          // ③ 画面が真っ白になるまで
    whiteHoldMs: 450,        //    真っ白のまま、メニューボタンだけが残っている時間
    crackMs: 520,            //    ボタンにひびが入って震える時間
    shatterMs: 1250,         //    破片が飛び散る時間
    afterShatterMs: 250,     //    破片が散ったあと、白のまま少し待つ
    toBlackMs: 450,          // ④ 白 → 黒
    blackHoldMs: 1300,       //    真っ暗のまま待つ（このあとBGM再開＋アズゴア表示）

    shardCols: 7,            // 破片の細かさ（列 × 行 × 2枚の三角形）
    shardRows: 3
  };

  const BTN_ID = 'menu-btn';
  const Z_OVERLAY = 9600;    // 既存の画面（最大 10000 の一部を除く）より上
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const rnd = (a, b) => a + Math.random() * (b - a);

  let done = false;          // ③④まで終わった（以後は通常のBGM処理に戻る）
  let broken = false;        // メニューボタンが壊れている

  // 壊れたメニューボタンは、見えない・押せない（場所は空けたまま＝他のUIはズレない）
  (function injectStyle() {
    if (document.getElementById('under-intro-style')) return;
    const st = document.createElement('style');
    st.id = 'under-intro-style';
    st.textContent =
      '#game.menu-broken #' + BTN_ID + '{visibility:hidden !important;pointer-events:none !important;}' +
      '.ui-white,.ui-shard{position:fixed;pointer-events:none;}' +
      '.ui-white{left:0;top:0;width:100%;height:100%;background:#fff;opacity:0;}';
    document.head.appendChild(st);
  })();

  function isActive(key, enemy) {
    if (enemy && enemy._chest) return false;
    if (enemy && enemy.underBattle === true) return true;
    return typeof key === 'string' && /(^|-)under-boss$/.test(key);
  }

  // ───────── 効果音（ファイル不要：WebAudio で作る。鳴らせない環境では何もしない） ─────────
  let _ctx = null;
  function ctx() {
    try {
      if (window.AudioFast && AudioFast.ctx) return AudioFast.ctx;
      if (_ctx) return _ctx;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      _ctx = new AC();
      return _ctx;
    } catch (e) { return null; }
  }
  function noise(c, sec) {
    const n = Math.max(1, Math.floor(c.sampleRate * sec));
    const buf = c.createBuffer(1, n, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(); s.buffer = buf; return s;
  }
  function sfxCrack() {          // ピキッ
    try {
      const c = ctx(); if (!c) return;
      if (c.state === 'suspended') c.resume().catch(() => {});
      const t = c.currentTime;
      const s = noise(c, .12), f = c.createBiquadFilter(), g = c.createGain();
      f.type = 'highpass'; f.frequency.value = 3200;
      g.gain.setValueAtTime(.22, t); g.gain.exponentialRampToValueAtTime(.001, t + .1);
      s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
    } catch (e) {}
  }
  function sfxWhite() {          // 画面が白くなる「キィィン」
    try {
      const c = ctx(); if (!c) return;
      if (c.state === 'suspended') c.resume().catch(() => {});
      const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(500, t); o.frequency.exponentialRampToValueAtTime(2400, t + .5);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .3); g.gain.exponentialRampToValueAtTime(.0001, t + .9);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 1);
    } catch (e) {}
  }
  function sfxShatter() {        // パリーン
    try {
      const c = ctx(); if (!c) return;
      if (c.state === 'suspended') c.resume().catch(() => {});
      const t = c.currentTime;
      const s = noise(c, .7), f = c.createBiquadFilter(), g = c.createGain();
      f.type = 'highpass'; f.frequency.value = 2200;
      g.gain.setValueAtTime(.35, t); g.gain.exponentialRampToValueAtTime(.001, t + .6);
      s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
      for (let i = 0; i < 9; i++) {     // かけらがぶつかる「チリン」
        const o = c.createOscillator(), og = c.createGain(), st = t + rnd(0, .45);
        o.type = 'triangle'; o.frequency.value = rnd(2200, 5200);
        og.gain.setValueAtTime(.09, st); og.gain.exponentialRampToValueAtTime(.001, st + .12);
        o.connect(og); og.connect(c.destination); o.start(st); o.stop(st + .14);
      }
    } catch (e) {}
  }

  // ───────── メニューボタンの複製（砕けるのは見た目だけ。本物は白い幕の下に隠れている） ─────────
  function cloneButton(btn, rect) {
    const cs = getComputedStyle(btn);
    const c = btn.cloneNode(true);
    c.removeAttribute('id');
    c.style.cssText = '';
    const keep = ['fontSize', 'fontWeight', 'fontFamily', 'letterSpacing', 'lineHeight', 'color', 'backgroundImage',
      'backgroundColor', 'borderRadius', 'boxShadow', 'padding', 'boxSizing', 'textAlign'];
    keep.forEach(k => { c.style[k] = cs[k]; });
    // 敵の行動中は本物が半透明・グレーになる。壊れる瞬間は、ふだんの見た目で見せる
    c.style.background = 'linear-gradient(135deg,#1e90ff,#0055cc)';
    c.style.border = 'none';
    c.style.opacity = '1';
    c.style.filter = 'none';
    c.style.margin = '0';
    c.style.position = 'absolute';
    c.style.left = '0'; c.style.top = '0';
    c.style.width = rect.width + 'px'; c.style.height = rect.height + 'px';
    c.style.display = 'flex'; c.style.alignItems = 'center'; c.style.justifyContent = 'center';
    c.style.pointerEvents = 'none';
    return c;
  }

  // ひびの線（ボタンの中心から四方へ）
  function crackSvg(w, h) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.style.cssText = 'position:absolute;left:0;top:0;width:' + w + 'px;height:' + h + 'px;overflow:visible;pointer-events:none;';
    const cx = w * rnd(.4, .6), cy = h * rnd(.4, .6);
    const ends = [[0, rnd(0, h)], [w, rnd(0, h)], [rnd(0, w), 0], [rnd(0, w), h], [w * .15, h], [w * .85, 0]];
    ends.forEach((e, i) => {
      let d = 'M' + cx.toFixed(1) + ' ' + cy.toFixed(1), x = cx, y = cy;
      const steps = 3;
      for (let k = 1; k <= steps; k++) {
        const t = k / steps;
        x = cx + (e[0] - cx) * t + rnd(-2.2, 2.2);
        y = cy + (e[1] - cy) * t + rnd(-2.2, 2.2);
        d += 'L' + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      const p = document.createElementNS(ns, 'path');
      p.setAttribute('d', d);
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', '#fff');
      p.setAttribute('stroke-width', '1.1');
      p.setAttribute('stroke-linecap', 'round');
      p.style.filter = 'drop-shadow(0 0 1.5px rgba(0,40,120,.9))';
      svg.appendChild(p);
      const len = (p.getTotalLength && p.getTotalLength()) || 40;
      p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
      if (p.animate) p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        { duration: 160, delay: i * 55, easing: 'ease-out', fill: 'forwards' });
      else p.style.strokeDashoffset = 0;
    });
    return svg;
  }

  // ───────── ボタンをギザギザの三角形に切って、飛び散らせる ─────────
  function shatter(btn, rect, host) {
    const W = rect.width, H = rect.height;
    const cols = CONFIG.shardCols, rows = CONFIG.shardRows;
    const pts = [];
    for (let r = 0; r <= rows; r++) {
      pts[r] = [];
      for (let c = 0; c <= cols; c++) {
        const edgeX = (c === 0 || c === cols), edgeY = (r === 0 || r === rows);
        const x = (c / cols) * W + (edgeX ? 0 : rnd(-.35, .35) * (W / cols));
        const y = (r / rows) * H + (edgeY ? 0 : rnd(-.35, .35) * (H / rows));
        pts[r][c] = [x, y];
      }
    }
    const tris = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const a = pts[r][c], b = pts[r][c + 1], d = pts[r + 1][c], e = pts[r + 1][c + 1];
      if (Math.random() < .5) { tris.push([a, b, d]); tris.push([b, e, d]); }
      else { tris.push([a, b, e]); tris.push([a, e, d]); }
    }
    const cxAll = W / 2, cyAll = H / 2;
    const anims = [];
    tris.forEach(t => {
      const cx = (t[0][0] + t[1][0] + t[2][0]) / 3, cy = (t[0][1] + t[1][1] + t[2][1]) / 3;
      const shard = document.createElement('div');
      shard.className = 'ui-shard';
      shard.style.cssText = 'left:' + rect.left + 'px;top:' + rect.top + 'px;width:' + W + 'px;height:' + H +
        'px;z-index:' + (Z_OVERLAY + 1) + ';transform-origin:' + cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px;' +
        'clip-path:polygon(' + t.map(p => p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px').join(',') + ');' +
        'will-change:transform,opacity;';
      shard.appendChild(cloneButton(btn, rect));
      host.appendChild(shard);
      // 中心から外へ弾ける → 重力で落ちる → 薄くなって消える
      let vx = (cx - cxAll) * rnd(3, 6) + rnd(-50, 50);
      let vy = (cy - cyAll) * rnd(3, 6) + rnd(-110, -20);
      const rot = rnd(-540, 540);
      const dur = CONFIG.shatterMs * rnd(.8, 1.1);
      if (!shard.animate) { setTimeout(() => shard.remove(), dur); return; }
      const a = shard.animate([
        { transform: 'translate(0px,0px) rotate(0deg)', opacity: 1, offset: 0, easing: 'cubic-bezier(.15,.7,.35,1)' },
        { transform: 'translate(' + vx * .55 + 'px,' + vy * .55 + 'px) rotate(' + rot * .5 + 'deg)', opacity: 1, offset: .38, easing: 'cubic-bezier(.5,0,.9,.6)' },
        { transform: 'translate(' + vx + 'px,' + (vy + 260) + 'px) rotate(' + rot + 'deg)', opacity: 0, offset: 1 }
      ], { duration: dur, fill: 'forwards' });
      anims.push(a.finished.catch(() => {}));
      a.onfinish = () => shard.remove();
    });
    return Promise.all(anims);
  }

  // ───────── ③④：真っ白 → メニュー崩壊 → 暗転 → BGM再開＋アズゴア表示 ─────────
  //   hooks.hide()      … アズゴア（とHPバーなど）を隠す（真っ白で画面が見えていない間に呼ぶ）
  //   hooks.show()      … アズゴアを、フェードインなしで一瞬で表示
  //   hooks.resumeBgm() … BGMを再開
  async function playBreak(hooks) {
    hooks = hooks || {};
    const host = document.body;
    const btn = document.getElementById(BTN_ID);
    const rect = btn ? btn.getBoundingClientRect() : null;
    const hasBtn = !!(btn && rect && rect.width > 0 && rect.height > 0);

    const white = document.createElement('div');
    white.className = 'ui-white';
    white.style.zIndex = Z_OVERLAY;
    host.appendChild(white);

    try {
      // 真っ白になる（メニューボタンは白い幕の上に複製を重ねて、最後までそのまま残す）
      sfxWhite();
      let holder = null, mainClone = null;
      if (hasBtn) {
        holder = document.createElement('div');
        holder.className = 'ui-shard';
        holder.style.cssText = 'left:' + rect.left + 'px;top:' + rect.top + 'px;width:' + rect.width + 'px;height:' +
          rect.height + 'px;z-index:' + (Z_OVERLAY + 1) + ';';
        mainClone = cloneButton(btn, rect);
        holder.appendChild(mainClone);
        holder.style.visibility = 'hidden';
        host.appendChild(holder);
      }
      if (white.animate) {
        await white.animate([{ opacity: 0 }, { opacity: 1 }], { duration: CONFIG.whiteInMs, easing: 'ease-in', fill: 'forwards' }).finished.catch(() => {});
      } else { white.style.opacity = '1'; await sleep(CONFIG.whiteInMs); }
      white.style.opacity = '1';
      if (holder) holder.style.visibility = 'visible';   // 白い画面の上に、メニューボタンだけが浮かぶ
      try { hooks.hide && hooks.hide(); } catch (e) {}    // 真っ白の間に、アズゴアを隠す
      await sleep(CONFIG.whiteHoldMs);

      // ひびが入って震える
      if (holder) {
        sfxCrack();
        holder.appendChild(crackSvg(rect.width, rect.height));
        if (holder.animate) holder.animate([
          { transform: 'translate(0,0)' }, { transform: 'translate(-1.6px,.8px)' }, { transform: 'translate(1.6px,-.8px)' },
          { transform: 'translate(-1.2px,-.6px)' }, { transform: 'translate(1.2px,.6px)' }, { transform: 'translate(0,0)' }
        ], { duration: CONFIG.crackMs, iterations: 1, easing: 'linear' });
        setTimeout(sfxCrack, CONFIG.crackMs * .55);
        await sleep(CONFIG.crackMs);
      }

      // バラバラに砕ける → 本物のボタンは見えなく・押せなくなる（以後このバトル中ずっと）
      let shardsDone = Promise.resolve();
      if (holder) {
        sfxShatter();
        holder.remove();
        shardsDone = shatter(btn, rect, host);
      }
      broken = true;
      const g = document.getElementById('game');
      if (g) g.classList.add('menu-broken');
      await sleep(Math.max(250, CONFIG.shatterMs * .75));
      await shardsDone;
      await sleep(CONFIG.afterShatterMs);

      // 暗転（白 → 黒）
      if (white.animate) {
        await white.animate([{ background: '#fff' }, { background: '#000' }], { duration: CONFIG.toBlackMs, easing: 'ease-in-out', fill: 'forwards' }).finished.catch(() => {});
      } else { white.style.background = '#000'; await sleep(CONFIG.toBlackMs); }
      white.style.background = '#000';
      await sleep(CONFIG.blackHoldMs);
    } finally {
      // BGM再開と同時に、フェードインなしでアズゴアを表示（黒い幕をその場で外す）
      try { hooks.show && hooks.show(); } catch (e) {}
      try { hooks.resumeBgm && hooks.resumeBgm(); } catch (e) {}
      white.remove();
      document.querySelectorAll('.ui-shard').forEach(el => el.remove());
      done = true;
    }
  }

  window.UnderIntro = {
    config: CONFIG,
    isActive,
    // 演出が終わるまでは、game.js の通常のBGM開始を止める（演出側が自分で流す・止める・再開する）
    holdsBgm(key, enemy) { return !done && isActive(key, enemy); },
    // ダンジョンに入るたび・出るたびに呼ぶ：演出を最初からやり直せる状態にして、メニューボタンも元に戻す
    reset() {
      done = false; broken = false;
      const g = document.getElementById('game');
      if (g) g.classList.remove('menu-broken');
      document.querySelectorAll('.ui-white,.ui-shard').forEach(el => el.remove());
    },
    markDone() { done = true; },
    menuBroken() { return broken; },
    playBreak
  };
})();
