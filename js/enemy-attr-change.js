// ============================================================
// ★ スキル「○ターンの間、敵全体が○属性に変化。」（type: 'enemyAttrChange'）★
//
//   ・状態は敵ごとに enemy._attrShift = { attr, turns }。enemy.attr が「変化先の属性」を返すようになるので、
//     ダメージの相性・属性吸収以外の属性条件（リーダースキル）・敵の攻撃演出など、attr を見る所は全部これに従う。
//     元の属性は enemy.originalAttr（ジュエルの色など「そのモンスターのもの」を決める所で使う）。
//   ・HPバー横の属性アイコンに残りターンの数字。1ターン終わるごとに減り、0で元の属性に戻る。
//   ・見た目（アイコン・HPバーの色・数字）は sync() が状態に合わせる。演出中だけ _attrFxHold で切り替えを待たせる。
//   ・状態異常無効中の敵にはかからない／状態異常無効を使われたら解除（防御ダウンと同じ扱い）。
//
//   game.js の関数・変数（enemyList / ATTR_TO_IMG / updateEnemyUI / playSE …）を使う。呼ばれるのはバトル中だけ。
// ============================================================
(function () {
  const ATTRS = ['fire', 'water', 'wood', 'light', 'dark'];
  const COLOR = { fire: '#ff6a14', water: '#1f8fff', wood: '#35c444', light: '#ffc81f', dark: '#a548ee' };
  const PALE = { fire: '#ffd08a', water: '#bdeaff', wood: '#d6ffa2', light: '#fff6b8', dark: '#e8c4ff' };

  const wait = ms => new Promise(r => setTimeout(r, ms));
  const iconSrc = a => `${ATTR_TO_IMG[a] || '5'}.png`;
  const unitAt = i => document.querySelector(`#enemy-area .enemy-unit[data-enemy-index="${i}"]`);
  const orbOf = unit => unit && unit.querySelector('.enemy-hp-row > .enemy-attr-orb:not(.enemy-soul-orb)');
  const activeShift = e => (e && e._attrShift && e._attrShift.turns > 0 && ATTRS.includes(e._attrShift.attr)) ? e._attrShift : null;

  // ---------- enemy.attr を「変化中なら変化先」にする ----------
  const installed = new WeakSet();
  function install(enemy) {
    if (!enemy || installed.has(enemy)) return enemy;
    installed.add(enemy);
    const desc = Object.getOwnPropertyDescriptor(enemy, 'attr');   // 2属性の敵はここが getter（HPで主⇔副）
    let own = desc && !desc.get ? desc.value : undefined;
    const readBase = () => (desc && desc.get ? desc.get.call(enemy) : own);
    Object.defineProperty(enemy, 'attr', {
      configurable: true, enumerable: true,
      get() { const s = activeShift(enemy); return s ? s.attr : readBase(); },
      set(v) { if (desc && desc.set) desc.set.call(enemy, v); else own = v; }
    });
    Object.defineProperty(enemy, 'originalAttr', { configurable: true, enumerable: false, get: readBase });
    return enemy;
  }

  // ---------- 見た目を状態に合わせる ----------
  function setOrbIcon(orb, attr) {
    if (!orb || orb.alt === attr) return;
    orb.style.display = '';
    orb.src = iconSrc(attr);
    orb.alt = attr || '';
  }
  function ensureBadge(unit) {
    const row = unit.querySelector('.enemy-hp-row'), orb = orbOf(unit);
    if (!row || !orb) return null;
    let a = row.querySelector('.eac-anchor');
    if (!a) {
      a = document.createElement('span');
      a.className = 'eac-anchor';
      a.innerHTML = '<b class="eac-turns"></b>';
      orb.after(a);   // アイコンのすぐ後ろ（幅0の目印）＝数字はアイコンの上に重なる
    }
    return a.firstChild;
  }
  function popBadge(badge, from) {
    if (badge && badge.animate) badge.animate(
      [{ transform: `translate(-50%,-50%) scale(${from})` }, { transform: 'translate(-50%,-50%) scale(1)' }],
      { duration: 320, easing: 'cubic-bezier(.2,.9,.3,1.4)' });
  }
  // 変化中の見た目を外して、元の属性（2属性の敵なら主・副の2色）に戻す
  function restoreLook(enemy, unit, bar) {
    const a = enemy.attr;
    delete unit.dataset.eac;
    setOrbIcon(orbOf(unit), a);
    if (bar) {
      if (enemy.subAttr) { bar.classList.add('dual'); bar.dataset.main = enemy.mainAttr; bar.dataset.sub = enemy.subAttr; }
      bar.dataset.attr = ATTRS.includes(a) ? a : 'dark';
    }
    enemy._shownAttr = a;
  }
  // game.js の updateEnemyUI / renderEnemyUI から呼ぶ
  function sync(i) {
    const enemy = enemyList[i];
    if (!enemy || enemy._attrFxHold || enemy.hp <= 0) {
      if (enemy && enemy.hp <= 0) { const u = unitAt(i), a = u && u.querySelector('.eac-anchor'); if (a) a.remove(); }
      return;
    }
    const unit = unitAt(i);
    if (!unit || !unit.querySelector('.enemy-hp-row')) return;
    const bar = document.getElementById(`enemy-hp-bar-${i}`);
    const sh = activeShift(enemy);
    if (sh) {
      unit.dataset.eac = sh.attr;
      setOrbIcon(orbOf(unit), sh.attr);
      if (bar) { bar.classList.remove('dual'); bar.dataset.attr = sh.attr; }
      enemy._shownAttr = sh.attr;
      const badge = ensureBadge(unit);
      if (badge && badge.textContent !== String(sh.turns)) {
        const had = badge.textContent !== '';
        badge.textContent = sh.turns;
        if (had) popBadge(badge, 1.9);
      }
    } else {
      const a = unit.querySelector('.eac-anchor');
      if (a) a.remove();
      if (unit.dataset.eac) restoreLook(enemy, unit, bar);
    }
  }

  // ---------- 状態の変更 ----------
  const share = d => { if (window.MultiShare) { try { MultiShare.fx('ec', d); } catch (e) {} } };   // マルチ：相手の画面へ

  // スキル：敵全体を attr に turns ターン変化（すでに変化中なら、新しい属性・ターン数で上書き）
  function apply(attr, turns) {
    if (!ATTRS.includes(attr)) attr = 'fire';
    turns = Math.max(1, Math.floor(Number(turns) || 1));
    if (window.Ryuseki && Ryuseki.active()) return;   // 宝箱バトルには属性がない
    const hit = [];
    enemyList.forEach((enemy, i) => {
      if (!enemy || enemy.hp <= 0 || enemy._statusShield > 0) return;   // 状態異常無効中は効かない
      install(enemy);
      enemy._attrShift = { attr, turns };
      enqueue({ enemy, kind: 'on', to: attr });
      hit.push(i);
    });
    if (hit.length) share({ on: hit, to: attr, turns });
  }
  // 1ターン終了：残りターンを減らし、0になった敵は元の属性に戻す
  function tick() {
    const off = [];
    enemyList.forEach((enemy, i) => {
      if (!enemy || !enemy._attrShift) return;
      if (--enemy._attrShift.turns > 0) return;
      if (end(enemy)) off.push(i);
    });
    if (off.length) share({ off });
  }
  // 変化をその場で解除（敵の状態異常無効）
  function cancel(enemy) {
    if (!enemy || !enemy._attrShift) return;
    const i = enemyList.indexOf(enemy);
    if (end(enemy) && i >= 0) share({ off: [i] });
  }
  function end(enemy) {
    const from = enemy._attrShift.attr;
    delete enemy._attrShift;
    if (enemy.hp <= 0) return false;
    enqueue({ enemy, kind: 'off', from });
    return true;
  }
  // マルチ：相手の番で起きた変化を、こちらでも同じように反映して演出する
  function remote(d) {
    if (!d) return;
    const list = v => (Array.isArray(v) ? v : Object.values(v || {}));
    list(d.on).forEach(i => {
      const enemy = enemyList[Number(i)];
      if (!enemy || enemy.hp <= 0 || !ATTRS.includes(d.to)) return;
      install(enemy);
      enemy._attrShift = { attr: d.to, turns: Math.max(1, Number(d.turns) || 1) };
      enqueue({ enemy, kind: 'on', to: d.to });
    });
    list(d.off).forEach(i => {
      const enemy = enemyList[Number(i)];
      const unit = unitAt(Number(i));
      if (!enemy) return;
      const from = (enemy._attrShift && enemy._attrShift.attr) || (unit && unit.dataset.eac);
      delete enemy._attrShift;
      if (enemy.hp > 0 && from) enqueue({ enemy, kind: 'off', from });
    });
    updateEnemyUI();
    return done();
  }

  // ---------- 演出の順番待ち ----------
  //   同じスキルで起きた変化はまとめて同時に再生する。enqueue するだけで自動で再生され、done() で終わりを待てる。
  let queue = [];
  let chain = Promise.resolve();
  function enqueue(job) {
    job.enemy._attrFxHold = true;   // 演出で切り替える瞬間まで、見た目はそのまま
    queue.push(job);
    if (queue.length === 1) chain = chain.then(playBatch).catch(err => console.error('[enemy-attr-change]', err));
  }
  const done = () => Promise.race([chain, wait(5000)]);

  function release(enemy) {
    delete enemy._attrFxHold;
    const i = enemyList.indexOf(enemy);
    if (i >= 0) { sync(i); updateEnemyUI(); }
  }
  async function playBatch() {
    const jobs = queue.splice(0);
    const last = new Map();
    jobs.forEach(j => last.set(j.enemy, j));
    const list = [...last.values()];
    let sounded = false;
    await Promise.all(list.map(async (job, n) => {
      const i = enemyList.indexOf(job.enemy);
      const unit = i >= 0 ? unitAt(i) : null;
      try {
        if (!unit || job.enemy.hp <= 0 || !document.body.animate || !orbOf(unit)) return;
        await wait(n * 70);
        if (!sounded) { sounded = true; try { playSE('change', job.kind === 'off' ? 1.35 : 1); } catch (e) {} }
        if (job.kind === 'on') await fxOn(job, i, unit, list.length);
        else await fxOff(job, i, unit);
      } finally {
        release(job.enemy);
      }
    }));
  }

  // ---------- 演出の部品 ----------
  function makeLayer() {
    const el = document.createElement('div');
    el.className = 'eac-layer';
    document.body.appendChild(el);
    return el;
  }
  function put(layer, x, y, w, h, cls, css) {
    const el = document.createElement('div');
    if (cls) el.className = cls;
    el.style.cssText = `position:absolute;left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;opacity:0;${css || ''}`;
    layer.appendChild(el);
    return el;
  }
  function circleSVG(col) {
    const pt = (k, r) => { const a = -Math.PI / 2 + k * Math.PI * 2 / 5; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; };
    const penta = [0, 1, 2, 3, 4].map(k => pt(k, 38)).join(' ');
    const star = [0, 2, 4, 1, 3].map(k => pt(k, 38)).join(' ');
    const gems = [0, 1, 2, 3, 4].map(k => { const [x, y] = pt(k, 38).split(','); return `<circle cx="${x}" cy="${y}" r="4.2" fill="${col}" stroke="#fff" stroke-width="1.2"/>`; }).join('');
    return `<svg viewBox="-50 -50 100 100" width="100%" height="100%" style="overflow:visible">
      <circle r="47" fill="none" stroke="${col}" stroke-width="2.4"/>
      <circle r="43" fill="none" stroke="#fff" stroke-width=".9" stroke-dasharray="7 3 1.5 3"/>
      <polygon points="${penta}" fill="none" stroke="${col}" stroke-width="1.4"/>
      <polygon points="${star}" fill="none" stroke="#fff" stroke-width=".8" opacity=".85"/>
      <circle r="15" fill="none" stroke="${col}" stroke-width="1.6"/>${gems}</svg>`;
  }
  // 属性アイコンの大きい版（画像が無いときは属性色の玉のまま）
  function bigIcon(layer, x, y, size, attr) {
    const el = put(layer, x, y, size, size, 'eac-big',
      `background:radial-gradient(circle at 38% 32%,#fff 0%,${PALE[attr]} 18%,${COLOR[attr]} 52%,rgba(0,0,0,0) 70%);` +
      `filter:drop-shadow(0 0 ${size * .18}px ${COLOR[attr]}) drop-shadow(0 0 3px #fff);`);
    const img = document.createElement('img');
    img.alt = '';
    img.onload = () => { el.style.background = 'none'; };
    img.onerror = () => img.remove();
    img.src = iconSrc(attr);
    el.appendChild(img);
    return el;
  }
  // 属性ごとの粒（火＝火の粉 / 水＝しずく / 木＝葉 / 光＝きらめき / 闇＝黒い玉）
  function particle(layer, x, y, size, attr) {
    return put(layer, x, y, size, size, `eac-p eac-p-${attr}`, `--c:${COLOR[attr]};--p:${PALE[attr]};`);
  }
  function flashEnemy(unit, attr, ms) {
    const img = unit.querySelector('.enemy-img-wrap > img');
    if (!img || !img.animate) return;
    img.animate([
      { filter: 'brightness(1) drop-shadow(0 0 0 transparent)' },
      { filter: `brightness(2.6) drop-shadow(0 0 22px ${COLOR[attr]})`, offset: .18 },
      { filter: `brightness(1.25) drop-shadow(0 0 16px ${COLOR[attr]}) drop-shadow(0 0 6px ${COLOR[attr]})`, offset: .55 },
      { filter: 'brightness(1) drop-shadow(0 0 0 transparent)' }
    ], { duration: ms, easing: 'ease-out' });
  }
  // HPバーの色を、左から右へ塗り替える（古い色を上に残しておいて、左から消していく）
  function wipeBar(bar, change) {
    if (!bar || !bar.parentNode) { change(); return; }
    const old = bar.cloneNode(false);
    old.removeAttribute('id');
    old.classList.add('eac-wipe');
    change();
    bar.parentNode.appendChild(old);
    const shine = document.createElement('i');
    shine.className = 'eac-shine';
    bar.parentNode.appendChild(shine);
    const t = { duration: 420, easing: 'ease-in-out', fill: 'forwards' };
    old.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 0 100%)' }], t);
    shine.animate([{ left: '-12%', opacity: 1 }, { left: '100%', opacity: 1 }], t);
    setTimeout(() => { old.remove(); shine.remove(); }, 450);
  }
  const center = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height }; };

  // ① 魔法陣と粒が集まる → ② 大きい属性アイコンが現れて敵が光る → ③ アイコンがHPバーの横へ飛んで、色と数字が切り替わる
  async function fxOn(job, i, unit, count) {
    const attr = job.to;
    const stage = unit.querySelector('.enemy-img-wrap') || unit;
    const c = center(stage);
    const R = Math.max(44, Math.min(120, Math.min(c.w, c.h) * .5));
    const N = count > 3 ? 8 : 14;
    const layer = makeLayer();
    try {
      const glow = put(layer, c.x, c.y, R * 3, R * 3, '', `border-radius:50%;background:radial-gradient(circle,${COLOR[attr]} 0%,rgba(0,0,0,0) 66%);`);
      glow.animate([{ opacity: 0, transform: 'scale(.4)' }, { opacity: .75, transform: 'scale(1)', offset: .45 }, { opacity: .5, offset: .75 }, { opacity: 0, transform: 'scale(1.2)' }], { duration: 1250, fill: 'forwards' });
      const circle = put(layer, c.x, c.y, R * 2, R * 2, 'eac-circle', `filter:drop-shadow(0 0 6px ${COLOR[attr]});`);
      circle.innerHTML = circleSVG(COLOR[attr]);
      circle.animate([
        { opacity: 0, transform: 'scale(2) rotate(-90deg)' },
        { opacity: 1, transform: 'scale(1) rotate(40deg)', offset: .4 },
        { opacity: 1, transform: 'scale(.94) rotate(130deg)', offset: .72 },
        { opacity: 0, transform: 'scale(.3) rotate(250deg)' }
      ], { duration: 1150, easing: 'ease-out', fill: 'forwards' });
      for (let k = 0; k < N; k++) {
        const a = (k / N) * Math.PI * 2 + Math.random() * .4, d = R * (1.35 + Math.random() * .5);
        const p = particle(layer, c.x, c.y, 8 + Math.random() * 8, attr);
        p.animate([
          { opacity: 0, transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) rotate(0deg) scale(1.3)` },
          { opacity: 1, offset: .35 },
          { opacity: 0, transform: `translate(0px,0px) rotate(${180 + Math.random() * 180}deg) scale(.4)` }
        ], { duration: 460, delay: Math.random() * 100, easing: 'ease-in', fill: 'forwards' });
      }
      await wait(500);

      const size = Math.max(54, Math.min(104, R * 1.15));
      const big = bigIcon(layer, c.x, c.y, size, attr);
      big.animate([
        { opacity: 0, transform: 'scale(.2) rotate(-180deg)' },
        { opacity: 1, transform: 'scale(1.3) rotate(8deg)', offset: .7 },
        { opacity: 1, transform: 'scale(1) rotate(0deg)' }
      ], { duration: 300, easing: 'ease-out', fill: 'forwards' });
      flashEnemy(unit, attr, 760);
      const ring = put(layer, c.x, c.y, R * 1.2, R * 1.2, '', `border-radius:50%;border:4px solid ${PALE[attr]};box-shadow:0 0 18px ${COLOR[attr]},inset 0 0 18px ${COLOR[attr]};`);
      ring.animate([{ opacity: 1, transform: 'scale(.3)' }, { opacity: 0, transform: 'scale(2.2)' }], { duration: 480, easing: 'ease-out', fill: 'forwards' });
      for (let k = 0; k < N; k++) {
        const a = (k / N) * Math.PI * 2 + Math.random() * .5, d = R * (.9 + Math.random() * .7);
        const p = particle(layer, c.x, c.y, 9 + Math.random() * 9, attr);
        const lift = attr === 'fire' ? -R * .5 : (attr === 'water' || attr === 'wood') ? R * .4 : 0;
        p.animate([
          { opacity: 1, transform: 'translate(0px,0px) rotate(0deg) scale(1)' },
          { opacity: 0, transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + lift}px) rotate(${Math.random() * 360}deg) scale(.5)` }
        ], { duration: 520 + Math.random() * 200, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'forwards' });
      }
      await wait(480);

      const orb = orbOf(unit);
      if (!orb) return;
      const o = center(orb);
      const dx = o.x - c.x, dy = o.y - c.y, s = Math.max(14, o.w) / size;
      big.animate([
        { opacity: 1, transform: 'translate(0px,0px) scale(1) rotate(0deg)' },
        { opacity: 1, transform: `translate(${dx * .35}px,${dy * .35 - 24}px) scale(${(1 + s) / 2}) rotate(180deg)`, offset: .45 },
        { opacity: 1, transform: `translate(${dx}px,${dy}px) scale(${s}) rotate(360deg)` }
      ], { duration: 300, easing: 'ease-in', fill: 'forwards' });
      await wait(300);
      big.remove();

      if (!orb.isConnected) return;
      const bar = document.getElementById(`enemy-hp-bar-${i}`);
      wipeBar(bar, () => release(job.enemy));
      orb.animate([{ transform: 'scale(2)', filter: 'brightness(2.8)' }, { transform: 'scale(1)', filter: 'brightness(1)' }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.3)' });
      popBadge(unit.querySelector('.eac-turns'), 3);
      try { spawnEnergyBurst(o.x, o.y, attr, 1); } catch (e) {}
      await wait(440);
    } finally {
      layer.remove();
    }
  }

  // 数字が0になる → 変化していた属性の光が砕け散る → アイコンがくるっと回って元の属性・元の色に戻る
  async function fxOff(job, i, unit) {
    const from = job.from, enemy = job.enemy;
    const orb = orbOf(unit);
    const layer = makeLayer();
    try {
      const badge = ensureBadge(unit);
      if (badge) { badge.textContent = '0'; popBadge(badge, 2.2); }
      await wait(420);
      const o = center(orb);
      const stage = unit.querySelector('.enemy-img-wrap') || unit;
      const c = center(stage);
      const R = Math.max(44, Math.min(120, Math.min(c.w, c.h) * .5));
      const veil = put(layer, c.x, c.y, R * 2.6, R * 2.6, '', `border-radius:50%;background:radial-gradient(circle,rgba(0,0,0,0) 38%,${COLOR[from]} 58%,rgba(0,0,0,0) 72%);`);
      veil.animate([{ opacity: .85, transform: 'scale(.7)' }, { opacity: 0, transform: 'scale(1.35)' }], { duration: 520, easing: 'ease-out', fill: 'forwards' });
      for (let k = 0; k < 18; k++) {
        const near = k < 8;   // 前半はアイコンから、後半は敵の体から
        const a = Math.random() * Math.PI * 2, d = near ? 22 + Math.random() * 30 : R * (.7 + Math.random() * .6);
        const p = particle(layer, near ? o.x : c.x, near ? o.y : c.y, 7 + Math.random() * 8, from);
        p.animate([
          { opacity: 1, transform: 'translate(0px,0px) rotate(0deg) scale(1.1)' },
          { opacity: 0, transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 22}px) rotate(${Math.random() * 360}deg) scale(.3)` }
        ], { duration: 480 + Math.random() * 180, easing: 'ease-out', fill: 'forwards' });
      }
      const half = orb.animate([{ transform: 'scaleX(1)', filter: 'brightness(1)' }, { transform: 'scaleX(0)', filter: 'brightness(2.4)' }], { duration: 160, easing: 'ease-in', fill: 'forwards' });
      await wait(170);
      const bar = document.getElementById(`enemy-hp-bar-${i}`);
      wipeBar(bar, () => release(enemy));
      half.cancel();
      orb.animate([{ transform: 'scaleX(0)', filter: 'brightness(2.4)' }, { transform: 'scaleX(1)', filter: 'brightness(1)' }], { duration: 260, easing: 'ease-out' });
      const back = ATTRS.includes(enemy.attr) ? enemy.attr : null;
      if (back) flashEnemy(unit, back, 480);
      await wait(520);
    } finally {
      layer.remove();
    }
  }

  window.EnemyAttrChange = { install, sync, apply, tick, cancel, remote, done };
})();
