// ============================================================
// ★ ラスボス演出：「暗転 → 雲の中に入る → 雲がゆっくり晴れて、ラスボスの背景があらわれる」 ★
//
//   BOSS 表記（菱形バナー）が出たあと、道中の背景から ラスボス専用の背景 に切り替える演出です。
//   雲が晴れていく途中でボスBGMが流れはじめ、晴れきったらボスが登場します。
//
//   ◆ 使いたいダンジョンを増やすとき
//       BOSS_CLOUD_STAGES に  'ダンジョンキー': '背景画像'  を1行足すだけ。
//       例）'14-boss': 'dungeon14.png'
//
//       ラスボス用の特別版は、文字列の代わりに { } で書きます（15-boss を参照）
//         bg       … 背景画像
//         banner   … 'last' にすると BOSS バナーが「紫の波動 ＋ LAST BOSS」表記になる
//         transition … 'cave' にすると、雲の代わりに「ハナダの洞窟」の切り替え演出になる（省略すると雲）
//         via        … 洞窟の演出で最初に映す絵（奥の光るトンネルへ近づいていく）。例）'dungeon15.png'
//         entrance … 'mewtwo' にすると、背景が出たあとミュウツーが念力で現れる登場演出になる
//                    ミュウツーが完全に出てきたところで効果音 mewtwo.mp3 が鳴る（game.js の BATTLE_SE）
//
//   ◆ サンダー／フリーザー／ファイヤーの登場演出（背景は変えない）は BOSS_INTRO_STAGES（下のほう）
//
//   ◆ 速さ・長さの調整は下の BOSS_CLOUD_TIMING（ミリ秒）
//
//   ※ ダンジョン設定ツール（dungeon-editor）で dungeons.js を作り直しても、
//      この設定は別ファイルなので消えません。
// ============================================================
const BOSS_CLOUD_STAGES = {
  '14-boss': 'dungeon14.png',
  // ★ 最終ボス（ミュウツー）：ハナダの洞窟の切り替え → 背景 dungeon15-1.png ／ 紫の波動の LAST BOSS バナー ／ ミュウツー登場演出
  '15-boss': { bg: 'dungeon15-1.png', banner: 'last', entrance: 'mewtwo', transition: 'cave', via: 'dungeon15.png' },
  // ★ イベルタル降臨：ボス戦の背景が kalosy.png に変わる（登場演出は下の BOSS_INTRO_STAGES の 'yveltal'）
  'denky-boss': { bg: 'kalosy.png' },
};

const BOSS_CLOUD_TIMING = {
  dark:      900,    // ① 画面が暗くなる
  darkHold:  250,    //    真っ暗のまま少し待つ
  cloudIn:   1700,   // ② 暗闇から雲の中へ（雲がせまってくる）
  cloudHold: 700,    //    雲で真っ白のあいだに背景を入れ替える
  clear:     5600,   // ③ 雲がゆっくり晴れていく（長いほどゆっくり）
  bgmAt:     0.5,    //    晴れる途中のこの割合（0〜1）でボスBGMを流す
};

// ハナダの洞窟の切り替え演出の速さ・長さ（ミリ秒）
const BOSS_CAVE_TIMING = {
  dark:     700,    // ① 画面が暗くなる
  darkHold: 200,    //    真っ暗のまま少し待つ
  zoom:     3600,   // ② 洞窟の絵が浮かび、奥の紫に光るトンネルへ近づく（長いほどゆっくり）
  hold:     350,    //    紫の光で画面がうまっているあいだに背景を入れ替える
  clear:    3600,   // ③ 光がうすれて、背景があらわれる（紫の波動つき）
  bgmAt:    0.4,    //    晴れる途中のこの割合（0〜1）でボスBGMを流す
};

// ============================================================
// ★ 伝説の鳥の登場演出：どのダンジョンで、どの鳥の演出を出すか ★
//   背景は変えません。BOSS バナーのあと、ボスが「その鳥らしい演出」で登場します。
//   ボスBGMは、姿があらわれる瞬間に流れはじめます（それまでは無音）。
//
//     'thunder' … サンダー：暗い雲 → 稲妻が3本おちて、3本目の直撃で姿があらわれる
//     'freezer' … フリーザー：冷気 → 氷の柱と氷塊に閉じこめられ、ひび割れて砕け散る
//     'fire'    … ファイヤー：足もとから炎 → 炎が集まって爆発し、翼をひろげる
//     'yveltal' … イベルタル：暗闇に命の光が吸い寄せられ、鼓動 → 空間にひび → デスウィングの翼がひろがって姿があらわれる
//
//   ◆ 増やすとき：  'ダンジョンキー': 'thunder' / 'freezer' / 'fire'  を1行足すだけ。
//   ◆ ダンジョン設定ツール（dungeon-editor）の敵の「特別な登場演出」にチェックを入れると、ダンジョンのキーに関係なく、
//     その敵（ボス）に次の演出を使えます（敵データの bossIntro。上の BOSS_INTRO_STAGES より優先）：
//       'water_tornado' 水の竜巻 ／ 'blizzard' 吹雪 ／ 'light_swords' 光の剣 ／ 'sandstorm' 砂嵐 ／ 'void_mist' 虚空の霧 ／ 'twin_slash' 二刀の一閃
//       'milky_way' 天の川 ／ 'shooting_stars' 流れ星 ／ 'glass_crack' ガラスのヒビ ／ 'sakura' 桜吹雪 ／ 'full_moon' 満月斬り ／ 'gems' 宝石
//       'fire' ファイヤー ／ 'freezer' フリーザー ／ 'thunder' サンダー
//   ◆ 長さ・BGMのタイミングは、下の INTROS の ms / bgmAt（ミリ秒）。
//   ※ ダンジョン設定ツールで dungeons.js を作り直しても、この設定は別ファイルなので消えません。
// ============================================================
const BOSS_INTRO_STAGES = {
  '11-boss': 'thunder',   // サンダー
  '12-boss': 'freezer',   // フリーザー
  '13-boss': 'fire',      // ファイヤー
  'denky-boss': 'yveltal', // イベルタル（背景は BOSS_CLOUD_STAGES で kalosy.png になる）
};

// ============================================================
// ★ 属性別のボス登場演出（ふつうのボス戦）★
//   サンダー／フリーザー／ファイヤー／ミュウ／ミュウツーのように専用の演出があるダンジョン「以外」のボス戦で、
//   ボス（いちばん大きい敵）の属性にあわせた演出で登場します。BOSS バナーのあと、背景は変えずに演出 → 姿があらわれます。
//     火属性 … 炎（火柱が集まって、ひとつの大きな火柱になって爆ぜる）
//     水属性 … 水（水に沈む → 水柱がはじけて水しぶき）
//     木属性 … 風（つむじ風と木の葉 → 風がはじけて葉が舞い散る）
//     光属性 … 光（天から光の筋 → 聖なる輪 → まばゆい閃光）
//     闇属性 … 闇（闇が忍びより、影の触手がのびて → 闇がはじける）
//   ボスBGMは姿があらわれる瞬間に流れはじめます（それまでは無音）。
//
//   ◆ enabled … false にすると、この演出ぜんぶオフ（これまでどおり半透明からふわっと登場）
//   ◆ skip    … 演出を出したくないダンジョンのキーを足す。例）skip: ['1-boss', '9-boss']
//   ◆ lite    … true にすると、粒子を半分にして軽くする（動作が重いときの保険。ふだんは false でOK）
//     ※ 端末が重いときは、演出のとちゅうで自動的に粒子を減らすので、iPhone などでも落ちにくくしてあります。
//   ◆ 長さ・BGMのタイミングは、下の INTROS（attrFire … attrDark）の ms / bgmAt（ミリ秒）
// ============================================================
const BOSS_ATTR_INTRO = { enabled: true, skip: [], lite: false };

const BossCloud = (() => {
  const has    = key => Object.prototype.hasOwnProperty.call(BOSS_CLOUD_STAGES, key);
  const stageOf = key => BOSS_CLOUD_STAGES[key];
  const bgOf   = key => { const s = stageOf(key); return (s && typeof s === 'object') ? s.bg : s; };
  const bannerOf = key => { const s = stageOf(key); return (s && typeof s === 'object' && s.banner) || null; };
  const wait   = ms => new Promise(r => setTimeout(r, ms));
  const rand   = (a, b) => a + Math.random() * (b - a);
  const done   = anims => Promise.all(anims.map(a => a.finished.catch(() => {})));

  function preload(key) {
    if (!has(key)) return;
    try { const im = new Image(); im.src = bgOf(key); } catch (e) {}
    try { const st = stageOf(key); if (st && typeof st === 'object' && st.via) { const v = new Image(); v.src = st.via; } } catch (e) {}
    // 登場の効果音も先読み（鳴らす瞬間に遅れないように）
    try {
      const en = entranceOf(key);
      if (en && en.se && typeof BATTLE_SE !== 'undefined' && BATTLE_SE[en.se]) { const a = new Audio(BATTLE_SE[en.se].file); a.preload = 'auto'; }
    } catch (e) {}
  }

  // 雲のかたまり1つ（ぼかした白い円）
  function makePuff(layer, W, H) {
    const back = layer === 'back';
    const el = document.createElement('div');
    const size = rand(0.55, 1.05) * Math.max(W, H * 0.8);
    const x = rand(-0.1, 1.1), y = rand(-0.1, 1.1);
    el.style.cssText =
      `position:absolute;left:${x * 100}%;top:${y * 100}%;` +
      `width:${size}px;height:${size * rand(0.5, 0.75)}px;border-radius:50%;` +
      `background:radial-gradient(closest-side, ` +
      (back
        ? `rgba(128,146,188,.95) 0%, rgba(128,146,188,.6) 55%, rgba(128,146,188,0) 100%`
        : `rgba(255,255,255,.98) 0%, rgba(255,255,255,.65) 55%, rgba(255,255,255,0) 100%`) +
      `);filter:blur(${back ? 10 : 6}px);opacity:0;will-change:transform,opacity;` +
      `transform:translate(-50%,-50%) scale(.5);`;
    el._x = x; el._y = y;
    return el;
  }

  // 「ダンジョン上部 〜 パーティ下端」ぶん（背景がひと続きの範囲）に重ねる
  function placeOverlay(ov) {
    const d = document.getElementById('dungeon'), p = document.getElementById('party-area');
    if (!d || !p) return false;
    const dr = d.getBoundingClientRect(), pr = p.getBoundingClientRect();
    ov.style.left = dr.left + 'px';
    ov.style.top = dr.top + 'px';
    ov.style.width = dr.width + 'px';
    ov.style.height = (pr.bottom - dr.top) + 'px';
    return true;
  }

  // 演出を再生する。終わったら呼び出し側が敵を登場させる。
  //   key … ダンジョンキー（例 '14-boss'） / battleIdx … ボス戦の番号（BGM選択用）
  async function play(key, battleIdx) {
    if (!has(key)) return;
    { const st = stageOf(key); if (st && typeof st === 'object' && st.transition === 'cave') return playCave(key, battleIdx); }
    return runCloud(bgOf(key), battleIdx);
  }

  // 雲の演出の本体。bg … 雲が晴れたあとの背景（空なら背景はそのまま）
  //   BOSS_CLOUD_STAGES に無いダンジョンでも使える（宝箱の分岐ボスなど。game.js から BossCloud.playCloud で呼ぶ）
  async function runCloud(bg, battleIdx) {
    const T = BOSS_CLOUD_TIMING;
    const dungeon = document.getElementById('dungeon');
    const ov = document.createElement('div');
    ov.id = 'boss-cloud-ov';
    ov.style.cssText = 'position:fixed;z-index:60;overflow:hidden;pointer-events:auto;';
    if (!placeOverlay(ov)) return;
    const onResize = () => placeOverlay(ov);
    window.addEventListener('resize', onResize);

    const W = parseFloat(ov.style.width) || 360, H = parseFloat(ov.style.height) || 640;

    // 下から順に：雲の地色 → 奥の雲 → 手前の雲 → 暗幕
    const base = document.createElement('div');
    base.style.cssText = 'position:absolute;inset:0;opacity:0;' +
      'background:linear-gradient(180deg,#d9e0ee 0%,#b9c5de 55%,#9fb0d0 100%);';
    const layerBack = document.createElement('div');
    const layerFront = document.createElement('div');
    [layerBack, layerFront].forEach(l => { l.style.cssText = 'position:absolute;inset:0;'; });
    const puffs = [];
    for (let i = 0; i < 12; i++) { const p = makePuff('back', W, H);  layerBack.appendChild(p);  puffs.push(p); }
    for (let i = 0; i < 14; i++) { const p = makePuff('front', W, H); layerFront.appendChild(p); puffs.push(p); }
    const dark = document.createElement('div');
    dark.style.cssText = 'position:absolute;inset:0;background:#000;opacity:0;';
    ov.append(base, layerBack, layerFront, dark);
    document.body.appendChild(ov);

    const fwd = { fill: 'forwards' };
    try {
      // ① 暗転
      await done([dark.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T.dark, easing: 'ease-in', ...fwd })]);
      await wait(T.darkHold);

      // ② 暗闇から雲の中へ（雲がふくらんでせまり、暗幕が引いていく）
      const inAnims = [
        dark.animate([{ opacity: 1 }, { opacity: 0 }], { duration: T.cloudIn, easing: 'ease-out', ...fwd }),
        base.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T.cloudIn, delay: T.cloudIn * 0.25, easing: 'ease-in', ...fwd }),
      ];
      for (const p of puffs) {
        inAnims.push(p.animate(
          [{ opacity: 0, transform: 'translate(-50%,-50%) scale(.45)' },
           { opacity: 1, transform: 'translate(-50%,-50%) scale(1.2)' }],
          { duration: T.cloudIn * rand(0.7, 1), delay: rand(0, T.cloudIn * 0.3), easing: 'ease-out', ...fwd }));
      }
      await done(inAnims);
      await wait(T.cloudHold);

      // 雲で隠れているあいだに、背景をラスボス用に入れ替える
      if (bg) {
        dungeon.style.backgroundImage = `url('${bg}')`;
        dungeon.style.backgroundSize = 'cover';
        dungeon.style.backgroundPosition = 'center';
        if (typeof setPartyBackground === 'function') setPartyBackground(bg);
        if (typeof layoutBattleBg === 'function') layoutBattleBg();
        // 画像が読み込み前でも、表示される前にはそろえておく
        try {
          const im = new Image(); im.src = bg;
          if (im.decode) await Promise.race([im.decode().catch(() => {}), wait(1500)]);
        } catch (e) {}
      }

      // ③ 雲がゆっくり晴れる（外へ流れて薄くなる）
      const outAnims = [
        base.animate([{ opacity: 1 }, { opacity: 1, offset: 0.12 }, { opacity: 0 }],
          { duration: T.clear, easing: 'ease-in-out', ...fwd }),
      ];
      for (const p of puffs) {
        const dx = (p._x - 0.5) * W * rand(0.9, 1.6) + rand(-30, 30);
        const dy = (p._y - 0.5) * H * rand(0.5, 1.1) + rand(-30, 30);
        outAnims.push(p.animate(
          [{ opacity: 1, transform: 'translate(-50%,-50%) scale(1.2)' },
           { opacity: 0.85, offset: 0.35 },
           { opacity: 0, transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(1.7)` }],
          { duration: T.clear * rand(0.8, 1), delay: rand(0, T.clear * 0.15), easing: 'ease-in-out', ...fwd }));
      }
      // 晴れていく途中でボスBGM
      const bgmTimer = wait(T.clear * T.bgmAt).then(() => {
        if (typeof playBattleBgm === 'function') playBattleBgm(battleIdx);
      });
      await Promise.all([done(outAnims), bgmTimer]);
    } finally {
      window.removeEventListener('resize', onResize);
      ov.remove();
    }
  }


  // ── ハナダの洞窟の切り替え演出 ─────────────────────────────────
  //   暗転 → 洞窟の絵（via）が浮かび、奥の紫に光るトンネルへ、少し回りながら近づく
  //   → 紫の光があふれて画面をつつむ（そのあいだに背景を入れ替え）→ 光がうすれ、紫の波動がひろがって背景があらわれる
  const CAVE_GLOW = { x: 0.706, y: 0.228 };   // via の絵の中の、紫に光るトンネルの位置（絵に対する割合）

  function loadImg(src) {
    return new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  }

  async function swapBackground(key) {
    const dungeon = document.getElementById('dungeon');
    const bg = bgOf(key);
    dungeon.style.backgroundImage = `url('${bg}')`;
    dungeon.style.backgroundSize = 'cover';
    dungeon.style.backgroundPosition = 'center';
    if (typeof setPartyBackground === 'function') setPartyBackground(bg);
    if (typeof layoutBattleBg === 'function') layoutBattleBg();
    try {
      const im = new Image(); im.src = bg;
      if (im.decode) await Promise.race([im.decode().catch(() => {}), wait(1500)]);
    } catch (e) {}
  }

  async function playCave(key, battleIdx) {
    const T = BOSS_CAVE_TIMING;
    const st = stageOf(key);
    const via = (st && st.via) || 'dungeon15.png';
    const im = await loadImg(via);
    const ov = document.createElement('div');
    ov.id = 'boss-cloud-ov';
    ov.style.cssText = 'position:fixed;z-index:60;overflow:hidden;pointer-events:auto;';
    if (!placeOverlay(ov)) return;
    const onResize = () => placeOverlay(ov);
    window.addEventListener('resize', onResize);
    const fwd = { fill: 'forwards' };
    const W = parseFloat(ov.style.width) || 360, H = parseFloat(ov.style.height) || 640;

    // 絵は上をそろえて cover。トンネルが画面の真ん中・上寄りに来るよう横位置を合わせる
    const nw = (im && im.naturalWidth) || 1024, nh = (im && im.naturalHeight) || 768;
    const k = Math.max(W / nw, H / nh) * 1.15;
    const iw = nw * k, ih = nh * k;
    const tx0 = CAVE_GLOW.x * iw;
    const xo = Math.max(W - iw, Math.min(0, W / 2 - tx0));
    const tx = xo + tx0, ty = CAVE_GLOW.y * ih;     // トンネルの、画面上の位置

    const cave = document.createElement('div');
    cave.style.cssText = `position:absolute;inset:0;background:#05030c url('${via}') ${xo}px 0px / ${iw}px ${ih}px no-repeat;` +
      `transform-origin:${tx}px ${ty}px;will-change:transform;`;
    const vig = document.createElement('div');   // まわりを暗くして、奥の光に目が向くように
    vig.style.cssText = `position:absolute;inset:0;opacity:0;background:radial-gradient(ellipse ${W * .75}px ${H * .6}px at ${tx}px ${ty}px, ` +
      `rgba(4,0,14,0) 0%, rgba(4,0,14,0) 25%, rgba(4,0,14,.88) 100%);`;
    const gl = Math.max(W, 260) * .5;
    const glow = document.createElement('div'); // トンネルの紫の光
    glow.style.cssText = `position:absolute;left:${tx}px;top:${ty}px;width:${gl}px;height:${gl}px;margin:${-gl / 2}px 0 0 ${-gl / 2}px;` +
      `border-radius:50%;opacity:0;mix-blend-mode:screen;will-change:transform,opacity;` +
      `background:radial-gradient(closest-side, rgba(238,225,255,.95), rgba(170,125,255,.6) 45%, rgba(120,60,220,0));`;
    const flood = document.createElement('div'); // 光があふれた画面
    flood.style.cssText = `position:absolute;inset:0;opacity:0;background:radial-gradient(circle at ${tx}px ${ty}px, #f6efff 0%, #d2bcff 55%, #a283ea 100%);`;
    const dark = document.createElement('div');
    dark.style.cssText = 'position:absolute;inset:0;background:#000;opacity:0;';
    ov.append(cave, vig, glow, flood, dark);
    document.body.appendChild(ov);

    try {
      // ① 暗転
      await done([dark.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T.dark, easing: 'ease-in', ...fwd })]);
      await wait(T.darkHold);

      // ② 暗闇から洞窟の絵が浮かび、奥の紫のトンネルへ近づく（らせん状に少し回りながら加速）
      await done([
        dark.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: 'ease-out', ...fwd }),
        cave.animate([
          { transform: 'scale(1) rotate(0deg)' },
          { transform: 'scale(1.15) rotate(1deg)', offset: .30 },
          { transform: 'scale(1.7) rotate(3.5deg)', offset: .55 },
          { transform: 'scale(3.2) rotate(7deg)', offset: .75 },
          { transform: 'scale(8) rotate(11deg)', offset: .90 },
          { transform: 'scale(22) rotate(15deg)' }
        ], { duration: T.zoom, easing: 'linear', ...fwd }),
        vig.animate([{ opacity: 0 }, { opacity: 1 }], { duration: T.zoom * .8, easing: 'ease-in', ...fwd }),
        glow.animate([
          { opacity: 0,   transform: 'scale(.4)' },
          { opacity: .75, transform: 'scale(1)', offset: .5 },
          { opacity: 1,   transform: 'scale(3)', offset: .78 },
          { opacity: 1,   transform: 'scale(12)' }
        ], { duration: T.zoom, easing: 'linear', ...fwd }),
        flood.animate([{ opacity: 0 }, { opacity: 0, offset: .78 }, { opacity: 1 }], { duration: T.zoom, easing: 'ease-in', ...fwd }),
      ]);
      await wait(T.hold);

      // 紫の光で隠れているあいだに、背景を入れ替える
      cave.style.display = vig.style.display = glow.style.display = 'none';
      await swapBackground(key);

      // ③ 光がうすれて背景があらわれる ＋ 紫の波動
      const out = [flood.animate([{ opacity: 1 }, { opacity: 1, offset: .1 }, { opacity: 0 }], { duration: T.clear, easing: 'ease-in-out', ...fwd })];
      const R = Math.max(W, H);
      for (let i = 0; i < 3; i++) {
        const ring = document.createElement('div');
        ring.style.cssText = `position:absolute;left:${tx}px;top:${ty}px;width:${R}px;height:${R}px;margin:${-R / 2}px 0 0 ${-R / 2}px;border-radius:50%;opacity:0;` +
          `border:3px solid rgba(140,80,225,.85);box-shadow:0 0 18px 4px rgba(190,140,255,.75), inset 0 0 18px 3px rgba(190,140,255,.5);`;
        ov.insertBefore(ring, dark);
        out.push(ring.animate([
          { opacity: 0,   transform: 'scale(.05)' },
          { opacity: .9,  transform: 'scale(.2)', offset: .1 },
          { opacity: 0,   transform: 'scale(1.8)' }
        ], { duration: 1700, delay: i * 350, easing: 'ease-out', ...fwd }));
      }
      // 晴れていく途中でボスBGM
      const bgmTimer = wait(T.clear * T.bgmAt).then(() => {
        if (typeof playBattleBgm === 'function') playBattleBgm(battleIdx);
      });
      await Promise.all([done(out), bgmTimer]);
    } finally {
      window.removeEventListener('resize', onResize);
      ov.remove();
    }
  }

  // ── ミュウツー登場演出 ─────────────────────────────────────────
  //   黒いシルエット＋紫のオーラ → 白く光って姿が現れ、紫の波動が3つ広がって画面がゆれる
  function mewtwoFx(img) {
    const ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;z-index:55;overflow:hidden;pointer-events:none;';
    if (!placeOverlay(ov)) return;
    document.body.appendChild(ov);
    const or = ov.getBoundingClientRect(), r = img.getBoundingClientRect();
    const cx = r.left + r.width / 2 - or.left, cy = r.top + r.height / 2 - or.top;
    const base = Math.max(r.width, r.height, 120);
    const T = ENTRANCES.mewtwo.ms, flashAt = T * 0.58;
    const fwd = { fill: 'both' };
    const mk = css => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;border-radius:50%;pointer-events:none;' + css; ov.appendChild(d); return d; };
    const c = 'translate(-50%,-50%)';

    // ① 念力のオーラ（紫がふくらんで脈打つ）
    const aura = mk(`left:${cx}px;top:${cy}px;width:${base * 1.9}px;height:${base * 1.9}px;opacity:0;mix-blend-mode:screen;` +
      `background:radial-gradient(closest-side, rgba(190,100,255,.85), rgba(120,30,220,.45) 55%, rgba(90,0,180,0));`);
    aura.animate([
      { opacity: 0,  transform: `${c} scale(.2)` },
      { opacity: .9, transform: `${c} scale(.9)`, offset: .5 },
      { opacity: 1,  transform: `${c} scale(1.1)`, offset: .6 },
      { opacity: 0,  transform: `${c} scale(1.5)` }
    ], { duration: T, easing: 'ease-out', ...fwd });

    // ② 波動（紫の輪が3つ、姿が現れる瞬間に広がる）
    for (let i = 0; i < 3; i++) {
      const ring = mk(`left:${cx}px;top:${cy}px;width:${base}px;height:${base}px;opacity:0;` +
        `border:3px solid rgba(200,130,255,.95);box-shadow:0 0 18px 4px rgba(160,70,255,.8), inset 0 0 18px 3px rgba(160,70,255,.5);`);
      ring.animate([
        { opacity: 0,   transform: `${c} scale(.2)` },
        { opacity: .95, transform: `${c} scale(.5)`, offset: .15 },
        { opacity: 0,   transform: `${c} scale(2.6)` }
      ], { duration: 900, delay: flashAt + i * 160, easing: 'ease-out', ...fwd });
    }

    // ③ 紫の閃光
    const flash = document.createElement('div');
    flash.style.cssText = `position:absolute;inset:0;opacity:0;mix-blend-mode:screen;background:radial-gradient(circle at ${cx}px ${cy}px, rgba(230,190,255,.9), rgba(140,50,230,.5) 45%, rgba(60,0,120,0) 80%);`;
    ov.appendChild(flash);
    flash.animate([{ opacity: 0 }, { opacity: .8, offset: .25 }, { opacity: 0 }], { duration: 700, delay: flashAt - 80, easing: 'ease-out', ...fwd });

    // ④ 登場の瞬間に敵エリアがゆれる
    const area = document.getElementById('enemy-area');
    if (area && area.animate) {
      area.animate([
        { transform: 'translate(0,0)' }, { transform: 'translate(-6px,3px)', offset: .15 },
        { transform: 'translate(5px,-3px)', offset: .3 }, { transform: 'translate(-3px,2px)', offset: .5 },
        { transform: 'translate(2px,-1px)', offset: .75 }, { transform: 'translate(0,0)' }
      ], { duration: 520, delay: flashAt, easing: 'ease-out' });
    }
    setTimeout(() => ov.remove(), T + 1300);
  }

  const ENTRANCES = {
    mewtwo: {
      ms: 1900,            // 登場にかける時間（ミリ秒）
      se: 'mewtwo',        // 完全に出てきたところで鳴らす効果音（game.js の BATTLE_SE）
      easing: 'linear',
      frames: [            // 敵画像のアニメ：シルエット → 白く光る → 姿があらわれる
        { opacity: 0,  filter: 'brightness(0) saturate(1) drop-shadow(0 0 0px rgba(190,100,255,0))',    transform: 'scale(.92)' },
        { opacity: .9, filter: 'brightness(0) saturate(1) drop-shadow(0 0 18px rgba(190,100,255,.95))', transform: 'scale(.97)', offset: .45 },
        { opacity: 1,  filter: 'brightness(3) saturate(.3) drop-shadow(0 0 34px rgba(235,190,255,1))',  transform: 'scale(1.06)', offset: .58 },
        { opacity: 1,  filter: 'brightness(1.25) saturate(1) drop-shadow(0 0 20px rgba(190,100,255,.7))', transform: 'scale(1.01)', offset: .8 },
        { opacity: 1,  filter: 'brightness(1) saturate(1) drop-shadow(0 0 0px rgba(190,100,255,0))',    transform: 'scale(1)' }
      ],
      fx: mewtwoFx
    }
  };
  // ============================================================
  // ★ 伝説の鳥の登場演出（サンダー／フリーザー／ファイヤー）★
  //   背景は変えず、BOSS バナーのあとに「その鳥らしい演出」で姿があらわれる。
  //   炎・氷・雷は canvas に、粒子や結晶を毎フレーム描いて本物っぽく見せています。
  //   ボスBGMは姿があらわれる瞬間に流れはじめます（それまでは無音）。
  //   演出が終わると画面の幕（canvas）ごと必ず消えるので、あとに何も残りません。
  //   効果音は game.js の BATTLE_SE にある音（shiny / water / fire / skillk）を使っています。
  //   長さ・BGMのタイミングは、下の INTROS の ms / bgmAt（ミリ秒）で変えられます。
  // ============================================================
  const TAU = Math.PI * 2;
  const clamp01 = x => (x < 0 ? 0 : x > 1 ? 1 : x);
  const ramp = (t, a, b) => clamp01((t - a) / (b - a));
  const sstep = (t, a, b) => { const k = ramp(t, a, b); return k * k * (3 - 2 * k); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const wob = x => Math.sin(x) * .5 + Math.sin(x * 2.3 + 1.7) * .3 + Math.sin(x * 4.1 + 4.2) * .2;   // なめらかなゆらぎ（-1〜1）
  const easeOutBack = k => { const c1 = 1.70158, c3 = c1 + 1, x = k - 1; return 1 + c3 * x * x * x + c1 * x * x; };

  // 演出の舞台：ダンジョン上部〜パーティ下端に重ねる透明な幕（canvas 1枚）。ボスの位置・大きさも測っておく
  function introStage(img, maxDpr) {
    const ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;z-index:55;overflow:hidden;pointer-events:none;';
    if (!placeOverlay(ov)) return null;
    document.body.appendChild(ov);
    const or = ov.getBoundingClientRect(), r = img.getBoundingClientRect();
    const W = or.width || 360, H = or.height || 640;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr || 2);
    const cv = document.createElement('canvas');
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;';
    const ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) { ov.remove(); return null; }
    ov.appendChild(cv);
    return {
      ov, ctx, W, H, dpr,
      cx: r.left + r.width / 2 - or.left, cy: r.top + r.height / 2 - or.top,
      base: Math.max(r.width, r.height, 120),
      rect: { w: r.width, h: r.height, top: r.top - or.top, bottom: r.bottom - or.top }
    };
  }

  // 毎フレーム draw(t, dt) を呼ぶ。T ミリ秒たったら、幕ごと必ず消す（何も残さない）
  function introRun(st, T, draw) {
    const { ov, ctx, W, H, dpr } = st;
    let done = false, last = 0;
    const finish = () => { if (done) return; done = true; try { ctx.clearRect(0, 0, W, H); ov.remove(); } catch (e) {} };
    const t0 = performance.now();
    const frame = now => {
      if (done) return;
      const t = Math.max(0, now - t0);
      if (t >= T) { finish(); return; }
      const dt = Math.min(.05, Math.max(0, (t - last) / 1000));
      last = t;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, H);
      try { draw(t, dt); } catch (e) { finish(); return; }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    setTimeout(finish, T + 600);     // タブが裏に回って描画が止まっても、必ず消す
  }

  // 画面（敵エリア）をゆらす
  function introShake(delay, amp, dur) {
    const area = document.getElementById('enemy-area');
    if (!area || !area.animate) return;
    const a = amp || 6;
    area.animate([
      { transform: 'translate(0,0)' },
      { transform: `translate(${-a}px,${a * .5}px)`, offset: .15 },
      { transform: `translate(${a * .85}px,${-a * .5}px)`, offset: .3 },
      { transform: `translate(${-a * .5}px,${a * .35}px)`, offset: .5 },
      { transform: `translate(${a * .3}px,${-a * .2}px)`, offset: .75 },
      { transform: 'translate(0,0)' }
    ], { duration: dur || 520, delay, easing: 'ease-out' });
  }

  // 効果音（game.js の playSE）
  function introSE(name, delay) {
    setTimeout(() => { try { if (typeof playSE === 'function') playSE(name); } catch (e) {} }, delay);
  }

  // やわらかい光の玉（中心が明るく、まわりへすっと消える）。炎・煙・光・霧のもと
  const _sprites = {};
  function softSprite(r, g, b, core) {
    const key = r + ',' + g + ',' + b + ',' + core;
    if (_sprites[key]) return _sprites[key];
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, `rgba(${r},${g},${b},1)`);
    gr.addColorStop(core, `rgba(${r},${g},${b},.45)`);
    gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
    x.fillStyle = gr;
    x.fillRect(0, 0, 64, 64);
    return (_sprites[key] = c);
  }
  const blob = (ctx, spr, x, y, size, alpha) => {
    if (alpha <= .004 || size <= .5) return;
    ctx.globalAlpha = alpha > 1 ? 1 : alpha;
    ctx.drawImage(spr, x - size / 2, y - size / 2, size, size);
  };

  const blobXY = (ctx, spr, x, y, w, h, alpha) => {
    if (alpha <= .004 || w <= .5) return;
    ctx.globalAlpha = alpha > 1 ? 1 : alpha;
    ctx.drawImage(spr, x - w / 2, y - h / 2, w, h);
  };

  // 点列 pts の先頭から割合 f ぶんだけ（伸びていく線・ひび割れ用）
  function partial(pts, f) {
    if (f >= 1) return pts;
    if (f <= 0) return [];
    const len = [];
    let total = 0;
    for (let i = 0; i < pts.length - 1; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); len.push(l); total += l; }
    let rem = total * f;
    const out = [pts[0]];
    for (let i = 0; i < len.length; i++) {
      if (rem >= len[i]) { out.push(pts[i + 1]); rem -= len[i]; }
      else { const k = rem / (len[i] || 1); out.push([lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]); break; }
    }
    return out;
  }
  // ギザギザの点列
  function jag(x0, y0, x1, y1, segs, amp) {
    const pts = [[x0, y0]];
    for (let i = 1; i < segs; i++) {
      const t = i / segs;
      pts.push([lerp(x0, x1, t) + rand(-amp, amp), lerp(y0, y1, t) + rand(-amp, amp)]);
    }
    pts.push([x1, y1]);
    return pts;
  }
  // 円（リング）の点列
  function circlePts(x, y, r, n) {
    const p = [];
    for (let i = 0; i <= n; i++) { const a = i / n * TAU; p.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
    return p;
  }
  function strokePts(ctx, polys, w, style) {
    ctx.lineWidth = w;
    ctx.strokeStyle = style;
    ctx.beginPath();
    for (const pts of polys) {
      if (pts.length < 2) continue;
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.stroke();
  }
  // 区間リストの折れ線（[{t,v}...] の値を線形に補間）
  function piece(arr, u) {
    if (u <= arr[0][0]) return arr[0][1];
    for (let i = 1; i < arr.length; i++) if (u <= arr[i][0]) return lerp(arr[i - 1][1], arr[i][1], (u - arr[i - 1][0]) / (arr[i][0] - arr[i - 1][0]));
    return 0;
  }

  // 敵画像のアニメ1コマ（シルエット → 閃光 → 姿、を filter と大きさで表す。関数の並びは全コマ同じにする）
  const introFrame = (rgb, o, op, b, s, g, a, sc) => ({
    offset: o, opacity: op,
    filter: `brightness(${b}) saturate(${s}) drop-shadow(0 0 ${g}px rgba(${rgb},${a}))`,
    transform: `scale(${sc})`
  });

  // ── サンダー ─────────────────────────────────────────────
  // 稲妻（中点変位法：まっすぐな線を何度も折って、本物のようなギザギザと枝わかれをつくる）
  function genBolt(x0, y0, x1, y1, rough, branchP, maxDepth, startDepth, iters) {
    const out = [], N = iters || 6;
    const build = (ax, ay, bx, by, rg, depth) => {
      let pts = [[ax, ay], [bx, by]], disp = rg;
      for (let it = 0; it < N; it++) {
        const np = [pts[0]];
        for (let i = 0; i < pts.length - 1; i++) {
          const p = pts[i], q = pts[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy) || 1, off = (Math.random() * 2 - 1) * disp;
          np.push([(p[0] + q[0]) / 2 - dy / len * off, (p[1] + q[1]) / 2 + dx / len * off], q);
        }
        pts = np;
        disp *= .55;
      }
      out.push({ pts, d: depth });
      if (depth >= maxDepth) return;
      const total = Math.hypot(bx - ax, by - ay);
      for (let i = 4; i < pts.length - 4; i++) {
        if (Math.random() >= branchP) continue;
        const p = pts[i], q = pts[Math.min(i + 3, pts.length - 1)];
        let ang = Math.atan2(q[1] - p[1], q[0] - p[0]) + (Math.random() < .5 ? -1 : 1) * rand(.35, .85);
        if (Math.sin(ang) < .15) ang = -ang;            // 枝は下向きに
        const len = total * rand(.12, .3);
        build(p[0], p[1], p[0] + Math.cos(ang) * len, p[1] + Math.sin(ang) * len, rg * .3, depth + 1);
      }
    };
    build(x0, y0, x1, y1, rough, startDepth || 0);
    return out;
  }
  const groupBolt = segs => [0, 1, 2].map(d => segs.filter(s => s.d === d).map(s => s.pts));
  // 稲妻を描く：太い光のにじみ → 青白い光 → 黄白 → 真っ白な芯、の順に重ねる
  const BOLT_PASS = [[24, .045, '120,135,255'], [14, .09, '150,165,255'], [8, .2, '195,205,255'], [3.8, .55, '255,238,185'], [1.5, 1, '255,255,255']];
  function drawBolt(ctx, lv, I, k) {
    if (I <= .01) return;
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const [w, a, col] of BOLT_PASS) {
      for (let d = 0; d < 3; d++) if (lv[d].length) strokePts(ctx, lv[d], w * k * Math.pow(.5, d), `rgba(${col},${Math.min(1, a * I)})`);
    }
  }
  // 稲光の強さの変化（落雷は一度ではなく、何度かちらついて消える）
  const FLK_BIG = [[0, 0], [15, 1], [60, .45], [100, 1], [150, .35], [200, .8], [260, .25], [340, .1], [420, 0]];
  const FLK_SM = [[0, 0], [15, 1], [55, .3], [95, .85], [150, .2], [230, 0]];

  function thunderFx(img) {
    const st = introStage(img); if (!st) return;
    const IN = INTROS.thunder, T = IN.ms, S1 = 650, S2 = 1200, S3 = IN.bgmAt;
    const { ctx, W, H, cx, cy, base } = st;
    const rw = Math.max(st.rect.w, base * .8) * .5, rh = Math.max(st.rect.h, base * .8) * .5;

    // 落雷（3本目がボスを直撃。そのあと左右にも1本ずつ追い打ち）
    const mk = (at, I, big, x0, tx, ty, depth) => ({
      at, I, big, tx, ty, x0, i: 0, done: false,
      lv: groupBolt(genBolt(x0, -10, tx, ty, big ? 90 : 70, big ? .05 : .035, 2, depth || 0))
    });
    const strikes = [
      mk(S1, .7, false, cx - W * .30, cx - base * .24, cy - base * .10),
      mk(S2, .8, false, cx + W * .33, cx + base * .26, cy + base * .06),
      mk(S3, 1, true, cx + rand(-12, 12), cx, cy),
      mk(S3 + 70, .65, false, cx - W * .24, cx - base * .40, cy + base * .12, 1),
      mk(S3 + 110, .6, false, cx + W * .26, cx + base * .40, cy + base * .10, 1)
    ];
    const clouds = [];
    for (let i = 0; i < 8; i++) clouds.push({ x: rand(-.1, 1.1) * W, y: rand(-.02, .2) * H, s: rand(.6, 1.1) * W, v: rand(-18, 18), a: rand(.35, .6) });
    const cloudDark = softSprite(26, 30, 56, .5), cloudLit = softSprite(150, 168, 255, .5);
    const glowS = softSprite(190, 205, 255, .3), whiteS = softSprite(255, 252, 235, .2);
    const sparks = [];
    let arcs = [], lastArc = -999;

    introSE('shiny', S1);
    introSE('shiny', S2);
    introSE('shiny', S3);
    introSE('skillk', S3);
    introShake(S1, 4, 360);
    introShake(S2, 4, 360);
    introShake(S3, 9, 640);

    introRun(st, T, (t, dt) => {
      const d = sstep(t, 0, 420) * (1 - sstep(t, T * .72, T - 150));      // 嵐の暗さ
      let lit = 0;
      strikes.forEach(s => { s.i = s.I * piece(s.big ? FLK_BIG : FLK_SM, t - s.at); if (s.i > lit) lit = s.i; });
      // 遠くの稲光（落雷の前に、雲の中でちらつく）
      const far = Math.max(piece([[220, 0], [235, .5], [300, 0]], t), piece([[430, 0], [445, .6], [520, .1], [560, 0]], t));
      lit = Math.max(lit, far * .5);

      // 嵐の空（暗い雲）
      ctx.globalCompositeOperation = 'source-over';
      const gd = ctx.createRadialGradient(cx, H * .35, 0, cx, H * .35, Math.max(W, H) * .9);
      gd.addColorStop(0, `rgba(18,24,60,${.5 * d})`);
      gd.addColorStop(1, `rgba(2,3,14,${.9 * d})`);
      ctx.globalAlpha = 1;
      ctx.fillStyle = gd;
      ctx.fillRect(0, 0, W, H);
      clouds.forEach(c => blob(ctx, cloudDark, c.x + c.v * t / 1000, c.y, c.s, c.a * d));
      ctx.globalCompositeOperation = 'lighter';
      clouds.forEach(c => {        // 稲妻の根もとに近い雲ほど、内側から青白く光る
        const cxn = c.x + c.v * t / 1000;
        let k = 0;
        strikes.forEach(s => { if (t >= s.at - 30) k = Math.max(k, s.i * Math.exp(-Math.pow((cxn - s.x0) / (W * .45), 2))); });
        blob(ctx, cloudLit, cxn, c.y, c.s, .4 * k * d);
      });
      strikes.forEach(s => { if (t >= s.at) blob(ctx, glowS, s.tx, s.ty * .5, W * 2.4, .26 * s.i); });   // 稲光で空全体が明るくなる
      if (lit > .02) { ctx.globalAlpha = 1; ctx.fillStyle = `rgba(185,200,255,${.16 * lit})`; ctx.fillRect(0, 0, W, H); }

      // 稲妻と、当たったところの光
      strikes.forEach(s => {
        if (t < s.at) return;
        if (!s.done) {
          s.done = true;
          const n = s.big ? 30 : 12;
          for (let i = 0; i < n; i++) {
            const a = rand(-Math.PI * .95, -Math.PI * .05), sp = rand(120, s.big ? 620 : 380);
            sparks.push({ x: s.tx, y: s.ty, px: s.tx, py: s.ty, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, age: 0, life: rand(.35, .9) });
          }
        }
        drawBolt(ctx, s.lv, s.i, s.big ? 1.25 : 1);
        blob(ctx, whiteS, s.tx, s.ty, base * (s.big ? 1.7 : 1), .9 * s.i);
      });

      // 直撃の衝撃（うすい光の輪）
      const ur = t - S3;
      if (ur > 0 && ur < 650) {
        const k = ur / 650, r = lerp(base * .15, base * 1.2, 1 - (1 - k) * (1 - k)), a = Math.pow(1 - k, 1.8) * .4, ring = circlePts(cx, cy, r, 56);
        ctx.globalAlpha = 1;
        strokePts(ctx, [ring], 8, `rgba(150,170,255,${a * .25})`);
        strokePts(ctx, [ring], 2.2, `rgba(235,240,255,${a})`);
      }

      // 火花（落ちながら消える）
      ctx.lineCap = 'round';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.age += dt;
        if (p.age >= p.life) { sparks.splice(i, 1); continue; }
        p.px = p.x; p.py = p.y;
        p.vy += 900 * dt;
        p.vx *= Math.exp(-.6 * dt);
        p.x += p.vx * dt; p.y += p.vy * dt;
        const a = 1 - p.age / p.life;
        ctx.globalAlpha = 1;
        strokePts(ctx, [[[p.px, p.py], [p.x, p.y]]], 1.8, `rgba(255,${200 + 40 * a | 0},${120 + 100 * a | 0},${a})`);
      }

      // 姿のまわりにほとばしる電流（細かく、作り直しながらバチバチ走り、最後はきれいに消える）
      const df = sstep(t, S3 + 80, S3 + 260) * (1 - sstep(t, T - 950, T - 380));
      if (df > .02) {
        if (t - lastArc > 55) {
          lastArc = t;
          arcs = [];
          const n = 3 + Math.round(3 * df);
          for (let i = 0; i < n; i++) {
            const a = rand(0, TAU), k = rand(.45, 1), a2 = a + rand(-.9, .9), len = rand(45, 115);
            const x = cx + Math.cos(a) * rw * k, y = cy + Math.sin(a) * rh * k;
            arcs.push({ lv: groupBolt(genBolt(x, y, x + Math.cos(a2) * len, y + Math.sin(a2) * len, 16, .07, 1, 0, 4)), I: rand(.5, 1) });
          }
        }
        arcs.forEach(a => drawBolt(ctx, a.lv, a.I * df, .42));
      }
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── ファイヤー ───────────────────────────────────────────
  // 炎の色の変化（生まれたては白っぽい黄 → 橙 → 赤 → 暗い赤）
  const FIRE_RAMP = (() => {
    const stops = [[0, 255, 248, 215], [.14, 255, 214, 100], [.38, 255, 140, 30], [.65, 235, 70, 12], [.88, 150, 25, 6], [1, 70, 10, 4]];
    const out = [];
    for (let i = 0; i < 20; i++) {
      const a = i / 19;
      let k = 1;
      while (k < stops.length - 1 && a > stops[k][0]) k++;
      const p = stops[k - 1], q = stops[k], f = (a - p[0]) / (q[0] - p[0]);
      out.push([0, 1, 2].map(j => Math.round(p[j + 1] + (q[j + 1] - p[j + 1]) * f)));
    }
    return out;
  })();
  const fireSprite = i => { const c = FIRE_RAMP[Math.max(0, Math.min(19, i | 0))]; return softSprite(c[0], c[1], c[2], .22); };

  function fireFx(img) {
    const st = introStage(img); if (!st) return;
    const IN = INTROS.fire, T = IN.ms, BU = IN.bgmAt;
    const { ctx, W, H, cx, cy, base } = st;
    const bh = Math.max(st.rect.h, base);
    const ps = [];
    const add = (p, force) => { if (force || ps.length < 640) ps.push(p); };      // 爆発の粒は上限に関係なく必ず出す
    const acc = { fl: 0, sm: 0, em: 0, sw: 0 };
    let burst = false;
    // 炎の舌が立ちのぼる「列」（列ごとに強さがゆらぐので、のっぺりした帯にならず、舌のように見える）
    const NCOL = 11, cols = [];
    for (let i = 0; i < NCOL; i++) cols.push({ x: (i + .5) / NCOL * W, ph: rand(0, 6), sp: rand(.003, .006) });
    const smokeS = softSprite(38, 28, 24, .35), emberS = softSprite(255, 205, 110, .15), heatS = softSprite(255, 120, 30, .35), orbS = softSprite(255, 190, 80, .3), coreS = softSprite(255, 250, 220, .2);

    introSE('fire', 600);
    introSE('fire', BU);
    introSE('skillk', BU);
    introShake(BU, 10, 700);

    introRun(st, T, (t, dt) => {
      const fade = 1 - sstep(t, T - 650, T - 130);
      // 足もとの炎の強さ（だんだん強まり、爆発のあとは少しおさまり、最後は静まる）
      const gI = sstep(t, 100, 1300) * (t < BU ? 1 : lerp(1, .38, sstep(t, BU, BU + 450))) * (1 - sstep(t, T - 1300, T - 700));

      // ── 発生 ──
      acc.fl += 380 * gI * dt; acc.sm += 18 * gI * dt; acc.em += 26 * gI * dt;
      while (acc.fl >= 1) {
        acc.fl--;
        const c = cols[(Math.random() * NCOL) | 0], ci = .5 + .5 * Math.sin(t * c.sp + c.ph), pw = (.5 + .5 * ci) * (.55 + .45 * gI);
        add({ k: 'f', x: c.x + wob(t * .0015 + c.ph) * 24 + rand(-22, 22), y: H + 8, vx: rand(-25, 25), vy: -rand(380, 760) * pw, age: 0, life: rand(.8, 1.4), s0: rand(30, 60) * (.7 + .3 * ci) * (.7 + .3 * gI), k0: 1, k1: .1, k2: -.85, asp: 1.6, asp1: 1.6, drag: .55, turb: 260, seed: rand(0, 99), al: .42, c1: 1 });
      }
      while (acc.sm >= 1) { acc.sm--; add({ k: 's', x: rand(0, W), y: H * (1 - rand(.35, .6)), vx: rand(-12, 12), vy: -rand(40, 90), age: 0, life: rand(1.8, 2.6), s0: rand(70, 110), seed: rand(0, 99) }); }
      while (acc.em >= 1) { acc.em--; add({ k: 'e', x: rand(0, W), y: H, vx: rand(-20, 20), vy: -rand(90, 260), age: 0, life: rand(1.6, 3.2), s0: rand(2.5, 4.5), seed: rand(0, 99) }); }
      // 炎がボスに吸い寄せられ、渦をまく（爆発の直前）
      if (t > 800 && t < BU) {
        acc.sw += 260 * dt;
        while (acc.sw >= 1) { acc.sw--; add({ k: 'w', ang: rand(0, TAU), R: base * rand(.8, 1.2), w: rand(3, 6), kk: 2.2, age: 0, life: .8, s0: 40 }); }
      }
      // 爆発（上へ吹きあがる火の玉）
      if (!burst && t >= BU) {
        burst = true;
        for (let i = 0; i < 220; i++) {
          const a = Math.random() < .55 ? rand(-Math.PI * .95, -Math.PI * .05) : rand(0, TAU), sp = Math.pow(Math.random(), .6) * 560 + 80;
          add({ k: 'f', x: cx + rand(-14, 14), y: cy + rand(-14, 14), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, age: 0, life: rand(.55, 1.0), s0: rand(55, 110), k0: .6, k1: 1.1, k2: -.8, asp: 1, asp1: .2, drag: 1.8, buoy: 150, turb: 140, seed: rand(0, 99), al: .36, c1: .95 }, true);
        }
        for (let i = 0; i < 36; i++) {
          const a = rand(0, TAU), sp = rand(80, 260);
          add({ k: 's', x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, age: 0, life: rand(1.6, 2.4), s0: rand(80, 140), seed: rand(0, 99) }, true);
        }
        for (let i = 0; i < 40; i++) {
          const a = rand(0, TAU), sp = rand(200, 650);
          add({ k: 'e', x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, age: 0, life: rand(1.2, 2.4), s0: rand(3, 5), seed: rand(0, 99), fast: 1 }, true);
        }
      }
      // 火柱（爆発のあと、ボスの足もとから炎が吹きあがる）
      if (t >= BU && t < BU + 300) {
        const gy = Math.min(H + 8, st.rect.bottom + 10);
        for (let n = 0; n < 9; n++) {
          add({ k: 'f', x: cx + rand(-.75, .75) * Math.max(st.rect.w, base * .8), y: gy + rand(0, 16), vx: rand(-40, 40), vy: -rand(450, 800), age: 0, life: rand(.5, .9), s0: rand(34, 64), k0: 1, k1: .1, k2: -.85, asp: 1.6, asp1: 1.4, drag: .9, turb: 220, seed: rand(0, 99), al: .45, c1: 1 }, true);
        }
      }
      // ── 更新 ──
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.age += dt;
        if (p.age >= p.life) { ps.splice(i, 1); continue; }
        if (p.k === 'w') {
          p.ang += p.w * dt;
          p.R *= Math.exp(-p.kk * dt);
          p.x = cx + Math.cos(p.ang) * p.R;
          p.y = cy + base * .08 + Math.sin(p.ang) * p.R * .85;
        } else {
          const f = Math.exp(-(p.drag || .3) * dt);
          if (p.k === 'f') { p.vx *= f; p.vy *= f; p.vx += wob(p.y * .011 + p.seed + t * .0028) * p.turb * dt; if (p.buoy) p.vy -= p.buoy * dt; }
          else if (p.k === 's') { p.vx += wob(p.y * .01 + p.seed + t * .002) * 60 * dt; p.vx *= Math.exp(-.5 * dt); p.vy *= Math.exp(-.5 * dt); }
          else { p.vx += wob(p.y * .02 + p.seed + t * .004) * 180 * dt; if (p.fast) { p.vx *= Math.exp(-1.2 * dt); p.vy *= Math.exp(-1.2 * dt); } p.vy -= 30 * dt; }
          p.x += p.vx * dt; p.y += p.vy * dt;
        }
      }

      // ── 描画 ──
      ctx.globalCompositeOperation = 'source-over';
      const dd = sstep(t, 0, 450) * (1 - sstep(t, T - 900, T - 150));
      const gd = ctx.createRadialGradient(cx, H * .6, 0, cx, H * .6, Math.max(W, H) * .9);
      gd.addColorStop(0, `rgba(90,16,2,${.35 * dd})`);
      gd.addColorStop(1, `rgba(14,1,0,${.86 * dd})`);
      ctx.globalAlpha = 1;
      ctx.fillStyle = gd;
      ctx.fillRect(0, 0, W, H);
      // 煙
      for (const p of ps) {
        if (p.k !== 's') continue;
        const a = p.age / p.life;
        blob(ctx, smokeS, p.x, p.y, p.s0 * (1 + 1.2 * a), .24 * Math.pow(Math.sin(Math.PI * a), .8) * fade);
      }
      ctx.globalCompositeOperation = 'lighter';
      const flick = .9 + .1 * Math.sin(t * .05) + .05 * Math.sin(t * .13);
      blob(ctx, heatS, W / 2, H, W * 2.2, .5 * gI * flick * fade);          // 足もとの熱
      // 炎・渦・火の粉
      for (const p of ps) {
        const a = p.age / p.life;
        if (p.k === 'f') {
          const w = p.s0 * (p.k0 + p.k1 * a + p.k2 * a * a);
          blobXY(ctx, fireSprite((a * p.c1) * 19), p.x, p.y, w, w * (p.asp + p.asp1 * a), p.al * Math.pow(1 - a, 1.0) * fade);
        } else if (p.k === 'w') {
          blob(ctx, fireSprite(a * 9), p.x, p.y, lerp(p.s0 * .75, 10, a), .4 * Math.sqrt(Math.sin(Math.PI * a)) * fade);
        } else if (p.k === 'e') {
          const tw = .65 + .35 * Math.sin(t * .018 + p.seed * 10);
          blobXY(ctx, emberS, p.x, p.y, p.s0 * 1.2, p.s0 * (p.fast ? 4 : 3), .65 * tw * (1 - a * a * a) * fade);
        }
      }
      // 集まった炎の玉
      const orb = sstep(t, 900, BU);
      if (orb > 0 && t < BU + 160) blob(ctx, orbS, cx, cy, base * 1.1 * orb * (1 + .06 * Math.sin(t * .03)), .55 * orb * (1 - sstep(t, BU, BU + 160)));
      // 爆発の閃光と、熱の波
      const fu = t - BU + 40;
      if (fu > 0) {
        const fa = .7 * Math.exp(-fu / 75);
        if (fa > .01) { ctx.globalAlpha = 1; ctx.fillStyle = `rgba(255,236,190,${fa * .4})`; ctx.fillRect(0, 0, W, H); blob(ctx, coreS, cx, cy, base * 2, fa); }
      }
      const ur = t - BU;
      if (ur > 0 && ur < 650) {
        const k = ur / 650, a = Math.pow(1 - k, 1.8) * .4, ring = circlePts(cx, cy + base * .08, lerp(base * .3, W * .7, 1 - (1 - k) * (1 - k)), 64);
        ctx.globalAlpha = 1;
        strokePts(ctx, [ring], 10, `rgba(255,150,40,${a * .25})`);
        strokePts(ctx, [ring], 3, `rgba(255,220,150,${a * .6})`);
      }
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── フリーザー ───────────────────────────────────────────
  // 霜（画面のふちから結晶のように枝をのばして凍っていく）
  function genFrost(W, H) {
    const segs = [];
    const tree = (x, y, ang, len, s) => {
      const q = [[x, y, ang, len, 0, s]];
      let n = 0;
      while (q.length && n < 60) {
        const [px, py, a, l, depth, s0] = q.shift();
        if (l < 9) continue;
        const x1 = px + Math.cos(a) * l, y1 = py + Math.sin(a) * l, e = s0 + .05 + l / 900;
        segs.push({ x0: px, y0: py, x1, y1, s: s0, e });
        n++;
        q.push([x1, y1, a + rand(-.15, .15), l * .8, depth, e]);
        if (depth < 2) {
          if (Math.random() < .85) q.push([x1, y1, a + rand(.9, 1.15), l * .5, depth + 1, e]);      // 六角形の結晶のように約60度で枝わかれ
          if (Math.random() < .85) q.push([x1, y1, a - rand(.9, 1.15), l * .5, depth + 1, e]);
        }
      }
    };
    for (let i = 0; i < 12; i++) tree(rand(0, W), 0, Math.PI / 2 + rand(-.35, .35), rand(12, 24), rand(0, .3));
    for (let i = 0; i < 9; i++) { tree(0, rand(0, H * .8), rand(-.35, .35), rand(12, 24), rand(0, .3)); tree(W, rand(0, H * .8), Math.PI + rand(-.35, .35), rand(12, 24), rand(0, .3)); }
    let mx = 0;
    segs.forEach(s => { if (s.e > mx) mx = s.e; });
    segs.forEach(s => { s.s /= mx; s.e /= mx; });
    return segs;
  }
  function drawFrost(ctx, segs, g, alpha) {
    if (alpha <= .01) return;
    ctx.globalAlpha = 1;
    ctx.lineCap = 'round';
    for (const [w, a, col] of [[2.2, .1, '120,200,255'], [.8, .45, '240,250,255']]) {
      ctx.lineWidth = w;
      ctx.strokeStyle = `rgba(${col},${a * alpha})`;
      ctx.beginPath();
      for (const s of segs) {
        if (s.s >= g) continue;
        const f = clamp01((g - s.s) / (s.e - s.s));
        ctx.moveTo(s.x0, s.y0);
        ctx.lineTo(lerp(s.x0, s.x1, f), lerp(s.y0, s.y1, f));
      }
      ctx.stroke();
    }
  }
  // 氷の柱（六角柱の結晶。左右の面・稜線・先端を、明るさを変えて描くと立体に見える）
  function drawCrystal(ctx, c, h, a) {
    if (h < 2 || a <= .01) return;
    const x = c.x, g = c.g, w = c.w, sy = g - h * .74, tip = [x + c.lean, g - h];
    const BL = [x - w / 2, g], BR = [x + w / 2, g], BM = [x + w * .05, g + w * .12];
    const SL = [x - w / 2 + c.lean * .35, sy], SR = [x + w / 2 + c.lean * .35, sy], TM = [x + c.lean * .35 + w * .05, sy + h * .04];
    const face = (pts, top, bot) => {
      const gr = ctx.createLinearGradient(0, g, 0, tip[1]);
      gr.addColorStop(0, bot);
      gr.addColorStop(1, top);
      ctx.fillStyle = gr;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.fill();
    };
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    face([BL, BM, TM, SL], `rgba(225,246,255,${.78 * a})`, `rgba(125,195,240,${.6 * a})`);
    face([BM, BR, SR, TM], `rgba(165,215,248,${.75 * a})`, `rgba(70,140,205,${.6 * a})`);
    face([SL, TM, tip], `rgba(245,252,255,${.9 * a})`, `rgba(245,252,255,${.9 * a})`);
    face([TM, SR, tip], `rgba(190,228,252,${.85 * a})`, `rgba(190,228,252,${.85 * a})`);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    strokePts(ctx, [[BL, BM, BR, SR, tip, SL, BL]], 1.2, `rgba(255,255,255,${.85 * a})`);
    strokePts(ctx, [[BM, TM, tip], [SL, TM, SR]], 1.5, `rgba(255,255,255,${.9 * a})`);
    strokePts(ctx, [[[x - w * .28, g - h * .05], [x - w * .2 + c.lean * .3, sy + h * .02]]], 1.6, `rgba(255,255,255,${.6 * a})`);
    ctx.globalCompositeOperation = 'lighter';
    strokePts(ctx, [[BL, SL, tip, SR, BR]], 5, `rgba(120,200,255,${.12 * a})`);
  }

  function freezerFx(img) {
    const st = introStage(img); if (!st) return;
    const IN = INTROS.freezer, T = IN.ms, SH = IN.bgmAt;
    const { ctx, W, H, cx, cy, base } = st;
    const bw = Math.max(st.rect.w, base), bh = Math.max(st.rect.h, base);
    const ground = Math.max(cy, Math.min(H - 16, st.rect.bottom - 6));
    const frost = genFrost(W, H);
    const dustS = softSprite(225, 242, 255, .25), fogS = softSprite(160, 200, 230, .12), fogL = softSprite(190, 225, 250, .12), flashS = softSprite(220, 245, 255, .2);

    // 氷の柱（中央ほど高く）
    const crystals = [];
    const NC = 13;
    for (let i = 0; i < NC; i++) {
      const k = i / (NC - 1), mid = 1 - Math.abs(k - .5) * 2, w = bw * rand(.09, .14);
      crystals.push({ x: cx + (k - .5) * bw * 1.25 + rand(-8, 8), g: ground + rand(-4, 6), w, h: bh * (.18 + mid * .36) * rand(.8, 1.2), lean: (k - .5) * w * 1.1 + rand(-.25, .25) * w, t0: 650 + Math.abs(k - .5) * 700 + rand(0, 140) });
    }
    crystals.sort((a, b) => a.g - b.g);
    // 氷塊（ボスを閉じこめる、面のある結晶）
    const rx = bw * .47, ry = bh * .52, NV = 11, verts = [];
    for (let i = 0; i < NV; i++) { const a = i / NV * TAU + rand(-.12, .12), rr = rand(.88, 1.08); verts.push([Math.cos(a) * rx * rr, Math.sin(a) * ry * rr, a]); }
    const facets = verts.map((v, i) => { const n = verts[(i + 1) % NV], am = (v[2] + n[2] + (i === NV - 1 ? TAU : 0)) / 2, lt = .5 + .5 * Math.cos(am + 2.3); return { a: v, b: n, lt, al: .1 + .14 * lt }; });
    const cracks = [];
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + rand(-.3, .3), R = Math.max(rx, ry) * rand(.8, 1.05); cracks.push(jag(cx, cy, cx + Math.cos(a) * R, cy + Math.sin(a) * R, 6, 11)); }
    const glints = [0, 3, 7].map(i => ({ v: verts[i], ph: rand(0, 6) }));
    // 雪・霧
    const snow = [];
    for (let i = 0; i < 46; i++) snow.push({ x: rand(0, W), y: rand(-H, H), vy: rand(40, 110), sz: rand(1.5, 4), ph: rand(0, 6), al: rand(.55, 1) });
    const fogs = [];
    for (let i = 0; i < 8; i++) fogs.push({ x: rand(0, W), y: rand(.62, .95) * H, s: rand(.9, 1.4) * W, v: rand(-14, 14), ph: rand(0, 6) });
    // 砕けたあとのかけら・氷の粉・霧
    const shards = [], dust = [], mist = [];
    let shattered = false;

    introSE('water', 700);
    introSE('water', SH);
    introSE('skillk', SH);
    introShake(SH, 7, 560);

    introRun(st, T, (t, dt) => {
      const d = sstep(t, 0, 450) * (1 - sstep(t, T * .66, T - 150));
      const g = sstep(t, 150, 1700);
      const frostA = 1 - sstep(t, SH + 100, SH + 900);
      const fade = 1 - sstep(t, T - 600, T - 130);

      // 冷気の暗さ
      ctx.globalCompositeOperation = 'source-over';
      const gd = ctx.createRadialGradient(cx, H * .45, 0, cx, H * .45, Math.max(W, H) * .9);
      gd.addColorStop(0, `rgba(30,80,140,${.35 * d})`);
      gd.addColorStop(1, `rgba(4,16,44,${.82 * d})`);
      ctx.globalAlpha = 1;
      ctx.fillStyle = gd;
      ctx.fillRect(0, 0, W, H);
      // 画面のふちが白く凍る
      const edge = (x0, y0, x1, y1, rx0, ry0, rw0, rh0) => {
        const gr = ctx.createLinearGradient(x0, y0, x1, y1);
        gr.addColorStop(0, `rgba(205,235,255,${.55 * g * frostA})`);
        gr.addColorStop(1, 'rgba(205,235,255,0)');
        ctx.fillStyle = gr;
        ctx.fillRect(rx0, ry0, rw0, rh0);
      };
      edge(0, 0, 0, H * .22, 0, 0, W, H * .22);
      edge(0, H, 0, H * .78, 0, H * .78, W, H * .22);
      edge(0, 0, W * .22, 0, 0, 0, W * .22, H);
      edge(W, 0, W * .78, 0, W * .78, 0, W * .22, H);
      // 低くただよう冷気
      fogs.forEach(f => {
        blob(ctx, fogS, f.x + f.v * t / 1000 + Math.sin(t * .0008 + f.ph) * 20, f.y, f.s, .16 * d);
      });
      ctx.globalCompositeOperation = 'lighter';
      drawFrost(ctx, frost, g, frostA * d);
      fogs.forEach(f => blob(ctx, fogL, f.x + f.v * t / 1000 + Math.sin(t * .0008 + f.ph) * 20, f.y - 10, f.s * .8, .07 * d));
      // 舞う雪
      snow.forEach(p => {
        p.y += p.vy * dt;
        if (p.y > H + 10) p.y = -10;
        const x = p.x + Math.sin(t * .0012 + p.ph) * 18;
        blob(ctx, dustS, x, p.y, p.sz * 3.2, p.al * .8 * d * fade);
      });

      // 地面から氷の柱が生える → 氷塊に閉じこめられる（砕ける前まで）
      if (t < SH) {
        crystals.forEach(c => drawCrystal(ctx, c, c.h * easeOutBack(ramp(t, c.t0, c.t0 + 520)), .85));
        const bs = lerp(.4, 1, easeOutBack(ramp(t, 700, 1350))), ba = sstep(t, 700, 1100);
        if (ba > .01) {
          const P = verts.map(v => [cx + v[0] * bs, cy + v[1] * bs]);
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = 1;
          const gr = ctx.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry);
          gr.addColorStop(0, `rgba(235,250,255,${.34 * ba})`);
          gr.addColorStop(1, `rgba(90,160,225,${.3 * ba})`);
          ctx.fillStyle = gr;
          ctx.beginPath();
          ctx.moveTo(P[0][0], P[0][1]);
          for (let i = 1; i < NV; i++) ctx.lineTo(P[i][0], P[i][1]);
          ctx.closePath();
          ctx.fill();
          facets.forEach((f, i) => {
            const a = P[i], b = P[(i + 1) % NV];
            ctx.fillStyle = `rgba(${190 + 40 * f.lt | 0},${232 + 18 * f.lt | 0},255,${f.al * ba})`;
            ctx.beginPath();
            ctx.moveTo(cx, cy); ctx.lineTo(a[0], a[1]); ctx.lineTo(b[0], b[1]);
            ctx.closePath();
            ctx.fill();
          });
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          const ring = P.concat([P[0]]);
          strokePts(ctx, P.map(p => [[cx, cy], p]), 1, `rgba(255,255,255,${.3 * ba})`);
          strokePts(ctx, [ring], 2.2, `rgba(245,253,255,${.9 * ba})`);
          ctx.globalCompositeOperation = 'lighter';
          strokePts(ctx, [ring], 8, `rgba(120,200,255,${.14 * ba})`);
          // きらりと光る
          glints.forEach(gl => {
            const tw = Math.max(0, Math.sin(t * .006 + gl.ph)) * ba;
            if (tw < .05) return;
            const x = cx + gl.v[0] * bs, y = cy + gl.v[1] * bs, L = 16 * tw;
            blob(ctx, flashS, x, y, 30 * tw, .9);
            ctx.globalAlpha = 1;
            strokePts(ctx, [[[x - L, y], [x + L, y]], [[x, y - L], [x, y + L]]], 1.4, `rgba(255,255,255,${tw})`);
          });
          // ひび割れ（砕ける直前に走る）
          if (t > SH - 430) {
            ctx.globalCompositeOperation = 'source-over';
            cracks.forEach((c, i) => {
              const f = ramp(t, SH - 420 + i * 40, SH - 120 + i * 40), pts = partial(c, f);
              if (pts.length < 2) return;
              ctx.globalAlpha = 1;
              strokePts(ctx, [pts], 3.4, 'rgba(150,220,255,.3)');
              strokePts(ctx, [pts], 1.5, 'rgba(255,255,255,.95)');
            });
          }
        }
      }

      // 砕け散る瞬間
      if (!shattered && t >= SH) {
        shattered = true;
        for (let i = 0; i < 80; i++) {
          const a = rand(0, TAU), rr = Math.sqrt(Math.random()), px = cx + Math.cos(a) * rx * rr, py = cy + Math.sin(a) * ry * rr, s = rand(.035, .11) * bw, nv = Math.random() < .5 ? 3 : 4, sh = [];
          const a0 = rand(0, TAU);
          for (let j = 0; j < nv; j++) { const aa = a0 + j / nv * TAU + rand(-.4, .4), r = s * rand(.55, 1.1); sh.push([Math.cos(aa) * r, Math.sin(aa) * r]); }
          const dir = Math.atan2(py - cy, px - cx), sp = rand(180, 620);
          shards.push({ x: px, y: py, vx: Math.cos(dir) * sp, vy: Math.sin(dir) * sp - rand(40, 160), sh, rot: rand(0, TAU), spin: rand(-8, 8), ph: rand(0, 6), age: 0, life: rand(1, 1.7) });
        }
        crystals.forEach(c => {          // 氷の柱も砕けて、小さなかけらになる
          for (let j = 0; j < 3; j++) {
            const s = c.w * rand(.5, 1), sh = [];
            const a0 = rand(0, TAU);
            for (let q = 0; q < 3; q++) { const aa = a0 + q / 3 * TAU + rand(-.4, .4), r = s * rand(.6, 1.1); sh.push([Math.cos(aa) * r, Math.sin(aa) * r]); }
            shards.push({ x: c.x + rand(-.4, .4) * c.w, y: c.g - rand(.1, .8) * c.h, vx: rand(-260, 260), vy: -rand(80, 420), sh, rot: rand(0, TAU), spin: rand(-8, 8), ph: rand(0, 6), age: 0, life: rand(.9, 1.5) });
          }
        });
        for (let i = 0; i < 100; i++) {
          const a = rand(0, TAU), sp = rand(80, 420);
          dust.push({ x: cx + rand(-.4, .4) * rx, y: cy + rand(-.4, .4) * ry, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, sz: rand(1.5, 3.8), age: 0, life: rand(1.1, 2.2), ph: rand(0, 6) });
        }
        for (let i = 0; i < 9; i++) { const a = rand(0, TAU), sp = rand(80, 200); mist.push({ x: cx, y: cy + rand(-.2, .3) * bh, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .5, s0: rand(140, 220), age: 0, life: 1.4 }); }
      }
      if (shattered) {
        // 冷気のもや
        ctx.globalCompositeOperation = 'source-over';
        for (let i = mist.length - 1; i >= 0; i--) {
          const m = mist[i];
          m.age += dt;
          if (m.age >= m.life) { mist.splice(i, 1); continue; }
          const a = m.age / m.life;
          m.vx *= Math.exp(-1.5 * dt); m.vy *= Math.exp(-1.5 * dt);
          m.x += m.vx * dt; m.y += m.vy * dt;
          blob(ctx, fogS, m.x, m.y, m.s0 * (1 + 1.2 * a), .32 * (1 - a) * fade);
        }
        // 氷のかけら（回りながら飛び、光をはね返す）
        for (let i = shards.length - 1; i >= 0; i--) {
          const p = shards[i];
          p.age += dt;
          if (p.age >= p.life) { shards.splice(i, 1); continue; }
          p.vy += 620 * dt;
          p.vx *= Math.exp(-.5 * dt);
          p.x += p.vx * dt; p.y += p.vy * dt;
          const rot = p.rot + p.spin * p.age, c = Math.cos(rot), s = Math.sin(rot), a = p.age / p.life, al = 1 - sstep(a, .55, 1);
          const br = .55 + .45 * Math.abs(Math.cos(rot * 1.7 + p.ph));
          const pts = p.sh.map(v => [p.x + v[0] * c - v[1] * s, p.y + v[0] * s + v[1] * c]);
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = 1;
          ctx.fillStyle = `rgba(${120 + 100 * br | 0},${185 + 55 * br | 0},255,${.5 * al * fade})`;
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let j = 1; j < pts.length; j++) ctx.lineTo(pts[j][0], pts[j][1]);
          ctx.closePath();
          ctx.fill();
          ctx.lineJoin = 'round';
          strokePts(ctx, [pts.concat([pts[0]])], .8, `rgba(235,250,255,${.55 * al * fade})`);
          if (br > .93) { ctx.globalCompositeOperation = 'lighter'; blob(ctx, flashS, p.x, p.y, 26, .9 * al * fade); }
        }
        // 氷の粉（きらきら光りながら舞う）
        ctx.globalCompositeOperation = 'lighter';
        for (let i = dust.length - 1; i >= 0; i--) {
          const p = dust[i];
          p.age += dt;
          if (p.age >= p.life) { dust.splice(i, 1); continue; }
          p.vx *= Math.exp(-1.8 * dt); p.vy *= Math.exp(-1.8 * dt);
          p.vy += 40 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          const a = p.age / p.life, tw = .5 + .5 * Math.sin(t * .03 + p.ph * 7);
          blob(ctx, dustS, p.x, p.y, p.sz * 3.6, (1 - a) * (.4 + .6 * tw) * fade);
        }
        // 閃光と衝撃の輪
        const fu = t - SH + 40;
        if (fu > 0) {
          const fa = .6 * Math.exp(-fu / 90);
          if (fa > .01) { ctx.globalAlpha = 1; ctx.fillStyle = `rgba(210,240,255,${fa * .6})`; ctx.fillRect(0, 0, W, H); blob(ctx, flashS, cx, cy, base * 2.4, fa); }
        }
        const ur = t - SH;
        if (ur > 0 && ur < 700) {
          const k = ur / 700, a = Math.pow(1 - k, 1.8) * .4, ring = circlePts(cx, cy, lerp(base * .25, W * .7, 1 - (1 - k) * (1 - k)), 64);
          ctx.globalAlpha = 1;
          strokePts(ctx, [ring], 9, `rgba(120,200,255,${a * .25})`);
          strokePts(ctx, [ring], 2.6, `rgba(225,246,255,${a})`);
        }
      }
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ============================================================
  // ★ 属性別のボス登場演出：共通の部品 ★
  //   iPhone などで落ちないための工夫（見た目はほぼ同じ）
  //     ・canvas の解像度をおさえる（dpr 1.5 まで。ふんわりした演出なので違いはほとんど出ない）
  //     ・粒子の数に上限をつける
  //     ・端末が重いと感じたら、演出のとちゅうで自動的に粒子を減らす（qMeter）
  //     ・blur / shadowBlur は使わず、あらかじめ作った光の玉の絵を重ねるだけ
  // ============================================================
  const ATTR_LOW_END = (() => {
    try {
      const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      return !!(ios || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4));
    } catch (e) { return false; }
  })();
  const ATTR_DPR = ATTR_LOW_END ? 1.25 : 1.5;

  // 画面の重さを見て、粒子の量（q: 0.45〜1）を決める。一度下がったら戻さない
  function qMeter() {
    let ema = .016, q = BOSS_ATTR_INTRO.lite ? .5 : (ATTR_LOW_END ? .75 : 1);
    return {
      q: () => q,
      n: k => Math.max(1, Math.round(k * q)),
      tick(dt) {
        if (dt <= 0) return;
        ema = ema * .85 + dt * .15;
        const target = ema < .026 ? 1 : ema < .036 ? .7 : .45;
        if (target < q && !BOSS_ATTR_INTRO.lite) q = target;
      }
    };
  }

  // 回転・つぶれ・アンカー指定つきで絵を1枚置く（風の筋・葉っぱ・光の筋・泡など）。ay: 0＝上端が基準 / .5＝中心
  function xf(ctx, dpr, spr, x, y, w, h, ang, alpha, sy, ay) {
    if (alpha <= .004 || w <= .5) return;
    const c = Math.cos(ang), s = Math.sin(ang), k = sy == null ? 1 : sy;
    ctx.globalAlpha = alpha > 1 ? 1 : alpha;
    ctx.setTransform(c * dpr, s * dpr, -s * k * dpr, c * k * dpr, x * dpr, y * dpr);
    ctx.drawImage(spr, -w / 2, -h * (ay == null ? .5 : ay), w, h);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // 縁がやわらかい細長い光の筋（上が明るく、下へすっと消える）
  const _sprX = {};
  function raySprite(r, g, b) {
    const key = 'ray' + r + ',' + g + ',' + b;
    if (_sprX[key]) return _sprX[key];
    const c = document.createElement('canvas');
    c.width = 32; c.height = 256;
    const x = c.getContext('2d');
    const gr = x.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, `rgba(${r},${g},${b},.95)`);
    gr.addColorStop(.35, `rgba(${r},${g},${b},.38)`);
    gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
    x.fillStyle = gr;
    x.fillRect(0, 0, 32, 256);
    x.globalCompositeOperation = 'destination-in';
    const gh = x.createLinearGradient(0, 0, 32, 0);
    gh.addColorStop(0, 'rgba(0,0,0,0)'); gh.addColorStop(.5, 'rgba(0,0,0,1)'); gh.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = gh;
    x.fillRect(0, 0, 32, 256);
    return (_sprX[key] = c);
  }
  // 木の葉（先がとがった形＋葉脈）
  function leafSprite(r, g, b) {
    const key = 'leaf' + r + ',' + g + ',' + b;
    if (_sprX[key]) return _sprX[key];
    const c = document.createElement('canvas');
    c.width = 40; c.height = 24;
    const x = c.getContext('2d');
    x.beginPath();
    x.moveTo(2, 12); x.quadraticCurveTo(14, -3, 38, 12); x.quadraticCurveTo(14, 27, 2, 12);
    x.closePath();
    const gr = x.createLinearGradient(0, 0, 0, 24);
    gr.addColorStop(0, `rgb(${Math.min(255, r + 55)},${Math.min(255, g + 45)},${Math.min(255, b + 30)})`);
    gr.addColorStop(1, `rgb(${r},${g},${b})`);
    x.fillStyle = gr;
    x.fill();
    x.strokeStyle = 'rgba(235,255,215,.6)';
    x.lineWidth = 1;
    x.beginPath(); x.moveTo(3, 12); x.lineTo(33, 12); x.stroke();
    return (_sprX[key] = c);
  }
  // 泡（うすい玉＋ふちの輪＋ハイライト）
  function bubbleSprite() {
    if (_sprX.bubble) return _sprX.bubble;
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const x = c.getContext('2d');
    const gr = x.createRadialGradient(16, 16, 2, 16, 16, 15);
    gr.addColorStop(0, 'rgba(200,235,255,.04)'); gr.addColorStop(.8, 'rgba(200,235,255,.16)'); gr.addColorStop(1, 'rgba(220,245,255,.5)');
    x.fillStyle = gr;
    x.beginPath(); x.arc(16, 16, 15, 0, TAU); x.fill();
    x.strokeStyle = 'rgba(235,248,255,.85)'; x.lineWidth = 1.4;
    x.beginPath(); x.arc(16, 16, 14.2, 0, TAU); x.stroke();
    x.fillStyle = 'rgba(255,255,255,.9)';
    x.beginPath(); x.ellipse(10.5, 9.5, 3.6, 2.2, -.7, 0, TAU); x.fill();
    return (_sprX.bubble = c);
  }

  // 敵エリアに重ねる暗がり（中心がうすく、まわりが濃い）
  function attrVignette(ctx, W, H, cx, cy, inRGB, inA, outRGB, outA) {
    const gd = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .9);
    gd.addColorStop(0, `rgba(${inRGB},${inA})`);
    gd.addColorStop(1, `rgba(${outRGB},${outA})`);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = gd;
    ctx.fillRect(0, 0, W, H);
  }
  // 姿があらわれる瞬間の閃光（画面全体のうす塗り＋ボスの中心の強い光）
  function attrFlash(ctx, W, H, cx, cy, base, spr, rgb, t, RV, k) {
    const fu = t - RV + 40;
    if (fu <= 0) return;
    const fa = k * Math.exp(-fu / 80);
    if (fa <= .01) return;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 1;
    ctx.fillStyle = `rgba(${rgb},${fa * .4})`;
    ctx.fillRect(0, 0, W, H);
    blob(ctx, spr, cx, cy, base * 2.1, fa);
  }
  // 広がる衝撃の輪
  function attrRing(ctx, cx, cy, base, W, t, RV, dur, rgbOut, rgbIn, k) {
    const ur = t - RV;
    if (ur <= 0 || ur >= dur) return;
    const u = ur / dur, a = Math.pow(1 - u, 1.8) * (k || .4), ring = circlePts(cx, cy, lerp(base * .3, W * .72, 1 - (1 - u) * (1 - u)), 48);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 1;
    strokePts(ctx, [ring], 10, `rgba(${rgbOut},${a * .25})`);
    strokePts(ctx, [ring], 2.6, `rgba(${rgbIn},${a * .7})`);
  }
  // きらり（十字の光）
  function glint(ctx, x, y, L, a, rgb) {
    if (a <= .02) return;
    ctx.globalAlpha = 1;
    strokePts(ctx, [[[x - L, y], [x + L, y]], [[x, y - L], [x, y + L]]], 1.3, `rgba(${rgb},${Math.min(1, a)})`);
  }

  // ── 火属性：炎 ───────────────────────────────────────────
  //   足もとから火柱が7本立ち、ボスのほうへ寄りあつまって、ひとつの大きな火柱になり、爆ぜる
  function attrFireFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.attrFire, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base } = st;
    const bw = Math.max(st.rect.w, base * .8);
    const gy = Math.min(H + 8, st.rect.bottom + 10);
    const ps = [], MAXP = 420;
    const add = (p, force) => { if (force || ps.length < MAXP * M.q()) ps.push(p); };
    const NP = 7, pil = [];
    for (let i = 0; i < NP; i++) { const k = i - (NP - 1) / 2; pil.push({ x0: cx + k * bw * .36, t0: 100 + Math.abs(k) * 130 + rand(0, 60), acc: 0 }); }
    const acc = { em: 0, sm: 0 };
    let burst = false;
    const smokeS = softSprite(38, 28, 24, .35), emberS = softSprite(255, 205, 110, .15), heatS = softSprite(255, 120, 30, .35), orbS = softSprite(255, 190, 80, .3), coreS = softSprite(255, 250, 220, .2);

    introSE('fire', 450);
    introSE('fire', RV);
    introSE('skillk', RV);
    introShake(RV, 10, 700);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), fade = 1 - sstep(t, T - 650, T - 130);
      // ── 発生 ──
      pil.forEach(p => {
        const pw = sstep(t, p.t0, p.t0 + 280) * (1 - sstep(t, RV - 90, RV + 30));
        p.pw = pw;
        p.x = lerp(p.x0, cx, sstep(t, 650, RV - 60));        // 火柱がボスへ寄ってくる
        if (pw < .02) return;
        p.acc += 46 * pw * q * dt;
        while (p.acc >= 1) {
          p.acc--;
          add({ k: 'f', x: p.x + rand(-14, 14), y: gy + rand(0, 10), vx: rand(-30, 30), vy: -rand(520, 880) * (.65 + .35 * pw), age: 0, life: rand(.55, .95), s0: rand(30, 54) * (.8 + .4 * sstep(t, 650, RV)), asp: 1.7, drag: .7, turb: 240, seed: rand(0, 99), al: .42 });
        }
      });
      acc.em += 24 * q * dt * sstep(t, 100, 700); acc.sm += 8 * q * dt;
      while (acc.em >= 1) { acc.em--; add({ k: 'e', x: rand(0, W), y: H, vx: rand(-20, 20), vy: -rand(90, 260), age: 0, life: rand(1.4, 2.8), s0: rand(2.5, 4.5), seed: rand(0, 99) }); }
      while (acc.sm >= 1) { acc.sm--; add({ k: 's', x: rand(0, W), y: H * (1 - rand(.3, .55)), vx: rand(-12, 12), vy: -rand(40, 90), age: 0, life: rand(1.6, 2.4), s0: rand(70, 110), seed: rand(0, 99) }); }
      // 爆発：大きな火柱が立ちのぼり、火の玉が四方へ
      if (!burst && t >= RV) {
        burst = true;
        for (let i = 0; i < 28; i++) add({ k: 'f', x: cx + rand(-.2, .2) * bw, y: gy + rand(0, 14), vx: rand(-60, 60), vy: -rand(800, 1250), age: 0, life: rand(.6, 1.0), s0: rand(58, 100), asp: 1.9, drag: .8, turb: 160, seed: rand(0, 99), al: .42 }, true);
        const nb = M.n(80);
        for (let i = 0; i < nb; i++) {
          const a = Math.random() < .6 ? rand(-Math.PI * .95, -Math.PI * .05) : rand(0, TAU), sp = Math.pow(Math.random(), .6) * 540 + 80;
          add({ k: 'f', x: cx + rand(-14, 14), y: cy + rand(-14, 14), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, age: 0, life: rand(.5, .9), s0: rand(46, 92), asp: 1, asp1: .2, drag: 1.8, buoy: 150, turb: 140, seed: rand(0, 99), al: .36, c1: .95 }, true);
        }
        for (let i = 0; i < M.n(14); i++) { const a = rand(0, TAU), sp = rand(80, 240); add({ k: 's', x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, age: 0, life: rand(1.4, 2.2), s0: rand(80, 130), seed: rand(0, 99) }, true); }
        for (let i = 0; i < M.n(32); i++) { const a = rand(0, TAU), sp = rand(200, 650); add({ k: 'e', x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, age: 0, life: rand(1.1, 2.2), s0: rand(3, 5), seed: rand(0, 99), fast: 1 }, true); }
      }
      // ── 更新 ──
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.age += dt;
        if (p.age >= p.life) { ps.splice(i, 1); continue; }
        if (p.k === 'f') { const f = Math.exp(-(p.drag || .3) * dt); p.vx *= f; p.vy *= f; p.vx += wob(p.y * .011 + p.seed + t * .0028) * p.turb * dt; if (p.buoy) p.vy -= p.buoy * dt; }
        else if (p.k === 's') { p.vx += wob(p.y * .01 + p.seed + t * .002) * 60 * dt; p.vx *= Math.exp(-.5 * dt); p.vy *= Math.exp(-.5 * dt); }
        else { p.vx += wob(p.y * .02 + p.seed + t * .004) * 180 * dt; if (p.fast) { p.vx *= Math.exp(-1.2 * dt); p.vy *= Math.exp(-1.2 * dt); } p.vy -= 30 * dt; }
        p.x += p.vx * dt; p.y += p.vy * dt;
      }
      // ── 描画 ──
      const dd = sstep(t, 0, 420) * (1 - sstep(t, T - 900, T - 150));
      attrVignette(ctx, W, H, cx, H * .6, '90,16,2', .32 * dd, '14,1,0', .84 * dd);
      for (const p of ps) {
        if (p.k !== 's') continue;
        const a = p.age / p.life;
        blob(ctx, smokeS, p.x, p.y, p.s0 * (1 + 1.2 * a), .22 * Math.pow(Math.sin(Math.PI * a), .8) * fade);
      }
      ctx.globalCompositeOperation = 'lighter';
      const flick = .9 + .1 * Math.sin(t * .05) + .05 * Math.sin(t * .13);
      pil.forEach(p => { if (p.pw > .02) blob(ctx, heatS, p.x, gy, 190 * p.pw, .55 * p.pw * flick * fade); });   // 火柱の根もとの熱
      blob(ctx, heatS, W / 2, H, W * 2, .3 * sstep(t, 100, 900) * (1 - sstep(t, T - 1300, T - 600)) * fade);
      for (const p of ps) {
        const a = p.age / p.life;
        if (p.k === 'f') {
          const w = p.s0 * (1 + .1 * a - .85 * a * a);
          blobXY(ctx, fireSprite(a * (p.c1 || 1) * 19), p.x, p.y, w, w * ((p.asp || 1.6) + (p.asp1 || 0) * a), p.al * (1 - a) * fade);
        } else if (p.k === 'e') {
          const tw = .65 + .35 * Math.sin(t * .018 + p.seed * 10);
          blobXY(ctx, emberS, p.x, p.y, p.s0 * 1.2, p.s0 * (p.fast ? 4 : 3), .65 * tw * (1 - a * a * a) * fade);
        }
      }
      const orb = sstep(t, 800, RV);                         // 集まった炎の玉
      if (orb > 0 && t < RV + 160) blob(ctx, orbS, cx, cy, base * 1.15 * orb * (1 + .06 * Math.sin(t * .03)), .55 * orb * (1 - sstep(t, RV, RV + 160)));
      attrFlash(ctx, W, H, cx, cy, base, coreS, '255,236,190', t, RV, .72);
      attrRing(ctx, cx, cy + base * .08, base, W, t, RV, 650, '255,150,40', '255,220,150', .42);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── 水属性：水 ───────────────────────────────────────────
  //   足もとから水がせり上がり、ボスが水に沈む → 水柱がはじけて、水しぶきが四方へ飛び散る
  function attrWaterFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.attrWater, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base, dpr } = st;
    const bw = Math.max(st.rect.w, base * .8), bh = Math.max(st.rect.h, base);
    const topY = Math.max(H * .14, cy - bh * .2);                 // 水面の高さ（ボスの胸あたり）
    const groundY = Math.min(H - 10, st.rect.bottom - 4);
    const bubS = bubbleSprite(), mistS = softSprite(205, 235, 255, .3), glowS = softSprite(110, 195, 255, .3), flashS = softSprite(225, 245, 255, .2), rayS = raySprite(150, 215, 255), dustS = softSprite(225, 242, 255, .25);
    const bubs = [];
    for (let i = 0; i < 24; i++) bubs.push({ x: rand(0, W), y: rand(0, H), vy: rand(60, 160), s: rand(6, 17), ph: rand(0, 6) });
    const rays = [];
    for (let i = 0; i < 5; i++) rays.push({ x: W * (.1 + .2 * i) + rand(-20, 20), ang: rand(-.3, -.1), w: rand(40, 90), ph: rand(0, 6) });
    const drops = [], mists = [];
    let burst = false;

    introSE('water', 350);
    introSE('water', RV);
    introSE('skillk', RV);
    introShake(RV, 8, 650);

    const wavePts = (t, y0, amp, k, sp, ph) => {
      const p = [];
      for (let x = -14; x <= W + 14; x += 14) p.push([x, y0 + Math.sin(x * k + t * sp + ph) * amp + Math.sin(x * k * 2.1 - t * sp * .7 + ph * 2) * amp * .45]);
      return p;
    };
    const fillWave = (pts, lv, c0, c1) => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], H + 4);
      for (let i = 0; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.lineTo(pts[pts.length - 1][0], H + 4);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, lv - 20, 0, H);
      g.addColorStop(0, c0); g.addColorStop(1, c1);
      ctx.fillStyle = g;
      ctx.fill();
    };

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q();
      const d = sstep(t, 0, 380) * (1 - sstep(t, T - 800, T - 150)), fade = 1 - sstep(t, T - 600, T - 120);
      const rise = sstep(t, 80, 1050), swell = sstep(t, RV - 280, RV), drop = sstep(t, RV, RV + 520);
      const lv = t < RV ? lerp(H + 24, topY, rise) - 16 * swell : lerp(topY - 16, H + 40, drop);
      const depth = 1 - drop;

      attrVignette(ctx, W, H, cx, cy, '14,70,130', .3 * d, '2,12,40', .84 * d);
      // 水面から差しこむ光
      ctx.globalCompositeOperation = 'lighter';
      rays.forEach(r => xf(ctx, dpr, rayS, r.x + Math.sin(t * .0007 + r.ph) * 14, -10, r.w, H * 1.2, r.ang + Math.sin(t * .0009 + r.ph) * .05, .17 * rise * depth * d, 1, 0));

      if (lv < H + 8) {
        const amp = 7 * (1 + 1.5 * swell);                        // 爆ぜる前は波が高まる
        const back = wavePts(t, lv - 11, amp * .9, .017, .0019, 1.3), front = wavePts(t, lv, amp, .021, .0026, 0);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
        fillWave(back, lv, `rgba(40,115,205,${.26 * d})`, `rgba(8,50,135,${.48 * d})`);
        // 泡（水の中でゆらゆらのぼる）
        ctx.globalCompositeOperation = 'lighter';
        const nb = Math.round(bubs.length * q);
        for (let i = 0; i < nb; i++) {
          const b = bubs[i];
          b.y -= b.vy * dt;
          if (b.y < lv) { b.y = H + rand(4, 60); b.x = rand(0, W); }
          blob(ctx, bubS, b.x + Math.sin(t * .003 + b.ph) * 8, b.y, b.s, .85 * d * depth);
        }
        ctx.globalCompositeOperation = 'source-over';
        fillWave(front, lv, `rgba(95,180,242,${.3 * d})`, `rgba(18,80,172,${.5 * d})`);
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        strokePts(ctx, [front], 7, `rgba(120,200,255,${.12 * d})`);
        strokePts(ctx, [front], 2, `rgba(225,247,255,${.8 * d})`);
      }

      // 爆ぜる：水柱が吹きあがり、しぶきが飛び散る
      if (!burst && t >= RV) {
        burst = true;
        const n = M.n(66);
        for (let i = 0; i < n; i++) {
          const a = rand(-Math.PI * .97, -Math.PI * .03), sp = rand(260, 840);
          drops.push({ x: cx + rand(-.35, .35) * bw, y: cy + rand(-.1, .45) * bh, vx: Math.cos(a) * sp * .8, vy: Math.sin(a) * sp, age: 0, life: rand(.7, 1.3) });
        }
        for (let i = 0; i < M.n(11); i++) mists.push({ x: cx + rand(-.4, .4) * bw, y: cy + rand(0, .4) * bh, vx: rand(-170, 170), vy: -rand(80, 270), s0: rand(110, 200), age: 0, life: rand(.7, 1.1) });
      }
      // 水面（地面）に広がる波紋
      for (let k = 0; k < 3; k++) {
        const u = (t - RV - k * 110) / 720;
        if (u <= 0 || u >= 1) continue;
        const rx = lerp(base * .2, W * .78, 1 - (1 - u) * (1 - u)), a = Math.pow(1 - u, 1.6) * .6;
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 1;
        ctx.lineWidth = 6; ctx.strokeStyle = `rgba(120,200,255,${a * .18})`;
        ctx.beginPath(); ctx.ellipse(cx, groundY, rx, rx * .26, 0, 0, TAU); ctx.stroke();
        ctx.lineWidth = 2.2; ctx.strokeStyle = `rgba(228,248,255,${a})`;
        ctx.beginPath(); ctx.ellipse(cx, groundY, rx, rx * .26, 0, 0, TAU); ctx.stroke();
      }
      if (burst) {
        for (let i = mists.length - 1; i >= 0; i--) {                          // 水けむり
          const m = mists[i];
          m.age += dt;
          if (m.age >= m.life) { mists.splice(i, 1); continue; }
          const a = m.age / m.life;
          m.vx *= Math.exp(-1.6 * dt); m.vy *= Math.exp(-1.6 * dt);
          m.x += m.vx * dt; m.y += m.vy * dt;
          blob(ctx, mistS, m.x, m.y, m.s0 * (1 + a), .34 * (1 - a) * fade);
        }
        const segs = [];
        for (let i = drops.length - 1; i >= 0; i--) {                          // しぶき（速さにそった細い筋）
          const p = drops[i];
          p.age += dt;
          if (p.age >= p.life) { drops.splice(i, 1); continue; }
          p.vy += 1150 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          segs.push([[p.x - p.vx * .024, p.y - p.vy * .024], [p.x, p.y]]);
          if (i % 4 === 0) blob(ctx, dustS, p.x, p.y, 9, .5 * (1 - p.age / p.life) * fade);
        }
        if (segs.length) {
          ctx.lineCap = 'round';
          ctx.globalAlpha = 1;
          strokePts(ctx, segs, 5, `rgba(120,200,255,${.2 * fade})`);
          strokePts(ctx, segs, 2.2, `rgba(225,247,255,${.9 * fade})`);
        }
      }
      attrFlash(ctx, W, H, cx, cy, base, flashS, '205,238,255', t, RV, .62);
      attrRing(ctx, cx, cy, base, W, t, RV, 700, '110,190,255', '225,246,255', .42);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── 木属性：風 ───────────────────────────────────────────
  //   風の筋が吹きぬけ、木の葉がボスのまわりをつむじ風のように回る → 風がはじけて、葉が舞い散る
  function attrWoodFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.attrWood, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base, dpr } = st;
    const bh = Math.max(st.rect.h, base);
    const streakS = softSprite(205, 255, 215, .5), glowS = softSprite(140, 235, 150, .3), flashS = softSprite(235, 255, 225, .2);
    const leafT = [leafSprite(70, 170, 60), leafSprite(112, 200, 72), leafSprite(40, 132, 72), leafSprite(172, 212, 82)];
    const leaves = [];
    for (let i = 0; i < 44; i++) leaves.push({ th: rand(0, TAU), R: base * rand(.36, 1.0), hy: rand(-.7, .6) * bh * .5, w: rand(2.8, 5.2), tum: rand(2, 5), ph: rand(0, 6), s: rand(20, 35), spr: leafT[i % 4], mode: 0, x: cx, y: cy, vx: 0, vy: 0, age: 0, rot: 0, ra: 0 });
    const streaks = [];
    const mkStreak = init => ({ x: init ? rand(-.1, 1.2) * W : W + rand(40, 320), y: rand(.04, .96) * H, v: rand(950, 1650), len: rand(110, 270), th: rand(1.8, 3.6), a: rand(.28, .6), ang: rand(-.16, .1) });
    for (let i = 0; i < 20; i++) streaks.push(mkStreak(true));
    const gust = [];
    for (let i = 0; i < 18; i++) gust.push({ ang: i / 18 * TAU + rand(-.12, .12), r0: base * rand(.15, .3), len: rand(70, 150), d: rand(0, 90) });
    let spin = 0, burst = false;

    introSE('grass', 400);
    introSE('grass', RV);
    introSE('skillk', RV);
    introShake(RV, 7, 600);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), d = sstep(t, 0, 420) * (1 - sstep(t, T - 800, T - 150)), fade = 1 - sstep(t, T - 600, T - 120);
      spin += dt * (1 + 1.3 * sstep(t, 400, RV));              // つむじ風は、だんだん速くなる
      const rs = 1 - .28 * sstep(t, 700, RV);                   // だんだんボスへ絞られる

      attrVignette(ctx, W, H, cx, cy, '14,64,36', .26 * d, '2,18,10', .78 * d);
      ctx.globalCompositeOperation = 'lighter';
      const orb = sstep(t, 500, RV) * (1 - sstep(t, RV, RV + 200));
      blob(ctx, glowS, cx, cy, base * 1.45 * orb, .4 * orb);

      // 風の筋（右から左へ吹きぬける）
      const wk = sstep(t, 0, 500) * (1 - sstep(t, T - 700, T - 150)) * (.7 + .6 * sstep(t, 700, RV));
      const ns = Math.round(streaks.length * q);
      for (let i = 0; i < ns; i++) {
        const s = streaks[i];
        s.x -= s.v * dt; s.y += Math.sin(s.ang) * s.v * dt * .5;
        if (s.x < -s.len) { if (t < T - 900) Object.assign(s, mkStreak(false)); else continue; }
        xf(ctx, dpr, streakS, s.x, s.y, s.len, s.th * 2.2, s.ang, s.a * wk);
      }
      // 風の輪（ボスのまわりを回る点線の輪。爆ぜると広がって消える）
      const ru = ramp(t, RV, RV + 700), ra = sstep(t, 350, 900) * (1 - ru);
      if (ra > .02) {
        ctx.setLineDash([26, 18]);
        ctx.lineWidth = 2;
        for (let i = 0; i < 4; i++) {
          const rx = base * (.5 + .07 * i) * rs * (1 + 2.4 * ru * ru);
          ctx.lineDashOffset = -spin * 70 * (i % 2 ? -1 : 1);
          ctx.strokeStyle = `rgba(205,255,210,${.34 * ra})`;
          ctx.globalAlpha = 1;
          ctx.beginPath(); ctx.ellipse(cx, cy + bh * (-.3 + i * .22), rx, rx * .26, 0, 0, TAU); ctx.stroke();
        }
        ctx.setLineDash([]);
      }

      // 爆ぜる：葉が四方へ吹き飛ぶ
      if (!burst && t >= RV) {
        burst = true;
        leaves.forEach(l => {
          if (l.mode) return;
          const dx = l.x - cx, dy = l.y - cy, n = Math.hypot(dx, dy) || 1, sp = rand(420, 860);
          l.mode = 1; l.age = 0;
          l.vx = dx / n * sp - Math.sin(l.th) * 160; l.vy = dy / n * sp * .85 - rand(30, 200);
        });
      }
      // 葉っぱ
      const nl = Math.round(leaves.length * q);
      for (let i = 0; i < nl; i++) {
        const l = leaves[i];
        if (!l.mode) {
          const th = l.th + l.w * spin;
          const sn = Math.sin(th);
          l.x = cx + Math.cos(th) * l.R * rs; l.y = cy + l.hy + sn * l.R * rs * .3;
          l.rot = Math.atan2(Math.cos(th) * .3, -sn);
          l.ra = sstep(t, 100 + i * 9, 600 + i * 9);
          const sc = l.s * (.78 + .34 * sn);
          xf(ctx, dpr, l.spr, l.x, l.y, sc, sc * .6, l.rot, l.ra * .95 * d, Math.max(.28, Math.abs(Math.cos(spin * l.tum + l.ph))));
        } else {
          l.age += dt;
          const a = 1 - sstep(l.age, .55, 1.5);
          if (a <= .01) continue;
          l.vx *= Math.exp(-.9 * dt); l.vy = l.vy * Math.exp(-.9 * dt) + (50 + wob(t * .002 + l.ph) * 120) * dt;
          l.x += l.vx * dt; l.y += l.vy * dt; l.rot += l.w * dt * .8;
          xf(ctx, dpr, l.spr, l.x, l.y, l.s, l.s * .6, l.rot, a * fade, Math.max(.28, Math.abs(Math.cos(l.age * l.tum * 3 + l.ph))));
        }
      }
      // 爆ぜた風：外へ走る風の筋と、風の輪
      if (t > RV) {
        const gu = ramp(t - RV, 0, 560), ge = 1 - (1 - gu) * (1 - gu), ga = Math.pow(1 - gu, 1.4);
        gust.forEach(g => {
          if (t - RV < g.d * .3) return;
          const r = g.r0 + ge * W * .75;
          xf(ctx, dpr, streakS, cx + Math.cos(g.ang) * r, cy + Math.sin(g.ang) * r * .85, g.len, 6, g.ang, .75 * ga);
        });
      }
      attrFlash(ctx, W, H, cx, cy, base, flashS, '225,255,215', t, RV, .55);
      attrRing(ctx, cx, cy, base, W, t, RV, 650, '130,230,140', '225,255,220', .4);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── 光属性：光 ───────────────────────────────────────────
  //   天から光の筋がさしこみ、聖なる輪がひらく → まばゆい閃光、放射状の光の筋、舞い散る光
  function attrLightFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.attrLight, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base, dpr } = st;
    const rayS = raySprite(255, 240, 190), rayW = raySprite(255, 255, 245), glowS = softSprite(255, 232, 150, .3), whiteS = softSprite(255, 252, 235, .2), moteS = softSprite(255, 236, 160, .25);
    const oy = -H * .08, rays = [];
    for (let i = 0; i < 9; i++) {
      const u = i / 8, ang = lerp(-.62, .62, u) + rand(-.04, .04), len = (cy - oy) / Math.max(.5, Math.cos(ang)) * 1.25;
      rays.push({ ox: cx + (u - .5) * W * .1, ang, len, w: rand(30, 78), ph: rand(0, 6), a: rand(.55, 1), t0: 100 + Math.abs(u - .5) * 520 });
    }
    const motes = [];
    for (let i = 0; i < 40; i++) motes.push({ a: rand(0, TAU), r0: base * rand(.65, 1.5), w: rand(-.5, .5), hy: rand(-.6, .6) * base * .5, s: rand(12, 26), ph: rand(0, 6), t0: rand(150, 700) });
    const beams = [];
    for (let i = 0; i < 16; i++) beams.push({ ang: i / 16 * TAU + rand(-.05, .05), w: rand(16, 30), k: rand(.7, 1) });
    const sparks = [];
    let burst = false;

    introSE('shiny', 350);
    introSE('shiny', RV);
    introSE('skillk', RV);
    introShake(RV, 6, 560);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), fade = 1 - sstep(t, T - 600, T - 120);
      const d = sstep(t, 0, 380) * (1 - sstep(t, RV - 60, RV + 220));      // 爆ぜるまでは薄暗く、光がきわだつ
      attrVignette(ctx, W, H, cx, cy, '30,26,62', .12 * d, '3,3,16', .8 * d);
      ctx.globalCompositeOperation = 'lighter';

      // 天からの光の筋
      const rk = (1 - sstep(t, RV, RV + 260)) * fade;
      rays.forEach(r => {
        const a = sstep(t, r.t0, r.t0 + 560) * (.6 + .4 * Math.sin(t * .0032 + r.ph)) * r.a * rk;
        xf(ctx, dpr, rayS, r.ox, oy, r.w * (.9 + .2 * Math.sin(t * .002 + r.ph)), r.len, r.ang + Math.sin(t * .0011 + r.ph) * .025, .48 * a, 1, 0);
      });
      // 聖なる輪
      const rp = ramp(t, 350, 1000), ap = sstep(t, 350, 800) * (1 - sstep(t, RV, RV + 240));
      if (ap > .02) {
        const R = base * .66 * easeOutBack(rp), rot = t * .0006;
        blob(ctx, glowS, cx, cy, R * 2.6, .32 * ap);
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const ring = circlePts(cx, cy, R, 44), ring2 = circlePts(cx, cy, R * .8, 40);
        strokePts(ctx, [ring], 7, `rgba(255,225,130,${.13 * ap})`);
        strokePts(ctx, [ring], 1.8, `rgba(255,244,200,${.85 * ap})`);
        strokePts(ctx, [ring2], 1.1, `rgba(255,240,190,${.6 * ap})`);
        const ticks = [];
        for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + rot; ticks.push([[cx + Math.cos(a) * R, cy + Math.sin(a) * R], [cx + Math.cos(a) * R * 1.07, cy + Math.sin(a) * R * 1.07]]); }
        strokePts(ctx, ticks, 1.5, `rgba(255,244,200,${.8 * ap})`);
        const tri = (off, rr) => { const p = []; for (let i = 0; i <= 3; i++) { const a = off + i / 3 * TAU; p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return p; };   // 回る星（2つの三角形）
        strokePts(ctx, [tri(-rot * 1.4 - Math.PI / 2, R * .8), tri(-rot * 1.4 + Math.PI / 2, R * .8)], 1.3, `rgba(255,240,180,${.7 * ap})`);
      }
      // きらめく光の粒（ボスへ寄ってくる）
      const nm = Math.round(motes.length * q), cv = sstep(t, 300, RV);
      for (let i = 0; i < nm; i++) {
        const m = motes[i];
        if (t < m.t0) continue;
        const r = m.r0 * (1 - .86 * cv * cv), a = m.a + m.w * t * .001 * (1 + 2 * cv);
        const x = cx + Math.cos(a) * r, y = cy + m.hy * (1 - cv) + Math.sin(a) * r * .55 - 30 * Math.sin(t * .002 + m.ph);
        const tw = .5 + .5 * Math.sin(t * .012 + m.ph * 5), al = sstep(t, m.t0, m.t0 + 300) * (1 - sstep(t, RV - 40, RV + 60)) * fade;
        blob(ctx, moteS, x, y, m.s * (.7 + .5 * tw), .85 * al);
        if (tw > .85) glint(ctx, x, y, 9 * tw, al * tw, '255,250,225');
      }

      // 閃光：放射状の光の筋と、舞い散る光
      if (!burst && t >= RV) {
        burst = true;
        for (let i = 0; i < M.n(46); i++) { const a = rand(0, TAU), sp = rand(120, 520); sparks.push({ x: cx + rand(-14, 14), y: cy + rand(-14, 14), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, age: 0, life: rand(.9, 1.7), ph: rand(0, 6), s: rand(10, 22) }); }
      }
      if (t >= RV) {
        const u = ramp(t - RV, 0, 700), e = 1 - (1 - u) * (1 - u), ba = Math.pow(1 - u, 1.4) * .85 * fade;
        beams.forEach(b => xf(ctx, dpr, rayW, cx, cy, b.w * (1.1 - .5 * u), lerp(base * .5, W * .95, e) * b.k, b.ang + (t - RV) * .0004, ba, 1, 0));
        ctx.globalAlpha = 1;
        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.age += dt;
          if (p.age >= p.life) { sparks.splice(i, 1); continue; }
          p.vx *= Math.exp(-1.7 * dt); p.vy = p.vy * Math.exp(-1.7 * dt) + 55 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          const a = 1 - p.age / p.life, tw = .5 + .5 * Math.sin(t * .02 + p.ph * 6);
          blob(ctx, moteS, p.x, p.y, p.s * (.8 + .4 * tw), .9 * a * fade);
          if (tw > .8) glint(ctx, p.x, p.y, 8 * tw, a * tw * fade, '255,250,225');
        }
      }
      attrFlash(ctx, W, H, cx, cy, base, whiteS, '255,250,230', t, RV, .95);
      attrRing(ctx, cx, cy, base, W, t, RV, 720, '255,220,120', '255,248,215', .5);
      attrRing(ctx, cx, cy, base * .6, W, t - 130, RV, 620, '255,220,120', '255,248,215', .35);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── 闇属性：闇 ───────────────────────────────────────────
  //   画面のふちから闇がしのびより、影の触手がボスへのびる → 触手が引いて、紫の闇がはじけ、黒い靄が立ちのぼる
  function attrDarkFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.attrDark, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base } = st;
    const bw = Math.max(st.rect.w, base * .8), bh = Math.max(st.rect.h, base);
    const darkS = softSprite(14, 4, 28, .5), violetS = softSprite(135, 50, 215, .3), brightS = softSprite(215, 160, 255, .2), moteS = softSprite(190, 110, 255, .25), inkS = softSprite(10, 2, 20, .45);
    const mist = [];
    for (let i = 0; i < 9; i++) { const side = i % 4, sx = side === 0 ? -.15 : side === 1 ? 1.15 : rand(.1, .9), sy = side === 2 ? 1.15 : side === 3 ? -.15 : rand(.1, .9); mist.push({ sx: sx * W, sy: sy * H, ex: cx + rand(-.3, .3) * W * .5, ey: cy + rand(-.3, .3) * bh, s: rand(.7, 1.1) * W, ph: rand(0, 6) }); }
    const tend = [];
    for (let i = 0; i < 8; i++) {
      const side = i % 4;
      const s = side === 0 ? [-20, rand(.12, .9) * H] : side === 1 ? [W + 20, rand(.12, .9) * H] : side === 2 ? [rand(.1, .9) * W, H + 20] : [rand(.1, .9) * W, -20];
      const e = [cx + rand(-.2, .2) * bw, cy + rand(-.22, .3) * bh], dx = e[0] - s[0], dy = e[1] - s[1], n = Math.hypot(dx, dy) || 1;
      tend.push({ s, e, nx: -dy / n, ny: dx / n, t0: 150 + i * 85, amp: rand(40, 90), ph: rand(0, 6), wv: rand(1.1, 1.9) });
    }
    const motes = [], inks = [];
    let burst = false;

    introSE('dark', 300);
    introSE('dark', RV);
    introSE('skillk', RV);
    introShake(RV, 10, 700);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), fade = 1 - sstep(t, T - 600, T - 120);
      const d = sstep(t, 0, 650) * (1 - sstep(t, RV + 100, T - 250));          // 闇の濃さ（爆ぜたあと、すっと晴れる）
      // ふちから闇がせまる（中心にうす紫、ふちほど黒）
      const gd = ctx.createRadialGradient(cx, cy, base * .3, cx, cy, Math.max(W, H) * .75);
      gd.addColorStop(0, `rgba(44,8,76,${.4 * d})`); gd.addColorStop(.45, `rgba(8,2,18,${.8 * d})`); gd.addColorStop(1, `rgba(0,0,0,${.98 * d})`);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = gd;
      ctx.fillRect(0, 0, W, H);
      // 黒い靄が、ふちからボスへ流れこむ
      const mk = sstep(t, 0, RV);
      const nmst = Math.round(mist.length * Math.max(.6, q));
      for (let i = 0; i < nmst; i++) { const m = mist[i]; blob(ctx, darkS, lerp(m.sx, m.ex, mk) + Math.sin(t * .0011 + m.ph) * 16, lerp(m.sy, m.ey, mk) + Math.cos(t * .0009 + m.ph) * 12, m.s, .42 * d * fade); }
      ctx.globalCompositeOperation = 'lighter';
      blob(ctx, violetS, cx, cy, base * 1.9, .13 * sstep(t, 200, RV) * d);

      // 影の触手（ボスへのび、爆ぜる瞬間に引いていく）
      const amp0 = 1 - .45 * sstep(t, RV - 400, RV), lines = [];
      tend.forEach(td => {
        const g = t < RV ? sstep(t, td.t0, td.t0 + 850) : 1 - sstep(t, RV, RV + 380);
        if (g <= .01) return;
        const pts = [], N = 14;
        for (let j = 0; j <= N; j++) {
          const u = j / N * g, o = Math.sin(u * Math.PI * td.wv * 1.3 + td.ph + t * .004) * td.amp * amp0 * Math.sin(Math.PI * u);
          pts.push([lerp(td.s[0], td.e[0], u) + td.nx * o, lerp(td.s[1], td.e[1], u) + td.ny * o]);
        }
        lines.push(pts);
      });
      if (lines.length) {
        const ta = d * fade;
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.globalAlpha = 1;
        // 根もと（ふち）側ほど太く、ボスに近い先ほど細い：全体 → 根もと3分の2 → 根もと3分の1、と短くした線を重ねる
        const part = f => lines.map(l => l.slice(0, Math.max(2, Math.ceil((l.length - 1) * f) + 1)));
        const tp = [[1, 0], [.66, 1], [.33, 2]].map(([f, k]) => [part(f), k]);
        tp.forEach(([ls, k]) => strokePts(ctx, ls, 14 + 7 * k, `rgba(120,40,200,${.1 * ta})`));
        ctx.globalCompositeOperation = 'source-over';
        tp.forEach(([ls, k]) => strokePts(ctx, ls, 6 + 5 * k, `rgba(6,1,14,${.9 * ta})`));
        ctx.globalCompositeOperation = 'lighter';
        tp.forEach(([ls, k]) => strokePts(ctx, ls, 1.2 + .5 * k, `rgba(190,110,255,${.4 * ta})`));
      }
      // 力がたまる（ボスの中心が黒く沈み、紫に光る）
      const orb = sstep(t, 700, RV) * (1 - sstep(t, RV, RV + 150));
      if (orb > .01) {
        blob(ctx, violetS, cx, cy, base * 1.35 * orb * (1 + .05 * Math.sin(t * .03)), .55 * orb);
        ctx.globalCompositeOperation = 'source-over';
        blob(ctx, inkS, cx, cy, base * .9 * orb, .5 * orb);
        ctx.globalCompositeOperation = 'lighter';
      }

      // 爆ぜる：紫の闇が広がり、黒い靄と闇の粒が立ちのぼる
      if (!burst && t >= RV) {
        burst = true;
        for (let i = 0; i < M.n(34); i++) { const a = rand(0, TAU), sp = rand(60, 360); motes.push({ x: cx + rand(-.3, .3) * bw, y: cy + rand(-.3, .4) * bh, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .7 - rand(40, 200), age: 0, life: rand(1, 1.9), s: rand(14, 30), ph: rand(0, 6) }); }
        for (let i = 0; i < M.n(13); i++) { const a = rand(0, TAU), sp = rand(140, 300), r0 = base * rand(.42, .6); inks.push({ x: cx + Math.cos(a) * r0, y: cy + Math.sin(a) * r0 * .8, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .6 - rand(20, 100), age: 0, life: rand(.9, 1.5), s0: rand(80, 140) }); }   // 靄はボスの輪郭の外へ出し、顔をおおわない
      }
      if (burst) {
        ctx.globalCompositeOperation = 'source-over';
        for (let i = inks.length - 1; i >= 0; i--) {
          const p = inks[i];
          p.age += dt;
          if (p.age >= p.life) { inks.splice(i, 1); continue; }
          const a = p.age / p.life;
          p.vx *= Math.exp(-1.4 * dt); p.vy *= Math.exp(-1.2 * dt);
          p.x += p.vx * dt; p.y += p.vy * dt;
          blob(ctx, inkS, p.x, p.y, p.s0 * (1 + .9 * a), .46 * Math.pow(1 - a, 1.2) * fade);
        }
        ctx.globalCompositeOperation = 'lighter';
        for (let i = motes.length - 1; i >= 0; i--) {
          const p = motes[i];
          p.age += dt;
          if (p.age >= p.life) { motes.splice(i, 1); continue; }
          p.vx *= Math.exp(-1.5 * dt); p.vy = p.vy * Math.exp(-1.2 * dt) - 24 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          const a = p.age / p.life, tw = .6 + .4 * Math.sin(t * .015 + p.ph * 6);
          blob(ctx, moteS, p.x, p.y, p.s * (.7 + .6 * a), .8 * tw * (1 - a * a) * fade);
        }
      }
      attrFlash(ctx, W, H, cx, cy, base, brightS, '215,170,255', t, RV, .72);
      attrRing(ctx, cx, cy, base, W, t, RV, 720, '150,60,230', '225,185,255', .5);
      attrRing(ctx, cx, cy, base * .5, W, t - 140, RV, 640, '150,60,230', '225,185,255', .32);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── イベルタル（denky-boss）：死の化身 ────────────────────────────
  //   血のような暗闇 → ふちから「命の光」（赤い粒）が渦をまいてボスへ吸いこまれ、鼓動がだんだん速くなる
  //   → 空間に赤いひびが走る → 爆ぜる瞬間、紫黒の羽根が舞い、デスウィングの赤い光の翼がひろがって姿があらわれる
  const YV_BEATS = [.26, .46, .63, .775, .89];   // 鼓動のタイミング（姿があらわれる瞬間＝bgmAt を 1 としたときの割合）

  // 黒い羽根（先がとがり、ふちが赤く光る）
  let _yvFeather = null;
  function yvFeatherSprite() {
    if (_yvFeather) return _yvFeather;
    const c = document.createElement('canvas');
    c.width = 28; c.height = 84;
    const x = c.getContext('2d');
    x.beginPath();
    x.moveTo(14, 0); x.bezierCurveTo(28, 22, 25, 58, 14, 83); x.bezierCurveTo(3, 58, 0, 22, 14, 0);
    x.closePath();
    const gr = x.createLinearGradient(0, 0, 0, 84);
    gr.addColorStop(0, '#2a0812'); gr.addColorStop(1, '#08020a');
    x.fillStyle = gr; x.fill();
    x.strokeStyle = 'rgba(255,64,88,.95)'; x.lineWidth = 1.6; x.stroke();
    x.strokeStyle = 'rgba(255,120,132,.5)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(14, 6); x.lineTo(14, 78); x.stroke();
    return (_yvFeather = c);
  }

  // 光の刃（デスウィングの翼の1枚。付け根から先へ、とがりながら明るくなる）
  let _yvBlade = null;
  function yvBladeSprite() {
    if (_yvBlade) return _yvBlade;
    const c = document.createElement('canvas');
    c.width = 32; c.height = 256;
    const x = c.getContext('2d');
    x.beginPath();
    x.moveTo(5, 0); x.quadraticCurveTo(3, 150, 16, 255); x.quadraticCurveTo(29, 150, 27, 0);
    x.closePath();
    const gr = x.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, 'rgba(255,60,84,.35)'); gr.addColorStop(.5, 'rgba(255,50,76,.8)'); gr.addColorStop(1, 'rgba(255,210,214,.95)');
    x.fillStyle = gr; x.fill();
    x.strokeStyle = 'rgba(255,226,229,.65)'; x.lineWidth = 1.4;
    x.beginPath(); x.moveTo(16, 24); x.lineTo(16, 250); x.stroke();
    return (_yvBlade = c);
  }

  function yveltalFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.yveltal, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, dpr, W, H, cx, cy, base } = st;
    const bw = Math.max(st.rect.w, base * .8), bh = Math.max(st.rect.h, base);
    const crimS = softSprite(255, 40, 62, .3), darkS = softSprite(10, 2, 14, .5), violS = softSprite(96, 34, 150, .35),
          hotS = softSprite(255, 190, 196, .2), moteS = softSprite(255, 70, 84, .25), inkS = softSprite(8, 1, 12, .45);
    const featherS = yvFeatherSprite(), bladeS = yvBladeSprite();
    const beats = YV_BEATS.map(k => k * RV);
    const R_MAX = Math.max(W, H) * .85;

    // 地をはう紫黒の霧
    const mist = [];
    for (let i = 0; i < 7; i++) mist.push({ x: rand(-.1, 1.1) * W, y: Math.min(H, st.rect.bottom) - rand(0, .22) * bh, s: rand(.6, 1) * W * 1.1, ph: rand(0, 6), v: rand(.0004, .0009) });
    // 空間のひび（ボスの中心から、ふちへ向かって走る。途中で枝わかれ）
    const cracks = [], NC = 11;
    for (let i = 0; i < NC; i++) {
      const a = i / NC * TAU + rand(-.22, .22), r0 = base * .22, r1 = Math.max(W, H) * rand(.5, .85);
      const main = jag(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 * .9, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, 9, 16);
      const forks = [];
      for (let b = 0; b < 2; b++) {
        const si = 2 + ((Math.random() * 4) | 0), p = main[si], ba = a + rand(.5, 1) * (Math.random() < .5 ? -1 : 1), bl = r1 * rand(.18, .34);
        forks.push({ at: si / main.length, pts: jag(p[0], p[1], p[0] + Math.cos(ba) * bl, p[1] + Math.sin(ba) * bl, 4, 9) });
      }
      cracks.push({ main, forks, t0: RV * .4 + i * RV * .035, dur: RV * .26 });
    }
    const lives = [], feathers = [], inks = [], motes = [];
    let accL = 0, absorbed = 0, burst = false;

    introSE('dark', 250);
    introSE('dark', RV * .62);
    introSE('dark', RV);
    introSE('skillk', RV);
    beats.forEach((b, i) => introShake(b, 2 + i * 1.3, 300));   // 鼓動のたびに、画面がかすかにゆれる
    introShake(RV, 15, 900);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), fade = 1 - sstep(t, T - 700, T - 120), pre = t < RV;
      let bk = 0;                                                           // 鼓動の強さ（ドクン、で1にはね、すっと引く）
      for (const b of beats) if (t >= b) bk += Math.exp(-(t - b) / 130);
      bk = Math.min(1.2, bk) * (1 - sstep(t, RV - 80, RV + 40));
      const d = sstep(t, 0, 700) * (1 - sstep(t, RV + 150, T - 350));      // 暗さ（爆ぜたあと、すっと晴れる）

      // ① 血のような暗闇（中心はやや赤く、ふちほど黒い）＋ 地をはう霧
      const gd = ctx.createRadialGradient(cx, cy, base * .4, cx, cy, R_MAX);
      gd.addColorStop(0, `rgba(80,4,20,${(.16 + .16 * bk) * d})`);
      gd.addColorStop(.5, `rgba(18,1,8,${.7 * d})`);
      gd.addColorStop(1, `rgba(2,0,4,${.97 * d})`);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = gd;
      ctx.fillRect(0, 0, W, H);
      for (const m of mist) blob(ctx, darkS, m.x + Math.sin(t * m.v + m.ph) * 34, m.y, m.s, .34 * d * fade);
      ctx.globalCompositeOperation = 'lighter';
      for (const m of mist) blob(ctx, violS, m.x + Math.sin(t * m.v + m.ph) * 34, m.y - 10, m.s * .8, .1 * d * fade);

      // ② 命の光：画面のふちから赤い粒が渦をまき、ボスへ吸いこまれていく
      if (pre && t < RV - 200) {
        accL += (30 + 170 * sstep(t, 250, RV * .7)) * q * dt;
        while (accL >= 1 && lives.length < 200) {
          accL--;
          const ang = rand(0, TAU), R0 = Math.max(W, H) * rand(.45, .85), x0 = cx + Math.cos(ang) * R0, y0 = cy + Math.sin(ang) * R0 * .85;
          lives.push({ ang, R: R0, w: rand(1.1, 2.4), s: rand(5, 11), age: 0, x: x0, y: y0, tx: x0, ty: y0 });
        }
      }
      for (let i = lives.length - 1; i >= 0; i--) {
        const p = lives[i];
        p.age += dt;
        p.ang += p.w * dt * (.6 + 1.4 * (1 - Math.min(1, p.R / R_MAX)));   // 近づくほど速く渦をまく
        p.R -= (p.R * 1.25 + base * .35) * dt;
        if (p.R < base * .17) { lives.splice(i, 1); absorbed++; continue; }
        p.x = cx + Math.cos(p.ang) * p.R; p.y = cy + Math.sin(p.ang) * p.R * .85;
        const k = 1 - Math.exp(-9 * dt);
        p.tx += (p.x - p.tx) * k; p.ty += (p.y - p.ty) * k;
      }
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const p of lives) {
        const a = Math.min(1, p.age / .25) * fade;
        ctx.globalAlpha = 1;
        strokePts(ctx, [[[p.tx, p.ty], [p.x, p.y]]], 1.8 + p.s * .12, `rgba(255,64,84,${.5 * a})`);
        blob(ctx, moteS, p.x, p.y, p.s * 2.2, .85 * a);
      }

      // ③ ボスの中心に力がたまり、鼓動に合わせて赤く脈打つ
      const core = pre ? sstep(t, 600, RV) : 0, ab = Math.min(1, absorbed / 70);
      if (core > .01) blob(ctx, crimS, cx, cy, base * (1.2 + .5 * ab + .22 * bk) * core, (.32 + .25 * ab + .2 * bk) * core);
      beats.forEach((b, i) => {
        const u = (t - b) / 560;
        if (u <= 0 || u >= 1) return;
        const a = Math.pow(1 - u, 1.7) * (.28 + i * .05) * fade, ring = circlePts(cx, cy, lerp(base * .35, base * (1.15 + i * .08), 1 - (1 - u) * (1 - u)), 44);
        ctx.globalAlpha = 1;
        strokePts(ctx, [ring], 7, `rgba(200,10,40,${a * .3})`);
        strokePts(ctx, [ring], 2, `rgba(255,70,90,${a})`);
      });

      // ④ 空間のひび（黒い裂け目のふちが、赤く光る）。爆ぜる瞬間に白く光って、消える
      const ca = (pre ? 1 : 1 - sstep(t, RV + 40, RV + 480)) * fade;
      if (ca > .01) {
        const all = [];
        cracks.forEach(c => {
          const g = sstep(t, c.t0, c.t0 + c.dur);
          if (g <= .01) return;
          all.push(partial(c.main, g));
          c.forks.forEach(f => { const fg = ramp(g, f.at, 1); if (fg > 0) all.push(partial(f.pts, fg)); });
        });
        if (all.length) {
          const fl = .75 + .25 * Math.sin(t * .03);
          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = 'source-over';
          strokePts(ctx, all, 7, `rgba(0,0,0,${.5 * ca})`);
          ctx.globalCompositeOperation = 'lighter';
          strokePts(ctx, all, 11, `rgba(255,30,50,${.11 * ca})`);
          strokePts(ctx, all, 3.4, `rgba(255,56,76,${(.55 + .2 * fl) * ca})`);
          strokePts(ctx, all, 1.2, `rgba(255,205,210,${.85 * ca})`);
          if (!pre) strokePts(ctx, all, 5, `rgba(255,232,232,${.9 * Math.exp(-(t - RV) / 120) * ca})`);
        }
      }

      // ⑤ 爆ぜる：黒い羽根が舞い、黒い靄と赤い火の粉が立ちのぼる
      if (!burst && t >= RV) {
        burst = true;
        lives.length = 0;
        for (let i = 0; i < M.n(34); i++) {
          const side = Math.random() < .5 ? 1 : -1, a0 = rand(-1.15, .2), a = side > 0 ? a0 : Math.PI - a0, sp = rand(220, 640);   // 左右・上向きに、翼のようにひろがる
          feathers.push({ x: cx + Math.cos(a) * base * rand(.1, .3), y: cy + Math.sin(a) * base * .2, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, age: 0, life: rand(1.4, 2.4), h: rand(34, 66), ph: rand(0, 6), spin: rand(-2.5, 2.5) });
        }
        for (let i = 0; i < M.n(12); i++) { const a = rand(0, TAU), sp = rand(140, 300), r0 = base * rand(.42, .6); inks.push({ x: cx + Math.cos(a) * r0, y: cy + Math.sin(a) * r0 * .8, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .6 - rand(20, 100), age: 0, life: rand(.9, 1.5), s0: rand(80, 140) }); }   // 靄はボスの輪郭の外へ出し、顔をおおわない
        for (let i = 0; i < M.n(40); i++) { const a = rand(0, TAU), sp = rand(80, 420); motes.push({ x: cx + rand(-.3, .3) * bw, y: cy + rand(-.3, .4) * bh, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .7 - rand(40, 200), age: 0, life: rand(1, 1.9), s: rand(10, 24), ph: rand(0, 6) }); }
      }
      if (burst) {
        ctx.globalCompositeOperation = 'source-over';
        for (let i = inks.length - 1; i >= 0; i--) {
          const p = inks[i];
          p.age += dt;
          if (p.age >= p.life) { inks.splice(i, 1); continue; }
          const a = p.age / p.life;
          p.vx *= Math.exp(-1.4 * dt); p.vy *= Math.exp(-1.2 * dt);
          p.x += p.vx * dt; p.y += p.vy * dt;
          blob(ctx, inkS, p.x, p.y, p.s0 * (1 + .9 * a), .44 * Math.pow(1 - a, 1.2) * fade);
        }
        for (let i = feathers.length - 1; i >= 0; i--) {
          const p = feathers[i];
          p.age += dt;
          if (p.age >= p.life) { feathers.splice(i, 1); continue; }
          const a = p.age / p.life;
          p.vx *= Math.exp(-1.6 * dt); p.vy = p.vy * Math.exp(-1.6 * dt) + 90 * dt;   // 勢いが弱まって、ひらひら落ちる
          p.x += p.vx * dt; p.y += p.vy * dt;
          const dir = Math.atan2(p.vy, p.vx) + Math.PI / 2 + Math.sin(p.age * 6 + p.ph) * .45 + p.spin * p.age * .3;
          xf(ctx, dpr, featherS, p.x, p.y, p.h * .34, p.h, dir, Math.min(1, p.age / .18) * (1 - Math.pow(a, 2.5)) * .95 * fade, 1, .5);
        }
        ctx.globalCompositeOperation = 'lighter';
        for (let i = motes.length - 1; i >= 0; i--) {
          const p = motes[i];
          p.age += dt;
          if (p.age >= p.life) { motes.splice(i, 1); continue; }
          p.vx *= Math.exp(-1.5 * dt); p.vy = p.vy * Math.exp(-1.2 * dt) - 24 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          const a = p.age / p.life, tw = .6 + .4 * Math.sin(t * .015 + p.ph * 6);
          blob(ctx, moteS, p.x, p.y, p.s * (.7 + .6 * a), .8 * tw * (1 - a * a) * fade);
        }
      }

      // ⑥ デスウィング：赤い光の翼が左右にひろがり、まばゆい横の閃光がはしる
      ctx.globalCompositeOperation = 'lighter';
      const wu = t - RV;
      if (wu > -40 && wu < 900) {
        const open = easeOutBack(ramp(wu, 0, 420)), al = ramp(wu, 0, 70) * (1 - sstep(wu, 420, 900)) * fade, NB = 7;
        for (let s = -1; s <= 1; s += 2) {
          for (let k = 0; k < NB; k++) {
            const kk = k / (NB - 1), th = lerp(-1.45, lerp(-1.25, .22, kk), open), dir = s > 0 ? th : Math.PI - th;   // 閉じた翼（真上）→ ひろげた翼
            const r0 = base * .14;   // 付け根を中心から少し外へ
            xf(ctx, dpr, bladeS, cx + s * bw * .08 + Math.cos(dir) * r0, cy - bh * .04 + Math.sin(dir) * r0, 34 - kk * 10, W * lerp(.5, .78, kk) * sstep(wu, 0, 300), dir - Math.PI / 2, .6 * al, 1, 0);
          }
        }
      }
      if (wu > 0 && wu < 600) {
        const k = wu / 600, a = Math.pow(1 - k, 1.6), L = W * .62 * Math.min(1, k * 3);
        blobXY(ctx, hotS, cx, cy, W * (.6 + 1.1 * k), base * .09 * (1 - .5 * k) + 6, .9 * a * fade);
        ctx.globalAlpha = 1;
        strokePts(ctx, [[[cx - L, cy], [cx + L, cy]]], 2.4 * (1 - k) + .8, `rgba(255,235,238,${.9 * a})`);
        blob(ctx, crimS, cx, cy, base * 1.7, .3 * Math.exp(-wu / 260));
      }
      attrFlash(ctx, W, H, cx, cy, base, hotS, '255,120,134', t, RV, .8);
      attrRing(ctx, cx, cy, base, W, t, RV, 760, '170,10,40', '255,150,160', .55);
      attrRing(ctx, cx, cy, base * .5, W, t - 150, RV, 680, '110,30,170', '215,170,255', .35);
      attrRing(ctx, cx, cy, base * .35, W, t - 300, RV, 600, '170,10,40', '255,190,196', .3);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // イベルタルの敵画像のアニメ：黒いシルエットがうかび、鼓動のたびに赤く脈打ち → 白く光って姿があらわれる
  function yveltalFrames(T, RV) {
    const rgb = '255,40,60', fr = [], beats = YV_BEATS.map(k => k * RV);
    const f = (ms, op, b, s, g, a, sc) => fr.push(introFrame(rgb, Math.min(1, Math.max(0, ms / T)), op, b, s, g, a, sc));
    const bump = ms => { let v = 0; beats.forEach(b => { if (ms >= b) v += Math.exp(-(ms - b) / 120); }); return Math.min(1.3, v); };
    const t0 = RV * .12, t1 = RV - 120, at = [];
    for (let ms = t0 + 40; ms < t1; ms += 60) at.push(ms);
    beats.forEach(b => at.push(b - 2, b + 30));
    f(0, 0, 0, 0, 0, 0, .93);
    f(t0, 0, 0, 0, 0, 0, .93);
    at.filter(ms => ms > t0 && ms < t1).sort((a, b) => a - b).forEach(ms => {
      const k = sstep(ms, t0, t1), bp = bump(ms);
      f(ms, .55 + .4 * k, 0, 0, 10 + 20 * k + 20 * bp, Math.min(1, .6 + .4 * k + .3 * bp), .95 + .03 * k + .025 * bp);
    });
    f(RV, 1, 6, .1, 64, 1, 1.13);
    f(RV + (T - RV) * .16, 1, 2.5, .5, 42, 1, 1.05);
    f(RV + (T - RV) * .5, 1, 1.3, .9, 26, .8, 1.01);
    f(T, 1, 1, 1, 0, 0, 1);
    return fr;
  }

  // 敵画像のアニメ（シルエット → 閃光 → 姿）。属性ごとに、色と最初のシルエットの明るさだけ変える
  function attrFrames(rgb, T, RV, o) {
    const r = RV / T, f = (k, op, b, s, g, a, sc) => introFrame(rgb, k, op, b, s, g, a, sc);
    return [
      f(0,                   0,   o.b,       o.s, 0,  0,  .9),
      f(r * .24,             0,   o.b,       o.s, 0,  0,  .9),
      f(r * .42,             .55, o.b,       o.s, 10, .8, .94),
      f(r * .8,              .9,  o.b + .05, o.s, 22, 1,  .98),
      f(r,                   1,   5,         .15, 52, 1,  1.1),
      f(r + (1 - r) * .16,   1,   2.3,       .5,  38, 1,  1.04),
      f(r + (1 - r) * .5,    1,   1.3,       .9,  24, .8, 1.01),
      f(1,                   1,   1,         1,   0,  0,  1)
    ];
  }

  // ============================================================
  // ★ ダンジョン設定ツールで選べる「特別な登場演出」★
  //   水の竜巻 / 吹雪 / 光の剣 / 砂嵐 / 虚空の霧 / 二刀の一閃（＋ファイヤー・フリーザー・サンダー）
  //   ツールで敵に「特別な登場演出」を選ぶと、その敵（ボス）が、選んだ演出で登場します（敵データの bossIntro）。
  //   背景は変えません。BOSS バナーのあとに演出 → 姿があらわれる瞬間にボスBGMが流れはじめます（それまでは無音）。
  //   長さ・BGMのタイミングは、下の INTROS（exTornado … exTwinSlash）の ms / bgmAt（ミリ秒）。
  //   ※ ms や bgmAt を変えたら、frames の数字（ms と bgmAt）も同じ値にしてください（exFrames の第2・第3引数）。
  // ============================================================

  // 敵画像のアニメ：隠れている → 輪郭がうっすら → 姿があらわれる瞬間に白く光る（soft:true は、霧がはれるようにゆっくり）
  //   o.b / o.s … 隠れているあいだの明るさ・彩度 ／ o.show … 輪郭が見えはじめる時刻 ／ o.ghost … 輪郭の濃さ
  function exFrames(rgb, T, RV, o) {
    const f = (ms, op, b, s, g, a, sc) => introFrame(rgb, Math.min(1, ms / T), op, b, s, g, a, sc);
    const rest = T - RV;
    if (o.soft) {
      return [
        f(0,            0,   o.b,       o.s, 0,  0,  .95),
        f(RV - 560,     0,   o.b,       o.s, 0,  0,  .95),
        f(RV - 150,     .42, o.b + .1,  o.s, 10, .7, .97),
        f(RV + 180,     .88, 1.7,       o.s + .5, 28, .95, 1.03),
        f(RV + rest * .3, 1, 1.3,       .9, 18, .7, 1.01),
        f(T,            1,   1,         1,  0,  0,  1)
      ];
    }
    const show = o.show != null ? o.show : RV - 480, gh = o.ghost != null ? o.ghost : .5;
    return [
      f(0,                   0,  o.b,      o.s, 0,  0,  .94),
      f(show,                0,  o.b,      o.s, 0,  0,  .94),
      f(show + (RV - show) * .5, gh * .5, o.b, o.s, 8,  .6, .96),
      f(RV - 40,             gh, o.b + .05, o.s, 18, .95, .98),
      f(RV,                  1,  5,        .15, 54, 1,  1.1),
      f(RV + rest * .16,     1,  2.3,      .5,  38, 1,  1.04),
      f(RV + rest * .5,      1,  1.3,      .9,  24, .8, 1.01),
      f(T,                   1,  1,        1,   0,  0,  1)
    ];
  }

  // 光の剣（切っ先が下。ガード・つか・つかがしらつき。まわりに光のにじみ）
  function lightSwordSprite() {
    if (_sprX.lsword) return _sprX.lsword;
    const c = document.createElement('canvas');
    c.width = 80; c.height = 336;
    const x = c.getContext('2d'), m = 40;
    const bladeP = () => { x.beginPath(); x.moveTo(m, 330); x.lineTo(m - 10.5, 278); x.lineTo(m - 9.5, 106); x.lineTo(m + 9.5, 106); x.lineTo(m + 10.5, 278); x.closePath(); };
    const guardP = () => {
      x.beginPath(); x.moveTo(m - 28, 96);
      x.quadraticCurveTo(m - 23, 82, m - 12, 87); x.lineTo(m - 5, 81); x.lineTo(m, 74); x.lineTo(m + 5, 81); x.lineTo(m + 12, 87);
      x.quadraticCurveTo(m + 23, 82, m + 28, 96); x.quadraticCurveTo(m + 21, 106, m + 9.5, 106); x.lineTo(m - 9.5, 106); x.quadraticCurveTo(m - 21, 106, m - 28, 96);
      x.closePath();
    };
    x.shadowColor = 'rgba(255,238,170,.95)'; x.shadowBlur = 14;
    let g = x.createLinearGradient(m - 10, 0, m + 10, 0);
    g.addColorStop(0, 'rgb(150,200,255)'); g.addColorStop(.42, 'rgb(255,255,255)'); g.addColorStop(.6, 'rgb(255,250,225)'); g.addColorStop(1, 'rgb(255,222,140)');
    x.fillStyle = g; bladeP(); x.fill();
    g = x.createLinearGradient(0, 74, 0, 106);
    g.addColorStop(0, 'rgb(255,248,205)'); g.addColorStop(1, 'rgb(222,164,64)');
    x.fillStyle = g; guardP(); x.fill();
    x.shadowBlur = 7;
    g = x.createLinearGradient(m - 5, 0, m + 5, 0);
    g.addColorStop(0, 'rgb(52,66,132)'); g.addColorStop(.5, 'rgb(104,124,205)'); g.addColorStop(1, 'rgb(44,56,116)');
    x.fillStyle = g; x.fillRect(m - 4.6, 34, 9.2, 42);
    x.beginPath(); x.arc(m, 26, 8.4, 0, TAU);
    g = x.createRadialGradient(m - 2, 23, 1, m, 26, 9);
    g.addColorStop(0, 'rgb(255,252,225)'); g.addColorStop(1, 'rgb(218,158,58)');
    x.fillStyle = g; x.fill();
    x.shadowBlur = 0;
    x.strokeStyle = 'rgba(255,255,255,.96)'; x.lineWidth = 1.7;
    x.beginPath(); x.moveTo(m, 110); x.lineTo(m, 314); x.stroke();
    x.strokeStyle = 'rgba(120,172,238,.5)'; x.lineWidth = 1.1;
    x.beginPath(); x.moveTo(m - 4.6, 114); x.lineTo(m - 4.6, 268); x.moveTo(m + 4.6, 114); x.lineTo(m + 4.6, 268); x.stroke();
    x.strokeStyle = 'rgba(255,236,170,.75)'; x.lineWidth = 1.2;
    x.beginPath(); for (let i = 0; i < 5; i++) { x.moveTo(m - 4.6, 40 + i * 8); x.lineTo(m + 4.6, 45 + i * 8); } x.stroke();
    x.fillStyle = 'rgba(150,235,255,.95)'; x.beginPath(); x.arc(m, 26, 3, 0, TAU); x.fill();
    return (_sprX.lsword = c);
  }
  // 落ちてくる光の尾（下が明るく、上へすっと消える）
  function trailSprite(r, g, b) {
    const key = 'trail' + r + ',' + g + ',' + b;
    if (_sprX[key]) return _sprX[key];
    const c = document.createElement('canvas');
    c.width = 32; c.height = 256;
    const x = c.getContext('2d');
    const gr = x.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, `rgba(${r},${g},${b},0)`); gr.addColorStop(.6, `rgba(${r},${g},${b},.4)`); gr.addColorStop(1, `rgba(${r},${g},${b},.95)`);
    x.fillStyle = gr; x.fillRect(0, 0, 32, 256);
    x.globalCompositeOperation = 'destination-in';
    const gh = x.createLinearGradient(0, 0, 32, 0);
    gh.addColorStop(0, 'rgba(0,0,0,0)'); gh.addColorStop(.5, 'rgba(0,0,0,1)'); gh.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = gh; x.fillRect(0, 0, 32, 256);
    return (_sprX[key] = c);
  }
  // 立ちのぼる光の柱（下端も上端も、すっと消える）
  function pillarSprite(r, g, b) {
    const key = 'pil' + r + ',' + g + ',' + b;
    if (_sprX[key]) return _sprX[key];
    const c = document.createElement('canvas');
    c.width = 32; c.height = 256;
    const x = c.getContext('2d');
    const gr = x.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, `rgba(${r},${g},${b},0)`); gr.addColorStop(.3, `rgba(${r},${g},${b},.4)`); gr.addColorStop(.86, `rgba(${r},${g},${b},.95)`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
    x.fillStyle = gr; x.fillRect(0, 0, 32, 256);
    x.globalCompositeOperation = 'destination-in';
    const gh = x.createLinearGradient(0, 0, 32, 0);
    gh.addColorStop(0, 'rgba(0,0,0,0)'); gh.addColorStop(.5, 'rgba(0,0,0,1)'); gh.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = gh; x.fillRect(0, 0, 32, 256);
    return (_sprX[key] = c);
  }
  // 地面の楕円の輪（ふち＋にじみ）
  function groundRing(ctx, x, y, rx, ry, a, rgbOut, rgbIn) {
    if (a <= .01) return;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 1;
    ctx.lineWidth = 6; ctx.strokeStyle = `rgba(${rgbOut},${a * .22})`;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = `rgba(${rgbIn},${a})`;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.stroke();
  }

  // ── 水の竜巻 ─────────────────────────────────────────────
  //   足もとから水の竜巻が巻き上がり、勢いを増してボスをつつみこむ → 竜巻がはじけて水しぶきになって消えると、ボスがいる
  function tornadoFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exTornado, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base } = st;
    const bw = Math.max(st.rect.w, base * .8), bh = Math.max(st.rect.h, base);
    const groundY = Math.min(H - 10, st.rect.bottom - 4);
    const HH = Math.min(groundY + H * .04, Math.max(bh * 1.9, H * .86));       // 竜巻の高さ
    const rBot = bw * .15, rTop = Math.max(bw * .6, W * .27);
    const rAt = h => lerp(rBot, rTop, Math.pow(h, 1.2));                         // 高さ h(0〜1) での半径（上ほど広い）
    const FL = .27;                                                              // 輪のつぶれぐあい（斜め上から見る）
    const swa = rand(0, 6), swb = rand(0, 6);
    const swayX = (h, t) => cx + (Math.sin(t * .0014 + h * 3.1 + swa) * .6 + Math.sin(t * .0033 - h * 5.2 + swb) * .25) * base * .13 * (.25 + h);
    const bodyD = softSprite(14, 70, 140, .55), bodyL = softSprite(70, 170, 245, .4), foamS = softSprite(225, 245, 255, .25),
          mistS = softSprite(205, 235, 255, .3), flashS = softSprite(225, 245, 255, .2);
    const NP = 230, ps = [];
    for (let i = 0; i < NP; i++) ps.push({ h: Math.random(), a: rand(0, TAU), w: rand(.8, 1.25), rj: rand(.82, 1.12), s: rand(9, 21), v: rand(.07, .17), f: Math.random() < .35, x: 0, y: 0, fr: false, al: 0 });
    const NS = 13, strands = [];
    for (let i = 0; i < NS; i++) strands.push({ a: i / NS * TAU + rand(-.2, .2), w: rand(.9, 1.15), tw: rand(1.6, 3) });
    const rain = [];
    for (let i = 0; i < 40; i++) rain.push({ x: rand(0, W), y: rand(0, H), v: rand(700, 1100), l: rand(14, 30) });
    const flung = [], mists = [];
    let accF = 0, burst = false;

    introSE('water', 250); introSE('water', 1150); introSE('water', RV - 250); introSE('water', RV); introSE('skillk', RV);
    introShake(RV - 700, 3, 700);
    introShake(RV, 9, 720);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q();
      const grow = sstep(t, 0, 1300), post = sstep(t, RV, RV + 520);
      const spin = 1 + .75 * sstep(t, RV - 1100, RV);                            // だんだん勢いをます
      const env = grow * (1 - sstep(t, RV - 30, RV + 440));
      const fade = 1 - sstep(t, T - 700, T - 120);
      const rs = (1 - .17 * sstep(t, RV - 650, RV - 40)) + 1.5 * post;           // 爆ぜる前はしぼり、爆ぜると外へひろがる
      const d = sstep(t, 0, 500) * (1 - sstep(t, RV + 200, T - 300));
      attrVignette(ctx, W, H, cx, cy, '12,64,128', .26 * d, '2,10,34', .8 * d);

      // 横なぐりの雨
      if (d > .02) {
        const segs = [], nr = Math.round(rain.length * q);
        for (let i = 0; i < nr; i++) {
          const r = rain[i];
          r.y += r.v * dt; r.x -= r.v * .22 * dt;
          if (r.y > H) { r.y = -r.l; r.x = rand(0, W * 1.2); }
          segs.push([[r.x, r.y], [r.x + r.l * .22, r.y - r.l]]);
        }
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
        strokePts(ctx, segs, 1.2, `rgba(170,215,255,${.25 * d * (1 - post)})`);
      }

      // ground: 竜巻の根もとの水けむり
      ctx.globalCompositeOperation = 'lighter';
      blob(ctx, mistS, swayX(0, t), groundY, rBot * 6.2 * rs, .34 * env);
      const nRip = 3;
      for (let k = 0; k < nRip; k++) {                                          // 根もとからひろがる波紋
        const u = ((t - 200 - k * 420) % 1300) / 1300;
        if (t > RV - 60 || t < 200 + k * 420 || u < 0) continue;
        groundRing(ctx, swayX(0, t), groundY, lerp(rBot, rTop * 1.1, u), lerp(rBot, rTop * 1.1, u) * FL, (1 - u) * .5 * grow, '110,190,255', '225,246,255');
      }

      // 粒の位置を決める（奥側 → 本体 → 手前側の順にえがく）
      const nP = Math.round(NP * q);
      for (let i = 0; i < nP; i++) {
        const p = ps[i], h = (p.h + p.v * t * .001) % 1;
        if (h > grow) { p.al = 0; continue; }
        const om = (3.6 - 2 * h) * p.w * spin, ang = p.a + om * t * .001;
        const R = rAt(h) * p.rj * rs;
        p.x = swayX(h, t) + Math.cos(ang) * R;
        p.y = groundY - h * HH + Math.sin(ang) * R * FL;
        p.fr = Math.sin(ang) > 0;
        p.al = sstep(h, 0, .06) * (1 - sstep(h, .88, 1)) * env;
        p.hh = h;
      }
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < nP; i++) { const p = ps[i]; if (p.al > .01 && !p.fr) blob(ctx, p.f ? foamS : mistS, p.x, p.y, p.s * (.7 + .9 * p.hh), .24 * p.al); }

      // 竜巻の本体（濃い青のかたまりを重ねる）
      const NL = 22;
      ctx.globalCompositeOperation = 'source-over';
      for (let k = 0; k < NL; k++) {
        const h = k / (NL - 1) * grow, w = rAt(h) * 2.4 * rs, e = sstep(h, 0, .05) * (1 - sstep(h, .9, 1.02));
        blobXY(ctx, bodyD, swayX(h, t), groundY - h * HH, w, w * .56, .3 * env * e);
      }
      ctx.globalCompositeOperation = 'lighter';
      for (let k = 0; k < NL; k++) {
        const h = k / (NL - 1) * grow, w = rAt(h) * 2.2 * rs, e = sstep(h, 0, .05) * (1 - sstep(h, .9, 1.02));
        blobXY(ctx, bodyL, swayX(h, t) + Math.sin(t * .004 + k) * 3, groundY - h * HH, w, w * .5, .11 * env * e);
      }
      // ふち（左右の輪郭）
      if (env > .02) {
        const L = [], Rr = [];
        for (let k = 0; k <= 24; k++) { const h = k / 24 * grow, x = swayX(h, t), r = rAt(h) * rs, y = groundY - h * HH; L.push([x - r, y]); Rr.push([x + r, y]); }
        ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.globalAlpha = 1;
        strokePts(ctx, [L, Rr], 7, `rgba(110,190,255,${.07 * env})`);
        strokePts(ctx, [L, Rr], 1.6, `rgba(205,240,255,${.28 * env})`);
      }
      // 渦をえがく水の筋（手前側は明るく、奥側はうすく）
      const front = [], back = [];
      for (let s = 0; s < NS; s++) {
        const S = strands[s];
        let pp = null;
        for (let i = 0; i <= 26; i++) {
          const h = i / 26 * grow, om = (2.4 - 1.3 * h) * S.w * spin;
          const a = S.a + t * .0016 * om + h * S.tw, R = rAt(h) * rs;
          const pt = [swayX(h, t) + Math.cos(a) * R, groundY - h * HH + Math.sin(a) * R * FL];
          if (pp) (Math.sin(a) > 0 ? front : back).push([pp, pt]);
          pp = pt;
        }
      }
      ctx.lineCap = 'round'; ctx.globalAlpha = 1;
      strokePts(ctx, back, 1.5, `rgba(110,175,240,${.2 * env})`);
      strokePts(ctx, front, 5, `rgba(120,200,255,${.07 * env})`);
      strokePts(ctx, front, 1.9, `rgba(215,244,255,${.5 * env})`);
      // 上のふたをする水けむり
      for (let k = 0; k < 6; k++) {
        const a = t * .0016 * spin + k / 6 * TAU;
        blob(ctx, mistS, swayX(grow, t) + Math.cos(a) * rTop * .8 * rs, groundY - grow * HH + Math.sin(a) * rTop * .22, rTop * 1.1, .2 * env);
      }
      for (let i = 0; i < nP; i++) { const p = ps[i]; if (p.al > .01 && p.fr) blob(ctx, p.f ? foamS : mistS, p.x, p.y, p.s * (.7 + .9 * p.hh), .5 * p.al); }

      // はじき飛ばされる水玉
      if (env > .12 && t < RV - 40) {
        accF += 55 * q * dt;
        while (accF >= 1) {
          accF--;
          const h = rand(.05, .95), a = rand(.1, Math.PI - .1), R = rAt(h) * rs, om = (3.6 - 2 * h) * spin;
          flung.push({ x: swayX(h, t) + Math.cos(a) * R, y: groundY - h * HH + Math.sin(a) * R * FL, vx: -Math.sin(a) * R * om * .9 + Math.cos(a) * 90, vy: Math.cos(a) * R * om * FL * .9 - 60, age: 0, life: rand(.5, .9) });
        }
      }
      // 竜巻がはじける：水しぶきが四方へ飛び散り、水けむりが立ちのぼる
      if (!burst && t >= RV) {
        burst = true;
        const n = M.n(120);
        for (let i = 0; i < n; i++) {
          const h = rand(.02, .98), a = rand(0, TAU), R = rAt(h) * .9, sp = rand(240, 820);
          flung.push({ x: swayX(h, t) + Math.cos(a) * R * .6, y: groundY - h * HH, vx: Math.cos(a) * sp, vy: -rand(120, 520) + Math.sin(a) * sp * .3, age: 0, life: rand(.8, 1.5) });
        }
        for (let i = 0; i < M.n(12); i++) mists.push({ x: cx + rand(-.5, .5) * bw, y: groundY - rand(.05, .8) * HH, vx: rand(-160, 160), vy: -rand(40, 220), s0: rand(120, 230), age: 0, life: rand(.8, 1.3) });
      }
      if (t >= RV) {
        for (let k = 0; k < 3; k++) {
          const u = (t - RV - k * 120) / 780;
          if (u > 0 && u < 1) groundRing(ctx, cx, groundY, lerp(base * .2, W * .8, 1 - (1 - u) * (1 - u)), lerp(base * .2, W * .8, 1 - (1 - u) * (1 - u)) * FL, Math.pow(1 - u, 1.5) * .65, '110,190,255', '228,248,255');
        }
        ctx.globalCompositeOperation = 'lighter';
        for (let i = mists.length - 1; i >= 0; i--) {
          const m = mists[i];
          m.age += dt;
          if (m.age >= m.life) { mists.splice(i, 1); continue; }
          const a = m.age / m.life;
          m.vx *= Math.exp(-1.5 * dt); m.vy *= Math.exp(-1.5 * dt);
          m.x += m.vx * dt; m.y += m.vy * dt;
          blob(ctx, mistS, m.x, m.y, m.s0 * (1 + a), .3 * (1 - a) * fade);
        }
      }
      if (flung.length) {
        const segs = [];
        for (let i = flung.length - 1; i >= 0; i--) {
          const p = flung[i];
          p.age += dt;
          if (p.age >= p.life) { flung.splice(i, 1); continue; }
          p.vy += 1150 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          segs.push([[p.x - p.vx * .024, p.y - p.vy * .024], [p.x, p.y], 1 - p.age / p.life]);
        }
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1; ctx.lineCap = 'round';
        const arr = segs.map(s => [s[0], s[1]]);
        strokePts(ctx, arr, 4, `rgba(120,200,255,${.16 * fade})`);
        strokePts(ctx, arr, 1.5, `rgba(228,248,255,${.72 * fade})`);
        for (let i = 0; i < flung.length; i += 3) blob(ctx, foamS, flung[i].x, flung[i].y, 8, .5 * (1 - flung[i].age / flung[i].life) * fade);
      }
      attrFlash(ctx, W, H, cx, cy, base, flashS, '205,238,255', t, RV, .66);
      attrRing(ctx, cx, cy, base, W, t, RV, 700, '110,190,255', '225,246,255', .42);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── 吹雪 ─────────────────────────────────────────────────
  //   横なぐりの吹雪が吹き荒れて、画面が真っ白に → 風がぴたりと止むと、ボスがあらわれる（雪はゆっくり舞い落ちる）
  function blizzardFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exBlizzard, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base } = st;
    const bw = Math.max(st.rect.w, base * .8), bh = Math.max(st.rect.h, base);
    const groundY = Math.min(H - 10, st.rect.bottom - 4);
    const fogS = softSprite(232, 244, 255, .45), fogB = softSprite(150, 185, 225, .4), flakeS = softSprite(240, 249, 255, .3),
          glowS = softSprite(170, 215, 255, .3), flashS = softSprite(225, 245, 255, .2);
    const frost = genFrost(W, H);
    const NF = 260, fl = [];
    for (let i = 0; i < NF; i++) fl.push({ x: rand(0, W), y: rand(0, H), z: rand(.25, 1), s: rand(1.4, 3.4), ph: rand(0, 6), g: Math.random() < .14 });
    const fogs = [];
    for (let i = 0; i < 9; i++) fogs.push({ x: rand(0, 1.2) * W, y: rand(.1, 1) * H, s: rand(.7, 1.4) * W, z: rand(.4, 1), a: rand(.5, 1) });
    const bands = [];
    for (let i = 0; i < 6; i++) bands.push({ x: rand(-.2, 1.2) * W, y: rand(.08, .95) * H, h: rand(40, 110), z: rand(.6, 1.2) });
    const stars = [];
    for (let i = 0; i < 26; i++) stars.push({ a: rand(0, TAU), r: rand(.35, 1.1), ph: rand(0, 6), t0: rand(60, 900) });
    // 風の強さ（ごうごうと強まり、ぴたりと止む）
    const windAt = t => { const w = sstep(t, 0, 900) * (.88 + .2 * Math.sin(t * .0061) + .12 * Math.sin(t * .0127 + 1.3)); return t < RV ? w : w * Math.exp(-(t - RV) / 130); };
    let burst = false;

    introSE('water', 200); introSE('shiny', RV); introSE('skillk', RV);
    introShake(RV - 1500, 2, 500); introShake(RV - 700, 3, 500);
    introShake(RV, 5, 500);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), wd = windAt(t), fade = 1 - sstep(t, T - 800, T - 120);
      const d = sstep(t, 0, 500) * (1 - sstep(t, RV + 300, T - 300));
      attrVignette(ctx, W, H, cx, cy, '50,84,130', .22 * d, '6,16,40', .78 * d);

      // 画面のふちに霜
      drawFrost(ctx, frost, sstep(t, 250, RV), .9 * d * (1 - sstep(t, RV + 150, RV + 900)));

      // ふぶきの白いもや（風にのって左へ流れる）
      ctx.globalCompositeOperation = 'source-over';
      for (const f of fogs) {
        f.x -= (60 + 900 * wd * f.z) * dt;
        if (f.x < -f.s * .6) { f.x = W + f.s * .6; f.y = rand(.1, 1) * H; }
        blob(ctx, fogB, f.x, f.y, f.s, .2 * f.a * (.25 + .75 * wd) * d);
      }
      ctx.globalCompositeOperation = 'lighter';
      for (const f of fogs) blob(ctx, fogS, f.x + 40, f.y - 20, f.s * .85, .13 * f.a * wd * d);
      // 突風の帯
      for (const b of bands) {
        b.x -= (700 + 1200 * wd) * b.z * wd * dt;
        if (b.x < -W * .7) { b.x = W * 1.5 + rand(0, W * .5); b.y = rand(.08, .95) * H; }
        blobXY(ctx, fogS, b.x, b.y, W * 1.25, b.h, .14 * wd * d);
      }
      // ま白に近づく（ホワイトアウト）
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = `rgba(214,230,250,${.25 * wd * d})`;
      ctx.fillRect(0, 0, W, H);
      // 地ふぶき
      ctx.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 4; k++) blob(ctx, fogS, ((k * .31 * W - t * (.3 + 1.2 * wd) * (.6 + k * .18)) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2, groundY - 6 - k * 8, W * .8, .3 * (.25 + wd) * d);

      // 雪（風がやむと、すっと細かい粒に戻って舞い落ちる）
      const nf = Math.round(NF * q), near = [], far = [], dots = [], heads = [];
      for (let i = 0; i < nf; i++) {
        const p = fl[i];
        const vx = -(70 + 1050 * wd) * p.z + Math.sin(t * .0021 + p.ph) * 22 * (1 - wd);
        const vy = (36 + 150 * wd) * p.z + Math.sin(t * .003 + p.ph * 2) * 8;
        p.x += vx * dt; p.y += vy * dt;
        if (p.x < -50) { p.x = W + rand(0, 60); p.y = rand(-20, H); }
        if (p.x > W + 60) p.x = -20;
        if (p.y > H + 10) { p.y = -10; p.x = rand(0, W); }
        const len = .024 + .012 * wd, seg = [[p.x - vx * len, p.y - vy * len], [p.x, p.y]];
        (p.z > .62 ? near : far).push(seg);
        if (p.z > .66) heads.push(p);
        if (wd < .6) dots.push(p);
      }
      ctx.globalAlpha = 1; ctx.lineCap = 'round';
      strokePts(ctx, far, .9, `rgba(200,224,250,${.42 * (.35 + .65 * wd) * d})`);
      strokePts(ctx, near, 1.6, `rgba(255,255,255,${.62 * (.35 + .65 * wd) * d})`);
      for (const p of heads) blob(ctx, flakeS, p.x, p.y, p.s * 2.4 * p.z, .5 * wd * d);
      for (const p of dots) {
        const k = 1 - wd / .6;
        blob(ctx, flakeS, p.x, p.y, p.s * 3.2 * p.z, .8 * k * d * fade);
        if (p.g) { const tw = .5 + .5 * Math.sin(t * .01 + p.ph * 7); glint(ctx, p.x, p.y, 7 * tw, k * tw * .8 * fade, '235,248,255'); }
      }

      // ぴたりと風がやむ：冷たい閃光 → 氷の粒がきらめく
      if (!burst && t >= RV) burst = true;
      if (t >= RV) {
        const g = sstep(t, RV + 100, RV + 450) * (1 - sstep(t, T - 900, T - 250));
        for (const s of stars) {
          if (t < RV + s.t0) continue;
          const tw = .5 + .5 * Math.sin(t * .008 + s.ph * 5), x = cx + Math.cos(s.a) * bw * s.r * .75, y = cy + Math.sin(s.a) * bh * s.r * .55 - (t - RV) * .012;
          blob(ctx, flakeS, x, y, 9 + 6 * tw, .55 * g * tw);
          glint(ctx, x, y, 10 * tw, g * tw, '235,248,255');
        }
        blob(ctx, glowS, cx, cy, base * 2.3, .22 * g);
      }
      attrFlash(ctx, W, H, cx, cy, base, flashS, '205,238,255', t, RV, .85);
      attrRing(ctx, cx, cy, base, W, t, RV, 760, '120,190,255', '230,248,255', .5);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── 光の剣 ───────────────────────────────────────────────
  //   天から光の剣が雨のように降りそそぎ、地面に突き立つ → 最後に大きな光の剣が真ん中に突き刺さると、
  //   光の波が走って全部の剣が光につつまれ → はじけるように消えて、ボスがあらわれる
  function lightSwordsFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exSwords, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base, dpr } = st;
    const bh = Math.max(st.rect.h, base);
    const groundY = Math.min(H - 10, st.rect.bottom - 4);
    const S2 = 2000, S3 = 2520;                                                  // 大きな剣が落ちはじめる／突き刺さる
    const swS = lightSwordSprite(), trS = trailSprite(255, 240, 190), pilS = pillarSprite(255, 244, 200), rayW = raySprite(255, 255, 245);
    const glowS = softSprite(255, 232, 150, .3), whiteS = softSprite(255, 252, 235, .2), moteS = softSprite(255, 236, 160, .25), dustS = softSprite(255, 246, 215, .25);
    const yMin = Math.max(H * .1, cy - bh * .25), yMax = groundY - 2;
    const LS = base * .62;
    const NS = 24, sw = [];
    for (let i = 0; i < NS; i++) {
      const y = lerp(yMin, yMax, Math.pow(Math.random(), .85)), dep = (y - yMin) / Math.max(1, yMax - yMin);
      sw.push({ x: rand(.05, .95) * W, y, L: LS * lerp(.72, 1.08, dep), ang: rand(-.1, .1), tl: 330 + 1650 * Math.pow(Math.random(), .8), dur: rand(340, 480), ph: rand(0, 6), landed: false, tp: 0 });
    }
    sw.sort((a, b) => a.y - b.y);                                                // 奥（上）から手前（下）の順にえがく
    const bigL = Math.min(H * 1.05, Math.max(base * 1.8, bh * 1.55)), bigTy = Math.min(groundY - 2, Math.max(cy, cy + bh * .2)), bigX = cx;
    const dist = s => Math.hypot(s.x - bigX, (s.y - bigTy) * 2.6);
    const maxD = Math.max(1, ...sw.map(dist));
    sw.forEach(s => { s.tp = S3 + dist(s) / maxD * 500; });                      // 光の波が各剣に届く時刻
    const bits = [], shards = [];
    let bigLanded = false, burst = false;
    const beams = [];
    for (let i = 0; i < 16; i++) beams.push({ ang: i / 16 * TAU + rand(-.05, .05), w: rand(16, 30), k: rand(.7, 1) });

    sw.forEach((s, i) => { if (i % 5 === 0) introSE('shiny', s.tl + s.dur - 20); });
    introSE('skillk', S3); introSE('shiny', S3); introSE('shiny', RV); introSE('skillk', RV);
    introShake(S3, 10, 720);
    introShake(RV, 8, 620);

    const swordAt = (x, ty, L, ang, a, wrap, sc) => {                           // 切っ先(x,ty)から上へ、長さ L の剣を1本
      const w = L * 80 / 336;
      ctx.globalCompositeOperation = 'source-over';
      xf(ctx, dpr, swS, x, ty, w * sc, L * sc, ang, a, 1, 1);
      if (wrap > .02) { ctx.globalCompositeOperation = 'lighter'; xf(ctx, dpr, swS, x, ty, w * sc, L * sc, ang, .45 * wrap, 1, 1); }
    };

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), fade = 1 - sstep(t, T - 700, T - 120);
      const d = sstep(t, 0, 420) * (1 - sstep(t, RV, RV + 520));
      attrVignette(ctx, W, H, cx, cy, '34,36,84', .16 * d, '2,3,16', .84 * d);
      const waveAll = sstep(t, S3, RV - 60);

      // 天からの光の柱（大きな剣のまえぶれ）
      const beam = sstep(t, 1600, 2000) * (1 - sstep(t, S3 + 80, S3 + 520));
      ctx.globalCompositeOperation = 'lighter';
      xf(ctx, dpr, rayW, bigX, -10, base * .6 * (.85 + .15 * Math.sin(t * .02)), H * 1.15, 0, .55 * beam, 1, 0);

      if (t < RV) {
        // 光の剣（降ってきて、突き立つ）
        for (const s of sw) {
          const u = (t - s.tl) / s.dur;
          if (u < 0) continue;
          const k = Math.min(1, u), fallD = s.y + s.L + 60, ty = lerp(s.y - fallD, s.y, k * k), w = s.L * 80 / 336;
          const since = t - (s.tl + s.dur), land = u >= 1;
          if (land && !s.landed) {
            s.landed = true;
            for (let i = 0; i < M.n(7); i++) { const a = rand(-Math.PI * .9, -Math.PI * .1), sp = rand(90, 330); bits.push({ x: s.x, y: s.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, age: 0, life: rand(.3, .7) }); }
          }
          const wob = land ? Math.sin(since * .045 + s.ph) * Math.exp(-since / 170) * .1 : 0;
          const wrap = sstep(t, s.tp, s.tp + 280);
          if (!land) {                                                           // 落ちるあいだの光の尾
            ctx.globalCompositeOperation = 'lighter';
            xf(ctx, dpr, trS, s.x, ty - s.L * .96, w * 1.9, s.L * 2.3, s.ang, .75, 1, 1);
          } else if (since < 160) {                                              // 突き立った瞬間の閃光と、地面のうすい輪
            ctx.globalCompositeOperation = 'lighter';
            blob(ctx, whiteS, s.x, s.y, s.L * .55, .85 * Math.exp(-since / 90));
            groundRing(ctx, s.x, s.y, lerp(6, s.L * .5, since / 160), lerp(6, s.L * .5, since / 160) * .3, (1 - since / 160) * .6, '255,220,130', '255,248,215');
          }
          ctx.globalCompositeOperation = 'lighter';
          blob(ctx, glowS, s.x, ty - s.L * .5, s.L * (.85 + .35 * wrap), (.2 + .08 * Math.sin(t * .008 + s.ph) * (land ? 1 : 0) + .16 * wrap) * (land ? 1 : .6));
          if (wrap > .02) xf(ctx, dpr, pilS, s.x, ty + s.L * .06, w * (1.3 + .5 * wrap), s.L * 1.5 * wrap, 0, .24 * wrap, 1, 1);   // 剣から立ちのぼる光
          swordAt(s.x, ty, s.L, s.ang + wob, 1, wrap, 1 + .1 * wrap);
        }
        // 大きな光の剣（真ん中へ）
        if (t >= S2 - 150) {
          const ub = clamp01((t - S2) / (S3 - S2)), yb = lerp(bigTy - bigL - H * .55, bigTy, ub * ub * ub), w = bigL * 80 / 336;
          const landed = t >= S3, since = t - S3;
          if (landed && !bigLanded) {
            bigLanded = true;
            for (let i = 0; i < M.n(34); i++) { const a = rand(-Math.PI * .95, -Math.PI * .05), sp = rand(160, 720); bits.push({ x: bigX + rand(-8, 8), y: bigTy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, age: 0, life: rand(.5, 1.1) }); }
          }
          ctx.globalCompositeOperation = 'lighter';
          if (!landed) xf(ctx, dpr, trS, bigX, yb - bigL * .96, w * 2.8, H * 1.3, 0, .9, 1, 1);
          blob(ctx, glowS, bigX, yb - bigL * .45, bigL * (1.05 + .25 * waveAll), .36 + .1 * waveAll);
          if (landed) xf(ctx, dpr, pilS, bigX, yb + bigL * .05, w * (1.8 + .8 * waveAll), bigL * 1.8, 0, .32 + .15 * waveAll, 1, 1);
          const wob = landed ? Math.sin(since * .05) * Math.exp(-since / 260) * .06 : 0;
          swordAt(bigX, yb, bigL, wob, 1, waveAll, 1 + .06 * waveAll);
          if (landed) {
            // 突き刺さった衝撃：閃光 → 地面を走る光の波
            ctx.globalCompositeOperation = 'lighter';
            blob(ctx, whiteS, bigX, bigTy, W * 1.5, .95 * Math.exp(-since / 150));
            const ur = since / 560;
            if (ur < 1) {
              const rr = lerp(base * .2, W * 1.05, 1 - (1 - ur) * (1 - ur));
              groundRing(ctx, bigX, bigTy, rr, rr * .38, Math.pow(1 - ur, 1.2) * .9, '255,214,110', '255,250,225');
              groundRing(ctx, bigX, bigTy, rr * .72, rr * .72 * .38, Math.pow(1 - ur, 1.2) * .6, '255,214,110', '255,250,225');
            }
            attrRing(ctx, bigX, bigTy - bigL * .25, base, W, t, S3, 640, '255,220,120', '255,248,215', .45);
          }
        }
        // 全体が光につつまれていく
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
        ctx.fillStyle = `rgba(255,240,190,${.05 * waveAll * waveAll})`;
        ctx.fillRect(0, 0, W, H);
      }

      // 弾けて消える：光のかけらと閃光
      if (!burst && t >= RV) {
        burst = true;
        const mk = (x, y0, L, n) => { for (let i = 0; i < n; i++) { const a = rand(-Math.PI * .98, -Math.PI * .02), sp = rand(120, 560); shards.push({ x: x + rand(-6, 6), y: y0 - rand(0, L), vx: Math.cos(a) * sp * 1.1, vy: Math.sin(a) * sp - rand(0, 120), age: 0, life: rand(.8, 1.6), ph: rand(0, 6), s: rand(9, 20), g: Math.random() < .18 }); } };
        sw.forEach(s => mk(s.x, s.y, s.L, M.n(9)));
        mk(bigX, bigTy, bigL, M.n(46));
      }
      if (t >= RV) {
        ctx.globalCompositeOperation = 'lighter';
        const u = ramp(t - RV, 0, 760), e = 1 - (1 - u) * (1 - u), ba = Math.pow(1 - u, 1.4) * .9 * fade;
        beams.forEach(b => xf(ctx, dpr, rayW, cx, cy, b.w * (1.1 - .5 * u), lerp(base * .5, W * .95, e) * b.k, b.ang + (t - RV) * .0004, ba, 1, 0));
        const segs = [];
        for (let i = shards.length - 1; i >= 0; i--) {
          const p = shards[i];
          p.age += dt;
          if (p.age >= p.life) { shards.splice(i, 1); continue; }
          p.vx *= Math.exp(-1.5 * dt); p.vy = p.vy * Math.exp(-1.5 * dt) + 60 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          const a = 1 - p.age / p.life, tw = .5 + .5 * Math.sin(t * .02 + p.ph * 6);
          segs.push([[p.x - p.vx * .03, p.y - p.vy * .03], [p.x, p.y], a]);
          blob(ctx, moteS, p.x, p.y, p.s * (.8 + .4 * tw), .8 * a * fade);
          if (p.g && tw > .8) glint(ctx, p.x, p.y, 9 * tw, a * tw * fade, '255,250,225');
        }
        ctx.globalAlpha = 1; ctx.lineCap = 'round';
        const arr = segs.map(s => [s[0], s[1]]);
        strokePts(ctx, arr, 4.5, `rgba(255,214,120,${.2 * fade})`);
        strokePts(ctx, arr, 1.8, `rgba(255,250,230,${.9 * fade})`);
      }
      // 地面にとびちる火花
      if (bits.length) {
        const segs = [];
        for (let i = bits.length - 1; i >= 0; i--) {
          const p = bits[i];
          p.age += dt;
          if (p.age >= p.life || t >= RV) { bits.splice(i, 1); continue; }
          p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
          segs.push([[p.x - p.vx * .02, p.y - p.vy * .02], [p.x, p.y]]);
        }
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1; ctx.lineCap = 'round';
        strokePts(ctx, segs, 1.8, 'rgba(255,240,190,.9)');
      }
      attrFlash(ctx, W, H, cx, cy, base, whiteS, '255,250,230', t, RV, 1);
      attrRing(ctx, cx, cy, base, W, t, RV, 740, '255,220,120', '255,248,215', .5);
      attrRing(ctx, cx, cy, base * .6, W, t - 130, RV, 640, '255,220,120', '255,248,215', .35);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── 砂嵐 ─────────────────────────────────────────────────
  //   砂まじりの暴風が吹き荒れ、画面が砂色にそまる → 風がぴたりと止み、砂ぼこりが舞い落ちると、ボスがあらわれる
  function sandstormFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exSandstorm, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base } = st;
    const bw = Math.max(st.rect.w, base * .8), bh = Math.max(st.rect.h, base);
    const groundY = Math.min(H - 10, st.rect.bottom - 4);
    const dustD = softSprite(112, 72, 34, .5), dustM = softSprite(196, 142, 78, .45), dustL = softSprite(255, 214, 140, .3),
          grainS = softSprite(255, 222, 160, .3), flashS = softSprite(255, 236, 190, .2), sunS = softSprite(255, 204, 120, .3);
    const NG = 320, gr = [];
    for (let i = 0; i < NG; i++) gr.push({ x: rand(0, W), y: rand(0, H), z: rand(.3, 1), ph: rand(0, 6) });
    const bil = [];
    for (let i = 0; i < 14; i++) bil.push({ x: rand(0, 1.2) * W, y: rand(.05, 1) * H, s: rand(.6, 1.25) * W, z: rand(.4, 1), a: rand(.55, 1), dk: Math.random() < .5 });
    const rib = [];
    for (let i = 0; i < 7; i++) rib.push({ y: rand(.08, .95) * H, amp: rand(10, 30), k: rand(.012, .03), ph: rand(0, 6), z: rand(.5, 1.2) });
    const deb = [];
    for (let i = 0; i < 9; i++) {
      const n = 5 + ((Math.random() * 2) | 0), pts = [];
      for (let j = 0; j < n; j++) { const a = j / n * TAU, r = rand(.55, 1); pts.push([Math.cos(a) * r, Math.sin(a) * r * .8]); }
      deb.push({ x: rand(.2, 1.4) * W, y: rand(.1, .9) * H, z: rand(.5, 1.2), s: rand(4, 11), rot: rand(0, TAU), vr: rand(-9, 9), pts, vy: 0, fall: false, al: 1 });
    }
    const sparks = [];
    for (let i = 0; i < 24; i++) sparks.push({ a: rand(0, TAU), r: rand(.35, 1.1), ph: rand(0, 6), t0: rand(60, 800) });
    const windAt = t => { const w = sstep(t, 0, 1000) * (.92 + .14 * Math.sin(t * .0047) + .1 * Math.sin(t * .0113 + .7)); return t < RV ? w : w * Math.exp(-(t - RV) / 170); };
    const hazeAt = t => t < RV ? sstep(t, 0, 900) : Math.exp(-(t - RV) / 400);

    introSE('dark', 200); introSE('skillk', RV); introSE('shiny', RV + 80);
    introShake(RV - 1400, 2, 500); introShake(RV - 600, 3, 500);
    introShake(RV, 5, 520);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), wd = windAt(t), hz = hazeAt(t), fade = 1 - sstep(t, T - 800, T - 120);
      const d = sstep(t, 0, 450) * (1 - sstep(t, RV + 350, T - 300));
      attrVignette(ctx, W, H, cx, cy, '120,76,34', .2 * d, '28,14,4', .82 * d);

      // 砂ぼこりのかたまり
      ctx.globalCompositeOperation = 'source-over';
      for (const b of bil) {
        b.x -= (40 + 560 * wd * b.z) * dt; b.y -= (4 + 10 * wd) * dt;
        if (b.x < -b.s * .6) { b.x = W + b.s * .6; b.y = rand(.05, 1) * H; }
        blob(ctx, b.dk ? dustD : dustM, b.x, b.y, b.s, (b.dk ? .42 : .34) * b.a * (.2 + .8 * hz) * d);
      }
      // 地面ちかくの濃いもや
      ctx.globalAlpha = 1;
      const gg = ctx.createLinearGradient(0, H * .3, 0, groundY + 10);
      gg.addColorStop(0, 'rgba(150,100,50,0)'); gg.addColorStop(1, `rgba(150,100,50,${.55 * hz * d})`);
      ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = `rgba(176,122,60,${.4 * hz * d})`; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (const b of bil) blob(ctx, dustL, b.x + 30, b.y - 14, b.s * .8, .1 * b.a * wd * d);
      blob(ctx, sunS, W * .82, H * .06, W * 1.1, .2 * hz * d);

      // 風の筋（なみうつ砂のリボン）
      const rs = [];
      for (const r of rib) {
        r.ph += dt * (2 + 15 * wd) * r.z;
        const pts = [];
        for (let x = -20; x <= W + 20; x += 16) pts.push([x, r.y + Math.sin(x * r.k + r.ph) * r.amp + Math.sin(x * r.k * 2.3 + r.ph * 1.6) * r.amp * .35]);
        rs.push(pts);
      }
      ctx.globalAlpha = 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      strokePts(ctx, rs, 5, `rgba(255,200,130,${.08 * wd * d})`);
      strokePts(ctx, rs, 1.5, `rgba(255,226,170,${.3 * wd * d})`);

      // 砂つぶ（風がやむと、すっと落ちる）
      const ng = Math.round(NG * q), near = [], far = [];
      for (let i = 0; i < ng; i++) {
        const p = gr[i];
        const vx = -(120 + 1350 * wd) * p.z + Math.sin(t * .003 + p.ph) * 18 * (1 - wd);
        const vy = (14 + 90 * wd) * p.z * Math.sin(t * .002 + p.ph) + (1 - wd) * (220 + 160 * p.z);
        p.x += vx * dt; p.y += vy * dt;
        if (p.x < -40) { p.x = W + rand(0, 50); p.y = rand(0, H); }
        if (p.y > H + 8) { p.y = -8; p.x = rand(0, W); }
        (p.z > .62 ? near : far).push([[p.x - vx * .018, p.y - vy * .018], [p.x, p.y]]);
      }
      strokePts(ctx, far, .8, `rgba(214,166,100,${.42 * (.3 + .7 * hz) * d})`);
      strokePts(ctx, near, 1.4, `rgba(244,206,150,${.6 * (.3 + .7 * hz) * d})`);

      // 飛ばされる小石やがれき（風がやむと落ちる）
      ctx.globalCompositeOperation = 'source-over';
      for (const o of deb) {
        if (t >= RV && wd < .5) { o.fall = true; }
        if (o.fall) { o.vy += 1100 * dt; o.al = Math.max(0, o.al - dt * .9); }
        else if (t < RV) { o.x -= (480 + 1500 * wd) * o.z * dt * Math.min(1, wd * 1.4); }
        if (o.x < -30 && t < RV) { o.x = W + rand(20, 200); o.y = rand(.1, .9) * H; }
        o.y += o.vy * dt; o.rot += o.vr * dt * (o.fall ? .3 : 1 + wd);
        if (o.al <= .02 || (t < RV * .1)) continue;
        const sz = o.s * o.z, c = Math.cos(o.rot), s = Math.sin(o.rot);
        ctx.globalAlpha = Math.min(1, wd * 3 + (o.fall ? 1 : 0)) * o.al * d;
        ctx.fillStyle = 'rgba(66,42,24,.95)';
        ctx.beginPath();
        o.pts.forEach((p, j) => { const x = o.x + (p[0] * c - p[1] * s) * sz, y = o.y + (p[0] * s + p[1] * c) * sz; if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
        ctx.closePath(); ctx.fill();
      }

      // 風がやむ：砂が地面にもりあがり、砂つぶがきらめく
      if (t >= RV) {
        ctx.globalCompositeOperation = 'lighter';
        const g = sstep(t, RV + 100, RV + 450) * (1 - sstep(t, T - 900, T - 250));
        for (const s of sparks) {
          if (t < RV + s.t0) continue;
          const tw = .5 + .5 * Math.sin(t * .008 + s.ph * 5), x = cx + Math.cos(s.a) * bw * s.r * .75, y = cy + Math.sin(s.a) * bh * s.r * .55 + (t - RV) * .01;
          blob(ctx, grainS, x, y, 8 + 6 * tw, .55 * g * tw);
          glint(ctx, x, y, 8 * tw, g * tw * .8, '255,240,200');
        }
        ctx.globalCompositeOperation = 'source-over';
        blobXY(ctx, dustM, cx, groundY, bw * 2, bh * .22, .32 * Math.exp(-(t - RV) / 900) * fade);
        ctx.globalCompositeOperation = 'lighter';
        blob(ctx, sunS, cx, cy, base * 2.2, .2 * g);
      }
      attrFlash(ctx, W, H, cx, cy, base, flashS, '255,232,180', t, RV, .8);
      attrRing(ctx, cx, cy, base, W, t, RV, 760, '255,190,100', '255,240,205', .5);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── 虚空の霧 ─────────────────────────────────────────────
  //   紫の霧がゆっくり渦をまきながら立ちこめ、虚空の闇がひろがる → 霧が中心からはれていき、ボスがあらわれる
  function voidMistFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exVoid, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base } = st;
    const bw = Math.max(st.rect.w, base * .8), bh = Math.max(st.rect.h, base);
    const cy2 = cy + bh * .05;
    const inkS = softSprite(20, 4, 36, .5), darkS = softSprite(46, 12, 82, .45), violS = softSprite(122, 50, 196, .35), magS = softSprite(190, 60, 190, .3),
          glowS = softSprite(172, 96, 255, .3), moteS = softSprite(205, 150, 255, .25), flashS = softSprite(215, 170, 255, .2);
    const NB = 54, bl = [];
    for (let i = 0; i < NB; i++) bl.push({ r: Math.sqrt(Math.random()) * W * .95, a: rand(0, TAU), w: rand(.00012, .00042) * (Math.random() < .5 ? -1 : 1), s: rand(.34, 1.05) * W, k: Math.random() < .45 ? 0 : Math.random() < .8 ? 1 : 2, ph: rand(0, 6), al: rand(.5, 1), bob: rand(8, 26), x: 0, y: 0 });
    const NM = 80, mo = [];
    for (let i = 0; i < NM; i++) mo.push({ x: rand(0, W), y: rand(0, H), vy: -rand(8, 34), s: rand(3, 8), ph: rand(0, 6), g: Math.random() < .18 });
    const flashes = [{ t: 860, p: [rand(.15, .85) * W, 0] }, { t: 1680, p: [rand(.15, .85) * W, 0] }].map(f => ({ t: f.t, pts: jag(f.p[0], -10, cx + rand(-.4, .4) * W, cy2 + rand(-.2, .2) * bh, 9, 26) }));
    const clearR = t => lerp(0, Math.max(W, H) * 1.1, 1 - Math.pow(1 - ramp(t, RV - 700, RV + 1200), 2));
    let burst = false;

    introSE('dark', 250); introSE('dark', 1500); introSE('dark', RV); introSE('shiny', RV + 60);
    introShake(RV, 4, 520);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), fade = 1 - sstep(t, T - 600, T - 120);
      const d = sstep(t, 0, 900) * (1 - sstep(t, RV + 300, T - 200));
      const aG = (1 - .55 * sstep(t, RV - 500, RV + 500)) * (1 - sstep(t, RV + 900, T - 300));       // 霧の濃さ（はれるにつれて薄く）
      const cR = clearR(t), v = sstep(t, 200, 1200) * (1 - sstep(t, RV - 600, RV - 100));
      attrVignette(ctx, W, H, cx, cy2, '44,12,78', .32 * d, '5,0,14', .92 * d);

      // 虚空の穴（中心にぽっかり黒く、うすい輪がゆれる）
      ctx.globalCompositeOperation = 'source-over';
      blob(ctx, inkS, cx, cy2, base * 2.6, .5 * v);
      ctx.globalCompositeOperation = 'lighter';
      if (v > .02) {
        ctx.globalAlpha = 1;
        for (let k = 0; k < 4; k++) {
          const rx = base * (.46 + .27 * k + .04 * Math.sin(t * .002 + k)), rot = t * .0003 * (k % 2 ? -1 : 1) + k;
          ctx.lineWidth = 1.2; ctx.strokeStyle = `rgba(170,100,255,${.11 * v * (1 - k * .18)})`;
          ctx.beginPath(); ctx.ellipse(cx, cy2, rx, rx * .5, rot, 0, TAU); ctx.stroke();
        }
      }
      // 霧のかたまり（ゆっくり渦をまく。中心からはれていく）
      const nb = Math.round(NB * Math.max(.6, q));
      for (let i = 0; i < nb; i++) {
        const b = bl[i], a = b.a + b.w * t;
        b.x = cx + Math.cos(a) * b.r * 1.2; b.y = cy2 + Math.sin(a) * b.r * .75 + Math.sin(t * .0009 + b.ph) * b.bob;
        const dd = Math.hypot(b.x - cx, b.y - cy), kr = sstep(dd, cR * .5, cR + 20), al = b.al * kr * aG * d;
        if (al < .01) continue;
        const sz = b.s * (1 - .3 * sstep(t, RV - 400, RV + 800));
        ctx.globalCompositeOperation = 'source-over';
        blob(ctx, b.k === 0 ? inkS : darkS, b.x, b.y, sz * 1.1, (b.k === 0 ? .5 : .46) * al);
        ctx.globalCompositeOperation = 'lighter';
        blob(ctx, b.k === 2 ? magS : violS, b.x + 18, b.y - 12, sz * .7, (b.k === 2 ? .17 : .3) * al);
      }
      // 霧のなかの稲光
      ctx.globalCompositeOperation = 'lighter';
      for (const f of flashes) {
        const u = t - f.t;
        if (u < 0 || u > 420) continue;
        const a = Math.exp(-u / 120) * d;
        ctx.globalAlpha = 1; ctx.fillStyle = `rgba(150,90,230,${.14 * a})`; ctx.fillRect(0, 0, W, H);
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        strokePts(ctx, [f.pts], 5, `rgba(150,90,235,${.25 * a})`);
        strokePts(ctx, [f.pts], 1.4, `rgba(235,215,255,${.8 * a})`);
      }
      // 虚空にただよう光の粒
      const nm = Math.round(NM * q);
      for (let i = 0; i < nm; i++) {
        const p = mo[i];
        p.y += p.vy * dt * (t >= RV ? 2.4 : 1); p.x += Math.sin(t * .0012 + p.ph) * 6 * dt;
        if (p.y < -10) { p.y = H + 10; p.x = rand(0, W); }
        const tw = .5 + .5 * Math.sin(t * .006 + p.ph * 5), al = (.25 + .75 * (t >= RV ? 1 : aG)) * d * fade * tw;
        blob(ctx, moteS, p.x, p.y, p.s * (1 + .5 * tw), .6 * al);
        if (p.g && tw > .8) glint(ctx, p.x, p.y, 5.5 * tw, al * .8, '235,215,255');
      }
      // 霧がはれる：中心から波がひろがる
      if (!burst && t >= RV) burst = true;
      if (t >= RV) {
        const g = sstep(t, RV, RV + 500) * (1 - sstep(t, T - 900, T - 250));
        blob(ctx, glowS, cx, cy, base * 2.4, .22 * g);
      }
      attrFlash(ctx, W, H, cx, cy, base, flashS, '200,150,255', t, RV, .5);
      attrRing(ctx, cx, cy, base, W, t, RV, 900, '140,70,230', '225,200,255', .4);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── 二刀の一閃 ───────────────────────────────────────────
  //   二本の剣が交互に斬りつけて「X」の傷をつけ、静かな間のあと、横一文字の一閃 →
  //   画面が上下に斬りひらかれて、光のなかからボスがあらわれる
  function twinSlashFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exTwinSlash, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base, dpr } = st;
    const bh = Math.max(st.rect.h, base);
    const swS = lightSwordSprite();
    const S1 = 460, S2 = 940, SD = 130, S3 = 1900, S3D = 110;
    const ex = Math.max(W * .62, base * 1.3), ey = Math.max(base * .95, H * .2), cutY = cy;
    const whiteS = softSprite(255, 252, 235, .2), glowS = softSprite(255, 232, 170, .3), sparkS = softSprite(255, 236, 190, .25);
    const mk = (x0, y0, x1, y1, bend, outer, inner, wMax) => {
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, nx = -(y1 - y0), ny = x1 - x0;
      return { P: s => { const a = (1 - s) * (1 - s), b = 2 * (1 - s) * s, c = s * s, qx = mx + nx * bend, qy = my + ny * bend; return [a * x0 + b * qx + c * x1, a * y0 + b * qy + c * y1]; }, outer, inner, wMax, x0, y0, x1, y1 };
    };
    const A = mk(cx - ex, cy - ey, cx + ex, cy + ey, .12, '110,190,255', '235,248,255', 15);       // 1本目：青い剣
    const B = mk(cx + ex, cy - ey * 1.05, cx - ex, cy + ey * .95, -.12, '255,150,60', '255,244,215', 15);   // 2本目：赤い剣
    const C = mk(-W * .08, cutY + 10, W * 1.08, cutY - 10, -.04, '255,226,140', '255,255,255', 26);   // 一閃
    const sp = [], lines = [];
    for (let i = 0; i < 16; i++) lines.push({ y: rand(.05, .95) * H, l: rand(.3, .9) * W, x: rand(0, W), a: rand(.4, 1) });
    let split = false;

    introSE('skillk', S1 + 50); introSE('skillk', S2 + 50); introSE('shiny', 1450); introSE('skillk', S3 + 40); introSE('shiny', RV); introSE('skillk', RV);
    introShake(S1 + 90, 6, 360); introShake(S2 + 90, 6, 360); introShake(S3 + 70, 11, 640);

    // 斬撃のすじ：u（0〜1）まで伸びた、両端がとがった光の帯（外側のにじみ → 色つきの光 → 白い芯）
    const slashBand = (S, u, a, k) => {
      if (u <= 0 || a <= .01) return;
      const N = 28, L = [], R = [];
      for (let i = 0; i <= N; i++) {
        const s = u * i / N, p = S.P(s), p2 = S.P(Math.min(1, s + .01)), p1 = S.P(Math.max(0, s - .01));
        let dx = p2[0] - p1[0], dy = p2[1] - p1[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
        const w = S.wMax * k * Math.pow(Math.sin(Math.PI * i / N), .7);
        L.push([p[0] - dy * w, p[1] + dx * w]); R.push([p[0] + dy * w, p[1] - dx * w]);
      }
      ctx.globalCompositeOperation = 'lighter';
      const poly = sc => {
        ctx.beginPath();
        for (let i = 0; i <= N; i++) { const m = [(L[i][0] + R[i][0]) / 2, (L[i][1] + R[i][1]) / 2]; const x = m[0] + (L[i][0] - m[0]) * sc, y = m[1] + (L[i][1] - m[1]) * sc; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        for (let i = N; i >= 0; i--) { const m = [(L[i][0] + R[i][0]) / 2, (L[i][1] + R[i][1]) / 2]; ctx.lineTo(m[0] + (R[i][0] - m[0]) * sc, m[1] + (R[i][1] - m[1]) * sc); }
        ctx.closePath(); ctx.fill();
      };
      ctx.globalAlpha = 1;
      ctx.fillStyle = `rgba(${S.outer},${.12 * a})`; poly(2.8);
      ctx.fillStyle = `rgba(${S.outer},${.38 * a})`; poly(1.5);
      ctx.fillStyle = `rgba(${S.inner},${a})`; poly(.5);
    };
    // 斬られたあとに残る傷あと（細い光の線）
    const scar = (S, a) => {
      if (a <= .01) return;
      const pts = [];
      for (let i = 0; i <= 28; i++) pts.push(S.P(i / 28));
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      strokePts(ctx, [pts], 8, `rgba(${S.outer},${.14 * a})`);
      strokePts(ctx, [pts], 1.7, `rgba(${S.inner},${.9 * a})`);
    };
    // 斬りつける剣（切っ先を先にして、斬撃のすじを走り抜ける）
    const bladeHead = (S, u, a, len) => {
      if (a <= .02) return;
      const s = clamp01(u), p = S.P(s), p0 = S.P(Math.max(0, s - .03)), p1 = S.P(Math.min(1, s + .03));
      const th = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]), w = len * 80 / 336;
      ctx.globalCompositeOperation = 'source-over';
      xf(ctx, dpr, swS, p[0], p[1], w, len, th - Math.PI / 2, a, 1, 1);
      ctx.globalCompositeOperation = 'lighter';
      blob(ctx, glowS, p[0] - Math.cos(th) * len * .45, p[1] - Math.sin(th) * len * .45, len * .9, .35 * a);
    };
    const emit = (S, s, n) => {
      const p = S.P(s), p2 = S.P(Math.min(1, s + .02)), p1 = S.P(Math.max(0, s - .02));
      let dx = p2[0] - p1[0], dy = p2[1] - p1[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      for (let i = 0; i < n; i++) { const side = Math.random() < .5 ? -1 : 1, v = rand(180, 520); sp.push({ x: p[0], y: p[1], vx: -dy * v * side + dx * rand(-80, 160), vy: dx * v * side + dy * rand(-80, 160), age: 0, life: rand(.25, .6), c: S.outer }); }
    };
    // 画面をおおう暗がり ＋ すでにつけた傷（一閃のあと、上下に分かれて動く）
    const layer = t => {
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      const gd = ctx.createRadialGradient(cx, cy, base * .3, cx, cy, Math.max(W, H) * .9);
      gd.addColorStop(0, `rgba(10,12,34,${.5 * sstep(t, 0, 350)})`); gd.addColorStop(1, `rgba(2,3,12,${.88 * sstep(t, 0, 350)})`);
      ctx.fillStyle = gd; ctx.fillRect(-6, -H, W + 12, H * 3);
      const pulse = .75 + .25 * Math.sin(t * .012);
      scar(A, t < S1 + SD ? 0 : (.35 + .65 * Math.exp(-(t - S1 - SD) / 260)) * (t > 1350 ? pulse : 1));
      scar(B, t < S2 + SD ? 0 : (.35 + .65 * Math.exp(-(t - S2 - SD) / 260)) * (t > 1350 ? pulse : 1));
    };

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const fade = 1 - sstep(t, T - 600, T - 120);
      const so = ramp(t, S3 + S3D, S3 + 760), off = H * so * so;                           // 上下に開く量
      if (t < S3 + S3D) layer(t);
      else {
        // 一閃のあと：暗がりが上下に分かれて、光のなかから…
        for (const dir of [-1, 1]) {
          ctx.save();
          ctx.translate(0, dir * off);
          ctx.beginPath();
          if (dir < 0) ctx.rect(-10, -H * 2, W + 20, cutY + H * 2); else ctx.rect(-10, cutY, W + 20, H * 3);
          ctx.clip();
          layer(t);
          ctx.restore();
        }
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
        const top = cutY - off - 2, bot = cutY + off + 2, ba = 1 - sstep(t, RV + 30, RV + 520);
        ctx.fillStyle = `rgba(255,248,225,${.95 * ba})`;
        ctx.fillRect(0, top, W, bot - top);
        strokePts(ctx, [[[0, top], [W, top]], [[0, bot], [W, bot]]], 6, `rgba(255,226,140,${.3 * (1 - sstep(t, RV + 100, RV + 900))})`);
        strokePts(ctx, [[[0, top], [W, top]], [[0, bot], [W, bot]]], 1.8, `rgba(255,255,255,${.95 * (1 - sstep(t, RV + 100, RV + 900))})`);
        if (!split) split = true;
      }

      // 1本目・2本目の斬撃
      for (const [S, s0] of [[A, S1], [B, S2]]) {
        const u = clamp01((t - s0) / SD), a = t < s0 ? 0 : 1 - sstep(t, s0 + SD, s0 + SD + 160);
        if (t >= s0 && t < s0 + SD + 160) {
          slashBand(S, u, a, 1);
          bladeHead(S, u, 1 - ramp(t, s0 + SD, s0 + SD + 120), base * .95);
          if (u < 1) { emit(S, u, 3); const p = S.P(u); ctx.globalCompositeOperation = 'lighter'; blob(ctx, whiteS, p[0], p[1], 46, .9); glint(ctx, p[0], p[1], 20, .9, '255,255,255'); }
        }
        // 斬った瞬間の閃光
        const fu = t - (s0 + SD);
        if (fu > 0 && fu < 220) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1; ctx.fillStyle = `rgba(${S.inner},${.18 * Math.exp(-fu / 70)})`; ctx.fillRect(0, 0, W, H); }
      }
      // 静かな間：中心に向かって輪がせばまり、ボスの気配がふくらむ
      const fr = ramp(t, 1350, 1860);
      if (fr > 0 && t < S3 + 40) {
        const R = lerp(Math.max(W, H) * .6, base * .3, 1 - Math.pow(1 - fr, 2)), a = sstep(t, 1350, 1600);
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
        const ring = circlePts(cx, cy, R, 56);
        strokePts(ctx, [ring], 6, `rgba(255,226,150,${.14 * a})`);
        strokePts(ctx, [ring], 1.4, `rgba(255,250,225,${.8 * a})`);
        const tk = [];
        for (let i = 0; i < 4; i++) { const an = i / 4 * TAU + Math.PI / 4; tk.push([[cx + Math.cos(an) * R * .88, cy + Math.sin(an) * R * .88], [cx + Math.cos(an) * R * 1.06, cy + Math.sin(an) * R * 1.06]]); }
        strokePts(ctx, tk, 1.6, `rgba(255,250,225,${.8 * a})`);
        blob(ctx, glowS, cx, cy, base * (.6 + .9 * fr), .35 * a * fr);
      }
      // 一閃
      if (t >= S3 && t < S3 + 700) {
        const u = clamp01((t - S3) / S3D), a = 1 - sstep(t, S3 + S3D + 100, S3 + 620);
        slashBand(C, u, a, 1);
        bladeHead(C, u, 1 - ramp(t, S3 + S3D, S3 + S3D + 100), base * 1.25);
        if (u < 1) { emit(C, u, 6); const p = C.P(u); ctx.globalCompositeOperation = 'lighter'; blob(ctx, whiteS, p[0], p[1], 120, 1); glint(ctx, p[0], p[1], 46, 1, '255,255,255'); }
        const fu = t - S3;
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
        ctx.fillStyle = `rgba(255,248,225,${.4 * Math.exp(-fu / 110) * sstep(fu, 0, 40)})`; ctx.fillRect(0, 0, W, H);
        for (const l of lines) {                                                              // 速さを示す横線
          if (fu > 260) break;
          const k = fu / 260, x = l.x + fu * 2.2;
          strokePts(ctx, [[[x - l.l, l.y], [x, l.y]]], 1.2, `rgba(255,248,225,${.55 * l.a * (1 - k)})`);
        }
      }
      // 火花
      if (sp.length) {
        const arr = [];
        for (let i = sp.length - 1; i >= 0; i--) {
          const p = sp[i];
          p.age += dt;
          if (p.age >= p.life) { sp.splice(i, 1); continue; }
          p.vy += 700 * dt; p.vx *= Math.exp(-1.4 * dt);
          p.x += p.vx * dt; p.y += p.vy * dt;
          arr.push([[p.x - p.vx * .022, p.y - p.vy * .022], [p.x, p.y]]);
        }
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1; ctx.lineCap = 'round';
        strokePts(ctx, arr, 3.6, 'rgba(255,200,120,.25)');
        strokePts(ctx, arr, 1.5, 'rgba(255,250,230,.95)');
      }
      attrFlash(ctx, W, H, cx, cy, base, whiteS, '255,248,225', t, RV, .85);
      attrRing(ctx, cx, cy, base, W, t, RV, 760, '255,214,120', '255,250,230', .45);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // 3匹の設定（ms … 演出の長さ ／ bgmAt … ボスBGMを流す（＝姿があらわれる）瞬間 ／ frames … 敵画像のアニメ）
  const INTROS = {
    thunder: {
      ms: 3000, bgmAt: 1850, easing: 'linear', fx: thunderFx,
      frames: [   // 稲光のたびに黒いシルエットがちらつき、3本目で白くはじけて姿があらわれる
        introFrame('255,225,70', 0,    0,   0,   1,   0,  0,   .96),
        introFrame('255,225,70', .21,  0,   0,   1,   0,  0,   .96),
        introFrame('255,225,70', .2167,.55, 0,   1,   16, .95, .98),
        introFrame('255,225,70', .26,  0,   0,   1,   0,  0,   .98),
        introFrame('255,225,70', .39,  0,   0,   1,   0,  0,   .98),
        introFrame('255,225,70', .40,  .8,  0,   1,   22, 1,   1),
        introFrame('255,225,70', .45,  .25, 0,   1,   8,  .6,  1),
        introFrame('255,225,70', .60,  .25, 0,   1,   8,  .6,  1),
        introFrame('255,225,70', .6167,1,   5,   .15, 46, 1,   1.1),
        introFrame('255,225,70', .66,  1,   2.2, .5,  34, 1,   1.04),
        introFrame('255,225,70', .70,  1,   3.4, .3,  40, 1,   1.05),
        introFrame('255,225,70', .76,  1,   1.5, .8,  26, .9,  1.01),
        introFrame('255,225,70', .88,  1,   1.2, 1,   14, .6,  1),
        introFrame('255,225,70', 1,    1,   1,   1,   0,  0,   1)
      ]
    },
    freezer: {
      ms: 3300, bgmAt: 2100, easing: 'linear', fx: freezerFx,
      frames: [   // 氷塊の中に青く凍った姿がうかび、砕けた瞬間に白く光って、本来の姿があらわれる
        introFrame('130,215,255', 0,    0,   .6,  .5,  0,  0,   .96),
        introFrame('130,215,255', .2,   0,   .6,  .5,  0,  0,   .96),
        introFrame('130,215,255', .36,  .9,  .8,  .5,  10, .8,  1),
        introFrame('130,215,255', .60,  1,   .9,  .45, 14, .9,  1),
        introFrame('130,215,255', .6364,1,   4,   .15, 48, 1,   1.07),
        introFrame('130,215,255', .70,  1,   2.2, .5,  34, 1,   1.03),
        introFrame('130,215,255', .82,  1,   1.3, .9,  22, .8,  1.01),
        introFrame('130,215,255', 1,    1,   1,   1,   0,  0,   1)
      ]
    },
    fire: {
      ms: 3300, bgmAt: 1950, easing: 'linear', fx: fireFx,
      frames: [   // 炎の中の暗いシルエットがふくらみ、爆発の瞬間に白く光って姿があらわれる
        introFrame('255,120,20', 0,     0,   .2,  1,   0,  0,   .85),
        introFrame('255,120,20', .18,   0,   .2,  1,   0,  0,   .85),
        introFrame('255,120,20', .28,   .6,  .2,  1,   14, .9,  .9),
        introFrame('255,120,20', .45,   .85, .25, 1,   24, 1,   .96),
        introFrame('255,120,20', .5909, 1,   5,   .15, 56, 1,   1.12),
        introFrame('255,120,20', .66,   1,   2.4, .5,  40, 1,   1.05),
        introFrame('255,120,20', .80,   1,   1.35,.9,  28, .9,  1.01),
        introFrame('255,120,20', 1,     1,   1,   1,   0,  0,   1)
      ]
    }
  };
  const introOf = key => (Object.prototype.hasOwnProperty.call(BOSS_INTRO_STAGES, key) && INTROS[BOSS_INTRO_STAGES[key]]) || null;

  // ── 属性別のボス登場演出の設定（ms … 演出の長さ ／ bgmAt … ボスBGMを流す（＝姿があらわれる）瞬間、どちらもミリ秒）──
  Object.assign(INTROS, {
    attrFire:  { ms: 2800, bgmAt: 1600, easing: 'linear', fx: attrFireFx,  frames: attrFrames('255,120,20',  2800, 1600, { b: .22, s: 1 }) },    // 炎：暗いシルエット → 爆発で白く光る
    attrWater: { ms: 2900, bgmAt: 1650, easing: 'linear', fx: attrWaterFx, frames: attrFrames('80,175,255',  2900, 1650, { b: .45, s: .7 }) },    // 水：青く沈んだ姿 → しぶきとともにあらわれる
    attrWood:  { ms: 2700, bgmAt: 1500, easing: 'linear', fx: attrWoodFx,  frames: attrFrames('130,235,120', 2700, 1500, { b: .6,  s: .9 }) },    // 風：葉の渦ごしに見える姿
    attrLight: { ms: 2700, bgmAt: 1500, easing: 'linear', fx: attrLightFx, frames: attrFrames('255,236,150', 2700, 1500, { b: 2.0, s: .3 }) },    // 光：白く輝くシルエット → 閃光
    attrDark:  { ms: 2900, bgmAt: 1650, easing: 'linear', fx: attrDarkFx,  frames: attrFrames('175,80,255',  2900, 1650, { b: .12, s: 0 }) },    // 闇：真っ黒な影 → 紫の闇がはじける
    // イベルタル（denky-boss）：命の光が吸い寄せられ、鼓動 → 空間のひび → デスウィングで爆ぜる。ms を変えたら frames の数字（ms と bgmAt）も同じ値に
    yveltal:   { ms: 3800, bgmAt: 2400, easing: 'linear', fx: yveltalFx,   frames: yveltalFrames(3800, 2400) }
  });
  // ============================================================
  // ★ 特別な登場演出（第2弾）：天の川 / 流れ星 / ガラスのヒビ / 桜吹雪 / 満月斬り / 宝石 ★
  //   ダンジョン設定ツールの「特別な登場演出」で選ぶ（敵データの bossIntro）。長さ・BGMのタイミングは下の INTROS（exMilky … exGems）。
  // ============================================================

  // 夜空（上から下へ。a は全体の濃さ）
  function nightSky(ctx, W, H, rgbTop, rgbBot, a) {
    if (a <= .01) return;
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, `rgba(${rgbTop},${a})`); g.addColorStop(1, `rgba(${rgbBot},${a})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  // ── 天の川 ───────────────────────────────────────────────
  //   紫の夜空に、星のつぶと星雲でできた天の川がゆっくり流れる → 星々が渦をまいてボスへ降りそそぎ、光がはじけて、ボスがあらわれる
  function milkyWayFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exMilky, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base, dpr } = st;
    const P0 = [-W * .15, H * .9], C1 = [W * .2, H * .3], C2 = [W * .7, H * .8], P1 = [W * 1.15, H * .1];
    const bez = u => { const a = (1 - u) * (1 - u) * (1 - u), b = 3 * (1 - u) * (1 - u) * u, c = 3 * (1 - u) * u * u, d = u * u * u; return [a * P0[0] + b * C1[0] + c * C2[0] + d * P1[0], a * P0[1] + b * C1[1] + c * C2[1] + d * P1[1]]; };
    const nrm = u => { const p = bez(Math.max(0, u - .01)), q = bez(Math.min(1, u + .01)), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; };
    const bwAt = u => W * (.13 + .1 * Math.sin(Math.PI * clamp01(u)));
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / .75;
    const glowV = softSprite(150, 96, 235, .35), glowM = softSprite(214, 110, 230, .3), glowI = softSprite(80, 70, 200, .35), inkS = softSprite(12, 4, 36, .5),
          whiteS = softSprite(240, 232, 255, .25), flashS = softSprite(225, 205, 255, .2), rayW = raySprite(240, 225, 255);
    const COLS = ['196,150,255', '240,176,255', '176,200,255', '255,246,255'];
    const NB = 820, bs = [];
    for (let i = 0; i < NB; i++) bs.push({ u: Math.random(), v: gauss(), s: Math.random() < .08 ? rand(2.4, 3.6) : rand(.9, 1.9), c: (Math.random() * 4) | 0, ph: rand(0, 6), tw: rand(.8, 2.2), sp: rand(.5, 1.5), d: rand(0, 380), k: rand(.6, 1.4) });
    const NF = 120, fs = [];
    for (let i = 0; i < NF; i++) fs.push({ x: rand(0, W), y: rand(0, H), s: rand(.8, 2.2), c: (Math.random() * 4) | 0, ph: rand(0, 6), tw: rand(.8, 2.4), g: Math.random() < .1 });
    const neb = [];
    for (let i = 0; i < 18; i++) neb.push({ u: (i + rand(.1, .9)) / 18, v: rand(-.7, .7), s: rand(.38, .72) * W, k: Math.random() < .5 ? 0 : Math.random() < .6 ? 1 : 2, ph: rand(0, 6) });
    const dust = [];
    for (let i = 0; i < 7; i++) dust.push({ u: rand(.1, .9), v: rand(-.45, .45), s: rand(.2, .38) * W, ph: rand(0, 6) });
    const beams = [];
    for (let i = 0; i < 14; i++) beams.push({ ang: i / 14 * TAU + rand(-.06, .06), w: rand(12, 26), k: rand(.7, 1) });

    introSE('shiny', 300); introSE('shiny', RV - 500); introSE('shiny', RV); introSE('skillk', RV);
    introShake(RV, 6, 560);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), fade = 1 - sstep(t, T - 800, T - 150);
      const skyA = sstep(t, 0, 700) * (1 - sstep(t, RV - 100, RV + 700));
      const bright = sstep(t, 150, 1700), flow = t * .000028;
      const bandA = bright * (1 - sstep(t, RV - 350, RV + 250));
      nightSky(ctx, W, H, '8,4,30', '34,12,66', .95 * skyA);

      // 天の川のぼんやりした光（星雲・帯・暗い筋）
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i <= 22; i++) {
        const u = i / 22, p = bez(u);
        blob(ctx, glowV, p[0], p[1], bwAt(u) * 2.6, .085 * bandA);
      }
      for (const n of neb) {
        const u = ((n.u + flow * .6) % 1 + 1) % 1, p = bez(u), nn = nrm(u), w = bwAt(u);
        const spr = n.k === 0 ? glowV : n.k === 1 ? glowM : glowI;
        blob(ctx, spr, p[0] + nn[0] * n.v * w * 1.1, p[1] + nn[1] * n.v * w * 1.1, n.s * (1 + .08 * Math.sin(t * .0008 + n.ph)), (n.k === 0 ? .22 : .17) * bandA * (.85 + .15 * Math.sin(t * .001 + n.ph)));
      }
      ctx.globalCompositeOperation = 'source-over';
      for (const d of dust) {
        const u = ((d.u + flow * .6) % 1 + 1) % 1, p = bez(u), nn = nrm(u), w = bwAt(u);
        blob(ctx, inkS, p[0] + nn[0] * d.v * w, p[1] + nn[1] * d.v * w, d.s, .3 * bandA);
      }

      // 天の川をつくる星（帯にそって流れる。終わりに向けて渦をまいてボスへ降りそそぐ）
      const nb = Math.round(NB * Math.max(.5, q)), dots = [[], [], [], []], streaks = [], bigs = [];
      const eOut = 1 - Math.pow(1 - ramp(t, RV, RV + 800), 2);
      for (let i = 0; i < nb; i++) {
        const s = bs[i], u = ((s.u + flow * s.sp) % 1 + 1) % 1, p = bez(u), nn = nrm(u), w = bwAt(u);
        const x = p[0] + nn[0] * s.v * w * .55, y = p[1] + nn[1] * s.v * w * .55;
        const dx = x - cx, dy = y - cy, r = Math.hypot(dx, dy), a0 = Math.atan2(dy, dx);
        const place = pq => { const a = a0 + pq * 1.5 * s.k, r2 = r * (1 - pq * .96); return [cx + Math.cos(a) * r2, cy + Math.sin(a) * r2 * .8]; };
        let pos = [x, y], pp = 0;
        if (t < RV) {
          pp = Math.pow(ramp(t, RV - 1050 + s.d * .5, RV - 40), 2.2);
          if (pp > 0) { pos = place(pp); if (pp > .05 && pp < .99) streaks.push([place(Math.max(0, pp - .07)), pos]); }
        } else {
          pos = place(1 - eOut);
          pp = 1 - eOut;
        }
        const tw = .5 + .5 * Math.sin(t * .004 * s.tw + s.ph);
        const al = (.3 + .7 * tw) * (.35 + .65 * bright) * (1 + pp * .8) * fade;
        dots[s.c].push([pos[0], pos[1], s.s * (1 + pp * .5), al]);
        if (s.s > 2.3) bigs.push([pos[0], pos[1], s.s, al, tw]);
      }
      ctx.globalCompositeOperation = 'lighter';
      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = `rgb(${COLS[c]})`;
        for (const d of dots[c]) { ctx.globalAlpha = Math.min(1, d[3]); ctx.fillRect(d[0] - d[2] / 2, d[1] - d[2] / 2, d[2], d[2]); }
      }
      for (const b of bigs) { blob(ctx, whiteS, b[0], b[1], b[2] * 5, .5 * b[3]); if (b[4] > .85) glint(ctx, b[0], b[1], b[2] * 3.4 * b[4], b[3], '240,230,255'); }
      if (streaks.length) { ctx.globalAlpha = 1; ctx.lineCap = 'round'; strokePts(ctx, streaks, 1.1, `rgba(225,205,255,${.5 * fade})`); }

      // まわりの星
      for (const f of fs) {
        const tw = .5 + .5 * Math.sin(t * .004 * f.tw + f.ph), al = (.25 + .75 * tw) * sstep(t, 0, 800) * fade * (t >= RV ? .5 : 1);
        ctx.globalAlpha = al; ctx.fillStyle = `rgb(${COLS[f.c]})`; ctx.fillRect(f.x - f.s / 2, f.y - f.s / 2, f.s, f.s);
        if (f.g && tw > .8) glint(ctx, f.x, f.y, 7 * tw, al, COLS[3]);
      }

      // ボスへ集まる光
      const g = t < RV ? Math.pow(ramp(t, RV - 1100, RV), 1.6) : Math.exp(-(t - RV) / 700);
      ctx.globalCompositeOperation = 'lighter';
      blob(ctx, glowV, cx, cy, base * (1.3 + 2 * g), .55 * g);
      blob(ctx, whiteS, cx, cy, base * (.5 + .9 * g), .6 * g * g);
      if (t >= RV) {
        const u = ramp(t - RV, 0, 800), ba = Math.pow(1 - u, 1.4) * .8 * fade;
        beams.forEach(b => xf(ctx, dpr, rayW, cx, cy, b.w * (1.1 - .5 * u), lerp(base * .5, W * .9, 1 - (1 - u) * (1 - u)) * b.k, b.ang + (t - RV) * .0004, ba, 1, 0));
      }
      attrFlash(ctx, W, H, cx, cy, base, flashS, '225,205,255', t, RV, .9);
      attrRing(ctx, cx, cy, base, W, t, RV, 820, '160,100,240', '235,220,255', .5);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── 流れ星 ───────────────────────────────────────────────
  //   夜空に、たくさんの流れ星が次々と降りそそぐ → 最後に、ひときわ大きな流れ星がボスめがけて落ち、衝撃とともにボスがあらわれる
  function shootingStarsFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exMeteor, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base, dpr } = st;
    const bh = Math.max(st.rect.h, base);
    const AN = 1.05, DX = -Math.cos(AN), DY = Math.sin(AN);                      // 流れる向き（左下へ、約60度）
    const whiteS = softSprite(255, 252, 240, .2), glowC = softSprite(150, 190, 255, .3), glowV = softSprite(190, 150, 255, .3), glowW = softSprite(255, 214, 150, .3),
          dustS = softSprite(230, 225, 255, .25), rayW = raySprite(255, 244, 220);
    const TC = [['170,225,255', '120,180,255'], ['225,200,255', '170,130,255'], ['255,236,190', '255,190,110']];
    const NM = 74, ms = [];
    for (let i = 0; i < NM; i++) { const k = Math.pow(i / (NM - 1), .8); ms.push({ t0: 200 + 1650 * k + rand(-30, 30), x0: rand(.2, 1.5) * W, y0: -rand(30, 120), sp: rand(1300, 2100), len: rand(110, 260), w: rand(1.4, 3), c: (Math.random() * 3) | 0 }); }
    const sky = [];
    for (let i = 0; i < 90; i++) sky.push({ x: rand(0, W), y: rand(0, H), s: rand(.8, 2), ph: rand(0, 6), tw: rand(.8, 2.4) });
    const dust = [], sparks = [];
    // ひときわ大きな流れ星（ボスめがけて）
    const Tb0 = 1650, EX = cx, EY = cy, DD = (EY + 24) / DY, SX = EX - DX * DD, SY = EY - DY * DD;
    const bigAt = t => { const u = clamp01((t - Tb0) / (RV - Tb0)), e = Math.pow(u, 1.8); return { u, x: SX + (EX - SX) * e, y: SY + (EY - SY) * e, r: base * (.045 + .16 * Math.pow(u, 1.4)), L: Math.min(DD * e * 1.05, H * 1.15) }; };
    let burst = false;

    for (let i = 0; i < NM; i += 10) introSE('shiny', ms[i].t0 + 80);
    introSE('shiny', Tb0 + 400); introSE('skillk', RV); introSE('shiny', RV);
    introShake(RV - 380, 3, 380);
    introShake(RV, 13, 760);

    const tail = (hx, hy, L, w, col, a) => {                                      // 先端から後ろへすっと消える光の尾
      const tx = hx - DX * L, ty = hy - DY * L, g = ctx.createLinearGradient(tx, ty, hx, hy);
      g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(.65, `rgba(${col},${.35 * a})`); g.addColorStop(1, `rgba(255,255,255,${.95 * a})`);
      ctx.strokeStyle = g; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
    };

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), fade = 1 - sstep(t, T - 700, T - 120);
      const skyA = sstep(t, 0, 500) * (1 - sstep(t, RV, RV + 520));
      nightSky(ctx, W, H, '6,8,30', '28,14,58', .9 * skyA);
      ctx.globalCompositeOperation = 'lighter';
      blob(ctx, glowV, W * .5, H * 1.02, W * 1.6, .16 * skyA);
      for (const s of sky) {
        const tw = .5 + .5 * Math.sin(t * .004 * s.tw + s.ph);
        ctx.globalAlpha = (.25 + .75 * tw) * skyA; ctx.fillStyle = '#e8e4ff'; ctx.fillRect(s.x - s.s / 2, s.y - s.s / 2, s.s, s.s);
      }

      // たくさんの流れ星
      ctx.lineCap = 'round'; ctx.globalAlpha = 1;
      for (const m of ms) {
        const tau = (t - m.t0) / 1000;
        if (tau < 0) continue;
        const hx = m.x0 + DX * m.sp * tau, hy = m.y0 + DY * m.sp * tau;
        if (hy < -4 || hy - DY * m.len > H + 10 || hx - DX * m.len < -10) continue;      // まだ画面に入っていない／もう出ていった
        ctx.globalAlpha = 1;
        tail(hx, hy, m.len, m.w * 3.4, TC[m.c][1], .45 * skyA);
        tail(hx, hy, m.len * .8, m.w * 1.5, TC[m.c][0], skyA);
        blob(ctx, whiteS, hx, hy, m.w * 11, .85 * skyA);
        blob(ctx, m.c === 2 ? glowW : m.c === 1 ? glowV : glowC, hx, hy, m.w * 24, .4 * skyA);
        if (Math.random() < .8 * q) { const k = rand(.1, 1); dust.push({ x: hx - DX * m.len * k * .9 + rand(-3, 3), y: hy - DY * m.len * k * .9 + rand(-3, 3), age: 0, life: rand(.4, .9), s: rand(5, 12) }); }
      }
      if (dust.length) {
        if (dust.length > 280) dust.splice(0, dust.length - 280);
        for (let i = dust.length - 1; i >= 0; i--) {
          const p = dust[i]; p.age += dt;
          if (p.age >= p.life) { dust.splice(i, 1); continue; }
          p.y += 14 * dt;
          const a = 1 - p.age / p.life;
          blob(ctx, dustS, p.x, p.y, p.s * (.6 + .6 * a), .55 * a * a * skyA);
        }
      }

      // 大きな流れ星
      if (t >= Tb0 - 200 && t < RV) {
        const b = bigAt(t), warn = sstep(t, Tb0 - 200, Tb0 + 300);
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
        const L2 = b.L + b.r * 5;                                                   // やわらかい光の粒をつないだ、彗星の尾
        for (let k = 0; k < 30; k++) {
          const f = k / 29, dd = f * L2, x = b.x - DX * dd, y = b.y - DY * dd, a = Math.pow(1 - f, 1.6) * warn;
          blob(ctx, glowV, x, y, b.r * (3.6 - 1.8 * f), .26 * a);
          blob(ctx, glowC, x, y, b.r * (2.5 - 1.4 * f), .4 * a);
          if (f < .75) blob(ctx, glowW, x, y, b.r * (1.8 - 1.1 * f), .55 * a);
          if (f < .45) blob(ctx, whiteS, x, y, b.r * (1.25 - .85 * f), .8 * a);
        }
        ctx.lineCap = 'round';
        for (let i = 0; i < 7; i++) { const o = (i - 3) / 3 * b.r * 1.5 + Math.sin(t * .02 + i * 2) * b.r * .15; tail(b.x - DY * o, b.y + DX * o, (b.L * (.5 + .45 * ((i * 5) % 7) / 7)) + b.r * 2, 1.6, '255,236,200', .6 * warn); }
        blob(ctx, glowV, b.x, b.y, b.r * 9, .45 * warn);
        blob(ctx, glowW, b.x, b.y, b.r * 5.5, .7 * warn);
        blob(ctx, whiteS, b.x, b.y, b.r * 3.2, 1);
        blob(ctx, whiteS, b.x, b.y, b.r * 1.7, 1);
        glint(ctx, b.x, b.y, b.r * 2.2 * (.8 + .2 * Math.sin(t * .03)), warn, '255,250,235');
        for (let i = 0; i < M.n(3); i++) { const k = rand(.05, .9) * Math.min(b.L, b.r * 14), o = rand(-.8, .8) * b.r; dust.push({ x: b.x - DX * k - DY * o, y: b.y - DY * k + DX * o, age: 0, life: rand(.4, .8), s: rand(6, 16) }); }
        // 空がしだいに明るく
        ctx.fillStyle = `rgba(255,236,200,${.12 * b.u * b.u})`; ctx.fillRect(0, 0, W, H);
      }

      // 着弾：閃光・衝撃・飛び散る星くず
      if (!burst && t >= RV) {
        burst = true;
        for (let i = 0; i < M.n(110); i++) { const a = rand(0, TAU), sp = rand(240, 940); sparks.push({ x: EX, y: EY, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - rand(0, 260), age: 0, life: rand(.6, 1.4), c: (Math.random() * 3) | 0 }); }
      }
      if (t >= RV) {
        ctx.globalCompositeOperation = 'lighter';
        const u = ramp(t - RV, 0, 760), ba = Math.pow(1 - u, 1.4) * .85 * fade;
        for (let i = 0; i < 12; i++) xf(ctx, dpr, rayW, EX, EY, 20 * (1.1 - .5 * u), lerp(base * .5, W * .95, 1 - (1 - u) * (1 - u)), i / 12 * TAU + .2, ba, 1, 0);
        for (let k = 0; k < 2; k++) {
          const uu = (t - RV - k * 150) / 760;
          if (uu > 0 && uu < 1) { const rr = lerp(base * .2, W * .9, 1 - (1 - uu) * (1 - uu)); groundRing(ctx, EX, EY + bh * .3, rr, rr * .34, Math.pow(1 - uu, 1.4) * .7, '255,200,120', '255,248,225'); }
        }
        const segs = [], cols = [[], [], []];
        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i]; p.age += dt;
          if (p.age >= p.life) { sparks.splice(i, 1); continue; }
          p.vy += 800 * dt; p.vx *= Math.exp(-1.2 * dt); p.x += p.vx * dt; p.y += p.vy * dt;
          cols[p.c].push([[p.x - p.vx * .025, p.y - p.vy * .025], [p.x, p.y]]);
          blob(ctx, dustS, p.x, p.y, 10, .5 * (1 - p.age / p.life) * fade);
        }
        ctx.globalAlpha = 1;
        strokePts(ctx, cols[0], 1.8, `rgba(200,235,255,${.9 * fade})`); strokePts(ctx, cols[1], 1.8, `rgba(230,210,255,${.9 * fade})`); strokePts(ctx, cols[2], 1.8, `rgba(255,236,190,${.9 * fade})`);
      }
      attrFlash(ctx, W, H, cx, cy, base, whiteS, '255,244,225', t, RV, 1);
      attrRing(ctx, cx, cy, base, W, t, RV, 780, '255,190,110', '255,248,225', .55);
      attrRing(ctx, cx, cy, base * .6, W, t - 140, RV, 700, '170,140,255', '240,230,255', .4);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── ガラスのヒビ ─────────────────────────────────────────
  //   画面にゆっくりとヒビが走り、全体にひろがって軋む → ガラスが粉々に割れて崩れ落ち、ボスがあらわれる
  function glassCrackFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exGlass, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base } = st;
    const ox = cx, oy = cy, K = 15;
    const maxR = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)) + 40;
    const radii = [0, base * .16];
    while (radii[radii.length - 1] < maxR) radii.push(radii[radii.length - 1] * rand(1.55, 1.75));
    const R = radii.length - 1;
    const angs = [];
    for (let i = 0; i < K; i++) angs.push(i / K * TAU + rand(-.13, .13));
    angs.sort((a, b) => a - b);
    const N = [];
    for (let i = 0; i < K; i++) {
      N.push([]);
      for (let j = 0; j <= R; j++) {
        if (j === 0) { N[i].push([ox, oy]); continue; }
        const r = radii[j] * (1 + rand(-.1, .1)), a = angs[i] + rand(-.045, .045);
        N[i].push([ox + Math.cos(a) * r, oy + Math.sin(a) * r]);
      }
    }
    // ヒビは、まっすぐでなく、ギザギザに折れ曲がる（割れる破片もこの線にそった形になる）
    const jagEdge = (a, b) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, m = l > 80 ? 3 : 2, pts = [a];
      for (let k = 1; k < m; k++) { const f = k / m + rand(-.08, .08), o = rand(-.1, .1) * l; pts.push([a[0] + dx * f + nx * o, a[1] + dy * f + ny * o]); }
      pts.push(b);
      return pts;
    };
    const RE = [], CE = [];                                                       // RE[i][j]：放射状のヒビ（輪 j-1 → j） ／ CE[i][j]：輪のヒビ（放射 i → i+1）
    for (let i = 0; i < K; i++) { RE.push([null]); CE.push([null]); }
    for (let i = 0; i < K; i++) for (let j = 1; j <= R; j++) { RE[i][j] = jagEdge(N[i][j - 1], N[i][j]); CE[i][j] = jagEdge(N[i][j], N[(i + 1) % K][j]); }
    const CS = 520, STEP = (RV - 800 - CS) / Math.max(1, R);
    const segs = [];
    const lvOf = j => (j <= 2 ? 0 : j <= 4 ? 1 : 2);
    const addEdge = (pts, s0, e0, lv) => { const m = pts.length - 1; for (let k = 0; k < m; k++) segs.push({ a: pts[k], b: pts[k + 1], s: s0 + (e0 - s0) * k / m, e: s0 + (e0 - s0) * (k + 1) / m, lv }); };
    for (let i = 0; i < K; i++) {
      const dl = rand(0, 170);
      for (let j = 1; j <= R; j++) {
        const s0 = CS + (j - 1) * STEP + dl;
        addEdge(RE[i][j], s0, s0 + STEP * 1.3, lvOf(j));
        const s2 = CS + (j - 1) * STEP + STEP * .9 + rand(0, STEP * .8);
        addEdge(CE[i][j], s2, s2 + STEP * 1.1, lvOf(j));
        if (j >= 2 && Math.random() < .5) {                                      // 枝わかれする細いヒビ
          const p = N[i][j], ang = angs[i] + rand(.35, 1.1) * (Math.random() < .5 ? -1 : 1), len = radii[j] * rand(.18, .4);
          const s3 = s0 + STEP * .8 + rand(0, STEP);
          segs.push({ a: p, b: [p[0] + Math.cos(ang) * len, p[1] + Math.sin(ang) * len], s: s3, e: s3 + STEP * .9, lv: 2, thin: true });
        }
      }
    }
    // 割れる破片（ヒビで区切られた面）
    const shards = [];
    for (let i = 0; i < K; i++) for (let j = 1; j <= R; j++) {
      const i2 = (i + 1) % K, pts = RE[i][j].slice();
      CE[i][j].slice(1).forEach(p => pts.push(p));
      RE[i2][j].slice(0, -1).reverse().forEach(p => pts.push(p));
      if (j > 1) CE[i][j - 1].slice(0, -1).reverse().forEach(p => pts.push(p));
      const mx = pts.reduce((s0, p) => s0 + p[0], 0) / pts.length, my = pts.reduce((s0, p) => s0 + p[1], 0) / pts.length, d = Math.hypot(mx - ox, my - oy) || 1;
      const sp = rand(120, 360) * (1 + .35 * (1 - j / R));
      shards.push({ pts, mx, my, j, tint: rand(-1, 1), dl: j / R * 150 + rand(0, 70), vx: (mx - ox) / d * sp * rand(.5, 1), vy: (my - oy) / d * sp * rand(.4, 1) - rand(80, 320), vr: rand(-4, 4), ph: rand(0, 6) });
    }
    const flash = [], whiteS = softSprite(240, 248, 255, .2), glowS = softSprite(180, 215, 255, .3);
    let burst = false;

    introSE('skillk', 440); introSE('shiny', 1300); introSE('shiny', 2000);
    introSE('skillk', RV); introSE('shiny', RV);
    introShake(470, 5, 300); introShake(1500, 2, 260); introShake(2300, 3, 300);
    introShake(RV, 13, 760);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const fade = 1 - sstep(t, T - 600, T - 120);
      const veilA = .5 * sstep(t, 150, 900);
      const tr = sstep(t, RV - 900, RV - 60);                                    // 割れる前の、ミシミシ軋むゆれ
      const sheenPos = ((t * .00045) % 1.6 - .3) * (W + H);

      if (t < RV + 1200) {
        // ガラスの板（暗いうす膜）。破片ごとに、わずかに色のちがう面
        for (const s of shards) {
          let ox2 = 0, oy2 = 0, rot = 0, sc = 1, al = 1;
          if (t >= RV) {
            const tau = (t - RV - s.dl) / 1000;
            if (tau > 0) { ox2 = s.vx * tau; oy2 = s.vy * tau + 900 * tau * tau; rot = s.vr * tau; sc = 1 - .2 * tau; al = 1 - ramp(tau, .25, 1); }
            else { ox2 = Math.sin(t * .09 + s.ph) * 2; oy2 = Math.cos(t * .11 + s.ph) * 1.5; }
          } else if (tr > 0) { ox2 = Math.sin(t * .05 + s.ph * 3) * 1.4 * tr; oy2 = Math.cos(t * .06 + s.ph * 2) * 1.1 * tr; rot = Math.sin(t * .04 + s.ph) * .012 * tr; }
          if (al <= .01) continue;
          ctx.save();
          ctx.translate(s.mx + ox2, s.my + oy2); ctx.rotate(rot); ctx.scale(sc, sc);
          ctx.beginPath();
          s.pts.forEach((p, k) => { if (k) ctx.lineTo(p[0] - s.mx, p[1] - s.my); else ctx.moveTo(p[0] - s.mx, p[1] - s.my); });
          ctx.closePath();
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = al;
          ctx.fillStyle = `rgba(8,14,34,${veilA})`; ctx.fill();
          const sh = .05 * Math.max(0, 1 - Math.abs((s.mx * .7 + s.my * .6) - sheenPos) / 140) + (s.tint > 0 ? .05 * s.tint : 0);
          if (sh > .004) { ctx.fillStyle = `rgba(190,220,255,${sh * sstep(t, 700, 1500)})`; ctx.fill(); }
          if (s.tint < 0) { ctx.fillStyle = `rgba(0,0,0,${-s.tint * .05})`; ctx.fill(); }
          if (t >= RV) {
            ctx.globalCompositeOperation = 'lighter'; ctx.lineJoin = 'round';
            ctx.strokeStyle = `rgba(210,235,255,${.85 * al})`; ctx.lineWidth = 1.3; ctx.stroke();
            ctx.fillStyle = `rgba(190,225,255,${.08 * al})`; ctx.fill();
          }
          ctx.restore();
        }
      }

      if (t < RV) {
        // ヒビ（のびていく線。太さは中心ほど太く）
        const gr = [[], [], []], tips = [];
        for (const s of segs) {
          if (t <= s.s) continue;
          const f = clamp01((t - s.s) / (s.e - s.s));
          const ex = lerp(s.a[0], s.b[0], f), ey = lerp(s.a[1], s.b[1], f);
          gr[s.lv].push([s.a, [ex, ey]]);
          if (f < 1 && tips.length < 26 && !s.thin) tips.push([ex, ey, 1 - f]);
        }
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const pulse = 1 + .12 * Math.sin(t * .02) * tr;
        for (let lv = 0; lv < 3; lv++) {
          const w = [2.4, 1.7, 1.1][lv];
          strokePts(ctx, gr[lv], w * 4.5, `rgba(130,185,255,${.07 * pulse})`);
          strokePts(ctx, gr[lv], w, `rgba(238,248,255,${(.7 + .3 * tr) * pulse})`);
        }
        for (const p of tips) glint(ctx, p[0], p[1], 5 + 6 * p[2], .7 * p[2], '235,248,255');
        // 最初に打ちつけた瞬間の光
        const hu = t - 440;
        if (hu > 0 && hu < 400) { const ha = Math.exp(-hu / 100); blob(ctx, whiteS, ox, oy, base * .7, .9 * ha); glint(ctx, ox, oy, 38 * ha + 6, ha, '255,255,255'); }
        // 割れる直前に、ヒビが白く光る
        if (tr > .5) blob(ctx, glowS, cx, cy, base * 2.2, .15 * (tr - .5) * 2);
      }

      // 割れる：閃光・衝撃・飛び散る細かいかけら
      if (!burst && t >= RV) {
        burst = true;
        for (let i = 0; i < M.n(100); i++) { const a = rand(0, TAU), sp = rand(240, 880); flash.push({ x: ox + Math.cos(a) * rand(0, base * .6), y: oy + Math.sin(a) * rand(0, base * .6), vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - rand(0, 220), age: 0, life: rand(.6, 1.4), r: rand(0, 6), vr: rand(-12, 12), s: rand(3, 8) }); }
      }
      if (t >= RV) {
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
        for (let i = flash.length - 1; i >= 0; i--) {
          const p = flash[i]; p.age += dt;
          if (p.age >= p.life) { flash.splice(i, 1); continue; }
          p.vy += 900 * dt; p.vx *= Math.exp(-1 * dt); p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
          const a = (1 - p.age / p.life) * fade;
          ctx.fillStyle = `rgba(225,242,255,${.85 * a})`;
          ctx.beginPath(); ctx.moveTo(p.x + Math.cos(p.r) * p.s, p.y + Math.sin(p.r) * p.s); ctx.lineTo(p.x + Math.cos(p.r + 2.4) * p.s * .8, p.y + Math.sin(p.r + 2.4) * p.s * .8); ctx.lineTo(p.x + Math.cos(p.r + 4) * p.s * .6, p.y + Math.sin(p.r + 4) * p.s * .6); ctx.closePath(); ctx.fill();
          if (i % 4 === 0) glint(ctx, p.x, p.y, 6, a, '235,248,255');
        }
        blob(ctx, glowS, cx, cy, base * 2.4, .3 * Math.exp(-(t - RV) / 380));
      }
      attrFlash(ctx, W, H, cx, cy, base, whiteS, '225,242,255', t, RV, .95);
      attrRing(ctx, cx, cy, base, W, t, RV, 780, '130,185,255', '235,248,255', .5);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // 桜の花びら（先がへこんだ形。3色）
  function petalSprite(c) {
    const key = 'petal' + (c % 3);
    if (_sprX[key]) return _sprX[key];
    const cv = document.createElement('canvas');
    cv.width = cv.height = 48;
    const x = cv.getContext('2d');
    const cols = [['255,248,250', '255,200,218'], ['255,240,246', '255,170,200'], ['255,252,253', '255,218,232']][c % 3];
    const g = x.createRadialGradient(24, 36, 2, 24, 24, 26);
    g.addColorStop(0, `rgb(${cols[0]})`); g.addColorStop(.55, `rgb(${cols[1]})`); g.addColorStop(1, `rgb(${cols[1].split(',').map(v => Math.round(v * .94)).join(',')})`);
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(24, 45);
    x.bezierCurveTo(8, 37, 2, 20, 9, 8);
    x.bezierCurveTo(13, 3, 20, 4, 24, 12);
    x.bezierCurveTo(28, 4, 35, 3, 39, 8);
    x.bezierCurveTo(46, 20, 40, 37, 24, 45);
    x.closePath(); x.fill();
    x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1; x.stroke();
    x.strokeStyle = 'rgba(255,140,180,.38)'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(24, 41); x.quadraticCurveTo(23, 27, 24, 16); x.stroke();
    return (_sprX[key] = cv);
  }

  // ── 桜吹雪 ───────────────────────────────────────────────
  //   桜の花びらが風にのって吹きつけ、吹雪のように舞い狂う → 花びらがボスのまわりに渦をまき、風がぴたりと止むと、ボスがあらわれる
  function sakuraFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exSakura, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base, dpr } = st;
    const bw = Math.max(st.rect.w, base * .8), bh = Math.max(st.rect.h, base);
    const pet = [petalSprite(0), petalSprite(1), petalSprite(2)];
    const hazeS = softSprite(255, 205, 225, .4), glowS = softSprite(255, 196, 220, .3), whiteS = softSprite(255, 244, 248, .2), bokS = softSprite(255, 224, 236, .3), flashS = softSprite(255, 232, 242, .2);
    const NP = 190, ps = [];
    for (let i = 0; i < NP; i++) ps.push({ x: rand(0, W * 1.2), y: rand(-20, H), z: rand(.35, 1), s: rand(9, 21), rot: rand(0, TAU), vr: rand(-4, 4), ph: rand(0, 6), fr: rand(2.5, 6), sw: rand(.6, 1.4), c: (Math.random() * 3) | 0, vort: Math.random() < .72, a: rand(0, TAU), rho: rand(.3, 1), bx: 0, by: 0, dx: 0, dy: 0, d: rand(0, 300) });
    ps.sort((a, b) => a.z - b.z);
    const bok = [];
    for (let i = 0; i < 7; i++) bok.push({ x: rand(0, W), y: rand(0, H), s: rand(.25, .55) * W, ph: rand(0, 6) });
    const rib = [];
    for (let i = 0; i < 8; i++) rib.push({ y: rand(.08, .95) * H, amp: rand(14, 40), k: rand(.008, .02), ph: rand(0, 6), z: rand(.6, 1.2) });
    const windAt = t => { const w = sstep(t, 0, 900) * (.9 + .2 * Math.sin(t * .0052) + .12 * Math.sin(t * .0113 + 1)); return t < RV ? w : w * Math.exp(-(t - RV) / 110); };
    let burst = false;

    introSE('grass', 200); introSE('shiny', RV); introSE('skillk', RV);
    introShake(RV, 4, 520);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), wd = windAt(t), fade = 1 - sstep(t, T - 800, T - 120);
      const d = sstep(t, 0, 500) * (1 - sstep(t, RV + 300, T - 300));
      attrVignette(ctx, W, H, cx, cy, '255,196,222', .2 * d, '70,18,56', .66 * d);

      // やわらかな桜色のもやと光のにじみ
      ctx.globalCompositeOperation = 'lighter';
      for (const b of bok) { b.x -= (10 + 60 * wd) * dt; if (b.x < -b.s) b.x = W + b.s; blob(ctx, bokS, b.x, b.y + Math.sin(t * .0006 + b.ph) * 12, b.s, .09 * d); }
      for (let k = 0; k < 4; k++) blobXY(ctx, hazeS, ((k * .33 * W - t * (.2 + .9 * wd) * (.7 + k * .15)) % (W * 1.5) + W * 1.5) % (W * 1.5) - W * .25, H * (.2 + k * .22), W * .9, 90, .12 * wd * d);
      // 風の筋
      const rs = [];
      for (const r of rib) {
        r.ph += dt * (1.5 + 10 * wd) * r.z;
        const pts = [];
        for (let x = -20; x <= W + 20; x += 18) pts.push([x, r.y + Math.sin(x * r.k + r.ph) * r.amp + Math.sin(x * r.k * 2.1 + r.ph * 1.5) * r.amp * .4]);
        rs.push(pts);
      }
      ctx.globalAlpha = 1; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      strokePts(ctx, rs, 1.2, `rgba(255,222,236,${.13 * wd * d})`);
      ctx.globalCompositeOperation = 'source-over';

      // 花びら
      
      const rel = !burst && t >= RV;
      const keep = Math.round(10 * Math.max(.55, q));
      for (let i = 0; i < NP; i++) {
        if (i % 10 >= keep) continue;
        const p = ps[i], pdx = p.dx, pdy = p.dy;
        // 風にのる動き（右から左へ、うねりながら）。風がやむと、ひらひら舞い落ちる
        const vx = -(40 + 1000 * wd) * p.z + Math.sin(t * .0023 + p.ph) * 26 * (1 - wd);
        const vy = Math.sin(t * .004 * p.sw + p.ph) * (60 + 260 * wd) * p.z + (34 + 20 * (1 - wd)) * p.z + 190 * wd * Math.sin(p.x * .011 + t * .004);
        p.bx *= Math.exp(-2.4 * dt); p.by *= Math.exp(-2.4 * dt);
        p.x += (vx + p.bx) * dt; p.y += (vy + p.by) * dt;
        if (p.x < -30) { p.x = W + rand(10, 60); p.y = rand(-20, H); }
        if (p.x > W + 80) p.x = -20;
        if (p.y > H + 20) { p.y = -20; p.x = rand(0, W); } else if (p.y < -60) p.y = H + 10;
        p.rot += p.vr * dt * (.5 + wd * 1.2);
        // ボスのまわりの渦
        const pr = p.vort && t < RV ? sstep(t, RV - 1000 - p.d, RV - 120) : 0;
        let X = p.x, Y = p.y;
        if (pr > 0) {
          const rho = lerp(Math.hypot(p.x - cx, p.y - cy), base * (.45 + .4 * p.rho), pr), an = p.a + t * .0034 * (1.4 - p.rho * .5);
          X = lerp(p.x, cx + Math.cos(an) * rho, pr); Y = lerp(p.y, cy + Math.sin(an) * rho * .66, pr);
        }
        p.dx = X; p.dy = Y;
        if (rel) {                                                                // 止んだ瞬間：渦の花びらが外へふわりと広がる
          if (p.vort && pdx) { p.x = pdx; p.y = pdy; X = pdx; Y = pdy; p.dx = X; p.dy = Y; }
          const ddx = p.x - cx, ddy = p.y - cy, dd = Math.hypot(ddx, ddy) || 1, sp = p.vort ? rand(260, 600) : rand(40, 160);
          p.bx = ddx / dd * sp; p.by = ddy / dd * sp - 120;
        }
        const flip = Math.cos(t * .001 * p.fr + p.ph), sc = .35 + .65 * Math.abs(flip);
        xf(ctx, dpr, pet[p.c], X, Y, p.s * (.7 + .5 * p.z), p.s * (.7 + .5 * p.z) * sc, p.rot, (.35 + .65 * p.z) * d * fade * .95, 1, .5);
      }
      if (rel) burst = true;
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
      if (t >= RV) {
        const g = sstep(t, RV + 60, RV + 500) * (1 - sstep(t, T - 900, T - 250));
        blob(ctx, glowS, cx, cy, base * 2.4, .22 * g);
        for (let k = 0; k < 18; k++) {
          const a = k / 18 * TAU + k * 1.3, tw = .5 + .5 * Math.sin(t * .008 + k * 2.1);
          const x = cx + Math.cos(a) * bw * (.4 + .35 * ((k * 7) % 5) / 5), y = cy + Math.sin(a) * bh * .5 * (.5 + .5 * ((k * 3) % 4) / 4) - (t - RV) * .02;
          blob(ctx, whiteS, x, y, 8 + 6 * tw, .45 * g * tw);
          glint(ctx, x, y, 6 * tw, g * tw * .8, '255,240,246');
        }
      }
      attrFlash(ctx, W, H, cx, cy, base, flashS, '255,236,246', t, RV, .8);
      attrRing(ctx, cx, cy, base, W, t, RV, 780, '255,170,205', '255,240,246', .5);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // 満月（クレーターと海のある、やわらかな月）
  function moonSprite() {
    if (_sprX.moon) return _sprX.moon;
    const cv = document.createElement('canvas');
    cv.width = cv.height = 256;
    const x = cv.getContext('2d'), c = 128, r = 120;
    x.save(); x.beginPath(); x.arc(c, c, r, 0, TAU); x.clip();
    let g = x.createRadialGradient(c - 24, c - 28, 6, c, c, r);
    g.addColorStop(0, 'rgb(255,254,238)'); g.addColorStop(.7, 'rgb(248,240,208)'); g.addColorStop(1, 'rgb(226,212,166)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.fillStyle = 'rgba(150,138,104,.22)';                                        // 月の海
    [[96, 100, 34, 26, .4], [150, 84, 26, 20, -.3], [150, 150, 40, 30, .6], [100, 160, 22, 16, 0], [180, 118, 18, 22, .2]].forEach(m => { x.beginPath(); x.ellipse(m[0], m[1], m[2], m[3], m[4], 0, TAU); x.fill(); });
    [[84, 70, 9], [172, 68, 7], [190, 150, 10], [70, 142, 8], [128, 190, 11], [118, 118, 6], [154, 200, 6], [58, 100, 5], [200, 100, 5]].forEach(m => {
      x.fillStyle = 'rgba(160,148,112,.3)'; x.beginPath(); x.arc(m[0], m[1], m[2], 0, TAU); x.fill();
      x.strokeStyle = 'rgba(255,255,240,.28)'; x.lineWidth = 1.2; x.beginPath(); x.arc(m[0] - 1, m[1] - 1, m[2], 0, TAU); x.stroke();
    });
    g = x.createRadialGradient(c, c, r * .72, c, c, r);
    g.addColorStop(0, 'rgba(120,104,66,0)'); g.addColorStop(1, 'rgba(120,104,66,.3)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.restore();
    return (_sprX.moon = cv);
  }
  // 刀（切っ先が下。反りのある刃・刃文・つば・つか）
  function katanaSprite() {
    if (_sprX.katana) return _sprX.katana;
    const cv = document.createElement('canvas');
    cv.width = 48; cv.height = 440;
    const x = cv.getContext('2d');
    x.shadowColor = 'rgba(200,225,255,.9)'; x.shadowBlur = 10;
    let g = x.createLinearGradient(14, 0, 34, 0);
    g.addColorStop(0, 'rgb(150,170,210)'); g.addColorStop(.45, 'rgb(250,252,255)'); g.addColorStop(.6, 'rgb(226,234,248)'); g.addColorStop(1, 'rgb(150,166,200)');
    x.fillStyle = g;
    x.beginPath(); x.moveTo(20, 104); x.quadraticCurveTo(19, 300, 25, 436); x.lineTo(30, 410); x.quadraticCurveTo(29, 300, 29, 104); x.closePath(); x.fill();
    x.shadowBlur = 0;
    x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 1.4;                  // しのぎ
    x.beginPath(); x.moveTo(24, 108); x.quadraticCurveTo(23, 300, 26, 420); x.stroke();
    x.strokeStyle = 'rgba(120,140,190,.6)'; x.lineWidth = 1;                      // 刃文
    x.beginPath(); x.moveTo(28, 110); for (let i = 0; i < 16; i++) x.lineTo(28 + (i % 2 ? .6 : -.8), 110 + i * 19); x.stroke();
    g = x.createLinearGradient(0, 92, 0, 104);
    g.addColorStop(0, 'rgb(220,180,90)'); g.addColorStop(1, 'rgb(130,96,40)');
    x.fillStyle = g; x.beginPath(); x.ellipse(24, 98, 17, 6, 0, 0, TAU); x.fill();
    x.fillStyle = 'rgb(28,34,70)'; x.fillRect(19.5, 28, 9, 66);                   // つか
    x.strokeStyle = 'rgba(200,170,90,.8)'; x.lineWidth = 1.2;
    x.beginPath(); for (let i = 0; i < 7; i++) { x.moveTo(19.5, 32 + i * 9); x.lineTo(28.5, 41 + i * 9); x.moveTo(28.5, 32 + i * 9); x.lineTo(19.5, 41 + i * 9); } x.stroke();
    x.fillStyle = 'rgb(200,160,80)'; x.beginPath(); x.ellipse(24, 26, 6.4, 4.4, 0, 0, TAU); x.fill();
    return (_sprX.katana = cv);
  }
  // 斬撃のすじ（P(s) の曲線にそって、u まで伸びた、両端がとがった光の帯）
  function bandAlong(ctx, P, u, a, wMax, outer, inner) {
    if (u <= 0 || a <= .01) return;
    const N = 26, Lp = [], Rp = [];
    for (let i = 0; i <= N; i++) {
      const s = u * i / N, p = P(s), p2 = P(Math.min(1, s + .01)), p1 = P(Math.max(0, s - .01));
      let dx = p2[0] - p1[0], dy = p2[1] - p1[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      const w = wMax * Math.pow(Math.sin(Math.PI * i / N), .7);
      Lp.push([p[0] - dy * w, p[1] + dx * w]); Rp.push([p[0] + dy * w, p[1] - dx * w]);
    }
    const poly = sc => {
      ctx.beginPath();
      for (let i = 0; i <= N; i++) { const mx = (Lp[i][0] + Rp[i][0]) / 2, my = (Lp[i][1] + Rp[i][1]) / 2, x = mx + (Lp[i][0] - mx) * sc, y = my + (Lp[i][1] - my) * sc; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
      for (let i = N; i >= 0; i--) { const mx = (Lp[i][0] + Rp[i][0]) / 2, my = (Lp[i][1] + Rp[i][1]) / 2; ctx.lineTo(mx + (Rp[i][0] - mx) * sc, my + (Rp[i][1] - my) * sc); }
      ctx.closePath(); ctx.fill();
    };
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
    ctx.fillStyle = `rgba(${outer},${.12 * a})`; poly(2.8);
    ctx.fillStyle = `rgba(${outer},${.4 * a})`; poly(1.5);
    ctx.fillStyle = `rgba(${inner},${a})`; poly(.5);
  }

  // ── 満月斬り ─────────────────────────────────────────────
  //   あたりが真っ暗になり、頭上に満月が浮かぶ → 刀で満月が真っ二つに斬られ、二つの月が落ちてきて、その衝撃波とともにボスがあらわれる
  function fullMoonFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exMoon, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base, dpr } = st;
    const bh = Math.max(st.rect.h, base);
    const S1 = 2300, F0 = 3000;                                                  // 斬る瞬間／落ちはじめ
    const Rm = Math.min(W * .19, 80), mx = cx, my = Rm * 1.5 + 12;
    const impY = Math.max(cy, my + H * .18);
    const tilt = .2, dX = Math.sin(tilt), dY = Math.cos(tilt), nX = -dY, nY = dX;     // 斬る向き（ほぼ縦。すこし傾く）
    const moon = moonSprite(), kat = katanaSprite();
    const whiteS = softSprite(255, 250, 225, .2), glowS = softSprite(255, 238, 180, .3), haloS = softSprite(255, 240, 190, .3), dustS = softSprite(255, 246, 210, .25), cloudS = softSprite(20, 22, 44, .5), rayW = raySprite(255, 246, 210);
    const stars = [];
    for (let i = 0; i < 70; i++) stars.push({ x: rand(0, W), y: rand(0, H * .7), s: rand(.8, 1.8), ph: rand(0, 6), tw: rand(.8, 2.2) });
    const clouds = [];
    for (let i = 0; i < 5; i++) clouds.push({ x: rand(-.3, 1.1) * W, y: my + rand(-.7, .7) * Rm, s: rand(1.4, 2.6) * Rm, v: rand(8, 22) });
    const debris = [], sparks = [];
    let burst = false;

    introSE('dark', 200); introSE('skillk', S1 + 30); introSE('shiny', S1 + 80); introSE('shiny', F0 + 100); introSE('skillk', RV); introSE('shiny', RV);
    introShake(S1 + 60, 7, 420); introShake(F0 + 300, 2, 600);
    introShake(RV, 15, 840);

    // 月（半分）を描く。side=0：ぜんぶ、-1／+1：斬ったあとの左／右。位置・拡大・回転つき
    const drawMoon = (ox, oy, sc, rot, side, a) => {
      const size = Rm * 2 * sc * 1.0;
      ctx.globalCompositeOperation = 'source-over';
      if (side) {
        ctx.save();
        ctx.beginPath();
        const K = Rm * 4, c = Math.cos(rot), s = Math.sin(rot);
        [[-dX * K, -dY * K], [dX * K, dY * K], [dX * K + nX * side * K, dY * K + nY * side * K], [-dX * K + nX * side * K, -dY * K + nY * side * K]].forEach((p, i) => {
          const px = (p[0] * c - p[1] * s) * sc + ox, py = (p[0] * s + p[1] * c) * sc + oy;
          if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
        });
        ctx.closePath(); ctx.clip();
        xf(ctx, dpr, moon, ox, oy, size * 1.0667, size * 1.0667, rot, a, 1, .5);
        ctx.restore();
      } else xf(ctx, dpr, moon, ox, oy, size * 1.0667, size * 1.0667, rot, a, 1, .5);
    };

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), fade = 1 - sstep(t, T - 700, T - 120);
      const dark = sstep(t, 0, 600) * (1 - sstep(t, RV + 20, RV + 560));
      ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
      ctx.fillStyle = `rgba(0,0,6,${.95 * dark})`; ctx.fillRect(0, 0, W, H);
      // 星
      ctx.globalCompositeOperation = 'lighter';
      for (const s of stars) { const tw = .5 + .5 * Math.sin(t * .004 * s.tw + s.ph); ctx.globalAlpha = (.15 + .5 * tw) * dark * sstep(t, 300, 1200); ctx.fillStyle = '#dfe6ff'; ctx.fillRect(s.x, s.y, s.s, s.s); }

      if (t < RV) {
        const rise = sstep(t, 600, 1500), hold = sstep(t, 1500, 2200), split = t >= S1 + 120;
        const mAlpha = rise;
        const my2 = my + (1 - rise) * 18;
        // 月の光（ぼんやりした輪と、ボスのほうへ落ちる光の筋）
        ctx.globalCompositeOperation = 'lighter';
        const pulse = 1 + .05 * Math.sin(t * .003);
        if (!split) {
          blob(ctx, haloS, mx, my2, Rm * 6 * pulse, .3 * mAlpha * (1 + .5 * hold));
          blob(ctx, glowS, mx, my2, Rm * 3.2, .35 * mAlpha);
          xf(ctx, dpr, rayW, mx, my2, Rm * 1.7, H * .75, 0, .1 * hold * mAlpha, 1, 0);
          drawMoon(mx, my2, 1, 0, 0, mAlpha);
          // 月の前をゆっくり流れる薄雲
          ctx.globalCompositeOperation = 'source-over';
          for (const c of clouds) { c.x += c.v * dt; if (c.x > W + c.s) c.x = -c.s; const d0 = Math.abs(c.x - mx) / (Rm * 2.4); blobXY(ctx, cloudS, c.x, c.y, c.s * 1.8, c.s * .5, .3 * mAlpha * Math.max(0, 1 - d0) * (1 - hold * .3)); }
        }

        // 刀で斬る（月の中心をとおる）
        const L = Rm * 3, P = s => [mx - dX * L + dX * L * 2 * s, my2 - dY * L + dY * L * 2 * s];
        const su = clamp01((t - S1) / 150), sa = t < S1 ? 0 : 1 - sstep(t, S1 + 150, S1 + 520);
        if (t >= S1 && t < S1 + 700) {
          bandAlong(ctx, P, su, sa, 12, '170,200,255', '255,255,255');
          if (su < 1 || t < S1 + 260) {
            const hp = P(su), th = Math.atan2(dY, dX), kl = Rm * 3.4, ka = 1 - ramp(t, S1 + 150, S1 + 260);
            ctx.globalCompositeOperation = 'source-over';
            xf(ctx, dpr, kat, hp[0], hp[1], kl * 48 / 440, kl, th - Math.PI / 2, ka, 1, 1);
            ctx.globalCompositeOperation = 'lighter';
            blob(ctx, whiteS, hp[0], hp[1], 70, .9 * ka); glint(ctx, hp[0], hp[1], 30, ka, '255,255,255');
          }
          const fu = t - S1;
          ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
          ctx.fillStyle = `rgba(255,248,225,${.16 * Math.exp(-fu / 90) * sstep(fu, 0, 30)})`; ctx.fillRect(0, 0, W, H);
        }

        // 真っ二つになった月：すこし離れ、光をこぼし、ボスめがけて落ちてくる
        if (split) {
          const fk = ramp(t, F0, RV), F = fk * fk, sc = lerp(1, 2.2, Math.pow(fk, 1.4));
          const sep = Rm * (.55 * sstep(t, S1 + 100, S1 + 700) + .45 * F);
          const tremble = (1 - fk) * Math.sin(t * .09) * 1.2 * sstep(t, S1 + 600, S1 + 800);
          for (const side of [-1, 1]) {
            const bx = mx + nX * side * sep, by = my2 + nY * side * sep;
            const x = lerp(bx, cx + nX * side * Rm * .35, F) + tremble * side, y = lerp(by, impY, F), rot = -side * (.02 + .09 * F);
            // 落ちる光の尾
            ctx.globalCompositeOperation = 'lighter';
            if (fk > 0) xf(ctx, dpr, trailSprite(255, 240, 190), x, y - Rm * sc * .8, Rm * sc * 1.5, Rm * sc * 5.5 * Math.min(1, fk * 3), 0, .55 * Math.min(1, fk * 3), 1, 1);
            blob(ctx, haloS, x, y, Rm * sc * 3.4, .3 + .3 * fk);
            drawMoon(x, y, sc, rot, side, 1);
            // 斬られた面の光
            ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
            const c = Math.cos(rot), s = Math.sin(rot), e0 = [x + (nX * 0 + -dX * Rm * sc) * c - (-dY * Rm * sc) * s, y + (-dX * Rm * sc) * s + (-dY * Rm * sc) * c], e1 = [x + (dX * Rm * sc) * c - (dY * Rm * sc) * s, y + (dX * Rm * sc) * s + (dY * Rm * sc) * c];
            strokePts(ctx, [[e0, e1]], 7 * sc, `rgba(255,240,190,${.16 + .1 * fk})`);
            strokePts(ctx, [[e0, e1]], 2 * sc, `rgba(255,255,245,${.9})`);
          }
          // 斬られた間からこぼれる光
          const gap = sstep(t, S1 + 120, S1 + 500) * (1 - fk);
          xf(ctx, dpr, whiteS, mx + nX * 0, my2, Rm * .9, Rm * 3.4, -tilt, .45 * gap, 1, .5);
          blob(ctx, whiteS, mx, my2, Rm * 2.4, .5 * gap);
        }
      }

      // 着弾：衝撃波と同時にボスがあらわれる
      if (!burst && t >= RV) {
        burst = true;
        for (let i = 0; i < M.n(120); i++) { const a = rand(Math.PI * 1.02, Math.PI * 1.98) + (Math.random() < .3 ? Math.PI : 0), sp = rand(240, 980); sparks.push({ x: cx + rand(-30, 30), y: impY, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, age: 0, life: rand(.6, 1.5) }); }
        for (let i = 0; i < M.n(26); i++) debris.push({ x: cx + rand(-1, 1) * Rm * 1.2, y: impY + rand(-.3, .3) * Rm, vx: rand(-420, 420), vy: -rand(120, 620), r: rand(0, TAU), vr: rand(-9, 9), s: rand(4, 10), age: 0, life: rand(.7, 1.4) });
      }
      if (t >= RV) {
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
        const u = ramp(t - RV, 0, 800), ba = Math.pow(1 - u, 1.4) * .85 * fade;
        for (let i = 0; i < 14; i++) xf(ctx, dpr, rayW, cx, impY, 22 * (1.1 - .5 * u), lerp(base * .5, W, 1 - (1 - u) * (1 - u)), i / 14 * TAU + .1, ba, 1, 0);
        for (let k = 0; k < 3; k++) {
          const uu = (t - RV - k * 130) / 820;
          if (uu > 0 && uu < 1) { const rr = lerp(base * .2, W * 1.1, 1 - (1 - uu) * (1 - uu)); groundRing(ctx, cx, impY + bh * .15, rr, rr * .32, Math.pow(1 - uu, 1.3) * .8, '255,226,150', '255,252,235'); }
        }
        blob(ctx, whiteS, cx, impY, W * 1.5, .9 * Math.exp(-(t - RV) / 160));
        const segs = [];
        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i]; p.age += dt;
          if (p.age >= p.life) { sparks.splice(i, 1); continue; }
          p.vy += 700 * dt; p.vx *= Math.exp(-1.3 * dt); p.x += p.vx * dt; p.y += p.vy * dt;
          segs.push([[p.x - p.vx * .025, p.y - p.vy * .025], [p.x, p.y]]);
          blob(ctx, dustS, p.x, p.y, 9, .5 * (1 - p.age / p.life) * fade);
        }
        strokePts(ctx, segs, 4, `rgba(255,214,120,${.2 * fade})`); strokePts(ctx, segs, 1.6, `rgba(255,250,230,${.9 * fade})`);
        for (let i = debris.length - 1; i >= 0; i--) {
          const p = debris[i]; p.age += dt;
          if (p.age >= p.life) { debris.splice(i, 1); continue; }
          p.vy += 1100 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
          const a = (1 - p.age / p.life) * fade;
          ctx.fillStyle = `rgba(255,244,205,${.9 * a})`;
          ctx.beginPath(); ctx.moveTo(p.x + Math.cos(p.r) * p.s, p.y + Math.sin(p.r) * p.s); ctx.lineTo(p.x + Math.cos(p.r + 2.2) * p.s, p.y + Math.sin(p.r + 2.2) * p.s); ctx.lineTo(p.x + Math.cos(p.r + 4.2) * p.s * .7, p.y + Math.sin(p.r + 4.2) * p.s * .7); ctx.closePath(); ctx.fill();
        }
      }
      attrFlash(ctx, W, H, cx, cy, base, whiteS, '255,248,228', t, RV, 1);
      attrRing(ctx, cx, impY, base, W, t, RV, 820, '255,214,120', '255,250,230', .55);
      attrRing(ctx, cx, impY, base * .6, W, t - 150, RV, 740, '170,200,255', '240,246,255', .4);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // 宝石（ダイヤの形。小さな飾り用）
  function gemSprite(c) {
    const key = 'gem' + (c % 4);
    if (_sprX[key]) return _sprX[key];
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const x = cv.getContext('2d');
    const pal = [[[255, 100, 180], [255, 226, 242]], [[150, 214, 255], [242, 250, 255]], [[190, 140, 255], [246, 236, 255]], [[255, 214, 140], [255, 250, 232]]][c % 4];
    const mixc = k => `rgb(${pal[0].map((v, i) => Math.round(lerp(v, pal[1][i], k))).join(',')})`;
    const T1 = [20, 14], T2 = [44, 14], U1 = [7, 28], U2 = [57, 28], V1 = [22, 28], V2 = [42, 28], E = [32, 58];
    const fac = [[[T1, T2, V2, V1], .9], [[T1, V1, U1], .65], [[T2, U2, V2], .5], [[U1, V1, E], .42], [[V1, V2, E], .8], [[V2, U2, E], .22]];
    x.shadowColor = `rgba(${pal[0].join(',')},.9)`; x.shadowBlur = 6;
    fac.forEach(f => { x.fillStyle = mixc(f[1]); x.beginPath(); f[0].forEach((p, i) => { if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }); x.closePath(); x.fill(); });
    x.shadowBlur = 0;
    x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 1.1; x.lineJoin = 'round';
    fac.forEach(f => { x.beginPath(); f[0].forEach((p, i) => { if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }); x.closePath(); x.stroke(); });
    return (_sprX[key] = cv);
  }
  // 大きな宝石（ダイヤ）の面。中心から各辺へ三角形に分けた面のリスト（単位は 0〜1 の相対座標）
  let _dia = null;
  function diamondFacets() {
    if (_dia) return _dia;
    const T1 = [-.2, -.5], T2 = [.2, -.5], U1 = [-.5, -.17], U2 = [.5, -.17], V1 = [-.2, -.17], V2 = [.2, -.17], E = [0, .62];
    const polys = [[T1, T2, V2, V1], [T1, V1, U1], [T2, U2, V2], [U1, V1, E], [V1, V2, E], [V2, U2, E]], f = [];
    polys.forEach((p, pi) => {
      const mx = p.reduce((s, q) => s + q[0], 0) / p.length, my = p.reduce((s, q) => s + q[1], 0) / p.length;
      for (let i = 0; i < p.length; i++) {
        const a = p[i], b = p[(i + 1) % p.length];
        f.push({ pts: [a, b, [mx, my]], cx: (a[0] + b[0] + mx) / 3, cy: (a[1] + b[1] + my) / 3, pi });
      }
    });
    return (_dia = f);
  }

  // ── 宝石 ─────────────────────────────────────────────────
  //   ピンクの宝石のかけらが渦をまいて集まり、きらめく大きなダイヤになってボスをつつむ → ダイヤが砕け散り、虹色の光とともに、ボスがあらわれる
  function gemsFx(img) {
    const st = introStage(img, ATTR_DPR); if (!st) return;
    const IN = INTROS.exGems, T = IN.ms, RV = IN.bgmAt, M = qMeter();
    const { ctx, W, H, cx, cy, base, dpr } = st;
    const bh = Math.max(st.rect.h, base);
    const D = Math.max(base * 1.3, bh * 1.25), dcy = cy + D * .04;
    const FA = diamondFacets();
    const gems = [0, 1, 2, 3].map(gemSprite);
    const glowP = softSprite(255, 120, 190, .3), glowW = softSprite(255, 240, 250, .25), glowC = softSprite(150, 225, 255, .3), whiteS = softSprite(255, 248, 252, .2), flashS = softSprite(255, 200, 235, .2);
    const rays = [raySprite(255, 140, 200), raySprite(150, 230, 255), raySprite(255, 235, 150), raySprite(200, 160, 255)];
    const fa = FA.map((f, i) => ({ f, ord: Math.random(), ang: rand(0, TAU), dist: rand(220, 460), rot0: rand(-3.5, 3.5), ph: rand(0, 6), sh: rand(-.18, .18), vx: 0, vy: 0, vr: rand(-5, 5) }));
    fa.forEach(a => { const dx = a.f.cx, dy = a.f.cy, d = Math.hypot(dx, dy) || 1, sp = rand(260, 700); a.vx = dx / d * sp; a.vy = dy / d * sp - rand(80, 320); });
    const NG = 34, og = [];
    for (let i = 0; i < NG; i++) og.push({ a: rand(0, TAU), r: rand(.8, 1.7), w: rand(1.4, 3.2) * (Math.random() < .5 ? -1 : 1), y: rand(.5, .8), s: rand(17, 32), c: (Math.random() * 4) | 0, ph: rand(0, 6), fr: rand(2, 5) });
    const sp = [];
    for (let i = 0; i < 32; i++) sp.push({ x: rand(0, W), y: rand(0, H), ph: rand(0, 6), tw: rand(.8, 2.4) });
    const bursts = [];
    let burst = false;
    const FORM0 = 900, FORM1 = 1900;

    introSE('shiny', 250); introSE('shiny', 1100); introSE('shiny', FORM1); introSE('skillk', RV); introSE('shiny', RV);
    introShake(FORM1, 3, 380);
    introShake(RV, 11, 720);

    introRun(st, T, (t, dt) => {
      M.tick(dt);
      const q = M.q(), fade = 1 - sstep(t, T - 800, T - 150);
      const d = sstep(t, 0, 500) * (1 - sstep(t, RV + 250, T - 300));
      attrVignette(ctx, W, H, cx, cy, '170,50,120', .22 * d, '22,4,26', .8 * d);
      ctx.globalCompositeOperation = 'lighter';
      const aura = sstep(t, 500, 1900) * (1 - sstep(t, RV, RV + 300));
      blob(ctx, glowP, cx, dcy, D * 2.6, .4 * aura);
      // 虹色の光の筋（ゆっくりまわる）
      for (let i = 0; i < 12; i++) xf(ctx, dpr, rays[i % 4], cx, dcy, 26 + 8 * Math.sin(t * .003 + i), D * (1.1 + .35 * Math.sin(t * .002 + i * 2)) * (.6 + .4 * aura), i / 12 * TAU + t * .0002, .14 * aura * d, 1, 0);
      // きらきらの粒
      for (const s of sp) {
        const tw = .5 + .5 * Math.pow(Math.sin(t * .004 * s.tw + s.ph), 2), al = tw * d * fade * sstep(t, 200, 900);
        if (tw > .7) glint(ctx, s.x, s.y, 2 + 4 * tw, al * .8, '255,236,248');
      }

      // 宝石のかけらが渦をまいて集まる
      const ng = Math.round(NG * Math.max(.6, q));
      for (let i = 0; i < ng; i++) {
        const g = og[i], pull = sstep(t, 700, 1900), a = g.a + g.w * t * .001 * (1 + pull), r = g.r * D * .6 * (1 - .6 * pull);
        const al = sstep(t, 100 + i * 15, 700 + i * 15) * (1 - sstep(t, 1750, 1950)) * d;
        if (al <= .01) continue;
        const x = cx + Math.cos(a) * r, y = dcy + Math.sin(a) * r * g.y, fl = Math.cos(t * .001 * g.fr + g.ph);
        blob(ctx, glowW, x, y, g.s * 1.8, .14 * al);
        ctx.globalCompositeOperation = 'source-over';
        xf(ctx, dpr, gems[g.c], x, y, g.s, g.s * (.5 + .5 * Math.abs(fl)), Math.sin(t * .002 + g.ph) * .5, al, 1, .5);
        ctx.globalCompositeOperation = 'lighter';
      }

      // 大きなダイヤ：面がひとつずつ飛んできて組み上がる → きらめく → 砕ける
      const sweep = ((t * .0009) % 2.2) - 1.1;
      const post = t >= RV;
      ctx.globalCompositeOperation = 'source-over';
      const assembled = sstep(t, FORM1 - 200, FORM1 + 200);
      for (const a of fa) {
        const k = ramp(t, FORM0 + a.ord * 700, FORM0 + a.ord * 700 + 520), e = 1 - Math.pow(1 - k, 3);
        if (k <= 0 && !post) continue;
        let X = cx + a.f.cx * D, Y = dcy + a.f.cy * D * 1.12, rot = 0, al = Math.min(1, k * 2.2), sc = 1;
        if (!post) { X += Math.cos(a.ang) * a.dist * (1 - e); Y += Math.sin(a.ang) * a.dist * (1 - e); rot = a.rot0 * (1 - e); sc = .6 + .4 * e; }
        else { const tau = (t - RV) / 1000; X += a.vx * tau; Y += a.vy * tau + 800 * tau * tau; rot = a.vr * tau; al = 1 - ramp(tau, .2, 1); sc = 1 - .1 * tau; al *= 1; }
        if (al <= .01) continue;
        const lum = clamp01(.55 + .3 * Math.sin(a.f.pi * 2 + a.f.cx * 5 + t * .0026 + a.ph) + a.sh + .75 * Math.exp(-Math.pow((a.f.cx * .8 + a.f.cy * .6 - sweep) / .16, 2)) * assembled);
        const r = Math.round(lerp(236, 255, lum)), g = Math.round(lerp(96, 246, lum * lum)), b = Math.round(lerp(168, 252, lum));
        ctx.save();
        ctx.translate(X, Y); ctx.rotate(rot); ctx.scale(sc, sc);
        ctx.beginPath();
        a.f.pts.forEach((p, i) => { const px = (p[0] - a.f.cx) * D, py = (p[1] - a.f.cy) * D * 1.12; if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); });
        ctx.closePath();
        ctx.globalAlpha = al * .93; ctx.fillStyle = `rgb(${r},${g},${b})`; ctx.fill();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = al * (.5 + .4 * assembled); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.1; ctx.lineJoin = 'round'; ctx.stroke();
        if (post) { ctx.globalAlpha = al * .5; ctx.fillStyle = 'rgba(255,240,250,.3)'; ctx.fill(); }
        ctx.restore();
      }
      ctx.globalCompositeOperation = 'lighter';
      if (!post) {
        // 組み上がったダイヤのきらめき
        const sh = assembled * (1 - sstep(t, RV - 80, RV));
        blob(ctx, glowW, cx, dcy, D * 1.5, .22 * sh);
        for (let i = 0; i < 5; i++) { const k = (t * .0012 + i * .21) % 1, gx = cx + (Math.sin(i * 2.7 + 1) * .38) * D, gy = dcy + (-.4 + k * .9) * D; glint(ctx, gx, gy, 10 + 8 * Math.sin(t * .02 + i), sh * (.5 + .5 * Math.sin(k * Math.PI)), '255,248,252'); }
      }

      // 砕け散る：宝石のかけら・虹色の光
      if (!burst && t >= RV) {
        burst = true;
        for (let i = 0; i < M.n(80); i++) { const an = rand(0, TAU), v = rand(320, 960); bursts.push({ x: cx + Math.cos(an) * rand(0, D * .3), y: dcy + Math.sin(an) * rand(0, D * .3), vx: Math.cos(an) * v, vy: Math.sin(an) * v - rand(0, 260), s: rand(10, 24), c: (Math.random() * 4) | 0, ph: rand(0, 6), fr: rand(3, 8), age: 0, life: rand(1, 1.9) }); }
      }
      if (t >= RV) {
        const u = ramp(t - RV, 0, 900), ba = Math.pow(1 - u, 1.3) * .8 * fade;
        for (let i = 0; i < 16; i++) xf(ctx, dpr, rays[i % 4], cx, cy, 24 * (1.1 - .5 * u), lerp(base * .5, W, 1 - (1 - u) * (1 - u)), i / 16 * TAU + .15, ba, 1, 0);
        for (let i = bursts.length - 1; i >= 0; i--) {
          const p = bursts[i]; p.age += dt;
          if (p.age >= p.life) { bursts.splice(i, 1); continue; }
          p.vy += 760 * dt; p.vx *= Math.exp(-.9 * dt); p.x += p.vx * dt; p.y += p.vy * dt;
          const a = (1 - p.age / p.life) * fade, fl = Math.cos(t * .001 * p.fr + p.ph);
          blob(ctx, glowW, p.x, p.y, p.s * 1.9, .16 * a);
          ctx.globalCompositeOperation = 'source-over';
          xf(ctx, dpr, gems[p.c], p.x, p.y, p.s, p.s * (.45 + .55 * Math.abs(fl)), p.age * 3 + p.ph, a, 1, .5);
          ctx.globalCompositeOperation = 'lighter';
          if (i % 3 === 0) glint(ctx, p.x, p.y, 8 * (.6 + .4 * Math.sin(t * .02 + p.ph)), a, '255,240,250');
        }
        blob(ctx, glowP, cx, cy, base * 2.4, .3 * Math.exp(-(t - RV) / 420));
        blob(ctx, glowC, cx, cy, base * 1.6, .18 * Math.exp(-(t - RV) / 520));
      }
      attrFlash(ctx, W, H, cx, cy, base, flashS, '255,226,244', t, RV, .95);
      attrRing(ctx, cx, cy, base, W, t, RV, 840, '255,120,190', '255,240,250', .5);
      attrRing(ctx, cx, cy, base * .7, W, t - 130, RV, 760, '140,220,255', '240,252,255', .4);
    });
    setTimeout(() => { try { st.ov.remove(); } catch (e) {} }, T + 700);
  }

  // ── ダンジョン設定ツールで選べる「特別な登場演出」の設定（ms … 演出の長さ ／ bgmAt … ボスBGMを流す（＝姿があらわれる）瞬間、どちらもミリ秒）──
  //   ms や bgmAt を変えたら、frames の exFrames の数字（2つめが ms、3つめが bgmAt）も同じ値にします
  Object.assign(INTROS, {
    exTornado:   { ms: 3700, bgmAt: 2400, easing: 'linear', fx: tornadoFx,    frames: exFrames('90,190,255',  3700, 2400, { b: .35, s: .6, show: 1800, ghost: .35 }) },   // 水の竜巻
    exBlizzard:  { ms: 3600, bgmAt: 2300, easing: 'linear', fx: blizzardFx,   frames: exFrames('170,215,255', 3600, 2300, { b: .45, s: .4, show: 1800, ghost: .4 }) },    // 吹雪
    exSwords:    { ms: 4500, bgmAt: 3200, easing: 'linear', fx: lightSwordsFx, frames: exFrames('255,236,160', 4500, 3200, { b: 2.4, s: .15, show: 2600, ghost: .55 }) },  // 光の剣
    exSandstorm: { ms: 3600, bgmAt: 2300, easing: 'linear', fx: sandstormFx,  frames: exFrames('255,190,100', 3600, 2300, { b: .3, s: .5, show: 1800, ghost: .35 }) },    // 砂嵐
    exVoid:      { ms: 3900, bgmAt: 2500, easing: 'linear', fx: voidMistFx,    frames: exFrames('170,90,255',  3900, 2500, { soft: true, b: .1, s: 0 }) },                // 虚空の霧
    exTwinSlash: { ms: 3200, bgmAt: 2050, easing: 'linear', fx: twinSlashFx,   frames: exFrames('255,236,170', 3200, 2050, { b: .2, s: .3, show: 1930, ghost: .3 }) },    // 二刀の一閃
    exMilky:     { ms: 4300, bgmAt: 2900, easing: 'linear', fx: milkyWayFx,    frames: exFrames('190,130,255', 4300, 2900, { b: .2, s: .5, show: 2200, ghost: .4 }) },     // 天の川
    exMeteor:    { ms: 3900, bgmAt: 2750, easing: 'linear', fx: shootingStarsFx, frames: exFrames('255,230,170', 3900, 2750, { b: .25, s: .4, show: 2600, ghost: .3 }) },  // 流れ星
    exGlass:     { ms: 4300, bgmAt: 3100, easing: 'linear', fx: glassCrackFx,  frames: exFrames('200,230,255', 4300, 3100, { b: .3, s: .5, show: 2600, ghost: .3 }) },    // ガラスのヒビ
    exSakura:    { ms: 3900, bgmAt: 2500, easing: 'linear', fx: sakuraFx,      frames: exFrames('255,190,215', 3900, 2500, { b: .5, s: .6, show: 2100, ghost: .35 }) },   // 桜吹雪
    exMoon:      { ms: 5000, bgmAt: 3700, easing: 'linear', fx: fullMoonFx,    frames: exFrames('255,246,205', 5000, 3700, { b: .1, s: .2, show: 3600, ghost: .25 }) },   // 満月斬り
    exGems:      { ms: 4200, bgmAt: 2800, easing: 'linear', fx: gemsFx,        frames: exFrames('255,170,225', 4200, 2800, { b: .25, s: .4, show: 2600, ghost: .3 }) }     // 宝石
  });
  // ダンジョン設定ツールの「特別な登場演出」で選ぶ名前（敵データの bossIntro）→ 演出
  const EX_INTRO_KEY = { water_tornado: 'exTornado', blizzard: 'exBlizzard', light_swords: 'exSwords', sandstorm: 'exSandstorm', void_mist: 'exVoid', twin_slash: 'exTwinSlash', milky_way: 'exMilky', shooting_stars: 'exMeteor', glass_crack: 'exGlass', sakura: 'exSakura', full_moon: 'exMoon', gems: 'exGems', fire: 'fire', freezer: 'freezer', thunder: 'thunder' };
  const introByName = name => (Object.prototype.hasOwnProperty.call(EX_INTRO_KEY, name) && INTROS[EX_INTRO_KEY[name]]) || null;
  const ATTR_INTRO_KEY = { fire: 'attrFire', water: 'attrWater', wood: 'attrWood', light: 'attrLight', dark: 'attrDark' };
  // 属性別のボス登場演出。専用の演出があるダンジョン（BOSS_CLOUD_STAGES／BOSS_INTRO_STAGES）と、skip したダンジョンでは null
  const attrIntroOf = (key, attr) => {
    if (!BOSS_ATTR_INTRO.enabled || !attr || !Object.prototype.hasOwnProperty.call(ATTR_INTRO_KEY, attr)) return null;
    if (has(key) || introOf(key) || (BOSS_ATTR_INTRO.skip || []).indexOf(key) >= 0) return null;
    return INTROS[ATTR_INTRO_KEY[attr]] || null;
  };

  // 登場演出：ラスボス用（BOSS_CLOUD_STAGES の entrance）→ なければ 伝説の鳥用（BOSS_INTRO_STAGES）
  const entranceOf = key => { const s = stageOf(key); return (s && typeof s === 'object' && ENTRANCES[s.entrance]) || introOf(key); };

  return { has, bgOf, bannerOf, entranceOf, introOf, introByName, attrIntroOf, preload, play, playCloud: runCloud };
})();
// ★ 重要：トップレベルの const は window のプロパティにならないため、game.js の window.BossCloud 判定が常に false になっていた
window.BossCloud = BossCloud;
