// ============================================================
// 省電力ヘルパー（見た目・動きは変えない）
//   ずっと動いている「見張り（setInterval）」が、ホーム画面や裏画面でも何度も端末を起こしていたので、
//   ・バトル画面が出ていないときは、見張りの間隔をあける
//   ・画面が裏に回っている間は止めて、戻ってきたらすぐ1回見る
//   ・バトル画面が出た瞬間は、待たずにすぐ見る（なので表示のタイミングは今までと同じ）
//   ようにします。バトル中の間隔は今までと同じです。
//
//   PowerSave.every(fn, activeMs, idleMs, isActive)
//     isActive() が true の間は activeMs ごと、false の間は idleMs ごとに fn を呼ぶ
//   PowerSave.gameShown()  … バトル画面(#game)が出ているか
//   ※ このファイルを index.html から外すと、各ファイルは今までの setInterval に戻ります。
// ============================================================
(function () {
  'use strict';
  const gameShown = () => {
    const g = document.getElementById('game');
    return !!(g && g.style.display && g.style.display !== 'none');
  };
  const watchers = new Set();
  let mo = null, prev = false;

  function ensureObserver() {
    if (mo || typeof MutationObserver !== 'function') return;
    const g = document.getElementById('game');
    if (!g) return;
    prev = gameShown();
    mo = new MutationObserver(() => {
      const now = gameShown();
      if (now === prev) return;
      prev = now;
      watchers.forEach(w => w.kick());   // バトル画面が出た／消えた瞬間に、すぐ見直す
    });
    mo.observe(g, { attributes: true, attributeFilter: ['style'] });
  }

  function every(fn, activeMs, idleMs, isActive) {
    let t = 0;
    const next = () => { let a = true; try { a = isActive(); } catch (e) {} return a ? activeMs : idleMs; };
    const run = () => {
      t = 0;
      try { fn(); } catch (e) {}
      if (document.hidden) return;           // 裏に回っている間は止める（戻ったら kick で再開）
      t = setTimeout(run, next());
    };
    const w = { kick() { if (t) clearTimeout(t); run(); } };
    document.addEventListener('visibilitychange', () => { if (!document.hidden) w.kick(); });
    watchers.add(w);
    ensureObserver();
    t = setTimeout(run, next());
    return w;
  }

  window.PowerSave = { every, gameShown };
})();
