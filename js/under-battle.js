/* ============================================================
 * under-battle.js  ―  「アンダーテール風」ハート回避パート（ミックスバトル）
 *
 *  ・ダンジョン "under-boss" の敵の行動（パズルで攻撃 → 敵のターン）になると、
 *    ドロップ盤面（#grid）が黒い回避画面に切り替わり、ハートを動かして攻撃を避ける。
 *  ・1ターンに1つの攻撃パターン（1→7→1…の順番）。終わると盤面に戻って自分の番。
 *  ・受けるダメージは「最大HPの10%」（game.js の underBattleHit で処理）。
 *
 *  操作：スマホ＝画面のどこかをドラッグ（指の動いた分だけハートが動く）
 *        PC　＝矢印キー / WASD ／ マウスのドラッグ
 *
 *  攻撃パターン（攻略メモ）
 *   1 左右どちらかに移動する（手には当たり判定なし）
 *   2 手が箱のふちをなぞって炎を縦か横に（箱の一辺いっぱい）並べ、その列がハートの方向へ傾いて向かってくる。炎の抜けた隙間を通り抜ける（手には当たり判定なし）
 *   3 炎の鎖（DNAのような二重らせん・4本）の上を弾が上から下へ流れる（2波）。隙間に素早く移動する
 *   4 中央付近で炎を避けつつ、「！」範囲とは逆の範囲に回避する
 *   5 円の切れ目に素早く移動する
 *   6 目が先に光った色（青/橙）から順に。青＝動かない／橙＝動く
 *   7 隙間を狙って移動する
 *
 *  公開：window.UnderBattle = { isActive(key, enemy), run(enemy, api), reset(), config }
 *    api.hit() … 被弾したときに game.js 側で呼ばれる（ダメージ処理）。{ dmg, dead } を返す
 * ============================================================ */
(function () {
  'use strict';

  // ───────── 設定（ここを変えると調整できます） ─────────
  const CONFIG = {
    order: 'sequence',     // 'sequence' = 1→7を順番に繰り返す ／ 'random' = ランダム
    invincible: 1.0,       // 被弾後の無敵時間（秒）
    heartSpeed: 190,       // キー操作のハートの速さ（論理px/秒）
    dragGain: 1.2,         // ドラッグ操作の感度
    only: 0                // 0 以外にすると、そのパターン番号だけを出す（テスト用：1〜7）
  };

  // ───────── 座標系（論理座標 600×500。実際の盤面の大きさに合わせて拡縮） ─────────
  const W = 600, H = 500;
  const BOX = { x: 160, y: 185, w: 280, h: 225 };          // 白い枠（ハートが動ける範囲）
  const CX = BOX.x + BOX.w / 2, CY = BOX.y + BOX.h / 2;
  const HEART_HIT = 4;                                      // ハートの当たり判定の半径
  const HEART_SIZE = 7;                                     // ハートの描画サイズ
  const BR = 5;                                             // 弾（炎）の半径
  const T_OPEN = 0.45;                                      // 枠が開く演出の時間
  const TAU = Math.PI * 2;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const easeOut = k => 1 - Math.pow(1 - k, 3);

  let running = false;
  let seqIdx = 0;
  let hintShown = false;

  // ───────── パターン共通：手（当たり判定なしの演出） ─────────
  function hand(t0, t1, x0, y0, x1, y1, rot, flip) { return { t0, t1, x0, y0, x1, y1, rot, flip }; }
  function drawHand(g, d, pt) {
    const p = (pt - d.t0) / (d.t1 - d.t0);
    if (p < 0 || p > 1) return;
    const a = Math.min(1, p * 5, (1 - p) * 5) * 0.92;
    const x = lerp(d.x0, d.x1, p), y = lerp(d.y0, d.y1, p);
    g.save();
    g.translate(x, y); g.rotate(d.rot); if (d.flip) g.scale(-1, 1);
    g.globalAlpha = a; g.fillStyle = '#fff';
    g.beginPath(); g.ellipse(0, 0, 34, 22, 0, 0, TAU); g.fill();                  // てのひら
    for (let i = 0; i < 4; i++) {                                                  // ゆび
      g.save(); g.rotate(-0.55 + i * 0.36);
      g.beginPath(); g.ellipse(36, 0, 26, 8, 0, 0, TAU); g.fill();
      g.restore();
    }
    g.beginPath(); g.ellipse(-8, 22, 20, 9, 0.7, 0, TAU); g.fill();               // おやゆび
    g.restore();
  }

  const RING_SPEED = 170;   // 輪が縮む速さ（大きいほど難しい）

  // ───────── パターン2「手が炎の列を出す」の設定（本家の画像に合わせてあります） ─────────
  //   ・手が箱のふち（上／下／左／右のどれか）をなぞるように動き、通ったところに炎（ビーズ）が1個ずつ並んでいく。
  //     下・上の手 … 横に並ぶ／ 左・右の手 … 縦に並ぶ
  //   ・列は箱の一辺いっぱい（縦なら炎9個ぶん＝箱の高さ、横なら11個ぶん＝箱の幅）。端へ回り込んでは避けられない。
  //   ・並び終わると、列は「ハートのいる方向」へ向かって進む。進む向きはハートへ傾き、列もそれに合わせて斜めに傾く。
  //   ・列には炎が抜けている隙間があり、そこを通り抜けて避ける。隙間の位置はハートの近く（ばらつきあり）。
  const FL = {
    VOLLEYS: 4,       // 列を出す回数
    START: 0.3,       // 1回目の時刻（秒）
    GAP: 1.2,         // 次の列までの間隔（秒）… 短くすると列が重なって難しくなる
    DOUBLE_LAST: false,// true にすると、最後の回だけ横と縦の2列を同時に出す（難しくなる）
    R: 12,            // 炎の大きさ（半径px）。直径24 ≒ 箱の高さ225の約1/9
    HIT: 7,           // 炎の当たり判定の半径（見た目より少し小さめ）
    SP: 25,           // 炎の間隔（px）… ほぼ隣と触れる間隔。縦9個・横11個で箱の一辺がちょうど埋まる
    GAP_BEADS: 2,     // 隙間の大きさ（炎が何個ぶん抜けているか）… 増やすと避けやすい
    GAP_AIM: 40,      // 隙間の位置のばらつき（ハートの位置から ±px）。0 ならハートの真正面に隙間が来る
    TILT: 0.42,       // ハートの方向へ傾く最大の角度（ラジアン。0.42 ≒ 24°）。0 にすると傾かない
    TILT_T: 0.9,      // 傾ききるまでの時間（秒）
    BUILD: 0.6,       // 手が列を並べる時間（秒）
    WAIT: 0.12,       // 並び終わってから動き出すまで（秒）
    V: 170,           // 列が進む速さ（px/秒）… 遅くしたいときはここを下げる
    ACC: 0.4,         // 動き出してから最高速になるまで（秒）
    PAD: 42,          // 手が列の前後ではみ出して動く距離（px）
    OUT: 14,          // 列が出る位置（箱のふちからの外側への距離）
    HAND_OUT: 40      // 手が箱のふちからどれだけ外にいるか
  };
  const rot2 = (x, y, th) => [x * Math.cos(th) - y * Math.sin(th), x * Math.sin(th) + y * Math.cos(th)];
  // 炎の列をひとつ作る。edge: 'B'=下の手（横の列が上へ）'T'=上の手（下へ）'L'=左の手（縦の列が右へ）'R'=右の手（左へ）
  function spawnFireLine(S, edge, t0) {
    const row = (edge === 'B' || edge === 'T');
    const dim = row ? BOX.w : BOX.h;                                   // 列の長さ＝箱の一辺
    const lo = row ? BOX.x : BOX.y, mid = lo + dim / 2;
    const n = Math.round((dim - 2 * FL.R) / FL.SP) + 1;                // 縦9個・横11個
    const span = (n - 1) * FL.SP;
    const n0 = edge === 'B' ? [0, -1] : edge === 'T' ? [0, 1] : edge === 'L' ? [1, 0] : [-1, 0];   // 箱の内側へ向かう向き
    const a0 = row ? [1, 0] : [0, 1];                                  // 列に沿った向き
    const p0 = edge === 'B' ? BOX.y + BOX.h + FL.OUT : edge === 'T' ? BOX.y - FL.OUT :
               edge === 'L' ? BOX.x - FL.OUT : BOX.x + BOX.w + FL.OUT;  // 列が出る位置（箱のふちのすぐ外）
    const C0 = row ? [mid, p0] : [p0, mid];                            // 列の中心の出発点

    // 隙間：ハートの近くに作る
    const aim = row ? S.heart.x : S.heart.y;
    const gc = clamp(aim + rnd(-FL.GAP_AIM, FL.GAP_AIM), lo + 40, lo + dim - 40);
    let ig = Math.round((gc - (mid - span / 2)) / FL.SP - (FL.GAP_BEADS - 1) / 2);
    ig = clamp(ig, 1, n - 1 - FL.GAP_BEADS);                           // 両端の炎は残す

    // 進む向き：出発点からハートへ向かう（n0 からの角度を、傾きの上限までに制限）
    const angH = Math.atan2(S.heart.y - C0[1], S.heart.x - C0[0]), ang0 = Math.atan2(n0[1], n0[0]);
    let dl = angH - ang0; while (dl > Math.PI) dl -= TAU; while (dl < -Math.PI) dl += TAU;
    const delta = clamp(dl, -FL.TILT, FL.TILT);
    const nf = rot2(n0[0], n0[1], delta);                              // 実際に進む向き

    const sg = Math.random() < 0.5 ? 1 : -1;                           // 手が動く向き
    const total = dim + 2 * FL.PAD;
    const a0p = mid - sg * (dim / 2 + FL.PAD), a1p = mid + sg * (dim / 2 + FL.PAD);   // 手が動く範囲（箱のふちに沿って）
    const th0 = t0, th1 = t0 + FL.BUILD, ho = FL.HAND_OUT;
    // 手（当たり判定なし）：箱のふちの外側を、列を並べながら動く
    if (row) S.decor.push(hand(th0, th1, a0p, p0 - n0[1] * ho, a1p, p0 - n0[1] * ho, 0, sg < 0));
    else     S.decor.push(hand(th0, th1, p0 - n0[0] * ho, a0p, p0 - n0[0] * ho, a1p, sg > 0 ? Math.PI / 2 : -Math.PI / 2, false));

    const L = { row, tL: th1 + FL.WAIT, beads: [], delta,
      // 時刻 pt での、列に沿った位置 u の炎の座標（動き出すまでは箱のふちに平らに並んでいる）
      at(u, pt) {
        const tau = pt - L.tL;
        let d = 0, k = 0;
        if (tau > 0) {
          d = tau < FL.ACC ? 0.5 * (FL.V / FL.ACC) * tau * tau : 0.5 * FL.V * FL.ACC + FL.V * (tau - FL.ACC);
          const q = clamp(tau / FL.TILT_T, 0, 1); k = q * q * (3 - 2 * q);   // ゆっくり傾き始める
        }
        const ax = rot2(a0[0], a0[1], delta * k);
        return [C0[0] + ax[0] * u + nf[0] * d, C0[1] + ax[1] * u + nf[1] * d, d];
      } };
    for (let j = 0; j < n; j++) {
      if (j >= ig && j < ig + FL.GAP_BEADS) continue;                  // 隙間
      const u = -span / 2 + j * FL.SP;                                 // 列の中心からの位置
      const b = S.add(-100, -100, 0, 0, FL.R);
      b.custom = true; b.ring = true; b.sc = 1; b.a = 1; b.hidden = true; b.deco = true;   // 並び終わるまでは当たり判定なし
      b.u = u; b.hitR = FL.HIT;
      b.tShow = th0 + (Math.abs((mid + u) - a0p) / total) * (th1 - th0);                     // 手が通った瞬間に現れる
      L.beads.push(b);
    }
    S.lines.push(L);
  }

  // ───────── パターン3「炎の鎖」の設定（本家の動画をコマ送りで計測して合わせてあります） ─────────
  //   本家の動き（71コマを重ねて確認）：
  //   ・鎖は4本。箱の幅を3等分した位置（左端・1/3・2/3・右端）に等間隔で並ぶ。4本とも同じ大きさ。
  //   ・1本の鎖＝2本の鎖が交差するDNAのようならせん。らせんの形は画面に固定されていて、
  //     弾（ビーズ）が上から下へ、そのらせんの上を等速で流れていく（弾が左右に振れながら交差して降りてくる）。
  //   ・出はじめ・終わりの演出はなし。画面の上から出て、下へ抜けるだけ。
  //   ・弾の速さは箱の高さの約1.07倍/秒。2波来る（先頭どうしの間隔 約1.95秒）。
  //   ・1波目だけ、右側の2本が約0.3秒おくれて来る。
  const CH = {
    V: 240,          // 弾が落ちる速さ（論理px/秒）… 遅くしたいときはここを下げる
    LEN: 320,        // 1本の鎖の長さ（px）… 箱の高さの約1.4倍
    T2: 1.95,        // 2波目が出る時刻（秒）
    LAG: 0.3,        // 1波目：右側の2本のおくれ（秒）
    AMP: 43,         // らせんの幅（片側）。隣の鎖とふくらみがぴったり触れる大きさ
    LAMBDA: 340,     // らせん1周期の長さ（px）。交差は 170px ごと
    SP: 8,           // ビーズ（炎の玉）の間隔
    COLS: [169.5, 256.5, 343.5, 430.5],   // 鎖の中心x（箱の左端・1/3・2/3・右端あたり）
    // 各波・各鎖の「交差する高さ」y（本家の動画から測定）。らせんの位相を決める
    PH: [[233, 252, 328, 357], [221, 221, 275, 211]],
    START_Y: -8,     // 弾が出る高さ（画面の上の外）
    KILL_Y: 510      // 画面の下の外まで落ちたら消す
  };
  // 鎖のビーズ（白いリング＋中の点）
  function drawRingBead(g, x, y, r, a) {
    g.save(); g.globalAlpha = a == null ? 1 : a;
    g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.arc(x, y, r * 1.45, 0, TAU); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.fillStyle = '#000'; g.beginPath(); g.arc(x, y, r * 0.52, 0, TAU); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r * 0.2, 0, TAU); g.fill();
    g.restore();
  }

  // ───────── 7つの攻撃パターン ─────────
  //  init(S) … 開始時 ／ update(S, dt, pt) … 毎フレーム（pt = パターン開始からの秒）
  //  draw(S, g, pt) … 弾より下に描く演出 ／ dur … 攻撃を出し続ける時間
  const PATTERNS = [

    // 1：炎の鎖が上下から迫って、真ん中の片側に集まる → 集まらない側（左右どちらか）へ移動。手は当たり判定なし
    {
      id: 1, dur: 3.6,
      init(S) {
        const N = 11;
        S.cc = Math.random() < 0.5 ? BOX.x + BOX.w * 0.27 : BOX.x + BOX.w * 0.73;   // 鎖が集まる位置（左寄り or 右寄り）
        S.chain = [];
        for (let row = 0; row < 2; row++) {
          for (let i = 0; i < N; i++) {
            const b = S.add(-100, -100, 0, 0, BR);
            b.custom = true; b.row = row; b.i = i; b.u = i / (N - 1);
            S.chain.push(b);
          }
        }
        S.exploded = false;
        S.decor.push(hand(0.0, 1.5, BOX.x - 80, BOX.y - 10, BOX.x + 130, BOX.y + 80, 0.5, false));
        S.decor.push(hand(0.0, 1.5, BOX.x + BOX.w + 90, BOX.y + BOX.h + 20, BOX.x + BOX.w - 90, BOX.y + BOX.h - 60, -0.5, true));
      },
      update(S, dt, pt) {
        if (S.exploded) return;
        const slide = easeOut(clamp(pt / 0.8, 0, 1));                  // 左から鎖が入ってくる
        const k = clamp((pt - 1.2) / 1.3, 0, 1), e = k * k * (3 - 2 * k);   // 上下から迫って、片側に集まる
        for (const b of S.chain) {
          if (b.dead) continue;
          const x0 = BOX.x + 6 + b.u * (BOX.w - 12);
          const yEdge = b.row === 0 ? BOX.y + 18 : BOX.y + BOX.h - 18;
          const wob = Math.sin(pt * 5 + b.i * 0.8) * 7 * (1 - e * 0.6);
          const x = lerp(x0, S.cc + (b.u - 0.5) * 34, e * 0.92) - (1 - slide) * 360;
          const y = lerp(yEdge, CY + (b.row === 0 ? -5 : 5), e) + wob;
          S.place(b, x, y, dt);
        }
        if (pt >= 2.55) {                                               // 集まった鎖が、上下に弾けて飛び散る
          S.exploded = true;
          for (const b of S.chain) {
            b.custom = false;
            const a = (b.row === 0 ? -Math.PI / 2 : Math.PI / 2) + rnd(-0.75, 0.75), sp = rnd(120, 190);
            b.vx = Math.cos(a) * sp + (b.u - 0.5) * 80; b.vy = Math.sin(a) * sp;
          }
        }
      }
    },

    // 2：手が箱のふちをなぞって炎を縦か横にずらっと並べ（箱の一辺いっぱい）、その列がハートの方向へ向かってくる → 隙間を通り抜ける
    //    ・列は「手の出た側 → 反対側」へ進み、進む向きと列の傾きはハートの方向へ傾く
    //    ・手は当たり判定なし。列は動き出してから当たり判定が付く
    {
      id: 2, dur: 4.2,
      init(S) {
        S.lines = []; S.vol = 0; S.nextVol = FL.START; S.lastEdge = '';
        S.holdUntil = 0.01;   // 最後の列が箱を抜けきるまで update を止めない
      },
      update(S, dt, pt) {
        // 列を出す
        while (S.vol < FL.VOLLEYS && pt >= S.nextVol) {
          const t0 = S.nextVol; S.nextVol += FL.GAP;
          const edges = ['B', 'T', 'L', 'R'].filter(e => e !== S.lastEdge);
          const e1 = edges[Math.floor(Math.random() * edges.length)];
          S.lastEdge = e1;
          spawnFireLine(S, e1, t0);
          S.vol++;
          if (FL.DOUBLE_LAST && S.vol === FL.VOLLEYS) {             // 最後だけ、横と縦の2列
            const horiz = (e1 === 'B' || e1 === 'T');
            const pool = horiz ? ['L', 'R'] : ['B', 'T'];
            spawnFireLine(S, pool[Math.floor(Math.random() * 2)], t0 + 0.35);
          }
        }
        // 列を動かす
        for (const L of S.lines) {
          const launched = pt >= L.tL;
          for (const b of L.beads) {
            if (b.dead) continue;
            const q = L.at(b.u, pt);
            // 動き出したあと、箱から十分離れたら消す
            if (q[2] > 60 && (q[0] < BOX.x - 45 || q[0] > BOX.x + BOX.w + 45 || q[1] < BOX.y - 45 || q[1] > BOX.y + BOX.h + 45)) { b.dead = true; continue; }
            b.hidden = pt < b.tShow;
            b.deco = !launched;                                     // 動き出してから当たり判定が付く
            S.place(b, q[0], q[1], dt);
          }
        }
      }
    },

    // 3：炎の鎖（DNAのような二重らせん）が上から下へ流れる（2波） → 隙間に素早く移動
    //    ・鎖は4本、全部同じ大きさ。らせんの形は固定で、弾がその上を等速で流れる（左右に振れて交差する）
    //    ・出はじめ・終わりの演出なし。画面の上から出て、下へ抜けるだけ
    {
      id: 3, dur: 5.0,
      init(S) {
        S.beads3 = [];
        let lastEnd = 0;
        const n = Math.round(CH.LEN / CH.SP);
        for (let w = 0; w < 2; w++) {
          const base = w === 0 ? 0 : CH.T2;
          for (let k = 0; k < 4; k++) {
            const t0 = base + (w === 0 && k >= 2 ? CH.LAG : 0);
            for (let i = 0; i < n; i++) {
              for (const sg of [1, -1]) {                         // 2本の鎖（交差する）
                const b = S.add(-100, -100, 0, 0, 4.6);
                b.custom = true; b.ring = true; b.sc = 1; b.a = 1; b.hidden = true;
                b.X = CH.COLS[k]; b.sg = sg; b.yc = CH.PH[w][k];
                b.te = t0 + i * CH.SP / CH.V;                     // この弾が出る時刻
                S.beads3.push(b);
              }
            }
            lastEnd = Math.max(lastEnd, t0 + (n * CH.SP + CH.KILL_Y - CH.START_Y) / CH.V);
          }
        }
        S.holdUntil = lastEnd + 0.1;                              // 最後の弾が落ちきるまで待つ
      },
      update(S, dt, pt) {
        for (const b of S.beads3) {
          if (b.dead) continue;
          const y = CH.START_Y + CH.V * (pt - b.te);              // 弾は等速で真下へ
          if (y > CH.KILL_Y) { b.dead = true; continue; }
          b.hidden = pt < b.te;
          // 横の位置は「高さ」だけで決まる → らせんの形は画面に固定され、弾がその上を流れる
          S.place(b, b.X + b.sg * CH.AMP * Math.sin(TAU * (y - b.yc) / CH.LAMBDA), y, dt);
        }
      }
    },

    // 4：「！」のついた側に攻撃が来る → 逆側へ。中央では炎が降ってくる
    {
      id: 4, dur: 4.6,
      init(S) {
        S.acc = 0;
        const s0 = Math.random() < 0.5 ? -1 : 1;
        S.strikes = [
          { t: 0.5, side: s0 },
          { t: 2.1, side: Math.random() < 0.5 ? -1 : 1 },
          { t: 3.7, side: Math.random() < 0.5 ? -1 : 1 }
        ];
      },
      update(S, dt, pt) {
        if (pt > 0.2 && pt < 4.5) {
          S.acc += dt;
          while (S.acc >= 0.16) {
            S.acc -= 0.16;
            S.add(CX + rnd(-55, 55), BOX.y - 25, rnd(-18, 18), rnd(110, 150), BR);
          }
        }
        for (const st of S.strikes) {
          const k = pt - st.t;
          st.state = k < 0 ? 'wait' : k < 1.0 ? 'warn' : k < 1.35 ? 'hit' : k < 1.7 ? 'fade' : 'done';
          st.k = k;
          if (st.state === 'hit' && k > 1.03) {
            const inSide = st.side < 0 ? (S.heart.x - 3 < CX) : (S.heart.x + 3 > CX);
            if (inSide) S.hurt();
          }
        }
        S.holdUntil = 5.5;   // 最後の攻撃が終わるまで待つ
      },
      draw(S, g, pt) {
        g.save();
        g.beginPath(); g.rect(S.box.x, S.box.y, S.box.w, S.box.h); g.clip();
        for (const st of S.strikes) {
          if (st.state === 'wait' || st.state === 'done') continue;
          const x0 = st.side < 0 ? BOX.x : CX, w = BOX.w / 2;
          if (st.state === 'warn') {
            const blink = 0.5 + 0.5 * Math.sin(st.k * 22);
            g.fillStyle = 'rgba(255,40,40,' + (0.14 + 0.14 * blink) + ')';
            g.fillRect(x0, BOX.y, w, BOX.h);
            g.fillStyle = blink > 0.5 ? '#ffd400' : '#ff3030';
            g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
            g.fillText('!', x0 + w / 2, CY);
          } else {
            const a = st.state === 'hit' ? 0.95 : Math.max(0, 1 - (st.k - 1.35) / 0.35) * 0.9;
            g.fillStyle = 'rgba(255,255,255,' + a + ')';
            g.fillRect(x0, BOX.y, w, BOX.h);
            g.fillStyle = 'rgba(255,60,60,' + a * 0.5 + ')';
            g.fillRect(x0 + 6, BOX.y, w - 12, BOX.h);
          }
        }
        g.restore();
        // 中央の仕切り線
        g.strokeStyle = 'rgba(255,60,60,.85)'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(CX, S.box.y); g.lineTo(CX, S.box.y + S.box.h); g.stroke();
      }
    },

    // 5：速く縮んでくる炎の輪（周ごとに切れ目の位置が大きく変わり、切れ目も回る） → 切れ目へ素早く移動
    {
      id: 5, dur: 4.9,
      init(S) {
        S.rings = [];
        S.holdUntil = 0.01;   // 最後の輪が真ん中に集まりきるまで update を止めない（これがないと dur+0.5秒で輪が固まって、しばらく止まってしまう）
        let gap = rnd(0, TAU);
        [0.3, 1.8, 3.3, 4.8].forEach((t, i) => {
          if (i > 0) gap += (Math.random() < 0.5 ? -1 : 1) * rnd(1.6, 2.7);   // 前の周から切れ目を大きく離す
          const g0 = gap;                                                      // ★この周の切れ目を、周ごとに別々に覚える
          const om = (Math.random() < 0.5 ? -1 : 1) * rnd(0.4, 0.8);
          S.after(t, () => {
            const ring = { R: 290, gap: g0, om, half: 0.43, list: [] };
            const N = 54, span = TAU - 2 * ring.half;
            for (let j = 0; j < N; j++) {
              const b = S.add(CX, CY, 0, 0, BR);
              b.custom = true; b.rel = ring.half + (j / (N - 1)) * span;
              ring.list.push(b);
            }
            S.rings.push(ring);
          });
        });
      },
      update(S, dt, pt) {
        for (const r of S.rings) {
          r.R -= RING_SPEED * dt; r.gap += r.om * dt;
          for (const b of r.list) {
            if (r.R < 3) { b.dead = true; continue; }
            const a = r.gap + b.rel;
            S.place(b, CX + r.R * Math.cos(a), CY + r.R * Math.sin(a), dt);
          }
        }
        S.rings = S.rings.filter(r => r.R >= 3);
      }
    },

    // 6：目が先に光った色から。青＝動かない／橙＝動く
    {
      id: 6, dur: 5.6,
      init(S) {
        const A = Math.random() < 0.5 ? 'b' : 'o', B = A === 'b' ? 'o' : 'b';
        S.first = A; S.seq = [A, B, A, B];
        S.phases = S.seq.map((c, i) => {
          const tw = 1.0 + i * 1.15;
          return { c, tw, ta: tw + 0.55, te: tw + 1.15 };
        });
        S.holdUntil = 5.6;
      },
      update(S, dt, pt) {
        for (const ph of S.phases) {
          if (pt >= ph.ta + 0.12 && pt <= ph.te) {
            const mv = S.moving();
            if ((ph.c === 'b' && mv) || (ph.c === 'o' && !mv)) S.hurt();
          }
        }
      },
      draw(S, g, pt) {
        const col = c => c === 'b' ? '#2f8cff' : '#ff9a1f';
        // 目の光（最初に光った色が、先に来る色）
        let ec = S.first, ea = 0;
        if (pt < 1.0) ea = 0.5 + 0.5 * Math.sin(pt * 18);
        else {
          ea = 0.18;
          for (const ph of S.phases) if (pt >= ph.tw && pt <= ph.te) { ec = ph.c; ea = 0.85; }
        }
        g.save();
        g.fillStyle = col(ec); g.globalAlpha = Math.max(0, ea);
        for (const dx of [-26, 26]) {
          g.save(); g.translate(CX + dx, 104); g.rotate(dx < 0 ? 0.22 : -0.22);
          g.shadowColor = col(ec); g.shadowBlur = 16;
          g.beginPath(); g.ellipse(0, 0, 15, 6, 0, 0, TAU); g.fill();
          g.restore();
        }
        g.restore();
        // 警告（枠が点滅）／発動（枠の中が色で満たされる）
        for (const ph of S.phases) {
          if (pt >= ph.tw && pt < ph.ta) {
            if (Math.floor((pt - ph.tw) * 12) % 2 === 0) {
              g.strokeStyle = col(ph.c); g.lineWidth = 5;
              g.strokeRect(S.box.x + 1, S.box.y + 1, S.box.w - 2, S.box.h - 2);
            }
          } else if (pt >= ph.ta && pt <= ph.te) {
            g.save();
            g.beginPath(); g.rect(S.box.x, S.box.y, S.box.w, S.box.h); g.clip();
            g.fillStyle = col(ph.c); g.globalAlpha = 0.28; g.fillRect(S.box.x, S.box.y, S.box.w, S.box.h);
            g.globalAlpha = 0.55; g.strokeStyle = col(ph.c); g.lineWidth = 6;
            const off = ((pt - ph.ta) * 260) % 40;
            for (let x = S.box.x - 240 + off; x < S.box.x + S.box.w + 20; x += 40) {
              g.beginPath(); g.moveTo(x, S.box.y + S.box.h); g.lineTo(x + 240, S.box.y); g.stroke();
            }
            g.restore();
          }
        }
        // 凡例
        g.font = 'bold 15px sans-serif'; g.textBaseline = 'middle';
        g.textAlign = 'left'; g.fillStyle = col('b'); g.fillText('■ 青：うごくな', BOX.x, BOX.y + BOX.h + 28);
        g.textAlign = 'right'; g.fillStyle = col('o'); g.fillText('橙：うごけ ■', BOX.x + BOX.w, BOX.y + BOX.h + 28);
      }
    },

    // 7：上の発射点が左から右へ動きながら、炎を扇状にまき散らす → 隙間を狙って移動
    {
      id: 7, dur: 3.7,
      init(S) { S.nextBurst = 0.25; S.bn = 0; },
      update(S, dt, pt) {
        const T_END = 3.6;
        while (pt >= S.nextBurst && S.nextBurst < T_END) {
          const tb = S.nextBurst; S.nextBurst += 0.17;
          const ex = lerp(-30, W + 30, clamp((tb - 0.25) / (T_END - 0.25), 0, 1)), ey = -16;   // 発射点：左→右へ動く
          const n = 17, a0 = 0.06 * Math.PI, a1 = 0.94 * Math.PI, step = (a1 - a0) / (n - 1);
          const off = (S.bn++ % 2) ? step / 2 : 0;
          for (let i = 0; i < n; i++) {
            const a = a0 + i * step + off + rnd(-0.03, 0.03), sp = 130 + rnd(-12, 40);   // 速さをばらつかせて散らす
            S.add(ex, ey, Math.cos(a) * sp, Math.sin(a) * sp, BR);
          }
        }
      }
    }
  ];

  // その弾が、これから箱の中に入ってくる（または箱の中にいる）か
  function willReachBox(b) {
    const x0 = BOX.x - 14, x1 = BOX.x + BOX.w + 14, y0 = BOX.y - 14, y1 = BOX.y + BOX.h + 14;
    for (let t = 0; t <= 4; t += 0.1) {
      const x = b.x + b.vx * t, y = b.y + b.vy * t;
      if (x > x0 && x < x1 && y > y0 && y < y1) return true;
    }
    return false;
  }

  // ───────── 効果音（ゲーム本体の playSE を使う） ─────────
  function se(name) { try { if (typeof playSE === 'function') playSE(name); } catch (e) {} }

  // ───────── ハートの形 ─────────
  function heartPath(g, x, y, s) {
    g.beginPath();
    g.moveTo(x, y + s * 0.95);
    g.bezierCurveTo(x - s * 1.7, y - s * 0.1, x - s * 0.95, y - s * 1.3, x, y - s * 0.38);
    g.bezierCurveTo(x + s * 0.95, y - s * 1.3, x + s * 1.7, y - s * 0.1, x, y + s * 0.95);
    g.closePath();
  }

  function isActive(key, enemy) {
    if (running) return false;
    if (enemy && enemy._chest) return false;
    if (enemy && enemy.underBattle === true) return true;
    return typeof key === 'string' && /(^|-)under-boss$/.test(key);
  }
  function reset() { seqIdx = 0; }

  function pickPattern() {
    if (CONFIG.only >= 1 && CONFIG.only <= PATTERNS.length) return PATTERNS[CONFIG.only - 1];
    if (CONFIG.order === 'random') return PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
    const p = PATTERNS[seqIdx % PATTERNS.length];
    seqIdx++;
    return p;
  }

  // ───────── 回避パートの実行 ─────────
  function run(enemy, api) {
    return new Promise((resolve) => {
      const wrap = document.getElementById('grid-wrap');
      if (!wrap) { resolve({ ran: false }); return; }
      const grid = document.getElementById('grid');
      running = true;

      const root = document.createElement('div');
      root.id = 'under-arena';
      root.style.cssText = 'position:absolute;left:0;top:0;right:0;bottom:0;z-index:60;background:#000;' +
        'touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden;opacity:0;transition:opacity .18s;';
      const cv = document.createElement('canvas');
      cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;';
      root.appendChild(cv);
      wrap.appendChild(root);
      if (grid) grid.style.visibility = 'hidden';
      requestAnimationFrame(() => { root.style.opacity = '1'; });

      const g = cv.getContext('2d');
      let cssW = 0, cssH = 0, dpr = 1, sc = 1, ox = 0, oy = 0;
      function layout() {
        cssW = Math.max(120, wrap.clientWidth); cssH = Math.max(100, wrap.clientHeight);
        dpr = Math.min(2, window.devicePixelRatio || 1);
        cv.width = Math.round(cssW * dpr); cv.height = Math.round(cssH * dpr);
        sc = Math.min(cssW / W, cssH / H); ox = (cssW - W * sc) / 2; oy = (cssH - H * sc) / 2;
      }
      layout();
      const ro = window.ResizeObserver ? new ResizeObserver(layout) : null;
      if (ro) ro.observe(wrap);

      const pat = pickPattern();
      const S = {
        t: 0, bullets: [], decor: [], timers: [], pops: [], rings: [],
        heart: { x: CX, y: BOX.y + BOX.h * 0.7 },
        box: { x: 10, y: 10, w: W - 20, h: H - 20 },
        lastMoveT: -9, hurtT: -99, shake: 0, flash: 0, dead: false, ended: false,
        endAt: 0, holdUntil: 0, keyDir: false,
        place(b, x, y, dt) { if (b.placed && dt > 0) { b.vx = (x - b.x) / dt; b.vy = (y - b.y) / dt; } b.placed = true; b.x = x; b.y = y; },
        add(x, y, vx, vy, r) { const b = { x, y, vx, vy, r: r || BR, age: 0, dead: false }; S.bullets.push(b); return b; },
        after(sec, fn) { S.timers.push({ at: S.t - T_OPEN + sec, fn }); },
        moving() { return S.keyDir || (S.t - S.lastMoveT) < 0.09; },
        hurt() {
          if (S.dead || (S.t - S.hurtT) < CONFIG.invincible) return;
          S.hurtT = S.t; S.shake = 0.28; S.flash = 0.3;
          let r = { dmg: 0, dead: false };
          try { r = api.hit() || r; } catch (e) { console.error(e); }
          S.pops.push({ x: S.heart.x, y: S.heart.y - 16, txt: '-' + Math.round(r.dmg).toLocaleString(), t: 0 });
          if (r.dead) { S.dead = true; S.endAt = S.t + 0.35; }
        }
      };
      pat.init(S);
      UB.cur = S;   // デバッグ用：いまの状態（テストから見られる）

      // ── 入力 ──
      const keys = {};
      const KEYMAP = { arrowleft: 'l', a: 'l', arrowright: 'r', d: 'r', arrowup: 'u', w: 'u', arrowdown: 'd', s: 'd' };
      const onKeyDown = e => { const k = KEYMAP[(e.key || '').toLowerCase()]; if (k) { keys[k] = true; e.preventDefault(); } };
      const onKeyUp = e => { const k = KEYMAP[(e.key || '').toLowerCase()]; if (k) { keys[k] = false; e.preventDefault(); } };
      window.addEventListener('keydown', onKeyDown, true);
      window.addEventListener('keyup', onKeyUp, true);

      const HS = HEART_SIZE * 0.6;
      function moveHeart(dx, dy) {
        S.heart.x = clamp(S.heart.x + dx, BOX.x + HS + 2, BOX.x + BOX.w - HS - 2);
        S.heart.y = clamp(S.heart.y + dy, BOX.y + HS + 2, BOX.y + BOX.h - HS - 2);
      }
      let pid = null, lpx = 0, lpy = 0;
      root.addEventListener('pointerdown', e => {
        pid = e.pointerId; lpx = e.clientX; lpy = e.clientY;
        try { root.setPointerCapture(pid); } catch (_) {}
        e.preventDefault();
      });
      root.addEventListener('pointermove', e => {
        if (e.pointerId !== pid) return;
        const dx = (e.clientX - lpx) / sc * CONFIG.dragGain, dy = (e.clientY - lpy) / sc * CONFIG.dragGain;
        lpx = e.clientX; lpy = e.clientY;
        if (Math.abs(dx) + Math.abs(dy) > 0.15) S.lastMoveT = S.t;
        if (S.t > T_OPEN * 0.6) moveHeart(dx, dy);
        e.preventDefault();
      });
      const pend = e => { if (e.pointerId === pid) pid = null; };
      root.addEventListener('pointerup', pend); root.addEventListener('pointercancel', pend);
      ['touchstart', 'touchmove'].forEach(ev => root.addEventListener(ev, e => e.preventDefault(), { passive: false }));

      // ── 1フレーム分の更新 ──
      function step(dt) {
        S.t += dt;
        const pt = S.t - T_OPEN;
        // 枠が開く演出
        const k = easeOut(clamp(S.t / T_OPEN, 0, 1));
        S.box.x = lerp(10, BOX.x, k); S.box.y = lerp(10, BOX.y, k);
        S.box.w = lerp(W - 20, BOX.w, k); S.box.h = lerp(H - 20, BOX.h, k);
        // キー移動
        const dx = (keys.r ? 1 : 0) - (keys.l ? 1 : 0), dy = (keys.d ? 1 : 0) - (keys.u ? 1 : 0);
        S.keyDir = !!(dx || dy);
        if (S.keyDir && pt > -0.1) {
          const n = Math.hypot(dx, dy);
          moveHeart(dx / n * CONFIG.heartSpeed * dt, dy / n * CONFIG.heartSpeed * dt);
        }
        if (S.shake > 0) S.shake -= dt;
        if (S.flash > 0) S.flash -= dt;

        if (pt >= 0 && !S.dead) {
          for (let i = S.timers.length - 1; i >= 0; i--) {
            if (pt >= S.timers[i].at) { const f = S.timers[i].fn; S.timers.splice(i, 1); f(); }
          }
          if (pt < pat.dur + 0.5 || S.holdUntil) pat.update(S, dt, pt);
        }
        // 弾の移動
        for (const b of S.bullets) {
          if (b.dead) continue;
          if (!b.custom) { b.x += b.vx * dt; b.y += b.vy * dt; }
          b.age += dt;
          if (!b.custom && (b.x < -40 || b.x > W + 40 || b.y < -40 || b.y > H + 40)) b.dead = true;
        }
        // 当たり判定
        if (pt >= 0 && !S.dead) {
          const hx = S.heart.x, hy = S.heart.y;
          for (const b of S.bullets) {
            if (b.dead || b.deco) continue;            // 飾りの鎖（箱の外）は当たり判定なし
            const ddx = b.x - hx, ddy = b.y - hy, rr = (b.hitR != null ? b.hitR : b.r * 0.8) + HEART_HIT;
            if (ddx * ddx + ddy * ddy < rr * rr) { S.hurt(); break; }
          }
        }
        S.bullets = S.bullets.filter(b => !b.dead);
        for (const p of S.pops) p.t += dt;
        S.pops = S.pops.filter(p => p.t < 0.9);

        // 終了判定：攻撃を出し終わって、箱の中に弾がなくなったら
        if (!S.endAt && pt >= Math.max(pat.dur, S.holdUntil || 0) && S.timers.length === 0) {
          const inBox = S.bullets.some(b => b.custom || willReachBox(b));
          if (!inBox || pt > pat.dur + 4.5) S.endAt = S.t + 0.25;
        }
        if (S.endAt && S.t >= S.endAt) finish();
      }

      // ── 描画 ──
      function draw() {
        const pt = S.t - T_OPEN;
        g.setTransform(1, 0, 0, 1, 0, 0);
        g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height);
        let shx = 0, shy = 0;
        if (S.shake > 0) { shx = rnd(-4, 4); shy = rnd(-4, 4); }
        g.setTransform(dpr * sc, 0, 0, dpr * sc, dpr * (ox + shx * sc), dpr * (oy + shy * sc));

        // 枠
        g.fillStyle = '#000'; g.fillRect(S.box.x, S.box.y, S.box.w, S.box.h);
        if (pat.draw && pt >= 0) pat.draw(S, g, pt);
        g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(S.box.x, S.box.y, S.box.w, S.box.h);

        // 手（当たり判定なし）
        for (const d of S.decor) drawHand(g, d, pt);

        // 弾
        for (const b of S.bullets) {
          if (b.ring) {
            if (!b.hidden) drawRingBead(g, b.x, b.y, b.r * (b.sc == null ? 1 : b.sc), b.a);
            continue;
          }   // 鎖のビーズ
          g.fillStyle = 'rgba(255,255,255,.22)';
          g.beginPath(); g.arc(b.x, b.y, b.r * 1.5, 0, TAU); g.fill();
          g.fillStyle = '#fff';
          const spd = Math.hypot(b.vx, b.vy);
          if (!b.custom && spd > 20) {                                            // 進む向きの反対に、炎のしっぽ
            const ux = -b.vx / spd, uy = -b.vy / spd, nx = -uy, ny = ux;
            g.beginPath(); g.moveTo(b.x + nx * b.r * 0.9, b.y + ny * b.r * 0.9);
            g.lineTo(b.x + ux * b.r * 2.6, b.y + uy * b.r * 2.6); g.lineTo(b.x - nx * b.r * 0.9, b.y - ny * b.r * 0.9);
            g.closePath(); g.fill();
          }
          g.beginPath(); g.arc(b.x, b.y, b.r, 0, TAU); g.fill();
          g.fillStyle = '#c9c9c9';
          g.beginPath(); g.arc(b.x, b.y + b.r * 0.25, b.r * 0.45, 0, TAU); g.fill();
        }

        // ハート（被弾後は点滅）
        if (S.t > T_OPEN * 0.5) {
          const inv = (S.t - S.hurtT) < CONFIG.invincible;
          if (!inv || Math.floor(S.t * 14) % 2 === 0) {
            heartPath(g, S.heart.x, S.heart.y, HEART_SIZE);
            g.fillStyle = (S.flash > 0.15) ? '#fff' : '#ff1f2e'; g.fill();
          }
        }

        // ダメージ表示
        g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        for (const p of S.pops) {
          g.globalAlpha = 1 - p.t / 0.9;
          g.fillStyle = '#ff4040'; g.strokeStyle = '#000'; g.lineWidth = 4;
          g.strokeText(p.txt, p.x, p.y - p.t * 28); g.fillText(p.txt, p.x, p.y - p.t * 28);
        }
        g.globalAlpha = 1;

        // 初回だけ操作ヒント
        if (!hintShown && pt > 0 && pt < 2.2) {
          g.font = 'bold 17px sans-serif'; g.fillStyle = 'rgba(255,255,255,.9)'; g.textAlign = 'center';
          g.fillText('ドラッグでハートを動かして避けろ！（PC：矢印キー/WASD）', W / 2, BOX.y + BOX.h + 32);
        }

        // 被弾フラッシュ
        if (S.flash > 0) {
          g.setTransform(dpr, 0, 0, dpr, 0, 0);
          g.fillStyle = 'rgba(255,0,0,' + (S.flash / 0.3 * 0.28) + ')'; g.fillRect(0, 0, cssW, cssH);
        }
      }

      // ── ループ ──
      let last = performance.now(), raf = 0;
      function frame(now) {
        if (S.ended) return;
        const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
        try { let rem = dt; while (rem > 1e-6 && !S.ended) { const d = Math.min(rem, 1 / 60); step(d); rem -= d; } draw(); }
        catch (e) { console.error('[UnderBattle]', e); finish(); return; }
        if (!S.ended) raf = requestAnimationFrame(frame);
      }

      function finish() {
        if (S.ended) return;
        S.ended = true; hintShown = true;
        cancelAnimationFrame(raf);
        window.removeEventListener('keydown', onKeyDown, true);
        window.removeEventListener('keyup', onKeyUp, true);
        if (ro) ro.disconnect();
        root.style.opacity = '0';
        setTimeout(() => {
          try { root.remove(); } catch (e) {}
          if (grid) grid.style.visibility = '';
          running = false;
          resolve({ ran: true, dead: S.dead });
        }, 190);
      }

      raf = requestAnimationFrame(frame);
    });
  }

  const UB = { isActive, run, reset, config: CONFIG, patterns: PATTERNS, cur: null };
  window.UnderBattle = UB;
})();
