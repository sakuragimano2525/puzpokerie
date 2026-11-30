// ============================================================
// マルチ：2人で「1つの戦場」を共有する（オンライン）
//
//   ■ 共有するもの（2人で1つ）
//       ・盤面（ドロップ／暗闇／ルーレット）
//       ・敵（階層・HP・行動カウント・敵のバフ／デバフ・ドロップ済みか など）
//       ・プレイヤー側の効果（ダメージ軽減・攻撃アップ・操作時間・回復力・全体攻撃 などのバフ、
//         敵からのデバフ：攻撃力ダウン／回復力ダウン／操作時間ダウン／操作時間固定／スキル使用不可／落ちコンなし／〇コンボしろ）
//       ※ 敵の行動でかかった状態（バインド・スキル使用不可・落ちコンなし・〇コンボしろ…）は、行動の直後に
//         fxStatus() で相手へ流し、相手の番を見ている人の画面にもすぐ出る（バインド・封印は演出つき）
//   ■ 別々のもの
//       ・パーティ、HP、SP／メモリ、バインド（モンスター個別のため）、リーダースキルの効果、
//         もらえる経験値・エナ・ドロップ（それぞれが自分の分を受け取る）
//
//   ■ しくみ（ターン制なので「操作する人の状態を、次の人へ渡す」だけ）
//       ターンが終わる → snapshot() で共有状態をJSONにして相手へ送る（multi-turn.js の endTurn）
//       相手の画面 → apply() で自分の画面へ反映してから「あなたのターン」
//     階層が進んでいたら、相手の画面でも同じ階層へ移動する（倒した敵の経験値・ドロップは自分の分を受け取る）
//     クリア／ゲームオーバーは「できごと」として即座に相手へ知らせる
//     指を動かしている最中の盤面も、見せるだけのミラー（live）で相手の画面へ流す
//
//   ■ 乱数をそろえるもの：最初の盤面と、ランダム階層／乱入の抽選（部屋IDをシードにして両者同じ結果）
//                         ＋ 敵のドロップ抽選（階層・敵ごとにシード → クリア報酬は2人とも同じ内容）
//
//   ■ ひとりがゲームオーバーになったとき
//       のこりの人がいれば、全滅にはならない。脱落した人は「観戦」（盤面を見るだけ・クリア報酬なし）、
//       のこりの人は自分のターンだけでダンジョンを続ける（観戦中の人にも毎ターン盤面を送る）。
//       最後のひとりもゲームオーバーになったら、観戦中の人もいっしょにゲームオーバー画面へ。
//       クリアしたら、観戦していた人には「報酬なし」のCLEAR画面が出る。
//
//   game.js の変数は、同じグローバル領域として直接読み書きする（このファイルは game.js のあとに読み込む）
// ============================================================
(function () {
  const MS = {
    kills: [],       // 倒したバトルの記録（累積）：{ i:階層番号, fled:[0/1,…], combo:[…] }
    remote: false,   // 相手の知らせでゲームオーバー／クリアを起こしている最中（知らせの送り返し防止）
    applying: false, // 相手の状態を反映している最中
    spectating: false, // 自分がゲームオーバーになって観戦中（報酬は受け取らない）
  };

  const on = () => !!(window.MultiTurn && MultiTurn.online && MultiTurn.active);
  // ダンジョンの準備中（MultiTurn.begin の前）でも、オンラインの部屋に入っていれば true
  const inRoom = () => !!(window.MultiTurn && MultiTurn.online && window.MultiOnline && MultiOnline.room);
  MS.on = on;
  MS.reset = function () {
    MS.kills = []; MS.remote = false; MS.applying = false; MS.spectating = false; cancelLive();
    try { dropPendingLive(); stopRemoteDrag(); } catch (e) {}
    rlSync = null;
    MS.rp = null; MS.remoteView = false; MS.solo = false; MS.pnet = null;
    const g = document.getElementById('game'); if (g) g.classList.remove('mt-spectate', 'mt-remote');
  };

  // ---------- 乱数をそろえる ----------
  function hash(str) { let h = 2166136261 >>> 0; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function mulberry(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // オンライン中だけ、fn の中の Math.random を「部屋ID＋tag」のシード乱数にする。それ以外は fn をそのまま実行
  MS.withSeed = function (tag, fn) {
    if (!inRoom()) return fn();
    const orig = Math.random;
    Math.random = mulberry(hash(MultiOnline.room + ':' + tag));
    try { return fn(); } finally { Math.random = orig; }
  };
  // 敵ごとのドロップ抽選のシード名（階層＋何体目か）。2人の端末で同じ結果になる。オンラインでなければ null
  MS.dropKey = function (enemy) {
    if (!inRoom() || !enemy) return null;
    if (enemy._dropKey) return enemy._dropKey;
    const i = enemyList.indexOf(enemy);
    return i >= 0 ? 'drop:' + currentBattleIndex + ':' + i : null;
  };
  // 最初の盤面（両者同じ）。オンラインでなければ null（呼び出し側が普通に作る）
  MS.initialGrid = function () {
    if (!inRoom()) return null;
    return MS.withSeed('grid', () => Array.from({ length: ROWS }, () => Array.from({ length: COLS }, rand)));
  };
  // 自分が「先制攻撃・バトル開始時の行動」をしなくてよいか（相手の番の間は、相手の端末が実行して結果を渡してくる）
  MS.skipStartActions = function () { return on() && !MultiTurn.isMyTurn(); };

  // ---------- 共有する状態：書き出し ----------
  const ENEMY_KEYS = ['hp', 'maxHp', 'atk', 'turnProgress', 'turnInterval', '_baseTurnInterval', '_baseAtk', '_atkBuffTurns',
    'healUsed', 'preemptiveDone', '_hpCondUsed', '_orbNoneSeq', '_actSeq', '_delayed', '_fled', '_killCombo',
    '_comboAbsorb', '_statusShield', '_dmgReduce', '_attrGuards', '_attrAbsorbs', '_superGut', 'defDown',
    '_comboRule', '_allyDeadUsed', '_allySeen', '_allyPend', '_attrShift'];   // 【〇コンボしろ】の指定：次の人の画面にも表示され、次の人のターンで判定される
  const clone = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
  const gridStr = () => grid.map(r => r.map(v => v || '').join(',')).join('|');
  // ロック：盤面は2人で共通なので、ロックの位置も一緒に渡す（'1'＝ロック。blindと同じ形式）
  const lockStr = () => (typeof lockCells === 'undefined' ? '' : lockCells.map((row, r) => row.map((b, c) => (b && grid[r] && grid[r][c] ? 1 : 0)).join('')).join('|'));
  function applyLocks(str, diff) {
    if (typeof lockCells === 'undefined' || typeof setLockEl !== 'function') return;
    const rows = String(str || '').split('|');
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const nv = !!(rows[r] && rows[r][c] === '1' && grid[r][c]);
      if (diff && lockCells[r][c] === nv) continue;   // 変わっていないマスは触らない
      lockCells[r][c] = nv;
      setLockEl(r, c);
    }
  }

  function getBuffs() {
    return {
      dr: [buffDamageReduction, buffDamageReductionValue, buffDamageReductionTurns],
      rm: [buffRecMult, buffRecMultValue, buffRecMultTurns],
      mt: [buffMoveTime, buffMoveTimeMult, buffMoveTimeSec, buffMoveTimeTurns],
      aa: [buffAllAttack, buffAllAttackTurns],
      ab: clone(atkBuffs),
      ob: clone(orbBoosts),
      ms: [buffMoveTimeShort, buffMoveTimeShortTurns],
      ad: clone(enemyAtkDowns),
      rd: clone(enemyRecDown), md: clone(enemyMoveDown), ss: clone(enemySkillSeal), nf: clone(enemyNoFall),
      mf: clone(enemyMoveFix),   // 敵の「操作時間固定」
    };
  }
  function setBuffs(b) {
    if (!b) return;
    [buffDamageReduction, buffDamageReductionValue, buffDamageReductionTurns] = b.dr;
    [buffRecMult, buffRecMultValue, buffRecMultTurns] = b.rm;
    [buffMoveTime, buffMoveTimeMult, buffMoveTimeSec, buffMoveTimeTurns] = b.mt;
    [buffAllAttack, buffAllAttackTurns] = b.aa;
    atkBuffs = b.ab || [];
    orbBoosts = b.ob || [];
    [buffMoveTimeShort, buffMoveTimeShortTurns] = b.ms;
    enemyAtkDowns = b.ad || [];
    enemyRecDown = b.rd || null; enemyMoveDown = b.md || null; enemySkillSeal = b.ss || null; enemyNoFall = b.nf || null;
    enemyMoveFix = b.mf || null;
  }

  MS.snapshot = function () {
    cancelLive();
    return JSON.stringify({
      bi: currentBattleIndex,
      g: gridStr(),
      bl: blindCells.map(r => r.map(b => (b ? 1 : 0)).join('')).join('|'),
      lk: lockStr(),
      rl: roulettes.map(o => ({ r: o.r, c: o.c, turns: o.turns, period: o.period, t: o.t })),
      en: enemyList.map(e => { const o = {}; for (const k of ENEMY_KEYS) if (e[k] !== undefined) o[k] = clone(e[k]); return o; }),
      bf: getBuffs(),
      k: MS.kills,
    });
  };

  // 階層をクリアした：倒した敵の記録を残す（game.js の handleBattleEnd から）。相手の端末が、同じ報酬判定をするのに使う
  MS.recordKill = function () {
    if (!on()) return;
    if (MS.kills.some(k => k.i === currentBattleIndex)) return;
    MS.kills.push({ i: currentBattleIndex, fled: enemyList.map(e => (e._fled ? 1 : 0)), combo: enemyList.map(e => e._killCombo || 0) });
  };

  // ---------- 共有する状態：反映 ----------
  // diff=true（操作中のミラー）：色が変わったマスだけ更新する（全ドロップのclassを毎回書き換えない）
  function setGridFromStr(str, lk, diff) {
    const rows = String(str).split('|');
    if (rows.length !== ROWS) return false;
    const cells = rows.map(r => r.split(','));
    if (cells.some(r => r.length !== COLS)) return false;
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const t = cells[r][c] || null;
      if (diff && grid[r][c] === t) continue;
      grid[r][c] = t;
      const el = orbEls[r] && orbEls[r][c];
      if (el) { el.className = 'orb' + (t ? ' ' + t : ''); el.style.transform = ''; }
    }
    applyLocks(lk, diff);   // ロックの位置も相手の盤面と同じにする
    return true;
  }
  function applyBlind(str) {
    const rows = String(str || '').split('|');
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      blindCells[r][c] = !!(rows[r] && rows[r][c] === '1');
      setBlindEl(r, c);
    }
  }
  function restoreRoulettes(list, spawn) {   // spawn=true：新しく現れた時の演出（game.js の spawnRoulettes と同じ 'spawn'）つき
    clearRoulettes();
    const L = rouletteLayer(), B = rouletteBackLayer();
    if (!L || !B || !list || !list.length) return;
    for (const d of list) {
      const el = document.createElement('div');
      el.className = spawn ? 'rl spawn' : 'rl';
      el.style.gridRow = String(d.r + 1); el.style.gridColumn = String(d.c + 1);
      el.innerHTML = '<i class="rl-sweep"></i><i class="rl-ring"></i><b class="rl-turn"></b>';
      L.appendChild(el);
      const elB = document.createElement('div');
      elB.className = spawn ? 'rlb spawn' : 'rlb';
      elB.style.gridRow = String(d.r + 1); elB.style.gridColumn = String(d.c + 1);
      elB.innerHTML = '<i class="rl-sweep-b"></i>';
      B.appendChild(elB);
      const o = { r: d.r, c: d.c, turns: d.turns, period: d.period, t: d.t, el, elB };
      el.querySelector('.rl-turn').textContent = o.turns;
      roulettes.push(o);
      renderRoulette(o);
    }
    startRouletteLoop();
  }

  // 倒れた敵のドロップ抽選（自分の分）。相手の端末で倒した敵も、自分の運でドロップする
  function remoteDefeat(e, silent) {
    if (e._dropChecked) return;
    if (MS.spectating) {   // 観戦中：倒れる演出だけ見せて、ドロップ・エナは受け取らない
      e._dropChecked = true;
      if (!silent && !e._fled) _defeatPending.push(startEnemyVanish(e));
      return;
    }
    const prev = attackPhaseCombo;
    attackPhaseCombo = e._killCombo || 0;   // 10コンボ以上で倒したときのチップ確定も、倒した人のコンボ数で判定
    try { tryDrop(e, !!silent); } finally { attackPhaseCombo = prev; }
  }

  function applyEnemies(arr) {
    for (let i = 0; i < enemyList.length && i < arr.length; i++) {
      const e = enemyList[i], o = arr[i];
      const wasAlive = e.hp > 0;
      for (const k of ENEMY_KEYS) {
        if (o[k] !== undefined) e[k] = o[k];
        else if (k[0] === '_' || k === 'defDown') delete e[k];
      }
      e._due = false; e._acting = false;
      if (wasAlive && e.hp <= 0) remoteDefeat(e);
    }
  }

  // いまの階層の「倒した記録」を、自分の側にも反映（残っている敵を倒した扱いにして、経験値・ドロップを受け取る）
  async function finishFloor(rec) {
    if (rec) enemyList.forEach((e, i) => {
      if (e._dropChecked && e.hp <= 0) return;   // 倒した時点で処理済み
      e.hp = 0;
      e._fled = !!(rec.fled && rec.fled[i]);
      e._killCombo = (rec.combo && rec.combo[i]) || 0;
      remoteDefeat(e);
    });
    try { updateEnemyUI(); } catch (e) {}
    for (const e of enemyList) if (e.hp <= 0 && !e._fled) totalExp += rewardExp(e.exp);
    while (_defeatPending.length) { const list = _defeatPending; _defeatPending = []; await Promise.all(list); }
  }
  // 相手の操作中に何階層も進んだとき、途中の階層ぶんの報酬は演出なしで受け取る
  function silentFloor(idx, rec) {
    const b = currentDungeonBattles[idx];
    if (!b || !b.enemies) return;
    b.enemies.forEach((def, i) => {
      const p = Object.assign({}, def, { _dropKey: 'drop:' + idx + ':' + i, hp: 0, _fled: !!(rec && rec.fled && rec.fled[i]), _killCombo: (rec && rec.combo && rec.combo[i]) || 0, _dropChecked: false });
      if (!p._fled) totalExp += rewardExp(def.exp);
      remoteDefeat(p, true);
    });
  }

  // 相手が階層を進めた：自分の画面でも次の階層へ（handleBattleEnd の移動部分と同じ流れ）
  async function advanceTo(s) {
    const from = currentBattleIndex, to = s.bi;
    const recOf = i => (s.k || []).find(k => k.i === i);
    await finishFloor(recOf(from));
    for (let j = from + 1; j < to; j++) silentFloor(j, recOf(j));
    currentBattleIndex = to;
    const area = document.getElementById('enemy-area');
    if (area) area.innerHTML = '';
    const nextIsBoss = isBossBattleIndex(to);
    if (nextIsBoss) stopDungeonBGM();
    await showBattleBanner(to + 1, currentDungeonBattles.length, nextIsBoss, (nextIsBoss && window.BossCloud && BossCloud.bannerOf) ? BossCloud.bannerOf(currentDungeonKey) : null);
    if (nextIsBoss && window.BossCloud && BossCloud.has(currentDungeonKey)) await BossCloud.play(currentDungeonKey, to);
    if (!(nextIsBoss && hasBossIntro())) playBattleBgm(to);
    await loadBattle(currentDungeonBattles[to], false);   // 先制攻撃などは相手の端末で済んでいる（結果は enemies/盤面/バフに入っている）
    await playEnemyAppear();
  }

  // 反映は1つずつ順番に（相手の操作の流れの途中の階層移動と、ターン終わりの反映が重ならないように）
  let applyLock = Promise.resolve();
  function locked(fn) { const p = applyLock.then(fn, fn); applyLock = p.catch(() => {}); return p; }
  MS.apply = function (json) { return locked(() => doApply(json)); };
  async function doApply(json) {
    const s = typeof json === 'string' ? JSON.parse(json) : json;
    if (!s) return;
    MS.applying = true;
    dropPendingLive(); stopRemoteDrag(); rlSync = null;   // ターンの確定状態で上書きするので、見せるだけの操作中の表示はここで終わり
    MS.pnet = null;
    try { const _pz = document.getElementById('hp-poison'); if (_pz) { _pz.classList.remove('preview'); _pz.style.opacity = '0'; } } catch (e) {}   // 毒の予告の残りを片づける
    try {
      try { clearComboChips(); rdmg.forEach(el => { if (el) { el.textContent = ''; el.classList.remove('show', 'pop', 'boosting'); } }); } catch (e) {}
      if (s.bi > currentBattleIndex) await advanceTo(s);
      if (Array.isArray(s.en)) applyEnemies(s.en);
      const _prevLk = (typeof lockCells !== 'undefined') ? lockCells.map(r => r.slice()) : null;
      if (s.g) setGridFromStr(s.g, s.lk);
      if (_prevLk && s.g && typeof lockFx === 'function') {   // 相手の番に新しくロックされたドロップ：自分の画面でも鍵の演出
        const added = [];
        for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (lockCells[r][c] && !(_prevLk[r] && _prevLk[r][c])) added.push([r, c]);
        if (added.length) lockFx(added);
      }
      applyBlind(s.bl);
      restoreRoulettes(s.rl);
      setBuffs(s.bf);
      MS.kills = Array.isArray(s.k) ? s.k : MS.kills;
      lockedEnemy = null;
      try { updateEnemyUI(); } catch (e) {}
      try { updateEnemyTurnBadge(); } catch (e) {}
      currentMoveMs = calcCurrentMoveMs();
      try { resetLsGuard(); } catch (e) {}   // 相手の番のリーダースキル軽減マークは、自分の番に持ち越さない
      try { renderParty(); } catch (e) {}
      try { renderBuffIcons(); } catch (e) {}
      try { updatePlayerHP(); } catch (e) {}
    } finally {
      MS.applying = false;
    }
  }

  // 全員ゲームオーバー（観戦中の人も、いっしょにゲームオーバー画面へ）
  function allDead() {
    if (_gameOverActive) return;
    MS.endSpectate();
    MS.remote = true;
    try { triggerGameOver(); } finally { MS.remote = false; }
  }

  // ---------- 脱落（ゲームオーバーになったが、のこりの人がいる） ----------
  //   自分が脱落できる（のこりの人がいる）なら true：観戦に回って、最後の状態を渡す。false なら普通のゲームオーバー
  MS.tryDie = function () {
    if (!on() || MS.remote || MS.spectating) return false;
    if (MultiTurn.localId === null || !window.MultiOnline) return false;
    const o = MultiOnline.opponent();
    if (!o || !o.present || o.dead) return false;   // あいてがもういない／すでに脱落 → 全滅
    MS.beginSpectate();
    MultiTurn.sendDead();   // 最後の盤面・敵の状態を渡して、あいてのターンにする
    return true;
  };
  MS.beginSpectate = function () {
    MS.spectating = true;
    busy = true;
    try { stopTimer(); } catch (e) {}
    timerStarted = false;
    try { if (dragEl) { dragEl.style.transform = ''; dragEl.classList.remove('dragging'); dragEl = null; } } catch (e) {}
    dragging = false;
    try { setDragFx(false); } catch (e) {}
    const g = document.getElementById('game');
    if (g) g.classList.add('game-over', 'mt-spectate');   // 盤面・パーティ・Menuの操作を止める（見るだけ）
    stopGameOverSE(); playGameOverSE();
    if (window.MultiTurn) { MultiTurn.renderHud(); if (MultiTurn.banner) MultiTurn.banner('GAME OVER', '観戦モード', 1); }
    MS.setView(true);   // 観戦中は、のこりの人のパーティーを見る
  };
  MS.endSpectate = function () {
    MS.spectating = false;
    const g = document.getElementById('game'); if (g) g.classList.remove('mt-spectate');
    if (window.MultiTurn) MultiTurn.renderHud();
  };
  // あいての状態が変わった（players/{seat}/dead）。game.js の onOpponent から呼ぶ
  MS.onPartnerState = function (o) {
    if (!on() || !o || !o.dead || MultiTurn.localId === null) return;
    if (MS.spectating) { allDead(); return; }   // 自分も脱落済み → 2人とも倒れた
    MultiTurn.markDead(1 - MultiTurn.localId);
  };

  // ---------- できごと：クリア／ゲームオーバー ----------
  MS.sendClear = function () {
    if (!on() || MS.remote || !window.MultiOnline) return;
    MultiOnline.sendEvent('clear', JSON.stringify(MS.kills));
  };
  MS.sendOver = function () {
    if (!on() || MS.remote || !window.MultiOnline) return;
    MultiOnline.sendEvent('over', null);
  };
  MS.onEvent = async function (v) {
    if (!on() || !v) return;
    if (v.type === 'over') {   // のこっていた最後のひとりが倒れた
      if (_gameOverActive) return;
      allDead();
    } else if (v.type === 'clear') {
      if (_clearActive || _gameOverActive) return;
      let k = [];
      try { k = JSON.parse(v.data || '[]'); } catch (e) {}
      busy = true;
      MS.remote = true;
      try {
        await finishFloor(k.find(x => x.i === currentBattleIndex));
        MS.kills = k;
        if (MS.spectating) await playSpectatorClear();   // 観戦していた人：報酬なしのCLEAR画面
        else await finishDungeonClear();
      } finally { MS.remote = false; }
    }
  };

  // ---------- 操作中の盤面のミラー（見せるだけ） ----------
  //   ・操作している人：掴んでいるドロップの指の位置（マス単位）・盤面・ルーレットの針の時計を、約30回/秒で送る
  //   ・見ている人：届いた指の位置へ毎フレームなめらかに追いかけて描く（コマ送りに見えない）。
  //                 ルーレットの針も、相手の時計に合わせて自分の画面でも回す（色の変化は届いた盤面で更新）
  const LIVE_MS = 33;
  let liveT = 0, liveTimer = null, livePos = null, rlBeatT = 0;
  // 送りっぱなしにはしない。ただし「前の書き込みが届くまで次を待つ」方式だと、通信の往復時間（日本→米国サーバーで
  // 0.15〜0.3秒）ごとに1回しか送れず、相手の画面が1秒に4〜6コマのカクカクになる。
  // → 返事を待たずに続けて送る（最大 LIVE_MAX 個まで同時に飛ばす）。それ以上詰まった時だけ、「最新の1つ」にまとめて待つ。
  const LIVE_MAX = 10;
  let liveInflight = 0, liveDirty = false, liveGen = 0, liveSig = '', liveForce = false;
  function liveDone(gen) {
    if (gen !== liveGen) return;   // ターンが替わるなどで捨てた送信の返事
    liveInflight = Math.max(0, liveInflight - 1);
    if (liveDirty && liveInflight < LIVE_MAX) { liveDirty = false; kickLive(false); }
  }
  function cancelLive() {
    if (liveTimer) { clearTimeout(liveTimer); liveTimer = null; }
    livePos = null; liveInflight = 0; liveDirty = false; liveSig = ''; liveForce = false;
    liveGen++;   // 以前の送信の返事は無視する
  }
  function sendLiveNow() {
    liveTimer = null;
    if (!on() || !MultiTurn.isMyTurn()) return;
    if (liveInflight >= LIVE_MAX) { liveDirty = true; return; }   // 詰まっている → 空いたら最新の状態を送る
    const o = { cur: MultiTurn.current, round: MultiTurn.round, g: gridStr(), lk: lockStr(), d: 0 };
    if (livePos) {
      o.d = 1; o.dr = livePos.r; o.dc = livePos.c;
      o.px = Math.round(livePos.x * 100) / 100; o.py = Math.round(livePos.y * 100) / 100;   // 1/100マスで十分（通信量を減らす）
    }
    const sig = JSON.stringify(o);   // 時計(rt/rr/ts)を足す前：前回と全く同じ内容なら送らない
    if (typeof roulettes !== 'undefined' && roulettes.length) {   // ルーレットの針の時計（全部同じ時計で回る）と、いま回っているか
      o.rt = Math.round(roulettes[0].t);
      o.rr = (!busy && !timeStopActive && !_rlHold) ? 1 : 0;
    }
    if (sig === liveSig && !liveForce) return;
    liveSig = sig; liveForce = false;
    liveT = performance.now();
    o.ts = Math.round(liveT);   // 送った時刻（見ている側が、届き方のばらつきをならして一定のテンポで再生するため）
    const gen = liveGen;
    liveInflight++;
    let fin = false, tm = null;
    const done = () => { if (fin) return; fin = true; if (tm) clearTimeout(tm); liveDone(gen); };
    tm = setTimeout(done, 1500);   // 返事が来なくても止まりっぱなしにしない
    let p;
    try { p = MultiOnline.sendLive(o); } catch (e) { p = null; }
    if (p && typeof p.then === 'function') p.then(done, done); else done();
  }
  function kickLive(flush) {
    if (flush) { if (liveTimer) { clearTimeout(liveTimer); liveTimer = null; } sendLiveNow(); return; }
    if (liveTimer) return;   // もう送る予定がある（そのとき最新の状態を送る）
    const wait = LIVE_MS - (performance.now() - liveT);
    if (wait <= 0) sendLiveNow(); else liveTimer = setTimeout(sendLiveNow, wait);
  }
  // pos … 指の位置 { r, c, x, y }（x,y は盤面の左上を0,0・1マス=1 の座標でのドロップの中心）／ null＝指を離した／省略＝そのまま
  MS.live = function (flush, pos) {
    if (pos !== undefined) livePos = pos;
    if (!on() || !window.MultiOnline || MultiTurn.localId === null || !MultiTurn.isMyTurn() || !grid.length) return;
    kickLive(flush);
  };
  // 操作中のルーレット：針が回っている間は、約0.25秒ごとに時計を送って相手の画面とずれないようにする（game.js の rouletteLoop から）
  MS.rlBeat = function (now) {
    if (now - rlBeatT < 250) return;
    rlBeatT = now;
    liveForce = true;   // 盤面が同じでも、時計だけは送る
    MS.live();
  };

  // ---- 見ている側 ----
  let rlSync = null;   // 相手のルーレットの時計 { key, base(ms), at(受け取った時刻), run }
  const RD = { on: false, r: 0, c: 0, tx: 0, ty: 0, cx: 0, cy: 0, el: null, raf: null, last: 0, msg: 0, tf: '' };   // 相手が掴んでいるドロップ

  // 盤面の大きさ：毎フレーム測り直さない（getBoundingClientRect は強制レイアウトで重い）。大きさが変わった時だけ測り直す
  const GM = { el: null, w: 0, h: 0, ok: false, ro: null };
  function invalidateGM() { GM.ok = false; }
  function gridMetrics() {
    const gEl = document.getElementById('grid');
    if (!gEl) return GM;
    if (GM.el !== gEl) {   // 盤面の要素が替わったら、監視も付け直す
      GM.el = gEl; GM.ok = false;
      if (window.ResizeObserver) { try { if (GM.ro) GM.ro.disconnect(); GM.ro = new ResizeObserver(invalidateGM); GM.ro.observe(gEl); } catch (e) {} }
    }
    if (!GM.ok) { const b = gEl.getBoundingClientRect(); GM.w = b.width; GM.h = b.height; GM.ok = b.width > 0 && b.height > 0; }
    return GM;
  }
  window.addEventListener('resize', invalidateGM);
  window.addEventListener('orientationchange', invalidateGM);

  function paintRemoteDrag() {
    const el = orbEls[RD.r] && orbEls[RD.r][RD.c];
    if (!el) return;
    const m = gridMetrics();
    if (!m.ok) return;
    const cw = m.w / COLS, ch = m.h / ROWS;
    const ox = Math.max(-cw, Math.min(cw, (RD.cx - (RD.c + 0.5)) * cw));
    const oy = Math.max(-ch, Math.min(ch, (RD.cy - (RD.r + 0.5)) * ch));
    if (RD.el && RD.el !== el) { RD.el.style.transform = ''; RD.el.classList.remove('dragging'); }
    const fresh = RD.el !== el || !el.classList.contains('dragging');   // 描き直しで「掴んでいる」見た目が消えた時も付け直す
    RD.el = el;
    if (fresh) el.classList.add('dragging');
    const tf = 'translate(' + ox.toFixed(1) + 'px, ' + oy.toFixed(1) + 'px) scale(1.28)';
    if (fresh || tf !== RD.tf) { el.style.transform = tf; RD.tf = tf; }   // 同じ値なら書かない
  }
  function remoteDragFrame(now) {
    RD.raf = null;
    if (!RD.on || !on() || MultiTurn.isMyTurn() || now - RD.msg > 2500) { stopRemoteDrag(); return; }   // 届かなくなったら（切断など）止める
    const dt = Math.min(100, Math.max(0, now - RD.last)); RD.last = now;
    const a = 1 - Math.exp(-dt / 38);   // 届いた位置へ、約0.04秒で追いつくなめらかな追従
    RD.cx += (RD.tx - RD.cx) * a; RD.cy += (RD.ty - RD.cy) * a;
    paintRemoteDrag();
    RD.raf = requestAnimationFrame(remoteDragFrame);
  }
  function stopRemoteDrag() {
    if (RD.raf) { cancelAnimationFrame(RD.raf); RD.raf = null; }
    if (RD.el) { RD.el.style.transform = ''; RD.el.classList.remove('dragging'); RD.el = null; }
    RD.tf = '';
    if (RD.on) { RD.on = false; try { if (!dragging) setDragFx(false); } catch (e) {} }
  }
  // game.js の rouletteLoop から：相手の番のあいだ、ルーレットの針を相手の時計に合わせて回す。回したら true
  MS.rlSpectate = function (list, now) {
    if (!on() || MultiTurn.isMyTurn() || !rlSync || rlSync.key !== MultiTurn.current + ':' + MultiTurn.round) return false;
    const el = rlSync.run ? Math.max(0, now - rlSync.at) : 0;
    for (const o of list) { const p = o.period || 2000; o.t = (((rlSync.base + el) % p) + p) % p; }
    return true;
  };
  // 届いた操作の再生：
  //   通信は届く間隔にばらつきがある（0.1秒あいたり、2つ同時に来たり）。届いた順にそのまま描くとカクカクに見えるので、
  //   ・相手が送った時刻（ts）つきで受け取り、少しだけ（約0.1秒）遅らせて再生し、
  //   ・前後2つの指の位置のあいだを毎フレーム補間してなめらかに動かす。
  //   ばらつきが大きい回線では、遅らせる時間を自動で少し長くする。
  const PB = { q: [], off: null, jit: 0, delay: 100, cur: null, prev: null, applied: null, raf: 0, lastArr: 0, lastTs: -1 };
  const PB_MIN = 75, PB_MAX = 260, PB_QMAX = 120;
  function resetPlay() {
    PB.q.length = 0; PB.off = null; PB.jit = 0; PB.delay = 100;
    PB.cur = PB.prev = PB.applied = null; PB.lastTs = -1;
    if (PB.raf) { cancelAnimationFrame(PB.raf); PB.raf = 0; }
  }
  function dropPendingLive() { resetPlay(); }
  // 受け取った1件を時刻つきで並べる（再生は playFrame が行う）
  function playPush(v, arr) {
    if (PB.lastTs >= 0 && v.ts < PB.lastTs - 1500) { resetPlay(); }   // 相手がつなぎ直した等で時計が戻った
    if (v.ts <= PB.lastTs) return;   // 古い・重複
    PB.lastTs = v.ts;
    const d = arr - v.ts;            // 相手の時計とのずれ＋通信にかかった時間
    if (PB.off === null || d < PB.off) PB.off = d;   // いちばん速く届いた時を基準にする
    else PB.off += 0.2;                              // 回線が遅くなった時にも少しずつ追従する
    const late = d - PB.off;                         // 基準より遅れて届いた分＝ばらつき
    PB.jit += (late - PB.jit) * 0.1;
    PB.lastArr = arr;
    PB.q.push({ ts: v.ts, v });
    if (PB.q.length > PB_QMAX) PB.q.splice(0, PB.q.length - PB_QMAX);
    if (!PB.raf) PB.raf = requestAnimationFrame(playFrame);
  }
  function playApplyGrid(v) {
    if (typeof v.g === 'string' && (v.g !== gridStr() || (v.lk || '') !== lockStr())) {   // 変わった時だけ描き直す
      setGridFromStr(v.g, v.lk, true);   // 変わったマスだけ更新
      if (RD.on) { RD.el = null; paintRemoteDrag(); }   // 描き直しで消えた「掴んでいる」見た目をすぐ戻す
    }
  }
  function playFrame(now) {
    PB.raf = 0;
    if (!on() || MultiTurn.isMyTurn() || MS.applying || MultiTurn._receiving) { resetPlay(); stopRemoteDrag(); return; }
    // 遅らせる時間：ばらつきに合わせて、ゆっくり増減（急に変えると動きの速さが変わって見える）
    const want = Math.max(PB_MIN, Math.min(PB_MAX, 66 + PB.jit * 2.2));
    PB.delay += (want - PB.delay) * 0.04;
    const T = now - PB.off - PB.delay;   // いま再生する「相手の時刻」
    // 再生時刻に達したものを順に進める（最新の1つを「いま」とする）
    while (PB.q.length && PB.q[0].ts <= T) { PB.prev = PB.cur; PB.cur = PB.q.shift(); }
    const cur = PB.cur, nxt = PB.q[0] || null;
    if (cur) {
      const cv = cur.v;
      if (cur !== PB.applied) {
        PB.applied = cur;
        playApplyGrid(cv);
      }
      if (cv.d) {
        RD.r = Math.max(0, Math.min(ROWS - 1, Number(cv.dr) || 0)); RD.c = Math.max(0, Math.min(COLS - 1, Number(cv.dc) || 0));
        let x = Number(cv.px) || 0, y = Number(cv.py) || 0;
        if (nxt && nxt.v.d) {   // 次の位置が届いている → 2点のあいだを補間
          const span = nxt.ts - cur.ts;
          const a = span > 0 ? Math.max(0, Math.min(1, (T - cur.ts) / span)) : 1;
          x += ((Number(nxt.v.px) || 0) - x) * a; y += ((Number(nxt.v.py) || 0) - y) * a;
        } else if (!nxt && PB.prev && PB.prev.v.d && cur.ts > PB.prev.ts) {   // 次がまだ届いていない → 直前の速さで少しだけ先を予測（最大0.06秒）
          const dt = Math.min(60, Math.max(0, T - cur.ts)), sp = cur.ts - PB.prev.ts;
          x += ((x - (Number(PB.prev.v.px) || 0)) / sp) * dt; y += ((y - (Number(PB.prev.v.py) || 0)) / sp) * dt;
        }
        RD.tx = RD.cx = x; RD.ty = RD.cy = y; RD.msg = now;
        if (!RD.on) {
          RD.on = true; RD.last = now;
          invalidateGM();   // 掴み始めに1回だけ盤面の大きさを測る
          try { setDragFx(true); } catch (e) {}   // 掴んでいる間はドロップの transition を止める（入れ替えは一瞬で切り替わる＝本人の画面と同じ）
        }
        paintRemoteDrag();
      } else if (RD.on) {
        stopRemoteDrag();
      }
    }
    // 続ける：再生待ちがある／掴んでいる間。届かなくなったら（切断など）止める
    if (PB.q.length || RD.on) {
      if (!PB.q.length && now - PB.lastArr > 2500) { stopRemoteDrag(); return; }
      PB.raf = requestAnimationFrame(playFrame);
    }
  }
  MS.onLive = function (v) {
    if (!v) return;
    if (!on() || MultiTurn.isMyTurn() || MS.applying || MultiTurn._receiving) return;
    if (v.cur !== MultiTurn.current || v.round !== MultiTurn.round) return;   // 前のターンの古い盤面は無視
    const arr = performance.now();
    // ルーレットの針の時計は、届いた時点で合わせる（針は自分の時計で回すので、遅らせない）
    rlSync = (v.rt !== undefined && v.rt !== null)
      ? { key: v.cur + ':' + v.round, base: Number(v.rt) || 0, at: arr, run: !!v.rr }
      : null;
    if (typeof v.ts === 'number') { playPush(v, arr); return; }
    // 古い版の相手（ts なし）：従来どおり届いた最新を描く
    applyLive(v);
  };
  function applyLive(v) {
    if (!on() || !v || MultiTurn.isMyTurn() || MS.applying || MultiTurn._receiving) return;
    if (v.cur !== MultiTurn.current || v.round !== MultiTurn.round) return;   // 前のターンの古い盤面は無視
    if (typeof v.g === 'string' && (v.g !== gridStr() || (v.lk || '') !== lockStr())) {   // 変わった時だけ描き直す
      setGridFromStr(v.g, v.lk, true);   // 変わったマスだけ更新
      if (RD.on) { RD.el = null; paintRemoteDrag(); }   // 描き直しで消えた「掴んでいる」見た目をすぐ戻す
    }
    if (v.d) {
      RD.r = Math.max(0, Math.min(ROWS - 1, Number(v.dr) || 0)); RD.c = Math.max(0, Math.min(COLS - 1, Number(v.dc) || 0));
      RD.tx = Number(v.px) || 0; RD.ty = Number(v.py) || 0;
      RD.msg = performance.now();
      if (!RD.on) {
        RD.on = true; RD.cx = RD.tx; RD.cy = RD.ty; RD.last = RD.msg;
        invalidateGM();   // 掴み始めに1回だけ盤面の大きさを測る
        try { setDragFx(true); } catch (e) {}   // 掴んでいる間はドロップの transition を止める（入れ替えは一瞬で切り替わる＝本人の画面と同じ）
        paintRemoteDrag();
        RD.raf = requestAnimationFrame(remoteDragFrame);
      }
    } else if (RD.on) {
      stopRemoteDrag();
    }
    rlSync = (v.rt !== undefined && v.rt !== null)
      ? { key: v.cur + ':' + v.round, base: Number(v.rt) || 0, at: performance.now(), run: !!v.rr }
      : null;
  }


  // ============================================================
  //  相手のパーティー表示＋操作中のリアルタイム再生
  //    ・ターンが替わると、自分のパーティーが左へ消え、右から相手のパーティー（HP・SP・バインド）が入ってくる
  //    ・相手の操作中は、ドロップ操作（live）に加えて、コンボ・ダメージ・攻撃・敵のHP・敵の行動・HPの増減を順番に再生する
  //    ※ 本物の状態は、ターン終わりのスナップショットで必ず上書きされる（ここは見せるだけ）
  // ============================================================
  MS.rp = null;            // 相手のパーティー情報 { s:[[monsterId, 必要SP]|0 …6], hp, mx, sp, mem, bd:[[枠, 残りT]…], ls:[LS1, LS2], seal }
  MS.remoteView = false;   // いま画面に出ているのは「相手のパーティー」
  let rdmg = [];           // 相手パーティーの各スロットのダメージ数字の要素
  let viewChain = Promise.resolve();
  const asArr = v => (v == null ? [] : Array.isArray(v) ? v : Object.keys(v).map(k => v[k]));
  const $id = id => document.getElementById(id);

  // 自分のパーティー情報（相手に見せる分）
  MS.myParty = function () {
    const s = [], bd = [], as = [], se = [];   // as：属性変化中の枠 [枠, 属性, 残りターン]
    for (let i = 0; i < 6; i++) {
      const uid = i < partyUids.length ? partyUids[i] : null;
      let o = 0;
      if (uid !== null) {
        const e = box.find(b => b.uid === uid), m = e && MONSTER_DATA[e.monsterId];
        if (m) {
          o = [e.monsterId, getRequiredSp(e, m)];
          if (bindTimers[uid] && bindTimers[uid] > 0) bd.push([i, bindTimers[uid]]);
          const sh = (typeof attrShiftOf === 'function') ? attrShiftOf(uid) : null;
          if (sh) as.push([i, sh.attr, sh.turns]);
          const sb = (typeof selfAtkBuffOf === 'function') ? selfAtkBuffOf(uid) : null;
          if (sb) se.push([i, sb.turns]);   // 自己エンハンス [枠, 残りターン]
        }
      }
      s.push(o);
    }
    const ls = [0, 5].map(idx => {
      const uid = partyUids.length > idx ? partyUids[idx] : null;
      const e = uid !== null && box.find(b => b.uid === uid), m = e && MONSTER_DATA[e.monsterId];
      return (m && m.leaderSkill && m.leaderSkill.desc) || '（なし）';
    });
    return { sty: (typeof activeStyle === 'function' ? activeStyle() : 0), ac: (typeof atelierCount === 'number' ? atelierCount : 3), s, rw: myRewardEffects(), hp: Math.round(playerCurrentHP), mx: Math.round(playerMaxHP), sp: partySp, cap: getSpCap(), mem: partyMemory, bd, as, se, ls, seal: isSkillSealed() ? 1 : 0 };
  };
  // 自分のリーダー／フレンドの「報酬系」スキル（経験値・エナ倍率、タマゴ／チップドロップ率UP）を相手にも知らせる
  //   → マルチでは、2人分（リーダー2＋フレンド2）の効果が両方の報酬にかかる
  const REWARD_TYPES = ['expMult', 'coinMult', 'eggDropUp', 'chipDropUp'];
  function myRewardEffects() {
    const out = [];
    [0, 5].forEach(idx => {
      const uid = partyUids.length > idx ? partyUids[idx] : null;
      const e = uid !== null && uid !== undefined && box.find(b => b.uid === uid), m = e && MONSTER_DATA[e.monsterId];
      const effs = lsEffs(m);
      if (Array.isArray(effs)) for (const x of effs) if (x && REWARD_TYPES.includes(x.type) && isFinite(Number(x.value))) out.push([x.type, Number(x.value)]);
    });
    return out;
  }
  // 相手のリーダー／フレンドの報酬系スキル（type一致の値だけ）。マルチ(オンライン)中以外は空
  MS.remoteRewardValues = function (type) {
    if (!on() || !MS.rp || !MS.rp.rw) return [];
    return asArr(MS.rp.rw).map(asArr).filter(a => a[0] === type).map(a => Number(a[1])).filter(v => isFinite(v));
  };
  MS.publishParty = function () {
    if (!on() || !window.MultiOnline) return;
    try { MultiOnline.sendParty(MS.myParty()); } catch (e) {}
  };
  MS.onParty = function (v) {
    if (!v) return;
    v.s = asArr(v.s).map(x => (x ? asArr(x) : 0));
    v.bd = asArr(v.bd).map(asArr);
    v.as = asArr(v.as).map(asArr);
    v.se = asArr(v.se).map(asArr);
    v.ls = asArr(v.ls);
    MS.rp = v;
    if (MS.remoteView) MS.paintRemote();
  };

  // ---- 相手パーティーの描画（本物の #party-grid / HPバー / SPゲージにそのまま描く＝見た目は自分のと同じ） ----
  function paintRemoteParty() {
    const p = MS.rp, grid = $id('party-grid');
    if (!p || !grid) return;
    grid.innerHTML = '';
    rdmg = [];
    const colors = { fire: '#ff5555', water: '#55aaff', wood: '#55ff55', light: '#ffdd44', dark: '#cc77ff', heal: '#ff88aa' };
    const bound = {};
    (p.bd || []).forEach(b => { bound[b[0]] = b[1]; });
    for (let i = 0; i < 6; i++) {
      const slot = document.createElement('div');
      slot.className = 'party-slot';
      const d = p.s && p.s[i];
      const mon = d && MONSTER_DATA[d[0]];
      if (mon) {
        const img = document.createElement('img');
        img.src = monsterImg(mon); img.alt = mon.name; img.draggable = false;
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:0';
        img.onerror = function () { this.style.display = 'none'; };
        slot.appendChild(img);
        slot._sk = { mon: mon, entry: null };   // 長押しでスキル説明（game.js の長押し処理がそのまま使う）
        const isBound = bound[i] > 0;
        if (p.sp >= (d[1] || 1) && !p.seal && !isBound) {   // バインド中はスキルが使えない（溜まっている印も出さない）
          const ready = document.createElement('div');
          ready.className = 'skill-ready';
          ready.innerHTML = '<i class="sr-frame"></i><i class="sr-shine"></i>';
          slot.appendChild(ready);
          img.classList.add('sk-lift'); ready.classList.add('sk-lift');
        }
        if (isBound) {
          slot.classList.add('bound');
          const ov = document.createElement('div'); ov.className = 'bind-overlay'; slot.appendChild(ov);
          const lb = document.createElement('div'); lb.className = 'bind-turn-label'; lb.textContent = 'バインド ' + bound[i] + 'T'; slot.appendChild(lb);
        }
        const shf = (p.as || []).find(x => x[0] === i && x[2] > 0);
        if (shf) {   // 相手の属性変化：画像の真ん中に「属性アイコン＋残りターン」
          const bdg = makeAttrShiftBadge(shf[1], shf[2]);
          slot.classList.add('attr-shifted'); slot.appendChild(bdg);
          if (img.classList.contains('sk-lift')) bdg.classList.add('sk-lift');
        }
        const sbf = (p.se || []).find(x => x[0] === i && x[1] > 0);
        if (sbf) {   // 相手の自己エンハンス：赤い矢印＋残りターン
          const sbb = makeSelfBuffBadge(sbf[1]);
          slot.classList.add('self-buffed'); slot.appendChild(sbb);
          if (img.classList.contains('sk-lift')) sbb.classList.add('sk-lift');
        }
        const dm = document.createElement('div');
        dm.className = 'monster-damage';
        dm.style.color = colors[(shf ? shf[1] : mon.attr)] || '#fff';
        slot.appendChild(dm);
        rdmg.push(dm);
      } else rdmg.push(null);
      grid.appendChild(slot);
    }
  }
  function paintRemoteHp() {
    const p = MS.rp;
    if (!p) return;
    const mx = Math.max(0, p.mx || 0), hp = Math.max(0, Math.min(mx, p.hp || 0));
    const pct = mx > 0 ? hp / mx * 100 : 0;
    const bar = $id('player-hp-bar'), ghost = $id('hp-ghost'), label = $id('hp-label'), wrap = $id('bars-wrap');
    if (bar) bar.style.width = pct + '%';
    if (ghost) ghost.style.width = pct + '%';
    if (label) label.textContent = hp.toLocaleString() + ' / ' + mx.toLocaleString();
    if (wrap) { wrap.classList.toggle('hp-low', pct <= 25); }
  }
  function paintRemoteSp() {
    const p = MS.rp, bar = $id('sp-common-bar'), cnt = $id('sp-common-count');
    if (!p || !bar) return;
    bar.innerHTML = '';
    const sp = p.sp || 0;
    const cap = Math.max(SP_CAP_BASE, Math.min(SP_CAP_MAX, p.cap || SP_CAP_BASE));
    bar.classList.toggle('sp-wide', cap > SP_CAP_BASE);
    for (let i = 0; i < cap; i++) {
      const seg = document.createElement('div');
      seg.className = 'sp-common-seg';
      if (i < sp) { seg.classList.add('filled'); if (sp >= cap) seg.classList.add('ready'); }
      bar.appendChild(seg);
    }
    if (cnt) cnt.textContent = sp + ' / ' + cap;
  }
  function paintRemoteLs() {
    const p = MS.rp;
    if (!p) return;
    [0, 1].forEach(i => { try { setLeaderSkillText(i, (p.ls && p.ls[i]) || '（なし）'); } catch (e) {} });
  }
  MS.paintRemoteParty = paintRemoteParty; MS.paintRemoteHp = paintRemoteHp; MS.paintRemoteSp = paintRemoteSp; MS.paintRemoteLs = paintRemoteLs;
  MS.paintRemote = function () { paintRemoteParty(); paintRemoteHp(); paintRemoteSp(); paintRemoteLs(); try { renderBuffIcons(); } catch (e) {} try { updateStyleHud(); } catch (e) {} };

  // ---- 自分⇄相手の切り替え：いまのパーティーが左へ消えて、右から次のパーティーが入ってくる ----
  const VIEW_IDS = ['party-grid', 'sp-common-wrap', 'hp-row'];
  async function doSetView(remote, animate) {
    if (MS.solo) remote = false;   // あいてが退出したあとは、もう相手のパーティーは見せない
    if (MS.remoteView === remote) { if (remote) MS.paintRemote(); return; }
    const g = $id('game'), pa = $id('party-area');
    const els = VIEW_IDS.map($id).filter(Boolean);
    const play = (keys, opts) => Promise.all(els.map(el => (el.animate ? el.animate(keys, opts).finished.catch(() => {}) : Promise.resolve())));
    if (animate) await play([{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(-70%)', opacity: 0 }], { duration: 200, easing: 'ease-in', fill: 'forwards' });
    if (MS.solo) remote = false;   // アニメーション中にあいてが退出した場合も、自分のパーティーへ
    MS.remoteView = remote;
    if (g) g.classList.toggle('mt-remote', remote);
    if (pa && window.MultiTurn) pa.setAttribute('data-who', MultiTurn.name(1 - (MultiTurn.localId === null ? 0 : MultiTurn.localId)) + ' のパーティー');
    if (remote) MS.paintRemote();
    else { try { renderParty(); updateLeaderSkill2(); } catch (e) {} try { updateStyleHud(); } catch (e) {} }
    if (animate) {
      els.forEach(el => { try { el.getAnimations().forEach(a => a.cancel()); } catch (e) {} });
      await play([{ transform: 'translateX(70%)', opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], { duration: 240, easing: 'ease-out' });
    }
  }
  // あいてが退出した：相手のターンを見ている最中でも、自分のパーティー表示へ戻してソロで続ける
  //   （相手の操作のミラー・届いていた再生・相手のパーティー表示（HP/SP/リーダースキル）をすべて片づける）
  MS.goSolo = function () {
    if (!on()) return Promise.resolve();
    MS.solo = true;
    fxChain = Promise.resolve();   // 相手から届いていた再生待ちの出来事は捨てる
    cancelLive();
    try { dropPendingLive(); stopRemoteDrag(); } catch (e) {}
    rlSync = null;
    viewChain = Promise.resolve();   // 途中で止まっている切り替えがあっても待たない
    const g = $id('game');
    // 表示の切り替え中に残った動き（左へ消える途中など）を止める
    VIEW_IDS.map($id).forEach(el => { if (el && el.getAnimations) { try { el.getAnimations().forEach(a => a.cancel()); } catch (e) {} } });
    return doSetView(false, false).catch(() => {}).then(() => {
      if (g) g.classList.remove('mt-remote');
      try { updatePlayerHP(); } catch (e) {}
      try { updateSpGaugeUI(); } catch (e) {}
      try { updateLeaderSkill2(); } catch (e) {}
      try { renderBuffIcons(); } catch (e) {}
      try { updateStyleHud(); } catch (e) {}
    });
  };
  // remote=true：相手のパーティーを見せる／false：自分のに戻す
  MS.setView = function (remote, animate) {
    if (!on()) return Promise.resolve();
    viewChain = viewChain.then(() => doSetView(!!remote, animate !== false)).catch(() => {});
    return viewChain;
  };

  // ---- 自分の操作中の出来事を、相手へ順番に流す（自分のターンのときだけ） ----
  MS.fx = function (t, d) {
    if (!on() || MS.remote || MS.spectating || MS.applying || !window.MultiOnline) return;
    if (MultiTurn.localId === null || !MultiTurn.isMyTurn()) return;
    try { MultiOnline.sendFx({ tk: MultiTurn.current + ':' + MultiTurn.round, t, d: d === undefined ? null : d }); } catch (e) {}
  };
  MS.fxGrid = function () { MS.fx('g', { g: gridStr(), lk: lockStr() }); };
  // 消した塊の「リーダースキル条件の演出」（lsShapeFx）を、相手の画面へ
  MS.fxShape = function (cells, hit) {
    if (!cells || !hit) return;
    MS.fx('lf', { k: cells.map(q => [q.r, q.c]), h: clone(hit) });
  };
  // ---- 敵のギミックを、相手（観戦側）の画面でも本人と同じ演出で見せる ----
  // 自己強化・暗闇・攻撃力ダウンなど：本人の画面で演出を始める瞬間に、スキルの中身を送る（受信側は sf）
  //   バインド（bd）・スキル使用不可／落ちコンなし（st）・ルーレット（rl）は別の知らせで届くので、ここには含めない
  const SELF_REPLAY = { combo_absorb: 1, status_shield: 1, dmg_reduce: 1, attr_guard: 1, attr_absorb: 1, super_gut: 1, attack_buff: 1, heal_self: 1, action_change: 1, blind: 1, atk_down: 1 };
  MS.fxSelf = function (enemy, sk) {
    if (!sk || !SELF_REPLAY[sk.type]) return;
    if (!on() || MS.remote || MS.spectating || MS.applying) return;
    const i = enemyList.indexOf(enemy);
    if (i < 0) return;
    try { if (sk.type === 'attr_guard') guardAttrOf(sk); else if (sk.type === 'attr_absorb') absorbAttrsOf(sk); } catch (e) {}   // ランダム属性は、ここで決めて同じものを送る
    let o = null;
    try { o = clone(sk); } catch (e) { return; }
    delete o._fxApplied; delete o._noApply;
    if (sk._noApply) o._noApply = true;   // 半分以下のキュアー：効果は別の知らせで届くので、受信側は演出だけ
    MS.fx('sf', { i, sk: o });
  };
  // 盤面の変化（ドロップ変換・暗闇の盤面…）：変わった瞬間の盤面・ロック・暗闇を送る（受信側は bg）
  MS.fxBoard = function (se) { MS.fx('bg', { g: gridStr(), lk: lockStr(), bl: blindCells.map(r => r.map(b => (b ? 1 : 0)).join('')).join('|'), se: se || 0 }); };
  // ルーレットが現れた：場所・残りターン・速さをそのまま送る（受信側は rl）
  MS.fxRoulette = function () { MS.fx('rl', { l: roulettes.map(o => ({ r: o.r, c: o.c, turns: o.turns, period: o.period, t: o.t })) }); };
  // 敵の状態（防御ダウン・行動遅延・攻撃アップ・各種軽減…）と、味方のバフ／敵からのデバフを、操作中の相手の画面へ流す
  //   （HPは at1 / en で別に流れる。ここは「状態」だけ。本物は、ターン終わりのスナップショットで必ず上書きされる）
  MS.fxStatus = function () {
    if (!on() || MS.remote || MS.spectating || MS.applying) return;
    const en = enemyList.map(e => { const o = {}; for (const k of ENEMY_KEYS) if (k !== 'hp' && k !== 'maxHp' && e[k] !== undefined) o[k] = clone(e[k]); return o; });
    // 操作している人のパーティーに起きた状態（バインド・スキル使用不可）も一緒に送る
    //   （以前はターン終わりまで届かず、相手の番を見ている間はバインドなどが見えなかった）
    let pt = null;
    try { pt = MS.myParty(); } catch (e) {}
    MS.fx('st', { en, bf: getBuffs(), bi: currentBattleIndex, pt });
  };


  // 相手がスキルを使ったとき：どのモンスターの何のスキルか、画面の上にしばらく表示する（約3.5秒。次のスキルが来たら置き換え）
  let skToastTimer = null;
  // 相手が実際に使ったスキル（変化スキルなら、いま使った番号のスキル）。変化スキルでなければ mon.skill そのまま
  function usedSkillOf(mon, d) {
    if (!mon || !mon.skill) return null;
    try { if (typeof skillAtStage === 'function') return skillAtStage(mon, Number(d && d.st) || 0) || mon.skill; } catch (e) {}
    return mon.skill;
  }
  function showRemoteSkillToast(d) {
    const dg = $id('dungeon');
    if (!dg) return;
    const mon = d.m != null ? MONSTER_DATA[d.m] : null;
    const cs = usedSkillOf(mon, d);   // 変化スキルは「全段階の一覧」ではなく、使ったスキルだけを出す（一覧だと画面を覆ってしまう）
    const staged = !!(mon && mon.skill && Array.isArray(mon.skill.stages) && mon.skill.stages.length);
    let el = $id('mt-skill-toast');
    if (!el) { el = document.createElement('div'); el.id = 'mt-skill-toast'; dg.appendChild(el); }
    const who = (window.MultiTurn ? MultiTurn.name(MultiTurn.current) : '相手');
    el.innerHTML = '';
    if (mon) {
      const img = document.createElement('img');
      img.src = monsterImg(mon); img.alt = ''; img.draggable = false;
      img.onerror = function () { this.style.display = 'none'; };
      el.appendChild(img);
    }
    const tx = document.createElement('div'); tx.className = 'mst-text';
    const h = document.createElement('div'); h.className = 'mst-who'; h.textContent = who + ' のスキル' + (mon ? '：' + mon.name : '') + (staged ? '（スキル' + ((Math.floor(Number(d.st)) || 0) % (mon.skill.stages.length + 1) + 1) + '）' : '');
    const n = document.createElement('div'); n.className = 'mst-name'; n.textContent = '✨ ' + ((cs && cs.name) || d.n || 'スキル発動！');
    tx.append(h, n);
    if (cs && cs.desc) {
      const ds = document.createElement('div'); ds.className = 'mst-desc';
      try { setSkillText(ds, cs.desc); } catch (e) { ds.textContent = cs.desc; }   // 説明文だけ（発動条件・他の段階は出さない）
      tx.appendChild(ds);
    }
    el.appendChild(tx);
    el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
    clearTimeout(skToastTimer);
    skToastTimer = setTimeout(() => el.classList.remove('on'), 3500);
  }

  MS.showRemoteSkillToast = showRemoteSkillToast;

  // ---- 相手の出来事を、届いた順に再生する ----
  let fxChain = Promise.resolve();
  MS.onFx = function (v) {
    if (!on() || !v) return;
    fxChain = fxChain.then(() => handleFx(v)).catch(e => console.error('[multi-share] fx', e));
  };
  // ターン終わりのスナップショットを反映する前に、流れてきた分を再生し終える（最大9秒）
  MS.drainFx = function () { return Promise.race([fxChain, new Promise(r => setTimeout(r, 9000))]); };
  function handleFx(v) {
    if (MS.applying) return;
    if (v.tk !== MultiTurn.current + ':' + MultiTurn.round) return;   // 前のターンの遅れて届いた分は捨てる
    if (MultiTurn.isMyTurn()) return;
    const fn = FX[v.t];
    return fn ? fn(v.d) : undefined;   // 階層移動など時間のかかるものは、終わるまで次を待つ
  }

  // ---- 相手のパーティーに起きた状態の変化（バインド・スキル使用不可）を、見ている側の画面へ反映する ----
  //   本人の画面の fxBind / fxSkillSeal（game.js）と同じ見た目：バインドはゆれ＋フラッシュ＋紫の暗幕、
  //   スキル使用不可は全員に「S❌」の札。新しくかかった分だけ演出を出し、すでにかかっている分は表示を更新するだけ
  function remoteStatusFx(newBind, sealNew) {
    const slots = document.querySelectorAll('#party-grid .party-slot');
    if (newBind.length || sealNew) { try { playSE('bind'); } catch (_) {} }
    newBind.forEach(i => { try { bindHitFx(slots[i]); } catch (_) {} });   // 弾の知らせ（bd）が届かなかったときの代わり：当たった演出だけ
    if (sealNew && typeof ICON_SKILL_SEAL !== 'undefined') {
      slots.forEach((slot, i) => {
        if (!slot || !slot.animate || !(MS.rp && MS.rp.s && MS.rp.s[i])) return;
        const f = document.createElement('div');
        f.style.cssText = 'position:absolute;left:50%;top:50%;width:70%;max-width:56px;aspect-ratio:1/1;z-index:31;pointer-events:none;filter:drop-shadow(0 2px 6px rgba(0,0,0,.8));transform:translate(-50%,-50%);background:url("' + ICON_SKILL_SEAL + '") center/contain no-repeat;';
        slot.appendChild(f);
        f.animate([
          { opacity: 0, transform: 'translate(-50%,-50%) scale(2.4)' },
          { opacity: 1, offset: .28, transform: 'translate(-50%,-50%) scale(1)' },
          { opacity: 1, offset: .75, transform: 'translate(-50%,-50%) scale(1)' },
          { opacity: 0, transform: 'translate(-50%,-50%) scale(.9)' }
        ], { duration: 800, easing: 'ease-out' }).onfinish = () => f.remove();
      });
    }
  }
  function applyRemoteStatus(pt) {
    if (!pt) return;
    const nbd = asArr(pt.bd).map(asArr);
    const nas = asArr(pt.as).map(asArr);
    const nse = asArr(pt.se).map(asArr);
    const nseal = pt.seal ? 1 : 0;
    const prev = MS.rp;
    const prevBd = {};
    if (prev) (prev.bd || []).forEach(b => { prevBd[b[0]] = b[1]; });
    const prevSeal = prev ? !!prev.seal : false;
    if (!prev) MS.onParty(Object.assign({}, pt));   // まだ相手のパーティー情報が届いていなかった：これを最初の情報にする
    else { prev.bd = nbd; prev.as = nas; prev.se = nse; prev.seal = nseal; if (pt.sty !== undefined) prev.sty = pt.sty; if (pt.ac !== undefined) prev.ac = pt.ac; if (MS.remoteView) MS.paintRemote(); }
    if (!MS.remoteView) return;
    const newBind = nbd.filter(b => b[1] > 0 && !(prevBd[b[0]] > 0)).map(b => b[0]);
    const sealNew = !!nseal && !prevSeal;
    if (newBind.length || sealNew) remoteStatusFx(newBind, sealNew);
  }

  function cellEl(r, c) { return orbEls[r] && orbEls[r][c]; }
  // 盤面を反映する。落ちコンは、操作した人の画面の drop()（game.js）と同じ動きにする：
  //   消えたあとの空きマスの分だけ、残ったドロップは「元の位置から」下へ詰まり、新しいドロップは上から降ってくる
  //   （以前は変わったマスをぜんぶ上から出し直していたので、瞬間移動に見えた）
  let vanishing = new Set();   // cb で消えはじめたマス（まだ grid には残っている分）："r,c"
  function applyGridAnimated(str, lk) {
    const rows = String(str || '').split('|').map(s => s.split(',').map(v => v || null));
    const lkRows = String(lk || '').split('|');
    const _gm = gridMetrics();
    const cellH = (_gm.ok ? _gm.h : $id('grid').getBoundingClientRect().height) / ROWS;
    let maxFall = 0;
    for (let c = 0; c < COLS; c++) {
      // 落ちる前の列（消えたマスは空き）
      const existing = [];
      for (let r = 0; r < ROWS; r++) {
        if (grid[r][c] !== null && !vanishing.has(r + ',' + c)) existing.push({ type: grid[r][c], origR: r, blind: !!(blindCells[r] && blindCells[r][c]) });
      }
      const fillCount = ROWS - existing.length;
      let nulls = 0;
      for (let r = 0; r < ROWS; r++) if (!(rows[r] && rows[r][c])) nulls++;
      const consistent = nulls === 0 || nulls === fillCount;   // 補充あり／補充なし（落ちコンなし）のどちらかに合うときだけ、詰め方を再現
      for (let destR = 0; destR < ROWS; destR++) {
        const t = (rows[destR] && rows[destR][c]) || null;
        const el = cellEl(destR, c);
        const old = grid[destR][c];
        grid[destR][c] = t;
        if (typeof lockCells !== 'undefined' && lockCells[destR]) { lockCells[destR][c] = !!(t && lkRows[destR] && lkRows[destR][c] === '1'); if (typeof setLockEl === 'function') setLockEl(destR, c); }   // ロックはドロップと一緒に落ちる
        let blind = false, startRows = 0;
        if (consistent && destR >= fillCount) { const ex = existing[destR - fillCount]; blind = ex.blind; startRows = destR - ex.origR; }
        else if (consistent) startRows = destR + 1;                         // 新しいドロップ：盤面の上から
        else startRows = (t !== old) ? 1.6 : 0;                             // ずれていたときの保険
        if (blindCells[destR]) { blindCells[destR][c] = blind; try { setBlindEl(destR, c); } catch (_) {} }
        if (!el) continue;
        if (!t) { el.style.transition = 'none'; el.style.transform = ''; el.className = 'orb vanish'; continue; }
        if (startRows <= 0) { el.style.transition = ''; el.style.transform = ''; el.className = 'orb ' + t; continue; }
        if (startRows > maxFall) maxFall = startRows;
        el.style.transition = 'none'; el.style.transform = 'translateY(-' + (cellH * startRows) + 'px)'; el.className = 'orb ' + t;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          el.style.transition = '';
          el.classList.add('drop-fast');
          el.style.setProperty('--fall-delay', (c * 0.008) + 's');
          el.style.transform = '';
        }));
      }
    }
    vanishing = new Set();
    setTimeout(() => { for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const e = cellEl(r, c); if (e) e.classList.remove('drop-fast'); } }, 140 + maxFall * 22 + COLS * 6 + 120);
  }
  // パーティのモンスターの上の数字：本人の画面と同じ書き方（主属性の数字＋その下に副属性の色の小さい数字）
  function paintDmg(el, main, sub, subAttr) {
    try { setMonsterDamageText(el, main, sub, subAttr || undefined); }
    catch (_) { el.textContent = main > 0 ? Number(main).toLocaleString() : ''; }
  }
  // [[r,c],…] → [{r,c},…]
  function cellsOf(k) { return asArr(k).map(a => { a = asArr(a); return { r: Number(a[0]), c: Number(a[1]) }; }); }
  // 回復の数字（HPバーの上の「+〇〇」）と回復音。毒を受けたあとの回復は、毒の「−」に足した合計を出す（本人の画面と同じ）
  function remoteHealFx(dl) {
    try { playSE('heal'); } catch (_) {}
    const el = $id('hp-delta');
    if (!el) return;
    if (MS.pnet !== null && MS.pnet !== undefined) {
      MS.pnet += dl;
      try { _showPoisonLabel(MS.pnet); } catch (_) {}
    } else {
      el.className = ''; void el.offsetWidth;
      el.textContent = '+' + Math.round(dl).toLocaleString();
      el.classList.add('heal-delta');
      el.style.display = 'block';
    }
    clearTimeout(el._timer);
    el._timer = setTimeout(() => { el.style.display = 'none'; }, 1700);
  }
  // pd / fd の中身。新しい形 { m:主属性[], s:副属性[], a:副属性の色[] } も、古い形（主属性の配列だけ）も受け付ける
  function dmgPack(d) {
    const isNew = d && !Array.isArray(d) && typeof d === 'object' && d.m !== undefined;
    const m = asArr(isNew ? d.m : d).map(v => Number(v) || 0);
    const s = isNew ? asArr(d.s).map(v => Number(v) || 0) : [];
    const a = isNew ? asArr(d.a) : [];
    return { m, s, a, n: Math.max(m.length, s.length) };
  }
  // 敵の「攻撃力ダウン」：本人の画面の fxAtkDown（game.js）と同じ見た目。見ている側は相手のパーティーを表示しているので、相手の編成で対象を決める
  async function fxAtkDownRemote(sk, apply) {
    apply();   // 効果音（down.mp3）は apply の中で鳴る
    const attr = sk.target === 'all' ? 'all' : (sk.attr || 'fire');
    const slots = document.querySelectorAll('#party-grid .party-slot');
    const p = MS.rp;
    asArr(p && p.s).forEach((ent, i) => {
      const id = Array.isArray(ent) ? ent[0] : null;
      const mon = id != null ? MONSTER_DATA[id] : null;
      if (!mon) return;
      const shf = asArr(p.as).map(asArr).find(x => x[0] === i && x[2] > 0);   // 属性変化中は、変わったあとの属性で判定
      const main = shf ? shf[1] : mon.attr;
      if (attr !== 'all' && main !== attr && (mon.sub || null) !== attr) return;
      const slot = slots[i];
      if (!slot || !slot.animate) return;
      const f = document.createElement('div');
      f.textContent = '▼';
      f.style.cssText = 'position:absolute;inset:0;z-index:30;pointer-events:none;display:flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:900;color:#9cc4ff;text-shadow:0 0 8px #1d4ed8;background:radial-gradient(circle,rgba(40,80,200,.55),rgba(10,20,60,.15) 70%);border-radius:4px;';
      slot.appendChild(f);
      f.animate([{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, offset: .3, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(10px)' }], { duration: 700, easing: 'ease-out' }).onfinish = () => f.remove();
    });
    await sleep(750);
  }
  // 敵のHPを、相手の画面と同じ値にする（減った分は着弾の演出つき。倒れたらドロップも）
  function hitEnemies(hps, cb, attr, slot, subs, quiet) {   // quiet＝ダメージ数字・揺れを出さない（にげる／消滅など）
    const subList = asArr(subs).filter(o => o && typeof o === 'object');
    const units = document.querySelectorAll('#enemy-area .enemy-unit');
    asArr(hps).forEach((hp, i) => {
      const e = enemyList[i];
      if (!e) return;
      const prev = e.hp;
      if (prev === hp) return;
      if (hp < prev && !quiet) {
        const unit = units[i];
        if (unit) {
          const r = unit.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
          if (attr) { try { playAttrHitSE(attr); spawnEnergyBurst(x, y, attr, 1); spawnAttrImpact(attr, x, y, false); } catch (_) {} }
          // 副属性：本人の画面と同じく、主属性の数字の下に副属性の色の小さい数字を出す（弱点の拡大も同じ）
          const info = subList.find(o => Number(o.i) === i);
          const subV = info ? Number(info.v) || 0 : 0;
          const subObj = subV > 0 && info.a ? { value: subV, attr: info.a, weak: !!info.w } : null;
          const mainV = subObj ? Math.max(0, (prev - hp) - subV) : (prev - hp);
          try { showDamageNumber(x, y - 10, mainV, attr || undefined, !!(info && info.mw), slot == null ? null : slot, subObj); } catch (_) {}
          if (unit.animate) unit.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(-5px,2px) scale(1.05)' }, { transform: 'translate(7px,-2px)' }, { transform: 'translate(0,0)' }], { duration: 230, easing: 'ease-out' });
        }
      }
      e.hp = hp;
      if (prev > 0 && hp <= 0) { e._killCombo = cb || 0; remoteDefeat(e); }
    });
    try { updateEnemyUI(); } catch (_) {}
  }
  const FX = {
    // コンボ：消える塊を光らせて消す＋コンボ表示
    cb(d) {
      const cells = asArr(d.k).map(a => ({ r: a[0], c: a[1] }));
      if (!d.add) {
        cells.forEach(({ r, c }) => { vanishing.add(r + ',' + c); try { revealBlind(r, c); } catch (_) {} try { setOrbLock(r, c, false); } catch (_) {} const el = cellEl(r, c); if (el) el.className = 'orb ' + d.c + ' glow'; });
        setTimeout(() => cells.forEach(({ r, c }) => { const el = cellEl(r, c); if (el && el.className.indexOf('glow') >= 0) el.className = 'orb ' + d.c + ' vanish'; }), 220);
        setTimeout(() => cells.forEach(({ r, c }) => { const el = cellEl(r, c); if (el && el.className.indexOf('vanish') >= 0) grid[r][c] = null; }), 360);
      }
      try { playComboSound(d.n); } catch (_) {}
      try { addComboChip(d.n, cells, d.b > 1 ? d.b : 1); } catch (_) {}   // リーダースキルの倍率（×1.5 など）も、相手の画面に出す
      if (d.lg !== undefined) { try { setLsGuardBadge(d.lg, d.lg > 0); } catch (_) {} }
    },
    // 状態異常・バフ／デバフ：操作している相手の画面と同じにする（HP以外）
    st(d) {
      if (!d || MS.applying) return;
      if (d.bi !== undefined && d.bi !== currentBattleIndex) return;   // 階層移動の途中の古い知らせは無視
      asArr(d.en).forEach((o, i) => {
        const e = enemyList[i];
        if (!e || !o) return;
        for (const k of ENEMY_KEYS) {
          if (k === 'hp' || k === 'maxHp') continue;
          if (o[k] !== undefined) e[k] = o[k];
          else if (k[0] === '_' || k === 'defDown') delete e[k];
        }
        e._due = false; e._acting = false;
      });
      const hadNoFall = !!(enemyNoFall && enemyNoFall.turns > 0);
      try { setBuffs(d.bf); } catch (_) {}
      try { applyRemoteStatus(d.pt); } catch (e) { console.error('[multi-share] status', e); }   // バインド・スキル使用不可（相手のパーティー側）
      try { updateEnemyUI(); } catch (_) {}
      try { updateEnemyTurnBadge(); } catch (_) {}
      try { renderBuffIcons(); } catch (_) {}
      // 敵から「落ちコンなし」をかけられた：本人の画面と同じマーク演出を、見ている側にも出す
      if (!hadNoFall && enemyNoFall && enemyNoFall.turns > 0 && MS.remoteView) {
        try { playSE('dna'); } catch (_) {}
        try { if (typeof fxNoFall === 'function') fxNoFall(null, null, () => {}); } catch (_) {}
      }
    },
    // 「残りドロップ○個以下」などの合計倍率（盤面の真ん中の ×○）
    rm(d) { try { showRemainingOrbsMult(d.m); } catch (_) {} },
    // リーダースキルのダメージ軽減（HPバー右端のマーク）
    lg(d) { try { setLsGuardBadge(d.r || 0, false); } catch (_) {} },
    // 消した塊がリーダースキルの条件を満たした時の演出（十字斬り・L字・四閃・魔法陣・属性ごとの解放…）。本人の画面と同じ lsShapeFx で再生
    lf(d) {
      if (!d || !d.h) return;
      const h = Object.assign({}, d.h);
      if (h.colors != null) h.colors = asArr(h.colors);
      if (h.leaders != null) h.leaders = asArr(h.leaders);
      try { lsShapeFx(cellsOf(d.k), h); } catch (_) {}
    },
    // リーダースキルのダメージ軽減が発動した場所の盾の演出（kei.mp3 つき）
    lgx(d) { try { lsGuardFx(d && d.k ? cellsOf(d.k) : null); } catch (_) {} },
    // 効果音だけ（回復スキルの音など）
    se(d) { try { if (d && d.n) playSE(d.n); } catch (_) {} },
    // 毒：消している最中の「これから受けるダメージ」の紫ゲージ ／ d あり＝毒ダメージが確定（音・数字）
    pz(d) {
      if (!d) return;
      const seg = $id('hp-poison');
      if (d.d !== undefined) {
        const dmg = Number(d.d) || 0;
        try { playSE('poison'); } catch (_) {}
        MS.pnet = -dmg;
        try { _showPoisonLabel(MS.pnet); } catch (_) {}
        if (seg) { seg.classList.remove('preview'); setTimeout(() => { seg.style.opacity = '0'; }, 500); }
        const pel = $id('hp-delta');
        if (pel) pel._timer = setTimeout(() => { pel.style.display = 'none'; }, 1700);
        return;
      }
      const p = MS.rp;
      if (!seg || !p) return;
      const n = Number(d.n) || 0, mx = Math.max(0, p.mx || 0), hp = Math.max(0, p.hp || 0);
      if (n < 3 || d.im || mx <= 0) { seg.style.opacity = '0'; return; }
      const dmg = Math.floor(mx * (n + 1) * 0.05), shown = Math.min(dmg, hp);
      seg.style.left = ((hp - shown) / mx * 100) + '%';
      seg.style.width = (shown / mx * 100) + '%';
      seg.classList.add('preview'); seg.style.opacity = '1';
      try { _showPoisonLabel(-dmg); } catch (_) {}
    },
    g(d) { if (typeof d === 'string') applyGridAnimated(d); else if (d) applyGridAnimated(d.g, d.lk); },
    // 各モンスターの攻撃力が積み上がる数字（主属性の数字の下に、副属性の小さい数字。本人の画面と同じ setMonsterDamageText）
    pd(a) {
      const p = dmgPack(a);
      for (let i = 0; i < p.n; i++) {
        const el = rdmg[i], main = p.m[i], sub = p.s[i];
        if (!el || !(main > 0 || sub > 0)) continue;
        paintDmg(el, main, sub, p.a[i]);
        el.classList.add('show'); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
      }
    },
    // 最終ダメージ（溜めて光る。副属性の数字も）
    fd(a) {
      const p = dmgPack(a);
      const slots = document.querySelectorAll('#party-grid .party-slot');
      for (let i = 0; i < p.n; i++) {
        const main = p.m[i], sub = p.s[i];
        if (!(main > 0 || sub > 0)) continue;
        if (slots[i]) slots[i].classList.add('charging');
        const el = rdmg[i];
        if (el) { paintDmg(el, main, sub, p.a[i]); el.classList.add('show'); el.classList.remove('pop', 'boosting'); void el.offsetWidth; el.classList.add('boosting'); }
      }
      setTimeout(() => { slots.forEach(s => s.classList.remove('charging')); rdmg.forEach(el => el && el.classList.remove('boosting')); }, 900);
    },
    // 攻撃開始：相手のモンスターから敵へ弾が飛ぶ
    at0(d) {
      const slot = document.querySelectorAll('#party-grid .party-slot')[d.s];
      const units = document.querySelectorAll('#enemy-area .enemy-unit');
      let ei = d.e;
      if (ei < 0 || !enemyList[ei] || enemyList[ei].hp <= 0) ei = enemyList.findIndex(e => e.hp > 0);
      const unit = units[ei];
      if (!slot || !unit) return;
      const sr = slot.getBoundingClientRect(), er = unit.getBoundingClientRect();
      const sx = sr.left + sr.width / 2, sy = sr.top + sr.height / 2;
      try { spawnCastRing(sx, sy, d.a, 1); } catch (_) {}
      if (slot.animate) slot.animate([{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-9px) scale(1.11)' }, { transform: 'translateY(0) scale(1)' }], { duration: 360, easing: 'ease-out' });
      try { flyAttrProjectile(sx, sy, er.left + er.width / 2, er.top + er.height / 2, d.a, ATK_FLY_MS); } catch (_) {}
    },
    // 着弾：敵のHPが減る
    at1(d) { hitEnemies(d.hp, d.cb, d.a, d.s, d.sb); },
    // スキルなどで敵のHPが変わった
    en(d) { hitEnemies(d.hp, 0, null, null, null, !!d.q); },
    // 敵の自己強化・暗闇・攻撃力ダウンなどの演出：本人の画面と同じ関数（game.js の ENEMY_SELF_FX）で再生する。終わるまで次の知らせを待つ（本人の画面も順番に進むので）
    //   効果そのものは、本人と同じ値をここでも付ける（ランダムは本人が決めた値を使う）。本物は状態の知らせ（st）とターン終わりで上書きされる
    sf(d) {
      if (!d || !d.sk || MS.applying) return;
      const e = enemyList[Number(d.i)];
      const sk = Object.assign({}, d.sk);
      const fn = (typeof ENEMY_SELF_FX !== 'undefined') ? ENEMY_SELF_FX[sk.type] : null;
      if (!e || !fn) return;
      const apply = () => {
        if (sk._noApply) return;
        try { buildEnemyActionFn([sk], e)(e); } catch (err) { console.error('[multi-share] sf apply', err); }
        try { updateEnemyUI(); } catch (_) {}
      };
      let run;
      try { run = (sk.type === 'atk_down' && MS.remoteView && MS.rp) ? fxAtkDownRemote(sk, apply) : fn(e, sk, apply); }
      catch (err) { console.error('[multi-share] sf', err); return; }
      return Promise.race([Promise.resolve(run).catch(err => console.error('[multi-share] sf', err)), new Promise(r => setTimeout(r, 4500))]);   // 演出が止まっても、ここで固まらない
    },
    // 盤面の変化（敵のドロップ変換・暗闇の盤面）：本人の画面と同じ瞬間に、同じ盤面にして効果音を鳴らす
    bg(d) {
      if (!d || MS.applying) return;
      if (typeof d.g === 'string') setGridFromStr(d.g, d.lk, true);
      if (d.bl !== undefined) { try { applyBlind(d.bl); } catch (_) {} }
      if (d.se) { try { playSE(d.se); } catch (_) {} }
    },
    // ルーレットが現れた（敵・味方どちらのスキルでも）：ポンッと現れる演出＋roo.mp3
    rl(d) {
      if (!d || MS.applying) return;
      try { playSE('roo'); } catch (_) {}
      restoreRoulettes(asArr(d.l).filter(o => o).map(o => ({ r: Number(o.r), c: Number(o.c), turns: Number(o.turns) || 1, period: Number(o.period) || 2000, t: Number(o.t) || 0 })), true);
    },
    // ルーレットの残りターンが減る／消える
    rt() { try { tickRouletteTurns(); } catch (_) {} },
    // 味方スキルのドロップ生成・変換：本人の画面と同じ演出（js/orb-spawn-fx.js）で入れ替える。終わるまで次の知らせ（盤面 g）を待つ
    of(d) {
      if (!d || MS.applying) return;
      if (d.se) { try { playSE(d.se); } catch (_) {} }
      const items = [];
      asArr(d.i).forEach(a => {
        a = asArr(a);
        const r = Number(a[0]), c = Number(a[1]), to = a[2], el = cellEl(r, c);
        if (el && to) items.push({ r, c, el, from: grid[r] ? grid[r][c] : null, to });
      });
      if (!items.length) return;
      const swap = it => {
        const { r, c, el } = it;
        if (!el || !(orbEls[r] && orbEls[r][c] === el)) return;
        grid[r][c] = it.to;
        if (blindCells[r]) blindCells[r][c] = false;   // 暗闇は入れ替わる瞬間に解ける（本人の画面と同じ）
        el.className = 'orb ' + it.to; el.style.transform = '';
        try { setBlindEl(r, c); } catch (_) {}
      };
      const wrap = $id('grid-wrap');
      let run = null;
      try { if (window.OrbSpawnFx && wrap) run = OrbSpawnFx.play(items, { rows: ROWS, cols: COLS, wrap, swap }); else items.forEach(swap); }
      catch (err) { items.forEach(swap); }
      return Promise.race([Promise.resolve(run).catch(() => {}), new Promise(r => setTimeout(r, 4000))]);
    },
    // ドロップのロック／ロック解除：本人の画面と同じ lockFx / unlockFx（鍵の演出＋効果音）
    lk(d) { try { lockFx(asArr(d && d.t).map(asArr)); } catch (_) {} },
    ul(d) { try { unlockFx(asArr(d && d.t).map(asArr)); } catch (_) {} },
    // スキル「敵全体が○属性に変化」／ターン切れで元に戻る：本人の画面と同じ演出
    ec(d) { if (window.EnemyAttrChange) return EnemyAttrChange.remote(d); },
    // 敵の属性チェンジ（HPが半分以下など）：本人の画面と同じ演出
    ac(d) {
      const e = d ? enemyList[Number(d.i)] : null;
      if (!e || !d.to) return;
      const shown = e._shownAttr || e.mainAttr;
      if (shown === d.to) return;
      let run;
      try { run = fxEnemyAttrChange(e, Number(d.i), d.to); } catch (err) { return; }
      return Promise.race([Promise.resolve(run).catch(() => {}), new Promise(r => setTimeout(r, 3000))]);
    },
    // 敵の行動：スキルウインドウ／カットイン・ため・弾・着弾（フラッシュ・揺れ）を、自分の画面と同じ演出で再生する
    //   （攻撃の効果そのものは適用しない：ダメージ数字は eh、HPは hp / ターン終わりの本物で）
    ea(d) {
      const e = enemyList[d.i];
      if (!e) return;
      const synth = d.r ? { skills: [{ type: 'damage_ratio' }] } : { skills: d.h > 0 ? [{ type: 'damage', repeat: d.h }] : [] };
      window._mtReplayN = (window._mtReplayN || 0) + 1;
      window._mtReplayNoWin = !d.w;
      let p;
      try { p = showEnemyAttackEffect(e, String(d.n || ''), synth, !!d.p, !!d.w); } catch (_) { p = null; }
      window._mtReplayNoWin = false;
      const done = () => { window._mtReplayN = Math.max(0, (window._mtReplayN || 1) - 1); };
      if (p && p.then) p.then(done, done); else done();
    },
    // 敵から受けた1ヒット分の数字（相手のパーティー側）＋HPバーを少しずつ減らす
    eh(d) {
      const bars = $id('bars-wrap');
      if (bars) {
        const r = bars.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
        const pop = document.createElement('div');
        const hi = d.hi || 0;
        pop.style.cssText = d.au
          ? 'position:fixed;left:' + x + 'px;top:' + (y - 36) + 'px;transform:translate(-50%,-50%);font-size:1.7rem;font-weight:900;color:#fff;text-shadow:0 0 8px #f55,0 0 18px #f55,0 2px 0 rgba(0,0,0,.85);pointer-events:none;z-index:240;white-space:nowrap;animation:enemyDmgPop 1.3s ease-out forwards;'
          : 'position:fixed;left:' + (x + (hi % 2 === 0 ? -20 : 20)) + 'px;top:' + (y - 40 - (hi % 6) * 28) + 'px;transform:translate(-50%,-50%);font-size:1.05rem;font-weight:900;color:#ff4444;text-shadow:0 0 8px rgba(0,0,0,.9),0 1px 0 rgba(0,0,0,.8);pointer-events:none;z-index:200;white-space:nowrap;animation:enemyDmgPop 1.0s ease-out forwards;';
        pop.textContent = '-' + Number(d.d || 0).toLocaleString();
        document.body.appendChild(pop);
        setTimeout(() => pop.remove(), d.au ? 1400 : 1100);
      }
      if (MS.rp) { MS.rp.hp = Math.max(0, (MS.rp.hp || 0) - (d.d || 0)); paintRemoteHp(); }   // 本当のHPは、直後の hp で合わせる
    },
    // 次の階層へ：バナー・敵の登場を、相手の画面でも同時に（終わるまで次の流れを待つ）
    nf(d) {
      return locked(async () => {
        if (!(d.bi > currentBattleIndex)) return;
        MS.applying = true;
        try { await advanceTo({ bi: d.bi, k: asArr(d.k) }); } finally { MS.applying = false; }
      });
    },
    // バインド：敵から紫のバインド弾（尾つき）が飛んでいき、当たった枠にバインドがかかる（本人の画面と同じ演出）
    //   当たった瞬間に、その枠のバインド表示（暗幕・「バインド ○T」）を出す。終わるまで次の流れを待つ
    bd(d) {
      if (!d || !MS.remoteView || !MS.rp) return;   // 相手のパーティーを見ていないときは、ターン終わり／状態の知らせで反映される
      const targets = asArr(d.t).map(a => ({ i: Number(a[0]), turns: Number(a[1]) || 1 })).filter(t => t.i >= 0 && t.i < 6);
      if (!targets.length) return;
      const units = document.querySelectorAll('#enemy-area .enemy-unit');
      const wrap = units[d.e] && units[d.e].querySelector('.enemy-img-wrap');
      const er = wrap ? wrap.getBoundingClientRect() : { left: window.innerWidth / 2 - 20, top: 90, width: 40, height: 40 };
      const sx = er.left + er.width / 2, sy = er.top + er.height / 2;
      let sePlayed = false;
      const impact = t => {
        if (!MS.rp) return;
        const bd = MS.rp.bd = MS.rp.bd || [];
        const ex = bd.find(b => b[0] === t.i);
        if (ex) ex[1] += t.turns; else bd.push([t.i, t.turns]);
        if (!sePlayed) { sePlayed = true; try { playSE('bind'); } catch (_) {} }
        if (!MS.remoteView) return;
        MS.paintRemote();
        try { bindHitFx(document.querySelectorAll('#party-grid .party-slot')[t.i]); } catch (_) {}
      };
      try { return bindFlightFx(sx, sy, targets, impact); } catch (e) { targets.forEach(impact); }
    },
    // 次の階層の敵の状態（先制攻撃の結果など）・盤面・バフを、相手の画面へそろえる
    ss(snap) { return MS.apply(snap); },
    // 相手のHP
    hp(d) {
      if (!MS.rp) return;
      const prev = MS.rp.hp;
      MS.rp.hp = d.hp; MS.rp.mx = d.mx;
      paintRemoteHp();
      const tr = $id('hp-track');
      if (d.hp < prev && tr && tr.animate) tr.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(2) saturate(1.6)' }, { filter: 'brightness(1)' }], { duration: 300 });
      if (d.dl > 0) remoteHealFx(Number(d.dl));   // 回復ドロップなどで回復した：「+〇〇」の数字と回復音（本人の画面と同じ）
    },
    // 相手のSP
    sp(d) { if (!MS.rp) return; MS.rp.sp = d.sp; MS.rp.mem = d.mem; paintRemoteSp(); },
    // 相手のアトリエスタイル：カウントの更新／発動（見ている間は、カウントと「何が発動したか」を本人と同じように出す）
    sty(d) {
      if (!MS.rp || !d) return;
      MS.rp.sty = 5; MS.rp.ac = d.ac;
      try { updateStyleHud(true); } catch (_) {}
      if (d.text) { try { showStylePop(String(d.text)); } catch (_) {} }
    },
    // スキル発動
    // 相手のスキル発動：スキル音＋上のトースト。カットイン付きのスキルなら、相手と同じカットイン（画像 mp{ID}.png・ボイス {ID}.mp3）も出す
    //   ※ 終わるまで待つので、カットインの間は次の演出（盤面・敵HPの変化）が後ろに回る＝相手の画面と同じ順番になる
    async sk(d) {
      try { playSkillSound(); showRemoteSkillToast(d || {}); } catch (_) {}
      const mon = d && d.m != null ? MONSTER_DATA[d.m] : null;
      const cs = usedSkillOf(mon, d);   // 変化スキルは、使ったスキル番号の名前・音声・カットイン設定で出す（本人の画面と同じ）
      if (mon && cs && window.EnemyCutIn && window.EnemyCutIn.showSkill) {
        try { await window.EnemyCutIn.showSkill(cs === mon.skill ? mon : Object.assign({}, mon, { skill: cs })); } catch (_) {}
      }
    },
  };

  window.MultiShare = MS;
})();
