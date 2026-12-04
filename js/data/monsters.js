// ============================================================
// ★ モンスターデータ ★
//   モンスターエディターで生成しました。
//   maxLevel を書くとそのモンスターの最大Lvになります（省略時はレアリティ別: ★1=25 / ★2=50 / ★3=75 / ★4以上=99）。
//   画像は m{id}.png が自動で使われる（img を書いた古いデータはそのまま有効）。
// ============================================================
const MONSTER_DATA = {
  1: {
    id: 1,
    name: 'フシギダネ',
    rarity: 3,
    attr: 'wood',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 5000,
    stats: { hp: { min: 151, max: 852 }, atk: { min: 102, max: 300 }, rec: { min: 29, max: 58 } },
    skill: {
      name: 'このは',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を木ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' } ]
    },
    leaderSkill: { name: '木のソウル', desc: '木属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'wood', value: 1.2 } ] },
    evolutions: [ { to: 2, materials: [ { item: 'puzzle32', count: 2 }, { item: 'spuzzle_3', count: 2 } ] } ]
  },
  2: {
    id: 2,
    name: 'フシギソウ',
    rarity: 4,
    attr: 'wood',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 251, max: 1052 }, atk: { min: 122, max: 390 }, rec: { min: 39, max: 88 } },
    skill: {
      name: 'このは',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を木ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' } ]
    },
    leaderSkill: { name: '木霊のソウル', desc: '木属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'wood', value: 1.5 } ] },
    evolutions: [ { to: 3, materials: [ { item: 'puzzle33', count: 1 }, { item: 'spuzzle_32', count: 3 } ] } ]
  },
  3: {
    id: 3,
    name: 'フシギバナ',
    rarity: 4,
    attr: 'wood',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 440, max: 2800 }, atk: { min: 170, max: 1150 }, rec: { min: 175, max: 500 } },
    skill: {
      name: 'リーフストーム',
      sp: 6,
      desc: '敵全体に5,000の固定ダメージ。\n最上段横2列を木ドロップに変化。',
      effects: [
        { type: 'damageAll', value: 5000 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'wood' }
      ]
    },
    leaderSkill: { name: '新緑のソウル', desc: '木属性の攻撃1.8倍。', effects: [ { type: 'atk', attr: 'wood', value: 1.8 } ] }
  },
  4: {
    id: 4,
    name: 'ヒトカゲ',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 5000,
    stats: { hp: { min: 151, max: 852 }, atk: { min: 152, max: 380 }, rec: { min: 19, max: 38 } },
    skill: {
      name: 'ひのこ',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を火ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'fire' } ]
    },
    leaderSkill: { name: '火のソウル', desc: '火属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'fire', value: 1.2 } ] },
    evolutions: [ { to: 5, materials: [ { item: 'puzzle12', count: 2 }, { item: 'spuzzle_12', count: 2 } ] } ]
  },
  5: {
    id: 5,
    name: 'リザード',
    rarity: 4,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 360, max: 1052 }, atk: { min: 160, max: 980 }, rec: { min: 8, max: 28 } },
    skill: {
      name: 'ひのこ',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を火ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'fire' } ]
    },
    leaderSkill: { name: '火炎のソウル', desc: '火属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'fire', value: 1.5 } ] },
    evolutions: [ { to: 6, materials: [ { item: 'puzzle13', count: 1 }, { item: 'spuzzle_12', count: 3 } ] } ]
  },
  6: {
    id: 6,
    name: 'リザードン',
    rarity: 4,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 480, max: 3200 }, atk: { min: 300, max: 1990 }, rec: { min: 53, max: 150 } },
    skill: {
      name: 'かえんほうしゃ',
      sp: 6,
      desc: '敵全体に5,000の固定ダメージ。\n最上段横2列を火ドロップに変化。',
      effects: [
        { type: 'damageAll', value: 5000 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: {
      name: '業火のソウル',
      desc: '火属性の攻撃1.8倍。',
      effects: [ { type: 'atk', attr: 'fire', value: 1.8 }, { type: 'atk', condition: 'type', attr: 'こうげき', value: 0.75 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '火属性の攻撃2.0倍。',
        effects: [ { type: 'atk', attr: 'fire', value: 2 }, { type: 'atk', condition: 'type', attr: 'こうげき', value: 0.75 } ]
      },
      '5': {
        desc: '火属性の攻撃2.2倍。',
        effects: [ { type: 'atk', attr: 'fire', value: 2.2 }, { type: 'atk', condition: 'type', attr: 'こうげき', value: 0.75 } ]
      }
    }
  },
  7: {
    id: 7,
    name: 'ゼニガメ',
    rarity: 3,
    attr: 'water',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 5000,
    stats: { hp: { min: 154, max: 876 }, atk: { min: 151, max: 365 }, rec: { min: 18, max: 75 } },
    skill: {
      name: 'みずてっぽう',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を水ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' } ]
    },
    leaderSkill: { name: '水のソウル', desc: '水属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'water', value: 1.2 } ] },
    evolutions: [ { to: 8, materials: [ { item: 'puzzle22', count: 2 }, { item: 'spuzzle_2', count: 2 } ] } ]
  },
  8: {
    id: 8,
    name: 'カメール',
    rarity: 4,
    attr: 'water',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 300, max: 1350 }, atk: { min: 300, max: 600 }, rec: { min: 20, max: 80 } },
    skill: {
      name: 'みずてっぽう',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を水ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' } ]
    },
    leaderSkill: { name: '水流のソウル', desc: '水属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'water', value: 1.5 } ] },
    evolutions: [ { to: 9, materials: [ { item: 'puzzle23', count: 1 }, { item: 'spuzzle_22', count: 3 } ] } ]
  },
  9: {
    id: 9,
    name: 'カメックス',
    rarity: 4,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 470, max: 3130 }, atk: { min: 230, max: 1530 }, rec: { min: 68, max: 195 } },
    skill: {
      name: 'ハイドロポンプ',
      sp: 6,
      desc: '敵全体に5,000の固定ダメージ。\n最上段横2列を水ドロップに変化。',
      effects: [
        { type: 'damageAll', value: 5000 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'water' }
      ]
    },
    leaderSkill: { name: '大滝のソウル', desc: '水属性の攻撃1.8倍。', effects: [ { type: 'atk', attr: 'water', value: 1.8 } ] }
  },
  10: {
    id: 10,
    name: 'キャタピー',
    rarity: 1,
    attr: 'wood',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 46, max: 271 }, atk: { min: 105, max: 207 }, rec: { min: 25, max: 109 } },
    skill: { name: 'いやしのひかり', sp: 2, desc: 'HPを最大HPの20%回復。', effects: [ { type: 'heal', value: 0.2 } ] },
    leaderSkill: { name: 'いやし', desc: 'ドロップを消すと最大HPの20%回復。', effects: [ { type: 'hpRecovery', value: 0.15 } ] },
    evolutions: [ { to: 11, materials: [ { item: 'puzzle3', count: 1 } ] } ]
  },
  11: {
    id: 11,
    name: 'トランセル',
    rarity: 2,
    attr: 'wood',
    type: 'たいりょく',
    baseExp: 1000,
    stats: { hp: { min: 299, max: 599 }, atk: { min: 75, max: 100 }, rec: { min: 35, max: 5 } },
    skill: {
      name: 'かたくなる',
      sp: 3,
      desc: '1ターンの間、ダメージを25%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.25 } ]
    },
    leaderSkill: {
      name: 'たいりょくのオーラ・中',
      desc: 'たいりょくタイプのHP1.7倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'たいりょく', value: 1.7 } ]
    },
    evolutions: [ { to: 12, materials: [ { item: 'puzzle32', count: 2 }, { item: 'spuzzle_32', count: 3 } ] } ]
  },
  12: {
    id: 12,
    name: 'バタフリー',
    rarity: 3,
    attr: 'wood',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 350, max: 2700 }, atk: { min: 190, max: 1100 }, rec: { min: 140, max: 400 } },
    skill: { name: 'ハートエンハンス', sp: 3, desc: '1ターンの間、回復力が1.5倍。', effects: [ { type: 'recMult', turns: 1, value: 1.5 } ] },
    leaderSkill: { name: '木のルーン・大', desc: '木属性の回復力2倍。', effects: [ { type: 'rec', attr: 'wood', value: 2 } ] },
    soulUpgrades: {
      '2': {
        desc: '木属性の回復力2倍。\n水属性から受けるダメージを10%軽減。',
        effects: [ { type: 'rec', attr: 'wood', value: 2 }, { type: 'dmgReduction', attr: 'water', value: 0.1 } ]
      },
      '5': {
        desc: '木属性の回復力2倍。\n水属性から受けるダメージを20%軽減。',
        effects: [ { type: 'rec', attr: 'wood', value: 2 }, { type: 'dmgReduction', attr: 'water', value: 0.2 } ]
      }
    }
  },
  13: {
    id: 13,
    name: 'ビードル',
    rarity: 1,
    attr: 'wood',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 50, max: 350 }, atk: { min: 130, max: 350 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'とつげき',
      sp: 1,
      desc: '敵単体に攻撃力×3倍の木属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', target: 'single', value: 3, attr: 'wood' } ]
    },
    leaderSkill: {
      name: 'フォースパワー',
      desc: 'ドロップをちょうど4個消す度に攻撃1.1倍。',
      effects: [ { type: 'atk', condition: 'exact4', value: 1.1, exponential: true } ]
    },
    evolutions: [ { to: 14, materials: [ { item: 'puzzle3', count: 3 } ] } ]
  },
  14: {
    id: 14,
    name: 'コクーン',
    rarity: 2,
    attr: 'wood',
    type: 'たいりょく',
    baseExp: 1000,
    stats: { hp: { min: 599, max: 999 }, atk: { min: 5, max: 50 }, rec: { min: 0, max: 5 } },
    skill: {
      name: 'かたくなる',
      sp: 3,
      desc: '1ターンの間、ダメージを25%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.25 } ]
    },
    leaderSkill: {
      name: 'フォースシールド',
      desc: 'ドロップをちょうど4個消す度に攻撃1.1倍、受けるダメージ3%軽減。',
      effects: [ { type: 'atk', condition: 'exact4', value: 1.1, exponential: true, reduce: 0.03 } ]
    },
    evolutions: [ { to: 15, materials: [ { item: 'puzzle33', count: 1 }, { item: 'spuzzle_3', count: 2 } ] } ]
  },
  15: {
    id: 15,
    name: 'スピアー',
    rarity: 3,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 410, max: 2750 }, atk: { min: 290, max: 1900 }, rec: { min: 28, max: 100 } },
    skill: {
      name: 'ドロップリフレッシュ',
      sp: 3,
      desc: 'ロックを解除し、ドロップを5属性＋回復ドロップに変化。',
      effects: [ { type: 'orbUnlock', target: 'all' }, { type: 'orbChange5ColorHeal' } ]
    },
    leaderSkill: {
      name: 'ジェットスピア',
      desc: '【操作時間3秒固定】ドロップをちょうど4個消す度に攻撃1.2倍、受けるダメージ4%軽減。',
      effects: [
        { type: 'atk', condition: 'exact4', value: 1.2, exponential: true, reduce: 0.04 },
        { type: 'moveTimeFixed', value: 3000 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '【操作時間3秒固定】ドロップをちょうど4個消す度に攻撃1.2倍、受けるダメージ5%軽減。',
        effects: [
          { type: 'atk', condition: 'exact4', value: 1.2, exponential: true, reduce: 0.05 },
          { type: 'moveTimeFixed', value: 3000 }
        ]
      },
      '5': {
        desc: '【操作時間3.5秒固定】ドロップをちょうど4個消す度に攻撃1.2倍、受けるダメージ5%軽減。',
        effects: [
          { type: 'atk', condition: 'exact4', value: 1.2, exponential: true, reduce: 0.05 },
          { type: 'moveTimeFixed', value: 3500 }
        ]
      }
    }
  },
  16: {
    id: 16,
    name: 'ポッポ',
    img: 'm16.png',
    rarity: 1,
    attr: 'light',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 90, max: 285 }, atk: { min: 100, max: 210 }, rec: { min: 10, max: 30 } },
    skill: {
      name: 'かぜおこし',
      sp: 2,
      desc: '敵全体に攻撃力×5倍の木属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', value: 5, attr: 'wood' } ]
    },
    leaderSkill: {
      name: 'げんきいっぱい',
      desc: 'HP満タン時、攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 1, value: 1.3 } ]
    },
    evolutions: [ { to: 17, materials: [ { item: 'puzzle4', count: 4 } ] } ]
  },
  17: {
    id: 17,
    name: 'ピジョン',
    rarity: 2,
    attr: 'light',
    type: 'バランス',
    baseExp: 1000,
    stats: { hp: { min: 250, max: 750 }, atk: { min: 150, max: 300 }, rec: { min: 20, max: 40 } },
    skill: {
      name: 'かまいたち',
      sp: 3,
      desc: '敵全体に攻撃力×7倍の木属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', value: 7, attr: 'wood' } ]
    },
    leaderSkill: {
      name: 'ヘルスパワー',
      desc: 'HP満タン時、攻撃1.7倍。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 1, value: 1.7 } ]
    },
    evolutions: [ { to: 18, materials: [ { item: 'puzzle42', count: 3 } ] } ]
  },
  18: {
    id: 18,
    name: 'ピジョット',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 490, max: 3250 }, atk: { min: 220, max: 1520 }, rec: { min: 46, max: 200 } },
    skill: {
      name: 'とっぷう',
      sp: 3,
      desc: '敵全体に攻撃力×15倍の木属性攻撃。\n1ターンの間、敵全体に攻撃、全ドロップのロックを解除。',
      effects: [
        { type: 'damageSelfAtkMult', value: 15, attr: 'wood' },
        { type: 'allAttackBuff', turns: 1 },
        { type: 'orbUnlock', target: 'all' }
      ]
    },
    leaderSkill: {
      name: 'スーパーヘルスパワー',
      desc: 'HP満タン時、攻撃2倍、受けるダメージ5%軽減。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 1, value: 2, reduce: 0.05 } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'HP満タン時、攻撃2倍、受けるダメージ15%軽減。',
        effects: [ { type: 'atk', condition: 'hpAbove', threshold: 1, value: 2, reduce: 0.15 } ]
      },
      '5': {
        desc: 'HP満タン時、攻撃2倍、受けるダメージ20%軽減。',
        effects: [ { type: 'atk', condition: 'hpAbove', threshold: 1, value: 2, reduce: 0.2 } ]
      }
    }
  },
  19: {
    id: 19,
    name: 'コラッタ',
    rarity: 1,
    attr: 'light',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 242, max: 320 }, atk: { min: 118, max: 149 }, rec: { min: 3, max: 50 } },
    skill: { name: 'エコーボイス', sp: 2, desc: '1ターンの間、敵全体に攻撃。', effects: [ { type: 'allAttackBuff', turns: 1 } ] },
    leaderSkill: {
      name: 'フォース・カインド',
      desc: '4コンボ以上で攻撃1.2倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 4, value: 1.2 } ]
    },
    evolutions: [ { to: 20, materials: [ { item: 'puzzle4', count: 4 } ] } ]
  },
  20: {
    id: 20,
    name: 'ラッタ',
    rarity: 2,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 530, max: 3500 }, atk: { min: 210, max: 1420 }, rec: { min: 77, max: 230 } },
    skill: { name: 'ひっさつまえば', sp: 3, desc: '左上に光を逆L字型に生成。', effects: [ { type: 'orbChangeReverseL', attr: 'light' } ] },
    leaderSkill: {
      name: 'シックスセンス',
      desc: '6コンボ以上で攻撃1.8倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 6, value: 1.8 } ]
    }
  },
  21: {
    id: 21,
    name: 'オニスズメ',
    rarity: 1,
    attr: 'fire',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 80, max: 280 }, atk: { min: 110, max: 240 }, rec: { min: 5, max: 20 } },
    skill: {
      name: 'つつく',
      sp: 2,
      desc: '敵単体に攻撃力×7倍の火属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', value: 7, attr: 'fire', target: 'single' } ]
    },
    leaderSkill: { name: 'クロスクラップ', desc: '十字消しをすると攻撃1.3倍。', effects: [ { type: 'atk', condition: 'cross', value: 1.3 } ] },
    evolutions: [ { to: 22, materials: [ { item: 'spuzzle_12', count: 3 } ] } ]
  },
  22: {
    id: 22,
    name: 'オニドリル',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 440, max: 2930 }, atk: { min: 290, max: 1900 }, rec: { min: 31, max: 90 } },
    skill: {
      name: 'ねっぷう',
      sp: 4,
      desc: '敵全体に攻撃力×7倍の火属性攻撃。\n敵全体の行動を1ターン遅らせる。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 7, attr: 'fire' },
        { type: 'enemyDelay', target: 'all', turns: 1 }
      ]
    },
    leaderSkill: {
      name: 'クロスアセント',
      desc: '十字消しする度に攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'cross', value: 1.3, exponential: true } ]
    }
  },
  23: {
    id: 23,
    name: 'アーボ',
    rarity: 1,
    attr: 'dark',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 290, max: 406 }, atk: { min: 96, max: 233 }, rec: { min: 5, max: 15 } },
    skill: {
      name: 'どくどく',
      sp: 2,
      desc: '毒ドロップをランダムで3つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'poison', count: 3, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: { name: 'どくくらい', desc: '毒ドロップを消すと攻撃1.5倍。', effects: [ { type: 'atk', condition: 'poison', value: 1.5 } ] },
    evolutions: [ { to: 24, materials: [ { item: 'puzzle5', count: 5 } ] } ]
  },
  24: {
    id: 24,
    name: 'アーボック',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 430, max: 2900 }, atk: { min: 290, max: 1960 }, rec: { min: 42, max: 90 } },
    skill: {
      name: 'どくどく+',
      sp: 2,
      desc: '毒ドロップをランダムで4つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'poison', count: 4, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: {
      name: 'ポイズンチェイサー',
      desc: '毒をちょうど4個消すと攻撃2.1倍。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'poison', count: 4, value: 2.1 } ]
    }
  },
  25: {
    id: 25,
    name: 'ピカチュウ',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    baseExp: 5000,
    stats: { hp: { min: 198, max: 320 }, atk: { min: 231, max: 331 }, rec: { min: 32, max: 32 } },
    skill: {
      name: 'ドロップチェンジ・光',
      sp: 3,
      desc: '闇ドロップを光ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'dark', to: 'light' } ]
    },
    leaderSkill: {
      name: 'ぴかぴか',
      desc: '光を5個以上つなげて消すと攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'light', count: 5, value: 1.5 } ]
    },
    evolutions: [ { to: 26, materials: [ { item: 'puzzle42', count: 2 }, { item: 'spuzzle_42', count: 2 } ] } ]
  },
  26: {
    id: 26,
    name: 'ライチュウ',
    img: 'm26.png',
    rarity: 4,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 520, max: 3450 }, atk: { min: 250, max: 1650 }, rec: { min: 88, max: 250 } },
    skill: {
      name: 'ドロップチェンジ・光',
      sp: 3,
      desc: '闇ドロップを光ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'dark', to: 'light' } ]
    },
    leaderSkill: {
      name: 'ライトニング',
      desc: '光を6個以上つなげて消すと攻撃2倍。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'light', count: 6, value: 2 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '光を6個以上つなげて消すと攻撃2.2倍。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'light', count: 6, value: 2.2 } ]
      },
      '5': {
        desc: '光を6個以上つなげて消すと攻撃2.5倍。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'light', count: 6, value: 2.5 } ]
      }
    }
  },
  27: {
    id: 27,
    name: 'サンド',
    rarity: 1,
    attr: 'light',
    type: 'たいりょく',
    baseExp: 500,
    stats: { hp: { min: 178, max: 881 }, atk: { min: 146, max: 309 }, rec: { min: 8, max: 30 } },
    skill: {
      name: 'チェンジハート・光',
      sp: 3,
      desc: '闇ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'dark', to: 'heal' } ]
    },
    leaderSkill: { name: '光のオーラ', desc: '光属性のHP1.2倍。', effects: [ { type: 'hp', attr: 'light', value: 1.2 } ] },
    evolutions: [ { to: 28, materials: [ { item: 'puzzle42', count: 2 }, { item: 'puzzle4', count: 2 } ] } ]
  },
  28: {
    id: 28,
    name: 'サンドパン',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 590, max: 3900 }, atk: { min: 220, max: 1480 }, rec: { min: 81, max: 230 } },
    skill: {
      name: 'ダブルチェンジハート・光',
      sp: 5,
      desc: '闇とお邪魔ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'dark', to: 'heal' }, { type: 'orbConvert', from: 'ojama', to: 'heal' } ]
    },
    leaderSkill: { name: '光のオーラ・中', desc: '光属性のHP1.5倍。', effects: [ { type: 'hp', attr: 'light', value: 1.5 } ] }
  },
  29: {
    id: 29,
    name: 'ニドラン♀',
    rarity: 1,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 470, max: 1120 }, atk: { min: 140, max: 500 }, rec: { min: 18, max: 50 } },
    skill: {
      name: 'スリードロップ・水闇改',
      sp: 6,
      desc: '水と闇ドロップをランダムで6つずつ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'water', count: 6 }, { type: 'orbChangeRandom', attr: 'dark', count: 6 } ]
    },
    leaderSkill: {
      name: 'ダークフォース',
      desc: '闇をちょうど4個消すと攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'dark', count: 4, value: 1.3 } ]
    },
    evolutions: [ { to: 30, materials: [ { item: 'puzzle5', count: 3 } ] } ]
  },
  30: {
    id: 30,
    name: 'ニドリーナ',
    rarity: 2,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 570, max: 2790 }, atk: { min: 150, max: 1000 }, rec: { min: 25, max: 70 } },
    skill: {
      name: 'スリードロップ・水闇改',
      sp: 6,
      desc: '水と闇ドロップをランダムで6つずつ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'water', count: 6 }, { type: 'orbChangeRandom', attr: 'dark', count: 6 } ]
    },
    leaderSkill: {
      name: 'ダークフォース',
      desc: '闇をちょうど4個消すと攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'dark', count: 4, value: 1.3 } ]
    },
    evolutions: [ { to: 31, materials: [ { item: 'puzzle53', count: 1 }, { item: 'puzzle2', count: 2 } ] } ]
  },
  31: {
    id: 31,
    name: 'ニドクイン',
    rarity: 3,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 690, max: 4630 }, atk: { min: 200, max: 1400 }, rec: { min: 37, max: 105 } },
    skill: {
      name: 'スリードロップ・水闇改',
      sp: 6,
      desc: '水と闇ドロップをランダムで6つずつ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'water', count: 6 }, { type: 'orbChangeRandom', attr: 'dark', count: 6 } ]
    },
    leaderSkill: {
      name: 'ダブルシールド・水闇',
      desc: '水と闇ドロップを同時に4個以上つなげて消すと受けるダメージ30%軽減。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 4, value: 1, attr2: 'dark', reduce: 0.3 } ]
    }
  },
  32: {
    id: 32,
    name: 'ニドラン♂',
    rarity: 1,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 270, max: 800 }, atk: { min: 200, max: 830 }, rec: { min: 11, max: 30 } },
    skill: {
      name: 'スリードロップ・水闇',
      sp: 3,
      desc: '水と闇ドロップをランダムで3つずつ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'water', count: 3 }, { type: 'orbChangeRandom', attr: 'dark', count: 3 } ]
    },
    leaderSkill: {
      name: 'ファイブステップ',
      desc: '5コンボ以上で攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 5, value: 1.3 } ]
    },
    evolutions: [ { to: 33, materials: [ { item: 'puzzle5', count: 3 } ] } ]
  },
  33: {
    id: 33,
    name: 'ニドリーノ',
    rarity: 2,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 330, max: 1600 }, atk: { min: 240, max: 1600 }, rec: { min: 14, max: 40 } },
    skill: {
      name: 'スリードロップ・水闇',
      sp: 3,
      desc: '水と闇ドロップをランダムで3つずつ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'water', count: 3 }, { type: 'orbChangeRandom', attr: 'dark', count: 3 } ]
    },
    leaderSkill: {
      name: 'ファイブステップ',
      desc: '5コンボ以上で攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 5, value: 1.3 } ]
    },
    evolutions: [ { to: 34, materials: [ { item: 'puzzle53', count: 1 }, { item: 'spuzzle_5', count: 3 } ] } ]
  },
  34: {
    id: 34,
    name: 'ニドキング',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 420, max: 2750 }, atk: { min: 320, max: 1900 }, rec: { min: 19, max: 80 } },
    skill: {
      name: 'スリードロップ・水闇',
      sp: 3,
      desc: '水と闇ドロップをランダムで3つずつ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'water', count: 3 }, { type: 'orbChangeRandom', attr: 'dark', count: 3 } ]
    },
    leaderSkill: {
      name: 'ダブルフォース・水闇',
      desc: '水と闇ドロップを同時に4個以上つなげて消すと攻撃2倍。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 4, value: 2, attr2: 'dark' } ]
    },
    soulUpgrades: {
      '2': {
        desc: '水と闇ドロップを同時に4個以上つなげて消すと攻撃2.5倍。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 4, value: 2.5, attr2: 'dark' } ]
      },
      '5': {
        desc: '水と闇ドロップを同時に4個以上つなげて消すと攻撃2.8倍。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 4, value: 2.8, attr2: 'dark' } ]
      }
    }
  },
  35: {
    id: 35,
    name: 'ピッピ',
    rarity: 1,
    attr: 'dark',
    type: 'かいふく',
    baseExp: 500,
    stats: { hp: { min: 180, max: 400 }, atk: { min: 60, max: 240 }, rec: { min: 25, max: 100 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: {
      name: 'かいふくのオーラ',
      desc: 'かいふくタイプのHP1.2倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.2 } ]
    },
    evolutions: [ { to: 36, materials: [ { item: 'spuzzle_52', count: 3 } ] } ]
  },
  36: {
    id: 36,
    name: 'ピクシー',
    rarity: 3,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 480, max: 3200 }, atk: { min: 170, max: 1100 }, rec: { min: 245, max: 700 } },
    skill: { name: 'スーパーキュアー', sp: 3, desc: 'バインドを5ターン回復。', effects: [ { type: 'bindRecover', turns: 5 } ] },
    leaderSkill: {
      name: 'かいふくのオーラ・中',
      desc: 'かいふくタイプのHP1.7倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.7 } ]
    }
  },
  37: {
    id: 37,
    name: 'ロコン',
    rarity: 1,
    attr: 'fire',
    type: 'かいふく',
    baseExp: 500,
    stats: { hp: { min: 189, max: 426 }, atk: { min: 66, max: 123 }, rec: { min: 45, max: 82 } },
    skill: {
      name: 'ドロップチェンジ・火',
      sp: 3,
      desc: '木ドロップを火ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'wood', to: 'fire' } ]
    },
    leaderSkill: { name: '火のオーラ', desc: '火属性のHP1.2倍。', effects: [ { type: 'hp', attr: 'fire', value: 1.2 } ] },
    evolutions: [ { to: 38, materials: [ { item: 'puzzle12', count: 3 } ] } ]
  },
  38: {
    id: 38,
    name: 'キュウコン',
    rarity: 3,
    attr: 'fire',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 310, max: 2800 }, atk: { min: 20, max: 800 }, rec: { min: 0, max: 500 } },
    skill: {
      name: 'ダブルチェンジハート・火',
      sp: 5,
      desc: '水と木ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'heal' }, { type: 'orbConvert', from: 'wood', to: 'heal' } ]
    },
    leaderSkill: {
      name: '火のオーラ・中',
      desc: '火属性のHP1.5倍。',
      effects: [ { type: 'hp', attr: 'fire', value: 1.5 }, { type: 'atk', condition: 'type', attr: 'こうげき', value: 0.01 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '火属性のHP1.7倍。',
        effects: [ { type: 'hp', attr: 'fire', value: 1.7 }, { type: 'atk', condition: 'type', attr: 'こうげき', value: 0.01 } ]
      },
      '5': {
        desc: '火属性のHP2倍。',
        effects: [ { type: 'hp', attr: 'fire', value: 2 }, { type: 'atk', condition: 'type', attr: 'こうげき', value: 0.01 } ]
      }
    }
  },
  39: {
    id: 39,
    name: 'プリン',
    rarity: 1,
    attr: 'dark',
    type: 'たいりょく',
    baseExp: 500,
    stats: { hp: { min: 280, max: 600 }, atk: { min: 60, max: 240 }, rec: { min: 25, max: 40 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: { name: '闇のオーラ', desc: '闇属性のHP1.2倍。', effects: [ { type: 'hp', attr: 'dark', value: 1.2 } ] },
    evolutions: [ { to: 40, materials: [ { item: 'puzzle52', count: 3 } ] } ]
  },
  40: {
    id: 40,
    name: 'プクリン',
    rarity: 3,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 730, max: 4080 }, atk: { min: 170, max: 1100 }, rec: { min: 91, max: 260 } },
    skill: { name: 'スーパーキュアー', sp: 3, desc: 'バインドを5ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: { name: '闇のオーラ・中', desc: '闇属性のHP1.5倍。', effects: [ { type: 'hp', attr: 'dark', value: 1.5 } ] }
  },
  41: {
    id: 41,
    name: 'ズバット',
    rarity: 1,
    attr: 'dark',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 296, max: 666 }, atk: { min: 164, max: 344 }, rec: { min: 3, max: 20 } },
    skill: {
      name: 'かっくう',
      sp: 3,
      desc: '1ターンの間、操作時間が1秒延長。',
      effects: [ { type: 'moveTimeBuff', turns: 1, seconds: 1, mult: 1 } ]
    },
    leaderSkill: {
      name: 'シックスセンス・小',
      desc: '6コンボ以上で攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 6, value: 1.5 } ]
    },
    evolutions: [ { to: 42, materials: [ { item: 'puzzle52', count: 2 }, { item: 'puzzle53', count: 1 } ] } ]
  },
  42: {
    id: 42,
    name: 'ゴルバット',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 2800 }, atk: { min: 390, max: 2550 }, rec: { min: 5, max: 0 } },
    skill: {
      name: 'かっくう+',
      sp: 3,
      desc: '1ターンの間、操作時間が3秒延長。',
      effects: [ { type: 'moveTimeBuff', turns: 1, seconds: 3, mult: 1 } ]
    },
    leaderSkill: {
      name: 'シックスセンス',
      desc: '6コンボ以上で攻撃1.8倍。',
      effects: [
        { type: 'atk', condition: 'combo', count: 6, value: 1.8 },
        { type: 'atk', condition: 'type', attr: '神秘', value: 0.001 }
      ]
    },
    evolutions: [ { to: 169, materials: [ { item: 'puzzle53', count: 2 } ] } ]
  },
  43: {
    id: 43,
    name: 'ナゾノクサ',
    rarity: 1,
    attr: 'wood',
    type: 'かいふく',
    baseExp: 500,
    stats: { hp: { min: 89, max: 426 }, atk: { min: 66, max: 123 }, rec: { min: 15, max: 42 } },
    skill: {
      name: 'ドロップチェンジ・木',
      sp: 3,
      desc: '水ドロップを木ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'wood' } ]
    },
    leaderSkill: { name: '木のオーラ', desc: '木属性のHP1.2倍。', effects: [ { type: 'hp', attr: 'wood', value: 1.2 } ] },
    evolutions: [ { to: 44, materials: [ { item: 'puzzle32', count: 2 } ] } ]
  },
  44: {
    id: 44,
    name: 'クサイハナ',
    rarity: 2,
    attr: 'wood',
    type: 'かいふく',
    baseExp: 1000,
    stats: { hp: { min: 300, max: 750 }, atk: { min: 100, max: 200 }, rec: { min: 20, max: 60 } },
    skill: {
      name: 'ドロップチェンジ・木',
      sp: 3,
      desc: '水ドロップを木ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'wood' } ]
    },
    leaderSkill: { name: '木のオーラ・中', desc: '木属性のHP1.5倍。', effects: [ { type: 'hp', attr: 'wood', value: 1.5 } ] },
    evolutions: [ { to: 45, materials: [ { item: 'puzzle33', count: 1 }, { item: 'spuzzle_3', count: 4 } ] } ]
  },
  45: {
    id: 45,
    name: 'ラフレシア',
    rarity: 3,
    attr: 'wood',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 420, max: 3200 }, atk: { min: 220, max: 1270 }, rec: { min: 158, max: 450 } },
    skill: { name: 'こうごうせい', sp: 3, desc: 'HPを最大HPの35%回復。', effects: [ { type: 'heal', value: 0.35 } ] },
    leaderSkill: { name: '木のオーラ・大', desc: '木属性のHP1.7倍。', effects: [ { type: 'hp', attr: 'wood', value: 1.7 } ] }
  },
  46: {
    id: 46,
    name: 'パラス',
    rarity: 1,
    attr: 'wood',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 98, max: 426 }, atk: { min: 136, max: 420 }, rec: { min: 15, max: 35 } },
    skill: {
      name: 'キノコのほうし',
      sp: 6,
      desc: '敵単体の行動を2ターン遅らせる。',
      effects: [ { type: 'enemyDelay', target: 'single', turns: 2 } ]
    },
    leaderSkill: {
      name: 'ウッドフォース',
      desc: '木をちょうど4個消すと攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'wood', count: 4, value: 1.3 } ]
    },
    evolutions: [ { to: 47, materials: [ { item: 'puzzle32', count: 3 } ] } ]
  },
  47: {
    id: 47,
    name: 'パラセクト',
    rarity: 3,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 550, max: 3650 }, atk: { min: 230, max: 1620 }, rec: { min: 133, max: 240 } },
    skill: {
      name: 'キノコのほうし+',
      sp: 6,
      desc: '敵単体の行動を3ターン遅らせる。',
      effects: [ { type: 'enemyDelay', target: 'single', turns: 3 } ]
    },
    leaderSkill: { name: '木のルーン・中', desc: '木属性の回復力1.7倍。', effects: [ { type: 'rec', attr: 'wood', value: 1.7 } ] },
    soulUpgrades: {
      '2': {
        desc: '木属性の回復力1.6倍。\nバランスタイプの全パラメータが1.1倍。',
        effects: [
          { type: 'rec', attr: 'wood', value: 1.6 },
          { type: 'allStat', condition: 'type', attr: 'バランス', value: 1.1 }
        ]
      },
      '5': {
        desc: '木属性の回復力1.6倍。\nバランスタイプの全パラメータが1.2倍。',
        effects: [
          { type: 'rec', attr: 'wood', value: 1.6 },
          { type: 'allStat', condition: 'type', attr: 'バランス', value: 1.2 }
        ]
      }
    }
  },
  48: {
    id: 48,
    name: 'コンパン',
    rarity: 1,
    attr: 'dark',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 306, max: 466 }, atk: { min: 156, max: 253 }, rec: { min: 25, max: 50 } },
    skill: {
      name: 'チェンジハート・木',
      sp: 3,
      desc: '水ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'heal' } ]
    },
    leaderSkill: {
      name: 'どくぼうそう',
      desc: '【落ちコンなし】毒を6個以上つなげて消すと攻撃1.8倍。',
      effects: [
        { type: 'noDrop', value: true },
        { type: 'atk', condition: 'orbConnect', attr: 'poison', count: 6, value: 1.8 }
      ]
    },
    evolutions: [ { to: 49, materials: [ { item: 'puzzle32', count: 1 }, { item: 'spuzzle_3', count: 4 } ] } ]
  },
  49: {
    id: 49,
    name: 'モルフォン',
    rarity: 3,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 560, max: 3700 }, atk: { min: 210, max: 1420 }, rec: { min: 151, max: 330 } },
    skill: {
      name: 'ダブルチェンジハート・木',
      sp: 5,
      desc: '火と水ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'heal' }, { type: 'orbConvert', from: 'fire', to: 'heal' } ]
    },
    leaderSkill: {
      name: 'ジャミングカラミティ',
      desc: '【落ちコンなし】お邪魔を6個以上つなげて消すと攻撃2倍、受けるダメージ20%軽減。',
      effects: [
        { type: 'noDrop', value: true },
        { type: 'atk', condition: 'orbConnect', attr: 'ojama', count: 6, value: 2, reduce: 0.2 }
      ]
    }
  },
  50: {
    id: 50,
    name: 'ディグダ',
    rarity: 1,
    attr: 'light',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 90, max: 206 }, atk: { min: 296, max: 404 }, rec: { min: 4, max: 10 } },
    skill: {
      name: 'あなをほる',
      sp: 3,
      desc: '最下段横1列を光ドロップに変化。',
      effects: [ { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'light' } ]
    },
    leaderSkill: { name: '光のソウル', desc: '光属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'light', value: 1.2 } ] },
    evolutions: [ { to: 51, materials: [ { item: 'puzzle12', count: 2 }, { item: 'spuzzle_4', count: 3 } ] } ]
  },
  51: {
    id: 51,
    name: 'ダグトリオ',
    rarity: 3,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 380, max: 2450 }, atk: { min: 300, max: 2050 }, rec: { min: 14, max: 80 } },
    skill: {
      name: 'じしん',
      sp: 6,
      desc: '最下段横2列を光ドロップに変化。',
      effects: [ { type: 'orbChangeRow', row: 3, attr: 'light' }, { type: 'orbChangeRow', row: 4, attr: 'light' } ]
    },
    leaderSkill: { name: '閃光のソウル', desc: '光属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'light', value: 1.5 } ] }
  },
  52: {
    id: 52,
    name: 'ニャース',
    rarity: 1,
    attr: 'light',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 200, max: 450 }, atk: { min: 100, max: 250 }, rec: { min: 15, max: 55 } },
    skill: {
      name: 'シャインエンハンス',
      sp: 2,
      desc: '1ターンの間、光属性の攻撃が1.2倍。',
      effects: [ { type: 'atkBuff', attr: 'light', value: 1.2, turns: 1 } ]
    },
    leaderSkill: {
      name: 'シャインフォース',
      desc: '光をちょうど4個消すと攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'light', count: 4, value: 1.3 } ]
    },
    evolutions: [ { to: 53, materials: [ { item: 'spuzzle_4', count: 5 } ] } ]
  },
  53: {
    id: 53,
    name: 'ペルシアン',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 400, max: 2680 }, atk: { min: 200, max: 1420 }, rec: { min: 42, max: 200 } },
    skill: {
      name: 'シャインエンハンス・中',
      sp: 4,
      desc: '1ターンの間、光属性の攻撃が1.5倍。',
      effects: [ { type: 'atkBuff', attr: 'light', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ハイシャインフォース',
      desc: '光をちょうど4個消すと攻撃1.8倍、受けるダメージ3%軽減。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'light', count: 4, value: 1.8, reduce: 0.03 } ]
    }
  },
  54: {
    id: 54,
    name: 'コダック',
    rarity: 1,
    attr: 'water',
    type: 'たいりょく',
    baseExp: 500,
    stats: { hp: { min: 178, max: 881 }, atk: { min: 146, max: 309 }, rec: { min: 8, max: 30 } },
    skill: {
      name: 'ドわすれ',
      sp: 4,
      desc: '1ターンの間、ダメージを50%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.5 } ]
    },
    leaderSkill: { name: '水のオーラ', desc: '水属性のHP1.2倍。', effects: [ { type: 'hp', attr: 'water', value: 1.2 } ] },
    evolutions: [ { to: 55, materials: [ { item: 'puzzle22', count: 2 }, { item: 'spuzzle_2', count: 2 } ] } ]
  },
  55: {
    id: 55,
    name: 'ゴルダック',
    rarity: 3,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 630, max: 4210 }, atk: { min: 210, max: 1550 }, rec: { min: 35, max: 80 } },
    skill: {
      name: 'ドわすれ',
      sp: 4,
      desc: '1ターンの間、ダメージを50%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.5 } ]
    },
    leaderSkill: { name: '水のルーン・中', desc: '水属性の回復力1.7倍。', effects: [ { type: 'rec', attr: 'water', value: 1.7 } ] }
  },
  56: {
    id: 56,
    name: 'マンキー',
    rarity: 1,
    attr: 'fire',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 120, max: 326 }, atk: { min: 154, max: 480 }, rec: { min: 20, max: 30 } },
    skill: {
      name: 'ファイアエンハンス',
      sp: 2,
      desc: '1ターンの間、火属性の攻撃が1.2倍。',
      effects: [ { type: 'atkBuff', attr: 'fire', value: 1.2, turns: 1 } ]
    },
    leaderSkill: {
      name: 'カウンター',
      desc: 'HP50%以下で攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.5, value: 1.5 } ]
    },
    evolutions: [ { to: 57, materials: [ { item: 'puzzle12', count: 2 }, { item: 'spuzzle_1', count: 3 } ] } ]
  },
  57: {
    id: 57,
    name: 'オコリザル',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 275, max: 3000 }, atk: { min: 300, max: 1900 }, rec: { min: 35, max: 100 } },
    skill: {
      name: 'ファイアエンハンス・中',
      sp: 4,
      desc: '1ターンの間、火属性の攻撃が1.5倍。',
      effects: [ { type: 'atkBuff', attr: 'fire', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'げきど',
      desc: 'HP25%以下で攻撃2.3倍。',
      effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.25, value: 2.3 } ]
    }
  },
  58: {
    id: 58,
    name: 'ガーディ',
    rarity: 1,
    attr: 'fire',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 88, max: 386 }, atk: { min: 165, max: 420 }, rec: { min: 15, max: 35 } },
    skill: { name: 'いかく', sp: 4, desc: '敵全体の行動を1ターン遅らせる。', effects: [ { type: 'enemyDelay', target: 'all', turns: 1 } ] },
    leaderSkill: {
      name: 'ファイアフォース',
      desc: '火をちょうど4個消すと攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'fire', count: 4, value: 1.3 } ]
    },
    evolutions: [ { to: 59, materials: [ { item: 'puzzle13', count: 1 }, { item: 'spuzzle_1', count: 3 } ] } ]
  },
  59: {
    id: 59,
    name: 'ウインディ',
    rarity: 4,
    attr: 'fire',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 520, max: 3470 }, atk: { min: 290, max: 1650 }, rec: { min: 53, max: 160 } },
    skill: { name: 'いかく+', sp: 6, desc: '敵全体の行動を2ターン遅らせる。', effects: [ { type: 'enemyDelay', target: 'all', turns: 2 } ] },
    leaderSkill: {
      name: 'ハイファイアフォース',
      desc: '火をちょうど4個消すと攻撃1.8倍、受けるダメージ3%軽減。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'fire', count: 4, value: 1.8, reduce: 0.03 } ]
    }
  },
  60: {
    id: 60,
    name: 'ニョロモ',
    rarity: 1,
    attr: 'water',
    type: 'たいりょく',
    baseExp: 500,
    stats: { hp: { min: 188, max: 900 }, atk: { min: 126, max: 241 }, rec: { min: 18, max: 39 } },
    skill: {
      name: 'チェンジハート・水',
      sp: 3,
      desc: '火ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'fire', to: 'heal' } ]
    },
    leaderSkill: {
      name: 'たいりょくのソウル・小',
      desc: 'たいりょくタイプの攻撃1.2倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'たいりょく', value: 1.2 } ]
    },
    evolutions: [ { to: 61, materials: [ { item: 'puzzle2', count: 5 } ] } ]
  },
  61: {
    id: 61,
    name: 'ニョロゾ',
    rarity: 2,
    attr: 'water',
    type: 'たいりょく',
    baseExp: 1000,
    stats: { hp: { min: 400, max: 2000 }, atk: { min: 175, max: 1750 }, rec: { min: 17, max: 47 } },
    skill: {
      name: 'チェンジハート・水',
      sp: 3,
      desc: '火ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'fire', to: 'heal' } ]
    },
    leaderSkill: {
      name: 'たいりょくのソウル',
      desc: 'たいりょくタイプの攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'たいりょく', value: 1.5 } ]
    },
    evolutions: [
      { to: 62, materials: [ { item: 'puzzle23', count: 1 }, { item: 'puzzle2', count: 2 } ] },
      { to: 186, materials: [ { item: 'puzzle32', count: 2 }, { item: 'puzzle23', count: 1 } ] }
    ]
  },
  62: {
    id: 62,
    name: 'ニョロボン',
    rarity: 3,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 690, max: 4630 }, atk: { min: 210, max: 1400 }, rec: { min: 40, max: 105 } },
    skill: {
      name: 'ガードブレイク',
      sp: 2,
      desc: '2ターンの間、敵全体の防御力を50%ダウン。',
      effects: [ { type: 'defenseDown', target: 'all', value: 0.5, turns: 2, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: {
      name: 'たいりょくのソウル・大',
      desc: 'たいりょくタイプの攻撃1.8倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'たいりょく', value: 1.8 } ]
    }
  },
  63: {
    id: 63,
    name: 'ケーシィ',
    rarity: 1,
    attr: 'dark',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 103, max: 320 }, atk: { min: 148, max: 228 }, rec: { min: 20, max: 44 } },
    skill: { name: 'ザ・ワールド', sp: 4, desc: '5秒間、時を止める。', effects: [ { type: 'timeStop', seconds: 5 } ] },
    leaderSkill: { name: '闇のソウル', desc: '闇属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'dark', value: 1.2 } ] },
    evolutions: [ { to: 64, materials: [ { item: 'puzzle5', count: 3 }, { item: 'spuzzle_52', count: 2 } ] } ]
  },
  64: {
    id: 64,
    name: 'ユンゲラー',
    rarity: 2,
    attr: 'dark',
    type: 'こうげき',
    baseExp: 1000,
    stats: { hp: { min: 200, max: 300 }, atk: { min: 200, max: 600 }, rec: { min: 10, max: 50 } },
    skill: { name: 'ザ・ワールド', sp: 4, desc: '5秒間、時を止める。', effects: [ { type: 'timeStop', seconds: 5 } ] },
    leaderSkill: { name: '暗闇のソウル', desc: '闇属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'dark', value: 1.5 } ] },
    evolutions: [ { to: 65, materials: [ { item: 'puzzle53', count: 2 } ] } ]
  },
  65: {
    id: 65,
    name: 'フーディン',
    rarity: 4,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 400, max: 2450 }, atk: { min: 310, max: 2080 }, rec: { min: 53, max: 80 } },
    skill: { name: 'チェンジ・ザ・ワールド', sp: 5, desc: '9秒間、時を止める。', effects: [ { type: 'timeStop', seconds: 9 } ] },
    leaderSkill: { name: '暗夜のソウル', desc: '闇属性の攻撃1.8倍。', effects: [ { type: 'atk', attr: 'dark', value: 1.8 } ] }
  },
  66: {
    id: 66,
    name: 'ワンリキー',
    rarity: 1,
    attr: 'fire',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 220, max: 450 }, atk: { min: 194, max: 450 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ガードクラッシュ',
      sp: 2,
      desc: '1ターンの間、敵全体の防御力を75%ダウン。',
      effects: [ { type: 'defenseDown', target: 'all', value: 0.75, turns: 1, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: { name: 'パワーパンチ', desc: 'HP満タン時、攻撃1.5倍。', effects: [ { type: 'atk', condition: 'hpFull', value: 1.5 } ] },
    evolutions: [ { to: 67, materials: [ { item: 'spuzzle_1', count: 5 } ] } ]
  },
  67: {
    id: 67,
    name: 'ゴーリキー',
    rarity: 2,
    attr: 'fire',
    type: 'こうげき',
    baseExp: 1000,
    stats: { hp: { min: 250, max: 550 }, atk: { min: 250, max: 550 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ガードクラッシュ',
      sp: 2,
      desc: '1ターンの間、敵全体の防御力を75%ダウン。',
      effects: [ { type: 'defenseDown', target: 'all', value: 0.75, turns: 1, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: { name: 'ハイパーパンチ', desc: 'HP満タン時、攻撃1.7倍。', effects: [ { type: 'atk', condition: 'hpFull', value: 1.7 } ] },
    evolutions: [ { to: 68, materials: [ { item: 'puzzle12', count: 2 }, { item: 'spuzzle_12', count: 2 } ] } ]
  },
  68: {
    id: 68,
    name: 'カイリキー',
    rarity: 4,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 450, max: 2800 }, atk: { min: 390, max: 2550 }, rec: { min: 15, max: 0 } },
    skill: {
      name: 'シールドクラッシュ',
      sp: 3,
      desc: '3ターンの間、敵全体の防御力を75%ダウン。',
      effects: [ { type: 'defenseDown', target: 'all', value: 0.75, turns: 3, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: {
      name: 'メガトンパンチ',
      desc: 'HP満タン時、攻撃1.8倍。\n7コンボ以上で攻撃1.25倍。',
      effects: [ { type: 'atk', condition: 'hpFull', value: 1.8 }, { type: 'atk', condition: 'combo', count: 7, value: 1.25 } ]
    }
  },
  69: {
    id: 69,
    name: 'マダツボミ',
    rarity: 1,
    attr: 'wood',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 196, max: 350 }, atk: { min: 136, max: 160 }, rec: { min: 0, max: 42 } },
    skill: {
      name: 'メガドレイン',
      sp: 4,
      desc: '水ドロップを回復ドロップに変化。\nHPを最大HPの25%回復。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'heal' }, { type: 'heal', value: 0.25 } ]
    },
    leaderSkill: { name: 'いやし', desc: 'ドロップを消すと最大HPの20%回復。', effects: [ { type: 'hpRecovery', value: 0.15 } ] },
    evolutions: [ { to: 70, materials: [ { item: 'puzzle32', count: 2 }, { item: 'spuzzle_3', count: 2 } ] } ]
  },
  70: {
    id: 70,
    name: 'ウツドン',
    rarity: 2,
    attr: 'wood',
    type: 'バランス',
    baseExp: 1000,
    stats: { hp: { min: 420, max: 1700 }, atk: { min: 220, max: 1900 }, rec: { min: 10, max: 50 } },
    skill: {
      name: 'メガドレイン',
      sp: 4,
      desc: '水ドロップを回復ドロップに変化。\nHPを最大HPの25%回復。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'heal' }, { type: 'heal', value: 0.25 } ]
    },
    leaderSkill: {
      name: 'せいちょう',
      desc: '木を5個以上つなげて消すと攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 5, value: 1.5 } ]
    },
    evolutions: [ { to: 71, materials: [ { item: 'puzzle33', count: 1 }, { item: 'spuzzle_3', count: 3 } ] } ]
  },
  71: {
    id: 71,
    name: 'ウツボット',
    rarity: 3,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 470, max: 3160 }, atk: { min: 280, max: 1840 }, rec: { min: 46, max: 130 } },
    skill: {
      name: 'もりのよびごえ',
      sp: 3,
      desc: '1ターンの間、木ドロップが落ちやすくなる。',
      effects: [ { type: 'orbSpawnBoost', attr: 'wood', rate: 0.05, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ソーラーパワー',
      desc: '木を6個以上つなげて消すと攻撃2倍。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 6, value: 2 } ]
    }
  },
  72: {
    id: 72,
    name: 'メノクラゲ',
    rarity: 1,
    attr: 'water',
    type: 'たいりょく',
    baseExp: 500,
    stats: { hp: { min: 198, max: 910 }, atk: { min: 126, max: 241 }, rec: { min: 8, max: 19 } },
    skill: {
      name: 'ドロップチェンジ・邪水',
      sp: 2,
      desc: '木ドロップをお邪魔ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'wood', to: 'ojama' } ]
    },
    leaderSkill: {
      name: 'おじゃまくらい',
      desc: 'お邪魔をちょうど4個消すと攻撃1.7倍。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'ojama', count: 4, value: 1.7 } ]
    },
    evolutions: [ { to: 73, materials: [ { item: 'puzzle22', count: 2 }, { item: 'puzzle52', count: 1 } ] } ]
  },
  73: {
    id: 73,
    name: 'ドククラゲ',
    rarity: 3,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 640, max: 4250 }, atk: { min: 170, max: 1150 }, rec: { min: 133, max: 380 } },
    skill: {
      name: 'ジャミングスライド',
      sp: 2,
      desc: 'HPが最大HPの20%減る。\n最上段の横1列をお邪魔ドロップに変化。',
      effects: [
        { type: 'selfDamage', mode: 'percent', value: 0.2 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'ojama' }
      ]
    },
    leaderSkill: {
      name: 'ジャミングオーラ',
      desc: '水と闇属性の回復力1.3倍。\nお邪魔をちょうど6個消すと攻撃1.8倍。',
      effects: [
        { type: 'atk', condition: 'exactCount', attr: 'ojama', count: 6, value: 1.8 },
        { type: 'rec', attr: 'water', value: 1.3 },
        { type: 'rec', attr: 'dark', value: 1.3 }
      ]
    }
  },
  74: {
    id: 74,
    name: 'イシツブテ',
    rarity: 1,
    attr: 'light',
    type: 'たいりょく',
    baseExp: 500,
    stats: { hp: { min: 300, max: 900 }, atk: { min: 80, max: 160 }, rec: { min: 5, max: 30 } },
    skill: {
      name: 'かたくなる',
      sp: 3,
      desc: '1ターンの間、ダメージを25%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.25 } ]
    },
    leaderSkill: {
      name: 'シールド',
      desc: 'HP満タン時、受けるダメージ25%軽減。',
      effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.25 } ]
    },
    evolutions: [ { to: 75, materials: [ { item: 'puzzle4', count: 2 }, { item: 'spuzzle_4', count: 3 } ] } ]
  },
  75: {
    id: 75,
    name: 'ゴローン',
    rarity: 2,
    attr: 'light',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 360, max: 2420 }, atk: { min: 180, max: 1220 }, rec: { min: 14, max: 40 } },
    skill: {
      name: 'かたくなる',
      sp: 3,
      desc: '1ターンの間、ダメージを25%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.25 } ]
    },
    leaderSkill: {
      name: 'シールド',
      desc: 'HP満タン時、受けるダメージ25%軽減。',
      effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.25 } ]
    },
    evolutions: [ { to: 76, materials: [ { item: 'puzzle42', count: 4 } ] } ]
  },
  76: {
    id: 76,
    name: 'ゴローニャ',
    rarity: 3,
    attr: 'light',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 630, max: 4210 }, atk: { min: 250, max: 1550 }, rec: { min: 28, max: 80 } },
    skill: {
      name: 'てっぺき',
      sp: 4,
      desc: '1ターンの間、ダメージを50%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.5 } ]
    },
    leaderSkill: {
      name: 'ハイシールド',
      desc: 'HP満タン時、受けるダメージ50%軽減。',
      effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.5 } ]
    }
  },
  77: {
    id: 77,
    name: 'ポニータ',
    rarity: 1,
    attr: 'fire',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 173, max: 605 }, atk: { min: 180, max: 445 }, rec: { min: 27, max: 30 } },
    skill: {
      name: 'かえんぐるま',
      sp: 3,
      desc: '最下段の横1列を火ドロップに変化。',
      effects: [ { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'fire' } ]
    },
    leaderSkill: { name: '火のルーン', desc: '火属性の回復力1.3倍。', effects: [ { type: 'rec', attr: 'fire', value: 1.3 } ] },
    evolutions: [ { to: 78, materials: [ { item: 'puzzle1', count: 5 } ] } ]
  },
  78: {
    id: 78,
    name: 'ギャロップ',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 450, max: 3000 }, atk: { min: 150, max: 1700 }, rec: { min: 100, max: 200 } },
    skill: {
      name: 'れんごく',
      sp: 6,
      desc: '最下段横2列を火ドロップに変化。',
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 3, count: 1, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: { name: '火のルーン・中', desc: '火属性の回復力1.7倍。', effects: [ { type: 'rec', attr: 'fire', value: 1.7 } ] }
  },
  79: {
    id: 79,
    name: 'ヤドン',
    rarity: 1,
    attr: 'water',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 359, max: 759 }, atk: { min: 91, max: 191 }, rec: { min: 15, max: 45 } },
    skill: { name: 'なまける', sp: 3, desc: 'HPを最大HPの35%回復。', effects: [ { type: 'heal', value: 0.35 } ] },
    leaderSkill: { name: '水のルーン', desc: '水属性の回復力1.3倍。', effects: [ { type: 'rec', attr: 'water', value: 1.3 } ] },
    evolutions: [
      { to: 80, materials: [ { item: 'puzzle22', count: 3 }, { item: 'spuzzle_2', count: 2 } ] },
      { to: 199, materials: [ { item: 'puzzle23', count: 1 }, { item: 'spuzzle_22', count: 3 } ] }
    ]
  },
  80: {
    id: 80,
    name: 'ヤドラン',
    rarity: 4,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 640, max: 4250 }, atk: { min: 200, max: 1330 }, rec: { min: 168, max: 280 } },
    skill: { name: 'なまけてやすむ', sp: 5, desc: 'HPを最大HPの50%回復。', effects: [ { type: 'heal', value: 0.5 } ] },
    leaderSkill: {
      name: '水のアミュレット',
      desc: '水属性の全パラメータが1.2倍。',
      effects: [
        { type: 'hp', attr: 'water', value: 1.2 },
        { type: 'atk', attr: 'water', value: 1.2 },
        { type: 'rec', attr: 'water', value: 1.2 }
      ]
    }
  },
  81: {
    id: 81,
    name: 'コイル',
    rarity: 1,
    attr: 'light',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 158, max: 681 }, atk: { min: 184, max: 329 }, rec: { min: 8, max: 20 } },
    skill: {
      name: 'ソニックブーム',
      sp: 3,
      desc: '1ターンの間、高速ルーレットを2つ生成。',
      effects: [ { type: 'roulette', turns: 1, count: 2, sec: '0.5' } ]
    },
    leaderSkill: {
      name: 'こうげきのソウル・小',
      desc: 'こうげきタイプの攻撃1.2倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'こうげき', value: 1.2 } ]
    },
    evolutions: [ { to: 82, materials: [ { item: 'puzzle43', count: 2 } ] } ]
  },
  82: {
    id: 82,
    name: 'レアコイル',
    rarity: 3,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 75,
    baseExp: 5000,
    stats: { hp: { min: 300, max: 1800 }, atk: { min: 100, max: 1740 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ソニックブーム+',
      sp: 3,
      desc: '1ターンの間、高速ルーレットを3つ生成。',
      effects: [ { type: 'roulette', turns: 1, count: 3, sec: '0.5' } ]
    },
    leaderSkill: {
      name: 'トリプルバイツ',
      desc: '【落ちコンなし】3コンボ以上で攻撃1.2倍。\n9コンボ以上で攻撃1.6倍、受けるダメージ3%軽減。',
      effects: [
        { type: 'atk', condition: 'combo', count: 3, value: 1.2 },
        { type: 'atk', condition: 'combo', count: 9, value: 1.6, reduce: 0.03 },
        { type: 'noDrop', value: true }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '【落ちコンなし】3コンボ以上で攻撃1.2倍。\n8コンボ以上で攻撃1.6倍、受けるダメージ5%軽減。',
        effects: [
          { type: 'atk', condition: 'combo', count: 3, value: 1.2 },
          { type: 'atk', condition: 'combo', count: 8, value: 1.6, reduce: 0.05 },
          { type: 'noDrop', value: true }
        ]
      },
      '5': {
        desc: '【落ちコンなし】3コンボ以上で攻撃1.2倍。\n8コンボ以上で攻撃2倍、受けるダメージ8%軽減。',
        effects: [
          { type: 'atk', condition: 'combo', count: 3, value: 1.2 },
          { type: 'atk', condition: 'combo', count: 8, value: 2, reduce: 0.05 },
          { type: 'noDrop', value: true }
        ]
      }
    }
  },
  83: {
    id: 83,
    name: 'カモネギ',
    rarity: 2,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 290, max: 2930 }, atk: { min: 290, max: 1920 }, rec: { min: 16, max: 90 } },
    skill: {
      name: 'シャインクロス',
      sp: 3,
      desc: '光ドロップを十字の形に生成。',
      effects: [ { type: 'orbChangeCross', row: 2, col: 2, attr: 'light' } ]
    },
    leaderSkill: {
      name: 'トライテクニカル',
      desc: '十字/L字消しすると攻撃1.3倍。\nちょうど4個消しで攻撃1.3倍。',
      effects: [
        { type: 'atk', condition: 'cross', value: 1.35 },
        { type: 'atk', condition: 'lShapes', value: 1.35 },
        { type: 'atk', condition: 'exact4', value: 1.35 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '十字/L字消しすると攻撃1.4倍。\nちょうど4個消しで攻撃1.4倍。',
        effects: [
          { type: 'atk', condition: 'cross', value: 1.4 },
          { type: 'atk', condition: 'lShapes', value: 1.4 },
          { type: 'atk', condition: 'exact4', value: 1.4 }
        ]
      },
      '5': {
        desc: '十字/L字消しすると攻撃1.6倍。\nちょうど4個消しで攻撃1.6倍。',
        effects: [
          { type: 'atk', condition: 'cross', value: 1.6 },
          { type: 'atk', condition: 'lShapes', value: 1.6 },
          { type: 'atk', condition: 'exact4', value: 1.6 }
        ]
      }
    }
  },
  84: {
    id: 84,
    name: 'ドードー',
    rarity: 1,
    attr: 'light',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 500, max: 1500 }, atk: { min: 200, max: 600 }, rec: { min: 50, max: 150 } },
    skill: {
      name: 'ドロップチェンジ・光',
      sp: 3,
      desc: '闇ドロップを光ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'dark', to: 'light' } ]
    },
    leaderSkill: {
      name: 'ファイブステップ',
      desc: '5コンボ以上で攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 5, value: 1.3 } ]
    },
    evolutions: [ { to: 85, materials: [ { item: 'puzzle4', count: 2 }, { item: 'spuzzle_4', count: 3 } ] } ]
  },
  85: {
    id: 85,
    name: 'ドードリオ',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 380, max: 2510 }, atk: { min: 290, max: 1910 }, rec: { min: 40, max: 115 } },
    skill: { name: 'トリプルヘッド', sp: 3, desc: '3ターンの間、敵全体に攻撃。', effects: [ { type: 'allAttackBuff', turns: 3 } ] },
    leaderSkill: {
      name: 'ハイファイブステップ',
      desc: '【操作時間2秒固定】5コンボ以上で攻撃2.2倍、受けるダメージ20%軽減。',
      effects: [
        { type: 'atk', condition: 'combo', count: 5, value: 2.2, reduce: 0.2 },
        { type: 'moveTimeFixed', value: 2000 }
      ]
    }
  },
  86: {
    id: 86,
    name: 'パウワウ',
    rarity: 2,
    attr: 'water',
    type: 'バランス',
    baseExp: 1000,
    stats: { hp: { min: 154, max: 876 }, atk: { min: 151, max: 365 }, rec: { min: 18, max: 75 } },
    skill: {
      name: 'ウォーターエンハンス',
      sp: 2,
      desc: '1ターンの間、水属性の攻撃が1.2倍。',
      effects: [ { type: 'atkBuff', attr: 'water', value: 1.2, turns: 1 } ]
    },
    leaderSkill: {
      name: 'アクアフォース',
      desc: '水をちょうど4個消すと攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'water', count: 4, value: 1.3 } ]
    },
    evolutions: [ { to: 87, materials: [ { item: 'puzzle23', count: 1 }, { item: 'spuzzle_2', count: 2 } ] } ]
  },
  87: {
    id: 87,
    name: 'ジュゴン',
    rarity: 3,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 520, max: 3470 }, atk: { min: 200, max: 1600 }, rec: { min: 63, max: 180 } },
    skill: {
      name: 'ウォーターエンハンス・中',
      sp: 4,
      desc: '1ターンの間、水属性の攻撃が1.5倍。',
      effects: [ { type: 'atkBuff', attr: 'water', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ハイアクアフォース',
      desc: '水をちょうど4個消すと攻撃1.8倍、受けるダメージ3%軽減。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'water', count: 4, value: 1.8, reduce: 0.03 } ]
    }
  },
  88: {
    id: 88,
    name: 'ベトベター',
    rarity: 1,
    attr: 'dark',
    type: 'たいりょく',
    baseExp: 500,
    stats: { hp: { min: 266, max: 466 }, atk: { min: 96, max: 233 }, rec: { min: 5, max: 0 } },
    skill: {
      name: 'どくのきり',
      sp: 3,
      desc: '毒ドロップをランダムで6つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'poison', count: 6, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: {
      name: 'めんえきどく',
      desc: '毒ドロップを消すと受けるダメージ30%軽減。',
      effects: [ { type: 'atk', condition: 'poison', value: 1, reduce: 0.3 } ]
    },
    evolutions: [ { to: 89, materials: [ { item: 'puzzle52', count: 3 } ] } ]
  },
  89: {
    id: 89,
    name: 'ベトベトン',
    rarity: 3,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 780, max: 4500 }, atk: { min: 230, max: 1810 }, rec: { min: 0, max: 40 } },
    skill: {
      name: 'どくのきり',
      sp: 3,
      desc: '毒ドロップをランダムで6つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'poison', count: 6, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: {
      name: 'めんえきどく+',
      desc: '毒ドロップを消すと受けるダメージ40%軽減。',
      effects: [ { type: 'atk', condition: 'poison', value: 1, reduce: 0.4 } ]
    }
  },
  90: {
    id: 90,
    name: 'シェルダー',
    rarity: 1,
    attr: 'water',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 227, max: 805 }, atk: { min: 80, max: 345 }, rec: { min: 27, max: 30 } },
    skill: {
      name: 'とげキャノン',
      sp: 3,
      desc: '敵全体に攻撃力×7倍の水属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', target: 'all', value: 7, attr: 'water' } ]
    },
    leaderSkill: {
      name: 'シールド',
      desc: 'HP満タン時、受けるダメージ25%軽減。',
      effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.25 } ]
    },
    evolutions: [ { to: 91, materials: [ { item: 'puzzle2', count: 3 }, { item: 'spuzzle_22', count: 2 } ] } ]
  },
  91: {
    id: 91,
    name: 'パルシェン',
    rarity: 3,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 680, max: 2680 }, atk: { min: 300, max: 2000 }, rec: { min: 12, max: 35 } },
    skill: {
      name: 'ドロップチェンジ・水',
      sp: 3,
      desc: '火ドロップを水ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'fire', to: 'water' } ]
    },
    leaderSkill: {
      name: 'スーパーハーフアップ',
      desc: 'HP50%以上で攻撃1.7倍、受けるダメージ3%軽減。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 0.5, value: 1.7, reduce: 0.03 } ]
    }
  },
  92: {
    id: 92,
    name: 'ゴース',
    rarity: 1,
    attr: 'dark',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 171, max: 471 }, atk: { min: 252, max: 572 }, rec: { min: 0, max: -300 } },
    skill: {
      name: 'ドロップチェンジ・闇',
      sp: 3,
      desc: '光ドロップを闇ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'light', to: 'dark' } ]
    },
    leaderSkill: {
      name: 'ダークコンボ',
      desc: '闇ドロップの2コンボ以上で攻撃1.7倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'dark', count: 2, value: 1.7 } ]
    },
    evolutions: [ { to: 93, materials: [ { item: 'puzzle5', count: 6 } ] } ]
  },
  93: {
    id: 93,
    name: 'ゴースト',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    baseExp: 5000,
    stats: { hp: { min: 75, max: 1275 }, atk: { min: 125, max: 655 }, rec: { min: -500, max: -500 } },
    skill: {
      name: 'ドロップチェンジ・闇',
      sp: 3,
      desc: '光ドロップを闇ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'light', to: 'dark' } ]
    },
    leaderSkill: {
      name: 'ダークコンボ',
      desc: '闇ドロップの2コンボ以上で攻撃1.7倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'dark', count: 2, value: 1.7 } ]
    },
    evolutions: [ { to: 94, materials: [ { item: 'puzzle53', count: 1 }, { item: 'puzzle5', count: 2 } ] } ]
  },
  94: {
    id: 94,
    name: 'ゲンガー',
    rarity: 4,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 330, max: 2800 }, atk: { min: 390, max: 2600 }, rec: { min: -50, max: -500 } },
    skill: {
      name: 'ドロップチェンジ・闇',
      sp: 3,
      desc: '光ドロップを闇ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'light', to: 'dark' } ]
    },
    leaderSkill: {
      name: 'ダークコンボ・大',
      desc: '闇ドロップの2コンボ以上で攻撃2倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'dark', count: 2, value: 2 } ]
    }
  },
  95: {
    id: 95,
    name: 'イワーク',
    rarity: 2,
    attr: 'light',
    type: 'たいりょく',
    baseExp: 1000,
    stats: { hp: { min: 404, max: 1076 }, atk: { min: 75, max: 165 }, rec: { min: 5, max: 25 } },
    skill: { name: 'ステルスロック', sp: 2, desc: '全ドロップをロック。', effects: [ { type: 'orbLock', target: 'all' } ] },
    leaderSkill: {
      name: 'ハーフアップ',
      desc: 'HP50%以上で攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 0.5, value: 1.3 } ]
    },
    evolutions: [
      {
        to: 208,
        materials: [ { item: 'spuzzle_42', count: 2 }, { item: 'puzzle32', count: 2 }, { item: 'puzzle4', count: 2 } ]
      }
    ]
  },
  96: {
    id: 96,
    name: 'スリープ',
    rarity: 1,
    attr: 'dark',
    type: 'かいふく',
    baseExp: 500,
    stats: { hp: { min: 103, max: 320 }, atk: { min: 128, max: 198 }, rec: { min: 44, max: 74 } },
    skill: {
      name: 'チェンジハート・闇',
      sp: 3,
      desc: '光ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'light', to: 'heal' } ]
    },
    leaderSkill: { name: '闇のルーン', desc: '闇属性の回復力1.3倍。', effects: [ { type: 'rec', attr: 'dark', value: 1.3 } ] },
    evolutions: [ { to: 97, materials: [ { item: 'puzzle5', count: 2 }, { item: 'spuzzle_52', count: 3 } ] } ]
  },
  97: {
    id: 97,
    name: 'スリーパー',
    rarity: 3,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 460, max: 3100 }, atk: { min: 190, max: 1450 }, rec: { min: 245, max: 550 } },
    skill: {
      name: 'ダブルチェンジハート・闇',
      sp: 5,
      desc: '光と毒ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'light', to: 'heal' }, { type: 'orbConvert', from: 'poison', to: 'heal' } ]
    },
    leaderSkill: { name: '闇のルーン・中', desc: '闇属性の回復力1.7倍。', effects: [ { type: 'rec', attr: 'dark', value: 1.7 } ] }
  },
  98: {
    id: 98,
    name: 'クラブ',
    rarity: 1,
    attr: 'water',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 97, max: 307 }, atk: { min: 211, max: 591 }, rec: { min: 0, max: 15 } },
    skill: {
      name: 'クラブハンマー',
      sp: 2,
      desc: '敵単体に攻撃力×10倍の水属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', value: 10, attr: 'water', target: 'single' } ]
    },
    leaderSkill: {
      name: 'カウンター',
      desc: 'HP50%以下で攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.5, value: 1.5 } ]
    },
    evolutions: [ { to: 99, materials: [ { item: 'spuzzle_1', count: 4 }, { item: 'puzzle2', count: 2 } ] } ]
  },
  99: {
    id: 99,
    name: 'キングラー',
    rarity: 3,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 390, max: 2600 }, atk: { min: 310, max: 2050 }, rec: { min: 18, max: 50 } },
    skill: {
      name: 'アタックエンハンス・中',
      sp: 4,
      desc: '1ターンの間、こうげきタイプの攻撃が1.5倍。',
      effects: [ { type: 'atkBuff', value: 1.5, turns: 1, monType: 'こうげき' } ]
    },
    leaderSkill: {
      name: 'ハイカウンター',
      desc: 'HP50%以下で攻撃2倍、受けるダメージ3%軽減。',
      effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.5, value: 2, reduce: 0.03 } ]
    }
  },
  100: {
    id: 100,
    name: 'ビリリダマ',
    rarity: 1,
    attr: 'light',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 100, max: 350 }, atk: { min: 255, max: 380 }, rec: { min: 10, max: 22 } },
    skill: {
      name: 'せいでんき',
      sp: 2,
      desc: '1ターンの間、操作時間が1秒延長。',
      effects: [ { type: 'moveTimeBuff', turns: 1, seconds: 1, mult: 1 } ]
    },
    leaderSkill: {
      name: 'ライトコンボ',
      desc: '光ドロップの2コンボ以上で攻撃1.7倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 1.7 } ]
    },
    evolutions: [ { to: 101, materials: [ { item: 'spuzzle_12', count: 2 }, { item: 'spuzzle_42', count: 3 } ] } ]
  },
  101: {
    id: 101,
    name: 'マルマイン',
    rarity: 3,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 410, max: 2750 }, atk: { min: 270, max: 1900 }, rec: { min: 21, max: 60 } },
    skill: {
      name: 'だいばくはつ',
      sp: 2,
      desc: 'HPが1になる。\n光ドロップをランダムで6つ生成。',
      effects: [ { type: 'selfDamage', mode: 'toOne', value: 0.5 }, { type: 'orbChangeRandom', attr: 'light', count: 6 } ]
    },
    leaderSkill: {
      name: 'ライトコンボ・大',
      desc: '光ドロップの2コンボ以上で攻撃2倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 2 } ]
    }
  },
  102: {
    id: 102,
    name: 'タマタマ',
    rarity: 1,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 380, max: 1010 }, atk: { min: 180, max: 1180 }, rec: { min: 30, max: 85 } },
    skill: {
      name: 'ウッドエンハンス',
      sp: 2,
      desc: '1ターンの間、木属性の攻撃が1.2倍。',
      effects: [ { type: 'atkBuff', attr: 'wood', value: 1.2, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ウッドコンボ',
      desc: '木ドロップの2コンボ以上で攻撃1.7倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'wood', count: 2, value: 1.7 } ]
    },
    evolutions: [ { to: 103, materials: [ { item: 'puzzle33', count: 1 }, { item: 'spuzzle_3', count: 4 } ] } ]
  },
  103: {
    id: 103,
    name: 'ナッシー',
    rarity: 3,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 540, max: 3650 }, atk: { min: 320, max: 1620 }, rec: { min: 42, max: 240 } },
    skill: {
      name: 'ウッドエンハンス・中',
      sp: 4,
      desc: '1ターンの間、木属性の攻撃が1.5倍。',
      effects: [ { type: 'atkBuff', attr: 'wood', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ウッドコンボ・大',
      desc: '木ドロップの2コンボ以上で攻撃2倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'wood', count: 2, value: 2 } ]
    }
  },
  104: {
    id: 104,
    name: 'カラカラ',
    rarity: 1,
    attr: 'light',
    type: 'かいふく',
    baseExp: 500,
    stats: { hp: { min: 80, max: 406 }, atk: { min: 66, max: 123 }, rec: { min: 20, max: 52 } },
    skill: {
      name: 'ホネブーメラン',
      sp: 2,
      desc: '敵全体に攻撃力×5倍の光属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', value: 5, attr: 'light' } ]
    },
    leaderSkill: {
      name: 'かいふくのソウル・小',
      desc: 'かいふくタイプの攻撃1.2倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 1.2 } ]
    },
    evolutions: [ { to: 105, materials: [ { item: 'puzzle42', count: 2 }, { item: 'spuzzle_4', count: 4 } ] } ]
  },
  105: {
    id: 105,
    name: 'ガラガラ',
    rarity: 3,
    attr: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 350, max: 2340 }, atk: { min: 170, max: 1430 }, rec: { min: 140, max: 400 } },
    skill: {
      name: 'ホネブーメラン+',
      sp: 4,
      desc: '敵全体に攻撃力×7倍の光属性攻撃。\n最上段の横1列を光ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 7, attr: 'light' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'light' }
      ]
    },
    leaderSkill: {
      name: 'かいふくのソウル・大',
      desc: 'かいふくタイプの攻撃1.8倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 1.8 } ]
    }
  },
  106: {
    id: 106,
    name: 'サワムラー',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 410, max: 2750 }, atk: { min: 300, max: 1900 }, rec: { min: 28, max: 60 } },
    skill: {
      name: 'ファイアクロス',
      sp: 3,
      desc: '火ドロップを十字の形に生成。',
      effects: [ { type: 'orbChangeCross', row: 2, col: 2, attr: 'fire' } ]
    },
    leaderSkill: {
      name: 'ブレイズキック',
      desc: '火を6個以上つなげて消すと攻撃2倍。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'fire', count: 6, value: 2 } ]
    }
  },
  107: {
    id: 107,
    name: 'エビワラー',
    rarity: 3,
    attr: 'fire',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 590, max: 3900 }, atk: { min: 230, max: 1470 }, rec: { min: 46, max: 130 } },
    skill: {
      name: 'ストレート',
      sp: 4,
      desc: '敵単体に攻撃力×7倍の火属性攻撃。\n最左の縦1列を火ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'single', value: 7, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: {
      name: 'ワンツーパンチ',
      desc: '火ドロップの2コンボ以上で攻撃2倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'fire', count: 2, value: 2 } ]
    }
  },
  108: {
    id: 108,
    name: 'ベロリンガ',
    rarity: 2,
    attr: 'fire',
    type: 'たいりょく',
    baseExp: 1000,
    stats: { hp: { min: 427, max: 1500 }, atk: { min: 225, max: 550 }, rec: { min: 8, max: 78 } },
    skill: { name: 'ベロでひきこむ', sp: 6, desc: '敵全体の行動を2ターン遅らせる。', effects: [ { type: 'enemyDelay', target: 'all', turns: 2 } ] },
    leaderSkill: { name: '火のオーラ・中', desc: '火属性のHP1.5倍。', effects: [ { type: 'hp', attr: 'fire', value: 1.5 } ] }
  },
  109: {
    id: 109,
    name: 'ドガース',
    rarity: 1,
    attr: 'dark',
    type: 'こうげき',
    baseExp: 500,
    stats: { hp: { min: 206, max: 366 }, atk: { min: 206, max: 333 }, rec: { min: 5, max: 0 } },
    skill: {
      name: 'ダークエンハンス',
      sp: 2,
      desc: '1ターンの間、闇属性の攻撃が1.2倍。',
      effects: [ { type: 'atkBuff', attr: 'dark', value: 1.2, turns: 1 } ]
    },
    leaderSkill: {
      name: 'どくのシールド',
      desc: '毒ダメージを無効化。\n毒ドロップを消すと攻撃1.1倍。',
      effects: [ { type: 'poisonImmune', value: true }, { type: 'atk', condition: 'poison', value: 1.1 } ]
    },
    evolutions: [ { to: 110, materials: [ { item: 'puzzle52', count: 2 }, { item: 'spuzzle_5', count: 3 } ] } ]
  },
  110: {
    id: 110,
    name: 'マタドガス',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 470, max: 3150 }, atk: { min: 260, max: 1750 }, rec: { min: 53, max: 150 } },
    skill: {
      name: 'ダークエンハンス・中',
      sp: 4,
      desc: '1ターンの間、闇属性の攻撃が1.5倍。',
      effects: [ { type: 'atkBuff', attr: 'dark', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'もうどくのシールド',
      desc: '毒ダメージを無効化。\n毒ドロップを消すと攻撃1.5倍。',
      effects: [ { type: 'poisonImmune', value: true }, { type: 'atk', condition: 'poison', value: 1.5 } ]
    }
  },
  111: {
    id: 111,
    name: 'サイホーン',
    rarity: 2,
    attr: 'light',
    type: 'こうげき',
    baseExp: 1000,
    stats: { hp: { min: 154, max: 876 }, atk: { min: 251, max: 465 }, rec: { min: 8, max: 25 } },
    skill: {
      name: 'つのでつく',
      sp: 2,
      desc: '敵単体に2,000の固定ダメージ。',
      effects: [ { type: 'damageAll', target: 'single', value: 2000 } ]
    },
    leaderSkill: {
      name: 'フォースパワー',
      desc: 'ドロップをちょうど4個消す度に攻撃1.1倍。',
      effects: [ { type: 'atk', condition: 'exact4', value: 1.1, exponential: true } ]
    },
    evolutions: [ { to: 112, materials: [ { item: 'puzzle42', count: 3 }, { item: 'puzzle4', count: 2 } ] } ]
  },
  112: {
    id: 112,
    name: 'サイドン',
    rarity: 3,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 510, max: 3400 }, atk: { min: 390, max: 2370 }, rec: { min: 12, max: 0 } },
    skill: {
      name: 'つのドリル',
      sp: 5,
      desc: '敵単体に20,000の固定ダメージ。',
      effects: [ { type: 'damageAll', target: 'single', value: 20000 } ]
    },
    leaderSkill: {
      name: 'グランドホーン',
      desc: 'ドロップをちょうど4個消す度に攻撃1.1倍、受けるダメージ3%軽減。\n水属性から受けるダメージを10%軽減。',
      effects: [
        { type: 'atk', condition: 'exact4', value: 1.1, exponential: true, reduce: 0.03 },
        { type: 'dmgReduction', attr: 'water', value: 0.1 }
      ]
    }
  },
  113: {
    id: 113,
    name: 'ラッキー',
    rarity: 3,
    attr: 'light',
    type: 'たいりょく',
    maxLevel: 50,
    baseExp: 15000,
    stats: { hp: { min: 600, max: 5500 }, atk: { min: 1, max: 25 }, rec: { min: 5, max: 25 } },
    skill: { name: 'タマゴうみ', sp: 5, desc: 'HPを最大HPの70%回復。', effects: [ { type: 'heal', value: 0.7 } ] },
    leaderSkill: { name: 'ハピハピハッピー', desc: 'リーダー/フレンドの時、チップドロップ率が1.2倍。', effects: [ { type: 'chipDropUp', value: 10 } ] },
    soulUpgrades: {
      '2': { desc: 'リーダー/フレンドの時、チップドロップ率が1.25倍。', effects: [ { type: 'chipDropUp', value: 15 } ] },
      '5': { desc: 'リーダー/フレンドの時、チップドロップ率が1.4倍。', effects: [ { type: 'chipDropUp', value: 20 } ] }
    },
    evolutions: [ { to: 242, materials: [ { item: 'puzzle43', count: 1 } ] } ]
  },
  114: {
    id: 114,
    name: 'モンジャラ',
    rarity: 2,
    attr: 'wood',
    type: 'たいりょく',
    baseExp: 1000,
    stats: { hp: { min: 450, max: 1750 }, atk: { min: 250, max: 750 }, rec: { min: 10, max: 100 } },
    skill: {
      name: 'チェンジハート・木',
      sp: 3,
      desc: '水ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'heal' } ]
    },
    leaderSkill: {
      name: 'ソーラーパワー',
      desc: '木を6個以上つなげて消すと攻撃2倍。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 6, value: 2 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '木を6個以上つなげて消すと攻撃2.5倍。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 6, value: 2.5 } ]
      },
      '5': {
        desc: '木を6個以上つなげて消すと攻撃2.8倍。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 6, value: 2.8 } ]
      }
    }
  },
  115: {
    id: 115,
    name: 'ガルーラ',
    rarity: 3,
    attr: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 530, max: 3500 }, atk: { min: 220, max: 1420 }, rec: { min: 182, max: 230 } },
    skill: { name: 'リフレッシュ・ファイブ', sp: 3, desc: 'ドロップを5属性＋回復ドロップに変化。', effects: [ { type: 'orbChange5ColorHeal' } ] },
    leaderSkill: {
      name: 'かがやくひとみ',
      desc: '5色同時に消すと攻撃1.8倍。',
      effects: [ { type: 'atk', condition: 'colorCount', count: 5, value: 1.8 } ]
    },
    soulUpgrades: {
      '2': { desc: '5色同時に消すと攻撃2倍。', effects: [ { type: 'atk', condition: 'colorCount', count: 5, value: 2 } ] },
      '5': { desc: '5色同時に消すと攻撃2.5倍。', effects: [ { type: 'atk', condition: 'colorCount', count: 5, value: 2.5 } ] }
    }
  },
  116: {
    id: 116,
    name: 'タッツー',
    rarity: 1,
    attr: 'water',
    type: 'たいりょく',
    baseExp: 500,
    stats: { hp: { min: 298, max: 598 }, atk: { min: 96, max: 196 }, rec: { min: 26, max: 36 } },
    skill: {
      name: 'みずてっぽう',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を水ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' } ]
    },
    leaderSkill: { name: '水のオーラ', desc: '水属性のHP1.2倍。', effects: [ { type: 'hp', attr: 'water', value: 1.2 } ] },
    evolutions: [ { to: 117, materials: [ { item: 'puzzle22', count: 3 }, { item: 'spuzzle_2', count: 2 } ] } ]
  },
  117: {
    id: 117,
    name: 'シードラ',
    rarity: 2,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 50,
    baseExp: 1000,
    stats: { hp: { min: 466, max: 2666 }, atk: { min: 100, max: 1100 }, rec: { min: 24, max: 74 } },
    skill: {
      name: 'てっぽうみず',
      sp: 3,
      desc: '敵全体に5,000の固定ダメージ。\n最上段の横1列を水ドロップに変化。',
      effects: [ { type: 'damageAll', value: 5000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' } ]
    },
    leaderSkill: { name: '水のオーラ・中', desc: '水属性のHP1.5倍。', effects: [ { type: 'hp', attr: 'water', value: 1.5 } ] },
    evolutions: [ { to: 230, materials: [ { item: 'puzzle23', count: 2 } ] } ]
  },
  118: {
    id: 118,
    name: 'トサキント',
    rarity: 1,
    attr: 'water',
    type: 'かいふく',
    baseExp: 500,
    stats: { hp: { min: 266, max: 566 }, atk: { min: 153, max: 213 }, rec: { min: 51, max: 81 } },
    skill: {
      name: 'チェンジハート・水',
      sp: 3,
      desc: '火ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'fire', to: 'heal' } ]
    },
    leaderSkill: {
      name: 'かいふくのルーン',
      desc: 'かいふくタイプの回復力1.3倍。',
      effects: [ { type: 'rec', condition: 'type', attr: 'かいふく', value: 1.3 } ]
    },
    evolutions: [ { to: 119, materials: [ { item: 'puzzle42', count: 2 }, { item: 'puzzle22', count: 2 } ] } ]
  },
  119: {
    id: 119,
    name: 'アズマオウ',
    rarity: 3,
    attr: 'water',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 470, max: 3100 }, atk: { min: 220, max: 1450 }, rec: { min: 196, max: 550 } },
    skill: {
      name: 'ダブルチェンジハート・水',
      sp: 5,
      desc: '火と木ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'wood', to: 'heal' }, { type: 'orbConvert', from: 'fire', to: 'heal' } ]
    },
    leaderSkill: {
      name: 'かいふくのルーン・中',
      desc: 'かいふくタイプの回復力1.7倍。',
      effects: [ { type: 'rec', condition: 'type', attr: 'かいふく', value: 1.7 } ]
    }
  },
  120: {
    id: 120,
    name: 'ヒトデマン',
    rarity: 1,
    attr: 'water',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 344, max: 644 }, atk: { min: 182, max: 262 }, rec: { min: 34, max: 64 } },
    skill: {
      name: 'ガードブレイク',
      sp: 2,
      desc: '2ターンの間、敵全体の防御力を50%ダウン。',
      effects: [ { type: 'defenseDown', target: 'all', value: 0.5, turns: 2, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: {
      name: 'ほしのひとみ',
      desc: '4色以上同時に消すと攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'colorCount', value: 1.3, count: 4 } ]
    },
    evolutions: [
      {
        to: 121,
        materials: [ { item: 'puzzle1', count: 6 }, { item: 'puzzle2', count: 6 }, { item: 'puzzle3', count: 6 } ]
      }
    ]
  },
  121: {
    id: 121,
    name: 'スターミー',
    rarity: 4,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 510, max: 3400 }, atk: { min: 230, max: 1560 }, rec: { min: 100, max: 200 } },
    skill: {
      name: 'なぞのちから',
      sp: 4,
      desc: '1ターンの間、全属性の攻撃が1.5倍。\n2ターンの間、操作時間が2秒短縮。',
      effects: [ { type: 'atkBuff', value: 1.5, turns: 1 }, { type: 'moveTimeBuff', turns: 2, seconds: -2, mult: 1 } ]
    },
    leaderSkill: {
      name: 'ほしぼしのひとみ',
      desc: '【落ちコンなし】4色以上同時に消すと攻撃1.4倍。\n残りドロップ5個以下で攻撃1.4倍。',
      effects: [
        { type: 'atk', condition: 'colorCount', value: 1.4, count: 4 },
        { type: 'atk', condition: 'remainingOrbs', threshold: 5, value: 1.4 },
        { type: 'noDrop', value: true }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '【落ちコンなし】4色以上同時に消すと攻撃1.5倍。\n残りドロップ5個以下で攻撃1.5倍。',
        effects: [
          { type: 'atk', condition: 'colorCount', value: 1.5, count: 4 },
          { type: 'atk', condition: 'remainingOrbs', threshold: 5, value: 1.5 },
          { type: 'noDrop', value: true }
        ]
      },
      '5': {
        desc: '【落ちコンなし】4色以上同時に消すと攻撃1.5倍。\n残りドロップ6個以下で攻撃1.5倍。',
        effects: [
          { type: 'atk', condition: 'colorCount', value: 1.5, count: 4 },
          { type: 'atk', condition: 'remainingOrbs', threshold: 6, value: 1.5 },
          { type: 'noDrop', value: true }
        ]
      }
    }
  },
  122: {
    id: 122,
    name: 'バリヤード',
    rarity: 3,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 490, max: 3250 }, atk: { min: 200, max: 1520 }, rec: { min: 189, max: 200 } },
    skill: {
      name: 'バリアー',
      sp: 6,
      desc: '3ターンの間、ダメージを25%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 3, value: 0.25 } ]
    },
    leaderSkill: { name: '闇のアミュレット', desc: '闇属性の全パラメータが1.2倍。', effects: [ { type: 'allStat', attr: 'dark', value: 1.2 } ] },
    soulUpgrades: {
      '2': { desc: '闇属性の全パラメータが1.5倍。', effects: [ { type: 'allStat', attr: 'dark', value: 1.5 } ] },
      '5': { desc: '闇属性の全パラメータが1.7倍。', effects: [ { type: 'allStat', attr: 'dark', value: 1.7 } ] }
    }
  },
  123: {
    id: 123,
    name: 'ストライク',
    rarity: 3,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 5000,
    stats: { hp: { min: 354, max: 3032 }, atk: { min: 271, max: 1838 }, rec: { min: 25, max: 120 } },
    skill: {
      name: 'シザークロス',
      sp: 3,
      desc: '木ドロップを十字の形に生成。',
      effects: [ { type: 'orbChangeCross', row: 3, col: 3, attr: 'wood' } ]
    },
    leaderSkill: {
      name: 'クロスカット',
      desc: '十字消しをすると攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'cross', value: 1.5 }, { type: 'atk', condition: 'type', attr: '神秘', value: 0.5 } ]
    },
    evolutions: [ { to: 212, materials: [ { item: 'spuzzle_12', count: 2 }, { item: 'puzzle32', count: 2 } ] } ]
  },
  124: {
    id: 124,
    name: 'ルージュラ',
    rarity: 3,
    attr: 'water',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 440, max: 3200 }, atk: { min: 210, max: 1270 }, rec: { min: 238, max: 450 } },
    skill: { name: 'ハートエンハンス', sp: 3, desc: '1ターンの間、回復力が1.5倍。', effects: [ { type: 'recMult', turns: 1, value: 1.5 } ] },
    leaderSkill: {
      name: 'かいふくのソウル',
      desc: 'かいふくタイプの攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 1.5 } ]
    },
    soulUpgrades: {
      '2': { desc: 'かいふくタイプの攻撃2倍。', effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 2 } ] },
      '5': { desc: 'かいふくタイプの攻撃2.5倍。', effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 2.5 } ] }
    }
  },
  125: {
    id: 125,
    name: 'エレブー',
    rarity: 2,
    attr: 'light',
    type: 'バランス',
    baseExp: 1000,
    stats: { hp: { min: 310, max: 2200 }, atk: { min: 300, max: 1200 }, rec: { min: 40, max: 140 } },
    skill: {
      name: 'ルーレット・ワン',
      sp: 3,
      desc: '2ターンの間、ルーレットを1つ生成。',
      effects: [ { type: 'roulette', turns: 2, count: 1, sec: '1' } ]
    },
    leaderSkill: {
      name: 'こうげきのソウル',
      desc: 'こうげきタイプの攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'こうげき', value: 1.5 } ]
    },
    soulUpgrades: {
      '2': { desc: 'こうげきタイプの攻撃2倍。', effects: [ { type: 'atk', condition: 'type', attr: 'こうげき', value: 2 } ] },
      '5': { desc: 'こうげきタイプの攻撃2.3倍。', effects: [ { type: 'atk', condition: 'type', attr: 'こうげき', value: 2.3 } ] }
    }
  },
  126: {
    id: 126,
    name: 'ブーバー',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 350, max: 2320 }, atk: { min: 310, max: 2080 }, rec: { min: 23, max: 75 } },
    skill: {
      name: 'かえんほうしゃ',
      sp: 6,
      desc: '敵全体に5,000の固定ダメージ。\n最上段横2列を火ドロップに変化。',
      effects: [
        { type: 'damageAll', value: 5000 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: { name: '火のアミュレット', desc: '火属性の全パラメータが1.2倍。', effects: [ { type: 'allStat', attr: 'fire', value: 1.2 } ] },
    soulUpgrades: {
      '2': { desc: '火属性の全パラメータが1.3倍。', effects: [ { type: 'allStat', attr: 'fire', value: 1.3 } ] },
      '5': { desc: '火属性の全パラメータが1.5倍。', effects: [ { type: 'allStat', attr: 'fire', value: 1.5 } ] }
    }
  },
  127: {
    id: 127,
    name: 'カイロス',
    rarity: 3,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 440, max: 2900 }, atk: { min: 300, max: 1960 }, rec: { min: 31, max: 90 } },
    skill: {
      name: 'つのでつく',
      sp: 3,
      desc: '最左の縦1列を木ドロップに変化。',
      effects: [ { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'wood' } ]
    },
    leaderSkill: { name: 'クロスカット', desc: '十字消しをすると攻撃1.5倍。', effects: [ { type: 'atk', condition: 'cross', value: 1.5 } ] }
  },
  128: {
    id: 128,
    name: 'ケンタロス',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 490, max: 3250 }, atk: { min: 280, max: 1850 }, rec: { min: 11, max: 30 } },
    skill: {
      name: 'とっしん',
      sp: 3,
      desc: '敵単体に攻撃力×10倍の火属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', value: 10, attr: 'fire', target: 'single' } ]
    },
    leaderSkill: { name: '火炎のソウル', desc: '火属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'fire', value: 1.5 } ] }
  },
  129: {
    id: 129,
    name: 'コイキング',
    rarity: 1,
    attr: 'water',
    type: 'バランス',
    baseExp: 500,
    stats: { hp: { min: 50, max: 100 }, atk: { min: 5, max: 25 }, rec: { min: 0, max: 5 } },
    skill: { name: 'はねる', sp: 1, desc: '敵単体に3の固定ダメージ。', effects: [ { type: 'damageAll', target: 'single', value: 3 } ] },
    leaderSkill: { name: 'せいめいりょく', desc: '全属性のHP1.1倍。', effects: [ { type: 'hp', value: 1.1 } ] },
    soulUpgrades: {
      '2': { desc: '全属性のHP1.3倍。', effects: [ { type: 'hp', value: 1.3 } ] },
      '5': { desc: '全属性のHP1.8倍。', effects: [ { type: 'hp', value: 1.8 } ] }
    },
    evolutions: [ { to: 130, materials: [ { item: 'puzzle23', count: 2 } ] } ]
  },
  130: {
    id: 130,
    name: 'ギャラドス',
    rarity: 4,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 600, max: 3200 }, atk: { min: 300, max: 2200 }, rec: { min: 75, max: 150 } },
    skill: {
      name: 'たきのぼり',
      sp: 5,
      desc: '滝の形に水ドロップを生成する。',
      effects: [
        { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'col', index: 0, count: 2, attr: 'water' }
      ]
    },
    leaderSkill: {
      name: 'だいこうずい',
      desc: '水を8個以上つなげて消すと攻撃2倍、1コンボ加算。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 8, value: 2, comboAdd: 1 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '水を8個以上つなげて消すと攻撃2.2倍、1コンボ加算。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 8, value: 2.2, comboAdd: 1 } ]
      },
      '5': {
        desc: '水を7個以上つなげて消すと攻撃2.3倍、1コンボ加算。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 7, value: 2.3, comboAdd: 1 } ]
      }
    }
  },
  131: {
    id: 131,
    name: 'ラプラス',
    rarity: 3,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 710, max: 4750 }, atk: { min: 170, max: 1150 }, rec: { min: 151, max: 230 } },
    skill: {
      name: 'なみのり',
      sp: 6,
      desc: '最下段横2列を水ドロップに変化。',
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 3, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'water' }
      ]
    },
    leaderSkill: { name: '水のオーラ・中', desc: '水属性のHP1.5倍。', effects: [ { type: 'hp', attr: 'water', value: 1.5 } ] }
  },
  132: {
    id: 132,
    name: 'メタモン',
    rarity: 3,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 50, max: 50 }, atk: { min: 5, max: 25 }, rec: { min: 0, max: 5 } },
    skill: {
      name: 'へんしん',
      sp: 1,
      desc: 'ランダムでほかのモンスターにへんしんする。',
      effects: [
        {
          type: 'transformRandom',
          ids: [
            3,
            6,
            9,
            12,
            15,
            18,
            22,
            24,
            26,
            28,
            31,
            34,
            38,
            36,
            40,
            42,
            45,
            47,
            49,
            51,
            53,
            55,
            57,
            59,
            62,
            65,
            68,
            71,
            73,
            76,
            78,
            80,
            82,
            83,
            85,
            87,
            89,
            91,
            94,
            97,
            95,
            97,
            99,
            101,
            103,
            105,
            106,
            107,
            108,
            110,
            112,
            113,
            114,
            115
          ]
        }
      ]
    },
    leaderSkill: { name: 'かわりもの', desc: 'スキルで『へんしん』を使用できる', effects: [] }
  },
  133: {
    id: 133,
    name: 'イーブイ',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 5000,
    stats: { hp: { min: 200, max: 2000 }, atk: { min: 100, max: 1200 }, rec: { min: 20, max: 80 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: { name: '光のルーン', desc: '光属性の回復力1.3倍。', effects: [ { type: 'rec', attr: 'light', value: 1.3 } ] },
    evolutions: [
      { to: 134, materials: [ { item: 'puzzle23', count: 1 }, { item: 'spuzzle_4', count: 4 } ] },
      { to: 135, materials: [ { item: 'puzzle43', count: 1 }, { item: 'spuzzle_4', count: 4 } ] },
      { to: 136, materials: [ { item: 'puzzle13', count: 2 } ] },
      { to: 700, materials: [ { item: 'puzzle53', count: 1 }, { item: 'spuzzle_52', count: 2 } ] }
    ]
  },
  134: {
    id: 134,
    name: 'シャワーズ',
    rarity: 4,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 650, max: 3900 }, atk: { min: 200, max: 1480 }, rec: { min: 150, max: 230 } },
    skill: {
      name: 'ドロップチェンジ・水',
      sp: 3,
      desc: '火ドロップを水ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'fire', to: 'water' } ]
    },
    leaderSkill: {
      name: 'じきゅうりょく',
      desc: 'HP50%以下で受けるダメージ25%軽減。',
      effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.5, value: 1, reduce: 0.25 } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'HP50%以下で受けるダメージ30%軽減。',
        effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.5, value: 1, reduce: 0.3 } ]
      },
      '5': {
        desc: 'HP55%以下で受けるダメージ30%軽減。',
        effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.55, value: 1, reduce: 0.3 } ]
      }
    }
  },
  135: {
    id: 135,
    name: 'サンダース',
    rarity: 4,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 500, max: 3000 }, atk: { min: 300, max: 1600 }, rec: { min: 100, max: 300 } },
    skill: {
      name: 'でんきショック',
      sp: 3,
      desc: '最左の縦1列を光ドロップに変化。',
      effects: [ { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'light' } ]
    },
    leaderSkill: {
      name: 'ライトストレート',
      desc: '光をちょうど5個消すと攻撃1.5倍。\nスキル使用時、攻撃1.3倍、受けるダメージ3%軽減。',
      effects: [
        { type: 'atk', condition: 'exactCount', attr: 'light', count: 5, value: 1.5 },
        { type: 'atk', condition: 'skillUsed', value: 1.3, reduce: 0.03 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '光をちょうど5個消すと攻撃1.5倍。\nスキル使用時、攻撃1.3倍、受けるダメージ8%軽減。',
        effects: [
          { type: 'atk', condition: 'exactCount', attr: 'light', count: 5, value: 1.5 },
          { type: 'atk', condition: 'skillUsed', value: 1.3, reduce: 0.08 }
        ]
      },
      '5': {
        desc: '光をちょうど5個消すと攻撃1.5倍。\nスキル使用時、攻撃1.5倍、受けるダメージ8%軽減。',
        effects: [
          { type: 'atk', condition: 'exactCount', attr: 'light', count: 5, value: 1.5 },
          { type: 'atk', condition: 'skillUsed', value: 2, reduce: 0.08 }
        ]
      }
    }
  },
  136: {
    id: 136,
    name: 'ブースター',
    rarity: 4,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 600, max: 3400 }, atk: { min: 400, max: 2370 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ガードクラッシュ',
      sp: 2,
      desc: '1ターンの間、敵全体の防御力を75%ダウン。',
      effects: [ { type: 'defenseDown', target: 'all', value: 0.75, turns: 1, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: {
      name: 'セブンフォース',
      desc: '【落ちコンなし】\n7コンボ以上で攻撃2倍、受けるダメージ15%軽減。',
      effects: [
        { type: 'atk', condition: 'combo', count: 7, value: 2, reduce: 0.15 },
        { type: 'noDrop', value: true },
        { type: 'atk', condition: 'type', attr: '神秘', value: 0.0001 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '【落ちコンなし】\n7コンボ以上で攻撃2.2倍、受けるダメージ15%軽減。',
        effects: [
          { type: 'atk', condition: 'combo', count: 7, value: 2.2, reduce: 0.15 },
          { type: 'noDrop', value: true },
          { type: 'atk', condition: 'type', attr: '神秘', value: 0.0001 }
        ]
      },
      '5': {
        desc: '【落ちコンなし】\n7コンボ以上で攻撃2.4倍、受けるダメージ15%軽減。',
        effects: [
          { type: 'atk', condition: 'combo', count: 7, value: 2.3, reduce: 0.15 },
          { type: 'noDrop', value: true },
          { type: 'atk', condition: 'type', attr: '神秘', value: 0.0001 }
        ]
      }
    }
  },
  137: {
    id: 137,
    name: 'ポリゴン',
    rarity: 2,
    attr: 'fire',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 1000,
    stats: { hp: { min: 400, max: 2000 }, atk: { min: 230, max: 1000 }, rec: { min: 49, max: 100 } },
    skill: { name: 'フューチャー', sp: 7, desc: '12秒間、時を止める。', effects: [ { type: 'timeStop', seconds: 12 } ] },
    leaderSkill: {
      name: 'L・CPU',
      desc: 'L字消しする度に攻撃1.2倍。',
      effects: [ { type: 'atk', condition: 'lShapes', value: 1.25, exponential: true } ]
    },
    evolutions: [ { to: 233, materials: [ { item: 'spuzzle_12', count: 4 } ] } ]
  },
  138: {
    id: 138,
    name: 'オムナイト',
    rarity: 2,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 330, max: 2170 }, atk: { min: 200, max: 1340 }, rec: { min: 25, max: 70 } },
    skill: {
      name: 'ドわすれ',
      sp: 4,
      desc: '1ターンの間、ダメージを50%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.5 } ]
    },
    leaderSkill: {
      name: 'たいりょくのアミュレット',
      desc: 'たいりょくタイプの全パラメータが1.2倍。',
      effects: [ { type: 'allStat', condition: 'type', attr: 'たいりょく', value: 1.2 } ]
    },
    evolutions: [ { to: 139, materials: [ { item: 'puzzle22', count: 2 }, { item: 'puzzle32', count: 2 } ] } ]
  },
  139: {
    id: 139,
    name: 'オムスター',
    rarity: 3,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 570, max: 3790 }, atk: { min: 240, max: 1630 }, rec: { min: 31, max: 90 } },
    skill: {
      name: 'ドわすれ',
      sp: 4,
      desc: '1ターンの間、ダメージを50%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.5 } ]
    },
    leaderSkill: {
      name: 'たいりょくのアミュレット',
      desc: 'たいりょくタイプの全パラメータが1.2倍。',
      effects: [ { type: 'allStat', condition: 'type', attr: 'たいりょく', value: 1.2 } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'たいりょくタイプの全パラメータが1.5倍。',
        effects: [ { type: 'allStat', condition: 'type', attr: 'たいりょく', value: 1.5 } ]
      },
      '5': {
        desc: 'たいりょくタイプの全パラメータが1.8倍。',
        effects: [ { type: 'allStat', condition: 'type', attr: 'たいりょく', value: 1.8 } ]
      }
    }
  },
  140: {
    id: 140,
    name: 'カブト',
    rarity: 2,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 270, max: 1800 }, atk: { min: 260, max: 1740 }, rec: { min: 12, max: 20 } },
    skill: {
      name: 'ルーレット・ワンS',
      sp: 3,
      desc: '2ターンの間、高速ルーレットを1つ生成。',
      effects: [ { type: 'roulette', turns: 2, count: 1, sec: '0.5' } ]
    },
    leaderSkill: { name: 'スキルパワーアップ', desc: 'スキル使用時、攻撃1.5倍。', effects: [ { type: 'atk', condition: 'skillUsed', value: 1.5 } ] },
    evolutions: [ { to: 141, materials: [ { item: 'spuzzle_22', count: 2 }, { item: 'spuzzle_52', count: 2 } ] } ]
  },
  141: {
    id: 141,
    name: 'カブトプス',
    rarity: 3,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 330, max: 2410 }, atk: { min: 350, max: 2470 }, rec: { min: 19, max: 75 } },
    skill: {
      name: 'ルーレット・ワンS',
      sp: 3,
      desc: '2ターンの間、高速ルーレットを1つ生成。',
      effects: [ { type: 'roulette', turns: 2, count: 1, sec: '0.5' } ]
    },
    leaderSkill: { name: 'スキルパワーアップ+', desc: 'スキル使用時、攻撃1.8倍。', effects: [ { type: 'atk', condition: 'skillUsed', value: 1.8 } ] },
    soulUpgrades: {
      '2': { desc: 'スキル使用時、攻撃2.5倍。', effects: [ { type: 'atk', condition: 'skillUsed', value: 2.5 } ] },
      '5': {
        desc: 'スキル使用時、攻撃2.5倍、受けるダメージ5%軽減。',
        effects: [ { type: 'atk', condition: 'skillUsed', value: 2.5, reduce: 0.05 } ]
      }
    }
  },
  142: {
    id: 142,
    name: 'プテラ',
    rarity: 4,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 460, max: 3050 }, atk: { min: 290, max: 1950 }, rec: { min: 21, max: 60 } },
    skill: {
      name: 'げんしのほうこう',
      sp: 6,
      desc: '敵全体に攻撃力×20倍の木属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', value: 20, attr: 'wood' } ]
    },
    leaderSkill: {
      name: 'ジェラシックパワー',
      desc: '【落ちコンなし】残りドロップ4個以下で攻撃2倍。',
      effects: [ { type: 'noDrop', value: true }, { type: 'atk', condition: 'remainingOrbs', threshold: 4, value: 2 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '【落ちコンなし】残りドロップ4個以下で攻撃2.5倍。',
        effects: [ { type: 'noDrop', value: true }, { type: 'atk', condition: 'remainingOrbs', threshold: 4, value: 2.5 } ]
      },
      '5': {
        desc: '【落ちコンなし】残りドロップ4個以下で攻撃2.5倍、受けるダメージ20%軽減。',
        effects: [
          { type: 'noDrop', value: true },
          { type: 'atk', condition: 'remainingOrbs', threshold: 4, value: 2.5 },
          { type: 'dmgReduction', value: 0.2 }
        ]
      }
    }
  },
  143: {
    id: 143,
    name: 'カビゴン',
    rarity: 4,
    attr: 'wood',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 780, max: 5100 }, atk: { min: 220, max: 1250 }, rec: { min: 0, max: 10 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: {
      name: 'じきゅうりょく',
      desc: 'HP50%以下で受けるダメージ25%軽減。',
      effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.5, value: 1, reduce: 0.25 } ]
    }
  },
  144: {
    id: 144,
    name: 'フリーザー',
    rarity: 5,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 470, max: 3030 }, atk: { min: 300, max: 1200 }, rec: { min: 63, max: 400 } },
    skill: {
      name: 'ふぶき',
      sp: 5,
      desc: '水ドロップを雪の結晶の形に2つ生成。',
      effects: [
        { type: 'orbChangeCross', row: 1, col: 1, attr: 'water' },
        { type: 'orbChangeCross', row: 3, col: 4, attr: 'water' }
      ]
    },
    leaderSkill: {
      name: 'アイスウインドコンボ',
      desc: '水の十字消しをすると攻撃1.4倍、受けるダメージ8%軽減。\nL字消しをすると攻撃1.4倍、受けるダメージ8%軽減。',
      effects: [
        { type: 'atk', condition: 'cross', shapeAttr: 'water', value: 1.4, reduce: 0.09 },
        { type: 'atk', condition: 'lShapes', value: 1.4, reduce: 0.09 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '水ドロップの十字消しをすると攻撃1.4倍、受けるダメージ9%軽減。\nL字消しをすると攻撃1.4倍、受けるダメージ9%軽減。',
        effects: [
          { type: 'atk', condition: 'cross', shapeAttr: 'water', value: 1.4, reduce: 0.09 },
          { type: 'atk', condition: 'lShapes', value: 1.4, reduce: 0.09 }
        ]
      },
      '5': {
        desc: '水ドロップの十字消しをすると攻撃1.45倍、受けるダメージ9%軽減。\nL字消しをすると攻撃1.45倍、受けるダメージ9%軽減。',
        effects: [
          { type: 'atk', condition: 'cross', shapeAttr: 'water', value: 1.5, reduce: 0.09 },
          { type: 'atk', condition: 'lShapes', value: 1.5, reduce: 0.09 }
        ]
      }
    }
  },
  145: {
    id: 145,
    name: 'サンダー',
    rarity: 5,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 470, max: 3150 }, atk: { min: 300, max: 1980 }, rec: { min: 63, max: 180 } },
    skill: {
      name: 'かみなり',
      sp: 5,
      desc: '光ドロップを雷の形に生成する。',
      effects: [
        { type: 'orbChangeLine', dir: 'col', index: 2, count: 1, attr: 'light' },
        { type: 'orbChangeCross', row: 4, col: 2, attr: 'light' }
      ]
    },
    leaderSkill: {
      name: 'ルーンライトコンボ',
      desc: '光属性の回復力1.25倍。\n光ドロップの2コンボ以上で攻撃1.5倍。',
      effects: [
        { type: 'rec', attr: 'light', value: 1.25 },
        { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 1.5 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '光属性の回復力1.25倍。\n光ドロップの2コンボ以上で攻撃1.75倍。',
        effects: [
          { type: 'rec', attr: 'light', value: 1.25 },
          { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 1.75 }
        ]
      },
      '5': {
        desc: '光属性の回復力1.25倍。\n光ドロップの2コンボ以上で攻撃2倍。',
        effects: [
          { type: 'rec', attr: 'light', value: 1.5 },
          { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 2.5 }
        ]
      }
    }
  },
  146: {
    id: 146,
    name: 'ファイヤー',
    rarity: 5,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 450, max: 2410 }, atk: { min: 370, max: 2470 }, rec: { min: 23, max: 75 } },
    skill: {
      name: 'だいもんじ',
      sp: 6,
      desc: '火ドロップを交差する形に生成。',
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 2, count: 1, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'col', index: 2, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: {
      name: 'れっかのまい',
      desc: '火ドロップの2コンボ以上で攻撃1.5倍。\n5色同時に消すと攻撃1.5倍。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'fire', count: 2, value: 1.5 },
        { type: 'atk', condition: 'colorCount', count: 5, value: 1.5 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '火ドロップの2コンボ以上で攻撃1.6倍。\n5色同時に消すと攻撃1.5倍。',
        effects: [
          { type: 'atk', condition: 'attrCombos', attr: 'fire', count: 2, value: 2 },
          { type: 'atk', condition: 'colorCount', count: 5, value: 1.5 }
        ]
      },
      '5': {
        desc: '火ドロップの2コンボ以上で攻撃2倍。\n5色同時に消すと攻撃1.5倍。',
        effects: [
          { type: 'atk', condition: 'attrCombos', attr: 'fire', count: 2, value: 2 },
          { type: 'atk', condition: 'colorCount', count: 5, value: 2 }
        ]
      }
    }
  },
  147: {
    id: 147,
    name: 'ミニリュウ',
    rarity: 2,
    attr: 'water',
    type: 'バランス',
    baseExp: 1000,
    stats: { hp: { min: 50, max: 250 }, atk: { min: 50, max: 250 }, rec: { min: 5, max: 50 } },
    skill: {
      name: 'りゅうのいかり',
      sp: 6,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横2列を水と闇ドロップに変化。',
      effects: [
        { type: 'damageAll', value: 1000 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'dark' }
      ]
    },
    leaderSkill: { name: '水のルーン', desc: '水属性の回復力1.3倍。', effects: [ { type: 'rec', attr: 'water', value: 1.3 } ] },
    evolutions: [
      {
        to: 148,
        materials: [
          { item: 'puzzle1', count: 3 },
          { item: 'puzzle2', count: 3 },
          { item: 'puzzle3', count: 3 },
          { item: 'puzzle4', count: 3 },
          { item: 'puzzle5', count: 3 }
        ]
      }
    ]
  },
  148: {
    id: 148,
    name: 'ハクリュー',
    rarity: 3,
    attr: 'water',
    type: 'バランス',
    baseExp: 5000,
    stats: { hp: { min: 100, max: 500 }, atk: { min: 100, max: 500 }, rec: { min: 20, max: 100 } },
    skill: {
      name: 'りゅうのいかり',
      sp: 6,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横2列を水と闇ドロップに変化。',
      effects: [
        { type: 'damageAll', value: 1000 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'dark' }
      ]
    },
    leaderSkill: { name: '水のルーン・中', desc: '水属性の回復力1.7倍。', effects: [ { type: 'rec', attr: 'water', value: 1.7 } ] },
    evolutions: [
      {
        to: 149,
        materials: [ { item: 'puzzle43', count: 1 }, { item: 'puzzle23', count: 1 }, { item: 'puzzle53', count: 1 } ]
      }
    ]
  },
  149: {
    id: 149,
    name: 'カイリュー',
    rarity: 5,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 660, max: 4400 }, atk: { min: 260, max: 1700 }, rec: { min: 119, max: 340 } },
    skill: {
      name: 'りゅうのはどう',
      sp: 7,
      desc: '1ターンの間、バランスタイプの攻撃が1.5倍。\n最上段の横2列を水と闇ドロップに変化。',
      effects: [
        { type: 'atkBuff', monType: 'バランス', value: 1.5, turns: 1 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'dark' }
      ]
    },
    leaderSkill: {
      name: '光のアミュレット',
      desc: '光属性の全パラメータが1.2倍。',
      effects: [
        { type: 'hp', attr: 'light', value: 1.2 },
        { type: 'atk', attr: 'light', value: 1.2 },
        { type: 'rec', attr: 'light', value: 1.2 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '光属性の全パラメータが1.3倍。',
        effects: [
          { type: 'hp', attr: 'light', value: 1.3 },
          { type: 'atk', attr: 'light', value: 1.3 },
          { type: 'rec', attr: 'light', value: 1.3 }
        ]
      },
      '5': {
        desc: '光属性の全パラメータが1.5倍。',
        effects: [
          { type: 'hp', attr: 'light', value: 1.6 },
          { type: 'atk', attr: 'light', value: 1.6 },
          { type: 'rec', attr: 'light', value: 1.6 }
        ]
      }
    }
  },
  150: {
    id: 150,
    name: 'ミュウツー',
    rarity: 5,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 330, max: 3250 }, atk: { min: 220, max: 2200 }, rec: { min: 25, max: 0 } },
    skill: { name: 'ザ・ワールド', sp: 4, desc: '5秒間、時を止める。', cutin: true, effects: [ { type: 'timeStop', seconds: 5 } ] },
    leaderSkill: {
      name: 'はかいのいでんし',
      desc: 'HP10%以下で攻撃2.5倍。',
      effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.1, value: 2.5 } ]
    },
    soulUpgrades: {
      '2': { desc: 'HP10%以下で攻撃2.6倍。', effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.1, value: 2.8 } ] },
      '5': { desc: 'HP10%以下で攻撃2.8倍。', effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.1, value: 3 } ] }
    }
  },
  151: {
    id: 151,
    name: 'ミュウ',
    rarity: 5,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 1500, max: 3000 }, atk: { min: 750, max: 1500 }, rec: { min: 50, max: 250 } },
    skill: {
      name: 'ミラクルメモリー',
      sp: 1,
      desc: '99ターンの間、自分の属性がランダムな属性に変化。',
      cutin: true,
      effects: [ { type: 'attrChange', attr: 'random', turns: 99 } ]
    },
    leaderSkill: {
      name: 'バランスのアミュレット',
      desc: 'バランスタイプの全パラメータが1.2倍。',
      effects: [ { type: 'allStat', condition: 'type', attr: 'バランス', value: 1.2 } ]
    },
    soulUpgrades: {
      '2': { desc: 'バランスタイプの全パラメータが1.3倍。', effects: [ { type: 'allStat', condition: 'type', attr: 'バランス', value: 1.3 } ] },
      '5': { desc: 'バランスタイプの全パラメータが1.4倍。', effects: [ { type: 'allStat', condition: 'type', attr: 'バランス', value: 1.5 } ] }
    }
  },
  152: {
    id: 152,
    name: 'チコリータ',
    rarity: 1,
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 180, max: 405 }, atk: { min: 65, max: 150 }, rec: { min: 30, max: 56 } }
  },
  153: {
    id: 153,
    name: 'ベイリーフ',
    rarity: 2,
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 290, max: 1825 }, atk: { min: 115, max: 645 }, rec: { min: 55, max: 205 } }
  },
  154: {
    id: 154,
    name: 'メガニウム',
    rarity: 4,
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 480, max: 3100 }, atk: { min: 180, max: 1285 }, rec: { min: 175, max: 490 } }
  },
  155: {
    id: 155,
    name: 'ヒノアラシ',
    rarity: 1,
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 165, max: 365 }, atk: { min: 120, max: 265 }, rec: { min: 5, max: 9 } }
  },
  156: {
    id: 156,
    name: 'マグマラシ',
    rarity: 2,
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 275, max: 1020 }, atk: { min: 205, max: 755 }, rec: { min: 12, max: 26 } }
  },
  157: {
    id: 157,
    name: 'バクフーン',
    rarity: 4,
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 485, max: 3195 }, atk: { min: 325, max: 2245 }, rec: { min: 30, max: 100 } }
  },
  158: {
    id: 158,
    name: 'ワニノコ',
    rarity: 1,
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 180, max: 400 }, atk: { min: 85, max: 195 }, rec: { min: 13, max: 25 } }
  },
  159: {
    id: 159,
    name: 'アリゲイツ',
    rarity: 2,
    type: 'バランス',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 355, max: 1530 }, atk: { min: 170, max: 810 }, rec: { min: 35, max: 110 } }
  },
  160: {
    id: 160,
    name: 'オーダイル',
    rarity: 4,
    type: 'バランス',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 525, max: 3490 }, atk: { min: 230, max: 1585 }, rec: { min: 85, max: 240 } }
  },
  161: {
    id: 161,
    name: 'オタチ',
    rarity: 1,
    attr: 'light',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 1000,
    stats: { hp: { min: 185, max: 415 }, atk: { min: 90, max: 200 }, rec: { min: 14, max: 26 } },
    skill: { name: 'ハイハートエンハンス・改', sp: 5, desc: '2ターンの間、回復力が2倍。', effects: [ { type: 'recMult', turns: 2, value: 2 } ] },
    leaderSkill: {
      name: 'かいふくのソウル・特大',
      desc: 'かいふくタイプの攻撃2.2倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 2.2 } ]
    },
    soulUpgrades: {
      '2': { desc: 'かいふくタイプの攻撃2.4倍。', effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 2.4 } ] },
      '5': { desc: 'かいふくタイプの攻撃2.6倍。', effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 2.6 } ] }
    },
    evolutions: [ { to: 162, materials: [ { item: 'puzzle4', count: 5 } ] } ]
  },
  162: {
    id: 162,
    name: 'オオタチ',
    rarity: 3,
    attr: 'light',
    type: 'かいふく',
    baseExp: 25000,
    stats: { hp: { min: 500, max: 3310 }, atk: { min: 230, max: 2060 }, rec: { min: 70, max: 225 } },
    skill: { name: 'ハイハートエンハンス・改', sp: 5, desc: '2ターンの間、回復力が2倍。', effects: [ { type: 'recMult', turns: 2, value: 2 } ] },
    leaderSkill: {
      name: 'かいふくのソウル・特大',
      desc: 'かいふくタイプの攻撃2.2倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 2.2 } ]
    }
  },
  163: {
    id: 163,
    name: 'ホーホー',
    rarity: 1,
    attr: 'light',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 185, max: 410 }, atk: { min: 90, max: 200 }, rec: { min: 14, max: 25 } },
    skill: {
      name: 'はりこみ',
      sp: 2,
      desc: '光ドロップをランダムで2つ生成。\n光ドロップをロック。',
      effects: [ { type: 'orbChangeRandom', attr: 'light', count: 2 }, { type: 'orbLock', target: 'attrs', orb_light: true } ]
    },
    leaderSkill: { name: '光のソウル', desc: '光属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'light', value: 1.2 } ] },
    evolutions: [ { to: 164, materials: [ { item: 'puzzle42', count: 9 } ] } ]
  },
  164: {
    id: 164,
    name: 'ヨルノズク',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 540, max: 3590 }, atk: { min: 225, max: 1545 }, rec: { min: 70, max: 225 } },
    skill: {
      name: 'はりこみ',
      sp: 2,
      desc: '光ドロップをランダムで2つ生成。\n光ドロップをロック。',
      effects: [ { type: 'orbChangeRandom', attr: 'light', count: 2 }, { type: 'orbLock', target: 'attrs', orb_light: true } ]
    },
    leaderSkill: { name: '閃光のソウル', desc: '光属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'light', value: 1.5 } ] },
    soulUpgrades: {
      '2': { desc: '光属性の攻撃1.9倍。', effects: [ { type: 'atk', attr: 'light', value: 1.9 } ] },
      '5': { desc: '光属性の攻撃2.3倍。', effects: [ { type: 'atk', attr: 'light', value: 2.3 } ] }
    }
  },
  165: {
    id: 165,
    name: 'レディバ',
    rarity: 1,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 185, max: 405 }, atk: { min: 90, max: 195 }, rec: { min: 14, max: 25 } },
    skill: {
      name: 'かくらんひこう',
      sp: 2,
      desc: '木ドロップをランダムで3つ生成。\n1ターンの間、操作時間が1秒延長。',
      effects: [
        { type: 'orbChangeRandom', attr: 'wood', count: 3, message: '☠️ 毒ドロップ生成！' },
        { type: 'moveTimeBuff', turns: 1, seconds: 0.5, mult: 1 }
      ]
    },
    leaderSkill: {
      name: 'きらぼしもよう',
      desc: '木を6個以上つなげて消すと攻撃1.5倍、受けるダメージ10%軽減。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 6, value: 1.5, reduce: 0.1 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '木を6個以上つなげて消すと攻撃2倍、受けるダメージ10%軽減。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 6, value: 2, reduce: 0.1 } ]
      },
      '5': {
        desc: '木を6個以上つなげて消すと攻撃3倍、受けるダメージ10%軽減。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 6, value: 3, reduce: 0.1 } ]
      }
    },
    evolutions: [ { to: 166, materials: [ { item: 'puzzle3', count: 3 }, { item: 'spuzzle_1', count: 12 } ] } ]
  },
  166: {
    id: 166,
    name: 'レディアン',
    rarity: 3,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 535, max: 4555 }, atk: { min: 225, max: 1530 }, rec: { min: 0, max: 50 } },
    skill: {
      name: 'かくらんひこう+',
      sp: 2,
      desc: '木ドロップをランダムで4つ生成。\n1ターンの間、操作時間が1秒延長。',
      effects: [
        { type: 'orbChangeRandom', attr: 'wood', count: 4, message: '☠️ 毒ドロップ生成！' },
        { type: 'moveTimeBuff', turns: 1, seconds: 0.5, mult: 1 }
      ]
    },
    leaderSkill: {
      name: 'きらぼしもよう+',
      desc: '木を6個以上つなげて消すと攻撃1.5倍、受けるダメージ20%軽減。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 6, value: 1.5, reduce: 0.2 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '木を6個以上つなげて消すと攻撃2倍、受けるダメージ20%軽減。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 6, value: 2, reduce: 0.2 } ]
      },
      '5': {
        desc: '木を6個以上つなげて消すと攻撃2.2倍、受けるダメージ20%軽減。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 6, value: 2.2, reduce: 0.2 } ]
      }
    }
  },
  167: {
    id: 167,
    name: 'イトマル',
    rarity: 1,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 3000,
    stats: { hp: { min: 155, max: 345 }, atk: { min: 110, max: 245 }, rec: { min: 5, max: 9 } },
    skill: {
      name: 'しんけいどく',
      sp: 1,
      desc: '毒ドロップをランダムで4つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'poison', count: 4, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: {
      name: 'どくつかい',
      desc: '毒ドロップを消すと攻撃と回復力1.5倍。',
      effects: [ { type: 'atk', condition: 'poison', value: 1.5, recValue: 1.5 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '毒ドロップを消すと攻撃2.5倍、回復力1.5倍。',
        effects: [ { type: 'atk', condition: 'poison', value: 2.5, recValue: 1.5 } ]
      },
      '5': { desc: '毒ドロップを消すと攻撃3.5倍、回復力1.5倍。', effects: [ { type: 'atk', condition: 'poison', value: 3, recValue: 1.5 } ] }
    },
    evolutions: [ { to: 168, materials: [ { item: 'puzzle32', count: 6 }, { item: 'puzzle54', count: 1 } ] } ]
  },
  168: {
    id: 168,
    name: 'アリアドス',
    rarity: 3,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 15000,
    stats: { hp: { min: 440, max: 2855 }, atk: { min: 305, max: 2470 }, rec: { min: 25, max: 90 } },
    skill: {
      name: 'ビッグネット',
      sp: 2,
      desc: '最上段の横1列を毒ドロップに変化。\n最右の縦1列を回復ドロップに変化。\nスキル2に変化。',
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'poison' },
        { type: 'orbChangeLine', dir: 'col', index: 5, count: 1, attr: 'heal' }
      ],
      stages: [
        {
          name: 'かげりのいと',
          sp: 2,
          desc: '火ドロップを毒ドロップに変化。\n光ドロップを木ドロップに変化。\nスキル1に変化。',
          effects: [ { type: 'orbConvert', from: 'fire', to: 'poison' }, { type: 'orbConvert', from: 'light', to: 'wood' } ]
        }
      ]
    },
    leaderSkill: {
      name: 'ポイズンチェイス',
      desc: '毒ドロップをちょうど4個つなげて消す度に攻撃1.3倍、受けるダメージ5%軽減。',
      effects: [
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'poison',
          count: 4,
          value: 1.3,
          exponential: true,
          exact: true,
          reduce: 0.05
        }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '毒ドロップをちょうど4個つなげて消す度に攻撃1.4倍、受けるダメージ5%軽減。',
        effects: [
          {
            type: 'atk',
            condition: 'connectEach',
            attr: 'poison',
            count: 4,
            value: 1.4,
            exponential: true,
            exact: true,
            reduce: 0.05
          }
        ]
      },
      '5': {
        desc: '毒ドロップをちょうど4個つなげて消す度に攻撃1.45倍、受けるダメージ5%軽減。',
        effects: [
          {
            type: 'atk',
            condition: 'connectEach',
            attr: 'poison',
            count: 4,
            value: 1.55,
            exponential: true,
            exact: true,
            reduce: 0.05
          }
        ]
      }
    }
  },
  169: {
    id: 169,
    name: 'クロバット',
    rarity: 4,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 15000,
    stats: { hp: { min: 850, max: 2850 }, atk: { min: 550, max: 2550 }, rec: { min: 150, max: 250 } },
    skill: {
      name: 'アクロバット',
      sp: 3,
      desc: '1ターンの間、操作時間が1.5倍。',
      effects: [ { type: 'moveTimeBuff', turns: 1, seconds: 0, mult: 1.5 } ]
    },
    leaderSkill: {
      name: 'セブンクライシス',
      desc: '7コンボ以上で攻撃2倍。',
      effects: [
        { type: 'atk', condition: 'combo', count: 7, value: 2 },
        { type: 'moveTimeAdd', value: 1 },
        { type: 'atk', condition: 'type', attr: '神秘', value: 0.0001 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '7コンボ以上で攻撃2.5倍。',
        effects: [
          { type: 'atk', condition: 'combo', count: 7, value: 2.5 },
          { type: 'moveTimeAdd', value: 1 },
          { type: 'atk', condition: 'type', attr: '神秘', value: 0.0001 }
        ]
      },
      '5': {
        desc: '7コンボ以上で攻撃2.3倍。',
        effects: [
          { type: 'atk', condition: 'combo', count: 7, value: 2.3 },
          { type: 'moveTimeAdd', value: 1 },
          { type: 'atk', condition: 'type', attr: '神秘', value: 0.0001 }
        ]
      }
    }
  },
  170: {
    id: 170,
    name: 'チョンチー',
    rarity: 1,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 5000,
    stats: { hp: { min: 260, max: 3575 }, atk: { min: 90, max: 695 }, rec: { min: 7, max: 222 } },
    skill: {
      name: 'アクアボルト',
      sp: 2,
      desc: '火ドロップを水ドロップに変化。\n闇ドロップを光ドロップに変化。\nスキル2に変化。',
      condition: { type: 'orbBoost', attr: 'water' },
      effects: [ { type: 'orbConvert', from: 'fire', to: 'water' }, { type: 'orbConvert', from: 'dark', to: 'light' } ],
      stages: [
        {
          name: 'μ\'sボルテックス',
          sp: 1,
          desc: '【3ターン後に発動】1ターンの間、水と光属性の攻撃が2倍。\nスキル1に変化。',
          effects: [
            {
              type: 'delayedEffect',
              turns: 3,
              desc: '1ターンの間、水属性の攻撃が3倍、1ターンの間、光属性の攻撃が3倍',
              effects: [
                { type: 'atkBuff', attr: 'water', value: 3, turns: 1 },
                { type: 'atkBuff', attr: 'light', value: 3, turns: 1 }
              ]
            }
          ]
        }
      ]
    },
    leaderSkill: {
      name: 'かいていでんこう',
      desc: '水ドロップ/光ドロップを5個以上つなげて消す度に攻撃1.3倍。',
      effects: [
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'water',
          count: 5,
          value: 1.3,
          exponential: true,
          reduce: 0.03
        },
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'light',
          count: 5,
          value: 1.3,
          exponential: true,
          reduce: 0.03
        }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '水ドロップ/光ドロップを5個以上つなげて消す度に攻撃1.3倍、受けるダメージ5%軽減。',
        effects: [
          {
            type: 'atk',
            condition: 'connectEach',
            attr: 'water',
            count: 5,
            value: 1.3,
            exponential: true,
            reduce: 0.05
          },
          {
            type: 'atk',
            condition: 'connectEach',
            attr: 'light',
            count: 5,
            value: 1.3,
            exponential: true,
            reduce: 0.05
          }
        ]
      },
      '5': {
        desc: '水ドロップ/光ドロップを5個以上つなげて消す度に攻撃1.4倍、受けるダメージ5%軽減。',
        effects: [
          {
            type: 'atk',
            condition: 'connectEach',
            attr: 'water',
            count: 5,
            value: 1.45,
            exponential: true,
            reduce: 0.05
          },
          {
            type: 'atk',
            condition: 'connectEach',
            attr: 'light',
            count: 5,
            value: 1.45,
            exponential: true,
            reduce: 0.05
          }
        ]
      }
    },
    evolutions: [ { to: 171, materials: [ { item: 'puzzle24', count: 1 }, { item: 'puzzle44', count: 1 } ] } ]
  },
  171: {
    id: 171,
    name: 'ランターン',
    rarity: 3,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 625, max: 4130 }, atk: { min: 210, max: 1510 }, rec: { min: 40, max: 215 } },
    skill: {
      name: 'アクアボルト+',
      sp: 2,
      desc: '火ドロップを水ドロップに変化。\n闇ドロップを光ドロップに変化。\n【1ターン後に発動】水ドロップをランダムで3つ生成。\nスキル2に変化。',
      condition: { type: 'orbBoost', attr: 'water' },
      effects: [
        { type: 'orbConvert', from: 'fire', to: 'water' },
        { type: 'orbConvert', from: 'dark', to: 'light' },
        {
          type: 'delayedEffect',
          turns: 1,
          desc: '水ドロップをランダムで3つ生成',
          effects: [ { type: 'orbChangeRandom', attr: 'water', count: 3 } ]
        }
      ],
      stages: [
        {
          name: 'μ\'sボルテックス+',
          sp: 1,
          desc: '【1ターン後に発動】1ターンの間、水と光属性の攻撃が2倍。\nスキル1に変化。',
          effects: [
            {
              type: 'delayedEffect',
              turns: 1,
              desc: '1ターンの間、水属性の攻撃が3倍、1ターンの間、光属性の攻撃が3倍',
              effects: [
                { type: 'atkBuff', attr: 'water', value: 3, turns: 1 },
                { type: 'atkBuff', attr: 'light', value: 3, turns: 1 }
              ]
            }
          ]
        }
      ]
    },
    leaderSkill: {
      name: 'かいていでんこう',
      desc: '水ドロップ/光ドロップを5個以上つなげて消す度に攻撃1.3倍。',
      effects: [
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'water',
          count: 5,
          value: 1.3,
          exponential: true,
          reduce: 0.03
        },
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'light',
          count: 5,
          value: 1.3,
          exponential: true,
          reduce: 0.03
        }
      ]
    }
  },
  172: {
    id: 172,
    name: 'ピチュー',
    rarity: 1,
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 185, max: 410 }, atk: { min: 90, max: 200 }, rec: { min: 14, max: 25 } }
  },
  173: {
    id: 173,
    name: 'ピィ',
    rarity: 1,
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 185, max: 415 }, atk: { min: 65, max: 155 }, rec: { min: 31, max: 58 } }
  },
  174: {
    id: 174,
    name: 'ププリン',
    rarity: 1,
    attr: 'fire',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 180, max: 395 }, atk: { min: 65, max: 145 }, rec: { min: 29, max: 55 } },
    skill: { name: '', sp: 1, desc: '', effects: [] },
    leaderSkill: { name: '', desc: '', effects: [] }
  },
  175: {
    id: 175,
    name: 'トゲピー',
    rarity: 1,
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 185, max: 410 }, atk: { min: 65, max: 155 }, rec: { min: 30, max: 58 } }
  },
  176: {
    id: 176,
    name: 'トゲチック',
    rarity: 3,
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 430, max: 2940 }, atk: { min: 175, max: 1115 }, rec: { min: 145, max: 430 } }
  },
  177: {
    id: 177,
    name: 'ネイティ',
    rarity: 1,
    attr: 'dark',
    type: 'バランス',
    baseExp: 1000,
    stats: { hp: { min: 120, max: 320 }, atk: { min: 60, max: 140 }, rec: { min: 5, max: 50 } },
    skill: { name: 'エコーボイス', sp: 2, desc: '1ターンの間、敵全体に攻撃。', effects: [ { type: 'allAttackBuff', turns: 1 } ] },
    leaderSkill: {
      name: 'フォース・カインド',
      desc: '4コンボ以上で攻撃1.2倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 4, value: 1.2 } ]
    },
    evolutions: [ { to: 178, materials: [ { item: 'puzzle53', count: 1 }, { item: 'puzzle5', count: 2 } ] } ]
  },
  178: {
    id: 178,
    name: 'ネイティオ',
    rarity: 2,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 3000,
    stats: { hp: { min: 200, max: 3000 }, atk: { min: 200, max: 1400 }, rec: { min: 0, max: 50 } },
    skill: {
      name: 'アウトタイム',
      sp: 1,
      desc: '1ターンの間、操作時間が1秒短縮。',
      effects: [ { type: 'moveTimeBuff', turns: 1, seconds: -1, mult: 1 } ]
    },
    leaderSkill: {
      name: 'フォースバイツ改',
      desc: '【操作時間3秒固定】4色以上同時に消すと攻撃1.2倍。\n10コンボ以上で攻撃2倍、受けるダメージ10%軽減。',
      effects: [
        { type: 'atk', condition: 'colorCount', count: 4, value: 1.2 },
        { type: 'atk', condition: 'combo', count: 10, value: 2, reduce: 0.1 },
        { type: 'moveTimeFixed', value: 3000 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '【操作時間3秒固定】4色以上同時に消すと攻撃1.2倍。\n6コンボ以上で攻撃2倍、受けるダメージ10%軽減。',
        effects: [
          { type: 'atk', condition: 'colorCount', count: 4, value: 1.2 },
          { type: 'atk', condition: 'combo', count: 6, value: 2, reduce: 0.1 },
          { type: 'moveTimeFixed', value: 3000 }
        ]
      },
      '5': {
        desc: '【操作時間3秒固定】4色以上同時に消すと攻撃1.4倍。\n6コンボ以上で攻撃2倍、受けるダメージ10%軽減。',
        effects: [
          { type: 'atk', condition: 'colorCount', count: 4, value: 1.4 },
          { type: 'atk', condition: 'combo', count: 6, value: 2, reduce: 0.1 },
          { type: 'moveTimeFixed', value: 3000 }
        ]
      }
    }
  },
  179: {
    id: 179,
    name: 'メリープ',
    rarity: 1,
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 185, max: 415 }, atk: { min: 90, max: 200 }, rec: { min: 14, max: 26 } }
  },
  180: {
    id: 180,
    name: 'モココ',
    rarity: 2,
    type: 'バランス',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 335, max: 1440 }, atk: { min: 175, max: 830 }, rec: { min: 35, max: 115 } }
  },
  181: {
    id: 181,
    name: 'デンリュウ',
    rarity: 3,
    type: 'バランス',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 520, max: 3450 }, atk: { min: 220, max: 1485 }, rec: { min: 70, max: 215 } }
  },
  182: {
    id: 182,
    name: 'キレイハナ',
    rarity: 3,
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 460, max: 3120 }, atk: { min: 185, max: 1185 }, rec: { min: 155, max: 460 } }
  },
  183: {
    id: 183,
    name: 'マリル',
    rarity: 1,
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 250, max: 565 }, atk: { min: 85, max: 190 }, rec: { min: 7, max: 12 } }
  },
  184: {
    id: 184,
    name: 'マリルリ',
    rarity: 3,
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 670, max: 4430 }, atk: { min: 205, max: 1480 }, rec: { min: 40, max: 110 } }
  },
  185: {
    id: 185,
    name: 'ウソッキー',
    rarity: 3,
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 420, max: 2745 }, atk: { min: 290, max: 1890 }, rec: { min: 24, max: 86 } }
  },
  186: {
    id: 186,
    name: 'ニョロトノ',
    rarity: 3,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 665, max: 4085 }, atk: { min: 200, max: 1005 }, rec: { min: 40, max: 110 } },
    skill: {
      name: 'ハイドロポンプ',
      sp: 6,
      desc: '敵全体に5,000の固定ダメージ。\n最上段横2列を水ドロップに変化。',
      effects: [
        { type: 'damageAll', value: 5000 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'water' }
      ]
    },
    leaderSkill: {
      name: '水のアミュレット',
      desc: '水属性の全パラメータが1.2倍。',
      effects: [
        { type: 'hp', attr: 'water', value: 1.2 },
        { type: 'atk', attr: 'water', value: 1.2 },
        { type: 'rec', attr: 'water', value: 1.2 }
      ]
    }
  },
  187: {
    id: 187,
    name: 'ハネッコ',
    rarity: 1,
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 175, max: 390 }, atk: { min: 60, max: 145 }, rec: { min: 31, max: 59 } }
  },
  188: {
    id: 188,
    name: 'ポポッコ',
    rarity: 2,
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 305, max: 1920 }, atk: { min: 110, max: 620 }, rec: { min: 55, max: 200 } }
  },
  189: {
    id: 189,
    name: 'ワタッコ',
    rarity: 3,
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 420, max: 2880 }, atk: { min: 185, max: 1195 }, rec: { min: 155, max: 465 } }
  },
  190: {
    id: 190,
    name: 'エイパム',
    rarity: 2,
    type: 'バランス',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 350, max: 1500 }, atk: { min: 170, max: 790 }, rec: { min: 35, max: 110 } }
  },
  191: {
    id: 191,
    name: 'ヒマナッツ',
    rarity: 1,
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 185, max: 415 }, atk: { min: 65, max: 155 }, rec: { min: 31, max: 58 } }
  },
  192: {
    id: 192,
    name: 'キマワリ',
    rarity: 3,
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 435, max: 2970 }, atk: { min: 175, max: 1125 }, rec: { min: 145, max: 435 } }
  },
  193: {
    id: 193,
    name: 'ヤンヤンマ',
    rarity: 2,
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 290, max: 1060 }, atk: { min: 215, max: 785 }, rec: { min: 12, max: 27 } }
  },
  194: {
    id: 194,
    name: 'ウパー',
    rarity: 1,
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 250, max: 560 }, atk: { min: 85, max: 190 }, rec: { min: 7, max: 12 } }
  },
  195: {
    id: 195,
    name: 'ヌオー',
    rarity: 3,
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 665, max: 4385 }, atk: { min: 200, max: 1465 }, rec: { min: 40, max: 110 } }
  },
  196: {
    id: 196,
    name: 'エーフィ',
    rarity: 4,
    type: 'バランス',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 525, max: 3490 }, atk: { min: 230, max: 1585 }, rec: { min: 85, max: 240 } }
  },
  197: {
    id: 197,
    name: 'ブラッキー',
    rarity: 4,
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 695, max: 4630 }, atk: { min: 220, max: 1400 }, rec: { min: 35, max: 105 } }
  },
  198: {
    id: 198,
    name: 'ヤミカラス',
    rarity: 2,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 3000,
    stats: { hp: { min: 270, max: 990 }, atk: { min: 220, max: 800 }, rec: { min: 12, max: 28 } },
    skill: {
      name: 'ドロップチェンジ・闇',
      sp: 3,
      desc: '光ドロップを闇ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'light', to: 'dark' } ]
    },
    leaderSkill: { name: '暗闇のソウル', desc: '闇属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'dark', value: 1.5 } ] }
  },
  199: {
    id: 199,
    name: 'ヤドキング',
    rarity: 4,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 540, max: 3600 }, atk: { min: 240, max: 1600 }, rec: { min: 80, max: 250 } },
    skill: {
      name: 'ひらめき',
      sp: 2,
      desc: '1ターンの間、敵単体の防御力を75%ダウン。\nバインドを1ターン回復。',
      effects: [
        { type: 'defenseDown', target: 'single', value: 0.75, turns: 1, message: '💥 防御力ダウン！' },
        { type: 'bindRecover', turns: 1 }
      ]
    },
    leaderSkill: {
      name: 'ジャミングアクト',
      desc: 'お邪魔ドロップを消す度に攻撃1.2倍。',
      effects: [ { type: 'atk', condition: 'eraseAttr', attr: 'ojama', value: 1.2 } ]
    }
  },
  200: {
    id: 200,
    name: 'ムウマ',
    rarity: 2,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 3000,
    stats: { hp: { min: 290, max: 4570 }, atk: { min: 215, max: 850 }, rec: { min: 12, max: 280 } },
    skill: {
      name: 'マジックチェイン',
      sp: 2,
      desc: '最上段の横1列を回復ドロップに変化。\n闇と回復ドロップをロック。',
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'heal' },
        { type: 'orbLock', target: 'attrs', orb_heal: true, orb_dark: true }
      ]
    },
    leaderSkill: {
      name: 'ムーンシェイド',
      desc: '闇ドロップを消す度に攻撃1.2倍、受けるダメージ5%軽減。',
      effects: [
        { type: 'atk', condition: 'eraseAttr', attr: 'dark', value: 1.2, reduce: 0.05 },
        { type: 'spCharge', size: 'medium' },
        { type: 'chipDropUp', value: 30 },
        { type: 'coinMult', value: 2 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '闇ドロップを消す度に攻撃1.2倍、受けるダメージ6%軽減。',
        effects: [
          { type: 'atk', condition: 'eraseAttr', attr: 'dark', value: 1.2, reduce: 0.06 },
          { type: 'spCharge', size: 'medium' },
          { type: 'chipDropUp', value: 30 },
          { type: 'coinMult', value: 2 }
        ]
      },
      '5': {
        desc: '【操作時間1秒延長】闇ドロップを消す度に攻撃1.2倍、受けるダメージ6%軽減。',
        effects: [
          { type: 'atk', condition: 'eraseAttr', attr: 'dark', value: 1.21, reduce: 0.06 },
          { type: 'spCharge', size: 'medium' },
          { type: 'chipDropUp', value: 30 },
          { type: 'coinMult', value: 2 },
          { type: 'moveTimeFixed', value: 5000 }
        ]
      }
    },
    bindImmune: true
  },
  201: {
    id: 201,
    name: 'アンノーン',
    rarity: 1,
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 185, max: 405 }, atk: { min: 90, max: 195 }, rec: { min: 14, max: 25 } }
  },
  202: {
    id: 202,
    name: 'ソーナンス',
    rarity: 3,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 670, max: 5000 }, atk: { min: 205, max: 1480 }, rec: { min: 40, max: 110 } },
    skill: {
      name: 'かげふみ',
      sp: 1,
      desc: '1ターンの間、落ちコンなし。\n1ターンの間、敵単体の防御力を25%ダウン。',
      effects: [ { type: 'noFallBuff', turns: 1 }, { type: 'defenseDown', target: 'single', value: 0.25, turns: 1 } ]
    },
    leaderSkill: { name: '闇のオーラ・中', desc: '闇属性のHP1.5倍。', effects: [ { type: 'hp', attr: 'dark', value: 1.5 } ] },
    soulUpgrades: {
      '2': { desc: '闇属性のHP1.8倍。', effects: [ { type: 'hp', attr: 'dark', value: 1.8 } ] },
      '5': { desc: '闇属性のHP2.2倍。', effects: [ { type: 'hp', attr: 'dark', value: 2.2 } ] }
    }
  },
  203: {
    id: 203,
    name: 'キリンリキ',
    rarity: 3,
    type: 'バランス',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 510, max: 3380 }, atk: { min: 215, max: 1455 }, rec: { min: 65, max: 210 } }
  },
  204: {
    id: 204,
    name: 'クヌギダマ',
    rarity: 1,
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 260, max: 580 }, atk: { min: 90, max: 195 }, rec: { min: 7, max: 12 } }
  },
  205: {
    id: 205,
    name: 'フォレトス',
    rarity: 3,
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 630, max: 4170 }, atk: { min: 190, max: 1390 }, rec: { min: 40, max: 115 } }
  },
  206: {
    id: 206,
    name: 'ノコッチ',
    rarity: 2,
    type: 'バランス',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 355, max: 1515 }, atk: { min: 170, max: 800 }, rec: { min: 35, max: 110 } }
  },
  207: {
    id: 207,
    name: 'グライガー',
    rarity: 2,
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 270, max: 990 }, atk: { min: 220, max: 800 }, rec: { min: 12, max: 28 } }
  },
  208: {
    id: 208,
    name: 'ハガネール',
    rarity: 4,
    attr: 'light',
    type: 'たいりょく',
    baseExp: 10000,
    stats: { hp: { min: 1000, max: 5100 }, atk: { min: 200, max: 1250 }, rec: { min: 0, max: 10 } },
    skill: {
      name: 'ステルスロック+',
      sp: 2,
      desc: '全ドロップをロックし、1ターンの間、ダメージ10%軽減。',
      effects: [ { type: 'orbLock', target: 'all' }, { type: 'dmgReductionBuff', turns: 1, value: 0.1 } ]
    },
    leaderSkill: {
      name: 'アイアンローラー',
      desc: 'HP25%以下で攻撃1.5倍、受けるダメージ25%軽減。',
      effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.25, value: 1.5, reduce: 0.25 } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'HP25%以下で攻撃2倍、受けるダメージ30%軽減。',
        effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.25, value: 2, reduce: 0.35 } ]
      },
      '5': {
        desc: 'HP25%以下で攻撃2.5倍、受けるダメージ30%軽減。',
        effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.25, value: 2.5, reduce: 0.4 } ]
      }
    }
  },
  209: {
    id: 209,
    name: 'ブルー',
    rarity: 1,
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 190, max: 425 }, atk: { min: 95, max: 205 }, rec: { min: 14, max: 27 } }
  },
  210: {
    id: 210,
    name: 'グランブル',
    rarity: 3,
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 425, max: 2770 }, atk: { min: 295, max: 1910 }, rec: { min: 24, max: 87 } }
  },
  211: {
    id: 211,
    name: 'ハリーセン',
    rarity: 3,
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 445, max: 2885 }, atk: { min: 305, max: 1990 }, rec: { min: 25, max: 91 } }
  },
  212: {
    id: 212,
    name: 'ハッサム',
    rarity: 4,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 450, max: 3200 }, atk: { min: 300, max: 2200 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'シザークロス+',
      sp: 3,
      desc: '木ドロップを右下に十字の形に生成。',
      effects: [ { type: 'orbChangeCross', row: 3, col: 4, attr: 'wood' } ]
    },
    leaderSkill: {
      name: 'クロスアセント',
      desc: '十字消しする度に攻撃1.3倍。',
      effects: [
        { type: 'atk', condition: 'cross', value: 1.3, exponential: true },
        { type: 'hp', condition: 'type', attr: '神秘', value: 0.01 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '十字消しする度に攻撃1.35倍。',
        effects: [
          { type: 'atk', condition: 'cross', value: 1.35, exponential: true },
          { type: 'hp', condition: 'type', attr: '神秘', value: 0.01 }
        ]
      },
      '5': {
        desc: '十字消しする度に攻撃1.4倍。',
        effects: [
          { type: 'atk', condition: 'cross', value: 1.4, exponential: true },
          { type: 'hp', condition: 'type', attr: '神秘', value: 0.01 }
        ]
      }
    }
  },
  213: {
    id: 213,
    name: 'ツボツボ',
    rarity: 2,
    type: 'たいりょく',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 470, max: 1685 }, atk: { min: 155, max: 555 }, rec: { min: 15, max: 35 } }
  },
  214: {
    id: 214,
    name: 'ヘラクロス',
    rarity: 3,
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 415, max: 2715 }, atk: { min: 290, max: 1870 }, rec: { min: 26, max: 94 } }
  },
  215: {
    id: 215,
    name: 'ニューラ',
    rarity: 3,
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 435, max: 2830 }, atk: { min: 300, max: 1950 }, rec: { min: 25, max: 89 } }
  },
  216: {
    id: 216,
    name: 'ヒメグマ',
    rarity: 1,
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 180, max: 395 }, atk: { min: 95, max: 210 }, rec: { min: 14, max: 27 } }
  },
  217: {
    id: 217,
    name: 'リングマ',
    rarity: 3,
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 430, max: 2800 }, atk: { min: 295, max: 1930 }, rec: { min: 24, max: 88 } }
  },
  218: {
    id: 218,
    name: 'マグマッグ',
    rarity: 1,
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 265, max: 595 }, atk: { min: 90, max: 200 }, rec: { min: 7, max: 12 } }
  },
  219: {
    id: 219,
    name: 'マグカルゴ',
    rarity: 3,
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 645, max: 4255 }, atk: { min: 195, max: 1420 }, rec: { min: 40, max: 105 } }
  },
  220: {
    id: 220,
    name: 'ウリムー',
    rarity: 1,
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 265, max: 585 }, atk: { min: 90, max: 200 }, rec: { min: 7, max: 12 } }
  },
  221: {
    id: 221,
    name: 'イノムー',
    rarity: 3,
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 635, max: 4215 }, atk: { min: 195, max: 1405 }, rec: { min: 40, max: 105 } }
  },
  222: {
    id: 222,
    name: 'サニーゴ',
    rarity: 2,
    type: 'たいりょく',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 470, max: 1685 }, atk: { min: 155, max: 555 }, rec: { min: 15, max: 35 } }
  },
  223: {
    id: 223,
    name: 'テッポウオ',
    rarity: 1,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 1000,
    stats: { hp: { min: 155, max: 340 }, atk: { min: 110, max: 245 }, rec: { min: 5, max: 9 } },
    skill: {
      name: 'てっぽうみず',
      sp: 3,
      desc: '敵全体に5,000の固定ダメージ。\n最上段の横1列を水ドロップに変化。',
      effects: [ { type: 'damageAll', value: 5000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' } ]
    },
    leaderSkill: {
      name: 'シールド',
      desc: 'HP満タン時、受けるダメージ25%軽減。',
      effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.25 } ]
    },
    evolutions: [ { to: 224, materials: [ { item: 'puzzle22', count: 2 }, { item: 'spuzzle_1', count: 6 } ] } ]
  },
  224: {
    id: 224,
    name: 'オクタン',
    rarity: 3,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 435, max: 2830 }, atk: { min: 300, max: 1950 }, rec: { min: 25, max: 89 } },
    skill: {
      name: 'てっぽうみず',
      sp: 3,
      desc: '敵全体に5,000の固定ダメージ。\n最上段の横1列を水ドロップに変化。',
      effects: [ { type: 'damageAll', value: 5000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' } ]
    },
    leaderSkill: {
      name: 'ハイシールド',
      desc: 'HP満タン時、受けるダメージ50%軽減。',
      effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.5 } ]
    },
    soulUpgrades: {
      '2': { desc: 'HP満タン時、受けるダメージ55%軽減。', effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.55 } ] },
      '5': {
        desc: 'HP満タン時、受けるダメージ55%軽減。\n水属性の攻撃1.2倍。',
        effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.55 }, { type: 'atk', attr: 'water', value: 1.2 } ]
      }
    }
  },
  225: {
    id: 225,
    name: 'デリバード',
    rarity: 2,
    type: 'バランス',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 335, max: 1440 }, atk: { min: 175, max: 830 }, rec: { min: 35, max: 115 } }
  },
  226: {
    id: 226,
    name: 'マンタイン',
    rarity: 3,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 950, max: 4320 }, atk: { min: 350, max: 1580 }, rec: { min: 0, max: 20 } },
    skill: {
      name: '裏ドロップチェンジ・水',
      sp: 3,
      desc: '木ドロップを水ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'wood', to: 'water' } ]
    },
    leaderSkill: { name: '水のアミュレット', desc: '水属性の全パラメータが1.2倍。', effects: [ { type: 'allStat', attr: 'water', value: 1.3 } ] },
    soulUpgrades: {
      '2': { desc: '水属性の全パラメータが1.5倍。', effects: [ { type: 'allStat', attr: 'water', value: 1.5 } ] },
      '5': { desc: '水属性の全パラメータが1.7倍。', effects: [ { type: 'allStat', attr: 'water', value: 1.9 } ] }
    }
  },
  227: {
    id: 227,
    name: 'エアームド',
    rarity: 3,
    attr: 'light',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 675, max: 4470 }, atk: { min: 205, max: 1495 }, rec: { min: 40, max: 110 } },
    skill: {
      name: 'てっぺき',
      sp: 4,
      desc: '1ターンの間、ダメージを50%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.5 } ]
    },
    leaderSkill: { name: '光のオーラ・大', desc: '光属性のHP1.7倍。', effects: [ { type: 'hp', attr: 'light', value: 1.7 } ] }
  },
  228: {
    id: 228,
    name: 'デルビル',
    rarity: 1,
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 160, max: 345 }, atk: { min: 115, max: 250 }, rec: { min: 5, max: 9 } }
  },
  229: {
    id: 229,
    name: 'ヘルガー',
    rarity: 3,
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 445, max: 2885 }, atk: { min: 305, max: 1990 }, rec: { min: 25, max: 91 } }
  },
  230: {
    id: 230,
    name: 'キングドラ',
    rarity: 4,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 530, max: 3530 }, atk: { min: 235, max: 1600 }, rec: { min: 75, max: 220 } },
    skill: {
      name: 'ハイドロポンプ',
      sp: 6,
      desc: '敵全体に5,000の固定ダメージ。\n最上段横2列を水ドロップに変化。',
      effects: [
        { type: 'damageAll', value: 5000 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'water' }
      ]
    },
    leaderSkill: {
      name: 'だいこうずい',
      desc: '水を8個以上つなげて消すと攻撃2倍、1コンボ加算。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 8, value: 2, comboAdd: 1 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '水を9個以上つなげて消すと攻撃2.5倍、1コンボ加算。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 9, value: 2.5, comboAdd: 1 } ]
      },
      '5': {
        desc: '水を10個以上つなげて消すと攻撃3倍、1コンボ加算。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 10, value: 3, comboAdd: 1 } ]
      }
    }
  },
  231: {
    id: 231,
    name: 'ゴマゾウ',
    rarity: 1,
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 260, max: 580 }, atk: { min: 90, max: 195 }, rec: { min: 7, max: 12 } }
  },
  232: {
    id: 232,
    name: 'ドンファン',
    rarity: 3,
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 630, max: 4170 }, atk: { min: 190, max: 1390 }, rec: { min: 40, max: 115 } }
  },
  233: {
    id: 233,
    name: 'ポリゴン2',
    rarity: 3,
    attr: 'fire',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 7500,
    stats: { hp: { min: 525, max: 2500 }, atk: { min: 220, max: 1500 }, rec: { min: 70, max: 200 } },
    skill: { name: 'フューチャー', sp: 7, desc: '12秒間、時を止める。', effects: [ { type: 'timeStop', seconds: 12 } ] },
    leaderSkill: {
      name: 'LL・CPU',
      desc: 'L字消しする度に攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'lShapes', value: 1.3, exponential: true } ]
    }
  },
  234: {
    id: 234,
    name: 'オドシシ',
    rarity: 2,
    type: 'バランス',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 335, max: 1440 }, atk: { min: 175, max: 830 }, rec: { min: 35, max: 115 } }
  },
  235: {
    id: 235,
    name: 'ドーブル',
    rarity: 2,
    type: 'バランス',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 350, max: 1500 }, atk: { min: 170, max: 790 }, rec: { min: 35, max: 110 } }
  },
  236: {
    id: 236,
    name: 'バルキー',
    rarity: 1,
    attr: 'fire',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 1000,
    stats: { hp: { min: 60, max: 600 }, atk: { min: 30, max: 300 }, rec: { min: 3, max: 30 } },
    skill: {
      name: 'ベビーブレイク',
      sp: 2,
      desc: '1ターンの間、敵単体の防御力を75%ダウン。',
      effects: [ { type: 'defenseDown', target: 'single', value: 0.75, turns: 1, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: {
      name: 'ベビーオールパズル',
      desc: '【落ちコンなし】残りドロップ4個以下で攻撃2倍、受けるダメージ30%軽減。',
      effects: [
        { type: 'noDrop', value: true },
        { type: 'atk', condition: 'remainingOrbs', threshold: 4, value: 2, reduce: 0.3 }
      ]
    },
    evolutions: [
      { to: 106, materials: [ { item: 'puzzle12', count: 1 }, { item: 'puzzle1', count: 1 } ] },
      { to: 107, materials: [ { item: 'spuzzle_12', count: 1 }, { item: 'spuzzle_1', count: 1 } ] },
      { to: 237, materials: [ { item: 'spuzzle_22', count: 2 }, { item: 'spuzzle_12', count: 2 } ] }
    ]
  },
  237: {
    id: 237,
    name: 'カポエラー',
    rarity: 3,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 450, max: 2700 }, atk: { min: 200, max: 1600 }, rec: { min: 50, max: 250 } },
    skill: {
      name: 'ストーンエッジ',
      sp: 6,
      desc: '最左縦2列を木ドロップに変化。',
      effects: [
        { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'wood' },
        { type: 'orbChangeLine', dir: 'col', index: 1, count: 1, attr: 'wood' }
      ]
    },
    leaderSkill: {
      name: 'ダンスステップ',
      desc: '水ドロップを消す度に攻撃1.2倍、受けるダメージ2%軽減。',
      effects: [ { type: 'atk', condition: 'eraseAttr', attr: 'water', value: 1.2, reduce: 0.02 } ]
    }
  },
  238: {
    id: 238,
    name: 'ムチュール',
    rarity: 1,
    attr: 'fire',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 185, max: 410 }, atk: { min: 65, max: 155 }, rec: { min: 30, max: 58 } },
    skill: { name: '', sp: 1, desc: '', effects: [] },
    leaderSkill: { name: '', desc: '', effects: [] }
  },
  239: {
    id: 239,
    name: 'エレキッド',
    rarity: 1,
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 155, max: 345 }, atk: { min: 110, max: 245 }, rec: { min: 5, max: 9 } }
  },
  240: {
    id: 240,
    name: 'ブビィ',
    rarity: 1,
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 165, max: 355 }, atk: { min: 115, max: 260 }, rec: { min: 5, max: 9 } }
  },
  241: {
    id: 241,
    name: 'ミルタンク',
    rarity: 3,
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 425, max: 2910 }, atk: { min: 175, max: 1105 }, rec: { min: 155, max: 470 } }
  },
  242: {
    id: 242,
    name: 'ハピナス',
    rarity: 5,
    attr: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 75000,
    stats: { hp: { min: 485, max: 7000 }, atk: { min: 180, max: 50 }, rec: { min: 180, max: 50 } },
    skill: { name: 'タマゴうみ', sp: 5, desc: 'HPを最大HPの70%回復。', effects: [ { type: 'heal', value: 0.7 } ] },
    leaderSkill: {
      name: 'ハッピーハッピーハッピー',
      desc: 'リーダー/フレンドの時、チップドロップ率が1.3倍、経験値は1.2倍。',
      effects: [ { type: 'chipDropUp', value: 15 }, { type: 'expMult', value: 1.1 } ]
    }
  },
  243: {
    id: 243,
    name: 'ライコウ',
    rarity: 5,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 3000,
    stats: { hp: { min: 450, max: 3025 }, atk: { min: 310, max: 2290 }, rec: { min: 26, max: 77 } },
    skill: { name: '', sp: 1, desc: '', effects: [] },
    leaderSkill: { name: '', desc: '', effects: [] }
  },
  244: {
    id: 244,
    name: 'エンテイ',
    rarity: 5,
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 3000,
    stats: { hp: { min: 470, max: 3150 }, atk: { min: 295, max: 2180 }, rec: { min: 24, max: 74 } }
  },
  245: {
    id: 245,
    name: 'スイクン',
    rarity: 5,
    type: 'バランス',
    maxLevel: 99,
    baseExp: 3000,
    stats: { hp: { min: 560, max: 3745 }, atk: { min: 245, max: 1700 }, rec: { min: 75, max: 220 } }
  },
  246: {
    id: 246,
    name: 'ヨーギラス',
    rarity: 1,
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 160, max: 345 }, atk: { min: 115, max: 250 }, rec: { min: 5, max: 9 } }
  },
  247: {
    id: 247,
    name: 'サナギラス',
    rarity: 2,
    type: 'たいりょく',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 475, max: 1700 }, atk: { min: 160, max: 560 }, rec: { min: 15, max: 35 } }
  },
  248: {
    id: 248,
    name: 'バンギラス',
    rarity: 5,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 460, max: 3070 }, atk: { min: 440, max: 2300 }, rec: { min: 0, max: 30 } },
    skill: {
      name: 'ストーンエッジ',
      sp: 6,
      desc: '最左縦2列を木ドロップに変化。',
      effects: [
        { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'wood' },
        { type: 'orbChangeLine', dir: 'col', index: 1, count: 1, attr: 'wood' }
      ]
    },
    leaderSkill: {
      name: 'マウンテンスイング',
      desc: '木ドロップを5個以上つなげて消す度に攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'connectEach', attr: 'wood', count: 5, value: 1.5, exponential: true } ]
    }
  },
  249: {
    id: 249,
    name: 'ルギア',
    rarity: 5,
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 3000,
    stats: { hp: { min: 715, max: 4690 }, atk: { min: 230, max: 1565 }, rec: { min: 40, max: 110 } }
  },
  250: {
    id: 250,
    name: 'ホウオウ',
    rarity: 5,
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 3000,
    stats: { hp: { min: 455, max: 3055 }, atk: { min: 290, max: 2110 }, rec: { min: 26, max: 78 } }
  },
  251: {
    id: 251,
    name: 'セレビィ',
    rarity: 5,
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 3000,
    stats: { hp: { min: 485, max: 3230 }, atk: { min: 160, max: 1100 }, rec: { min: 250, max: 645 } }
  },
  650: {
    id: 650,
    name: 'ハリマロン',
    rarity: 1,
    attr: 'wood',
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 250, max: 560 }, atk: { min: 85, max: 190 }, rec: { min: 7, max: 12 } },
    skill: {
      name: 'このは',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を木ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' } ]
    },
    leaderSkill: { name: '木のソウル', desc: '木属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'wood', value: 1.2 } ] }
  },
  651: {
    id: 651,
    name: 'ハリボーグ',
    rarity: 2,
    attr: 'wood',
    type: 'たいりょく',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 450, max: 1610 }, atk: { min: 150, max: 550 }, rec: { min: 15, max: 34 } },
    skill: {
      name: 'このは',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を木ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' } ]
    },
    leaderSkill: { name: '木霊のソウル', desc: '木属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'wood', value: 1.5 } ] }
  },
  652: {
    id: 652,
    name: 'ブリガロン',
    rarity: 4,
    attr: 'wood',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 650, max: 4300 }, atk: { min: 250, max: 1500 }, rec: { min: 50, max: 150 } },
    skill: {
      name: 'てっぺき',
      sp: 4,
      desc: '1ターンの間、ダメージを50%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.5 } ]
    },
    leaderSkill: {
      name: 'ウルトラシールド',
      desc: 'HP満タン時、受けるダメージ80%軽減。',
      effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.75 } ]
    }
  },
  653: {
    id: 653,
    name: 'フォッコ',
    rarity: 1,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 160, max: 350 }, atk: { min: 120, max: 260 }, rec: { min: 5, max: 9 } },
    skill: {
      name: 'ひのこ',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を火ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'fire' } ]
    },
    leaderSkill: { name: '火のソウル', desc: '火属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'fire', value: 1.2 } ] }
  },
  654: {
    id: 654,
    name: 'テールナー',
    rarity: 2,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 290, max: 1040 }, atk: { min: 220, max: 780 }, rec: { min: 12, max: 27 } },
    skill: {
      name: 'ひのこ',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を火ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'fire' } ]
    },
    leaderSkill: { name: '火炎のソウル', desc: '火属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'fire', value: 1.5 } ] }
  },
  655: {
    id: 655,
    name: 'マフォクシー',
    rarity: 4,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 430, max: 2850 }, atk: { min: 320, max: 2140 }, rec: { min: 26, max: 73 } },
    skill: {
      name: '裏ドロップチェンジ・火',
      sp: 2,
      desc: '水ドロップを火ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'fire' } ]
    },
    leaderSkill: {
      name: 'マジカルフレイム',
      desc: '火属性の回復力1.25倍。\n火ドロップの2コンボ以上で攻撃3倍、受けるダメージ5%軽減。',
      effects: [
        { type: 'rec', attr: 'fire', value: 1.25 },
        { type: 'atk', condition: 'attrCombos', attr: 'fire', count: 2, value: 3, reduce: 0.05 },
        { type: 'moveTimeAdd', value: -0.5 }
      ]
    }
  },
  656: {
    id: 656,
    name: 'ケロマツ',
    rarity: 1,
    attr: 'water',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 180, max: 410 }, atk: { min: 95, max: 210 }, rec: { min: 15, max: 26 } },
    skill: {
      name: 'みずてっぽう',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を水ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' } ]
    },
    leaderSkill: { name: '水のソウル', desc: '水属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'water', value: 1.2 } ] },
    evolutions: [ { to: 657, materials: [ { item: 'puzzle22', count: 7 } ] } ]
  },
  657: {
    id: 657,
    name: 'ゲコガシラ',
    rarity: 2,
    attr: 'water',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 330, max: 1180 }, atk: { min: 170, max: 610 }, rec: { min: 34, max: 76 } },
    skill: {
      name: 'みずてっぽう',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を水ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' } ]
    },
    leaderSkill: { name: '水流のソウル', desc: '水属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'water', value: 1.5 } ] },
    evolutions: [ { to: 658, materials: [ { item: 'puzzle2', count: 10 }, { item: 'puzzle24', count: 1 } ] } ]
  },
  658: {
    id: 658,
    name: 'ゲッコウガ',
    rarity: 4,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 480, max: 3230 }, atk: { min: 250, max: 1870 }, rec: { min: 73, max: 300 } },
    skill: {
      name: 'みずしゅりけん',
      sp: 4,
      desc: '水ドロップを十字の形に2つ生成。',
      effects: [
        { type: 'orbChangeCross', row: 1, col: 1, attr: 'water' },
        { type: 'orbChangeCross', row: 3, col: 2, attr: 'water' }
      ]
    },
    leaderSkill: {
      name: 'しゅりけんコンボ',
      desc: '十字消しする度に攻撃1.4倍、受けるダメージ5%軽減。',
      effects: [ { type: 'atk', condition: 'cross', value: 1.4, reduce: 0.05, exponential: true } ]
    },
    soulUpgrades: {
      '2': {
        desc: '十字消しする度に攻撃1.5倍、受けるダメージ5%軽減。',
        effects: [ { type: 'atk', condition: 'cross', value: 1.5, reduce: 0.05, exponential: true } ]
      },
      '5': {
        desc: '十字消しする度に攻撃1.6倍、受けるダメージ5%軽減。',
        effects: [ { type: 'atk', condition: 'cross', value: 1.6, reduce: 0.05, exponential: true } ]
      }
    }
  },
  659: {
    id: 659,
    name: 'ホルビー',
    rarity: 1,
    attr: 'light',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 180, max: 390 }, atk: { min: 80, max: 180 }, rec: { min: 13, max: 24 } },
    skill: {
      name: 'シャインエンハンス',
      sp: 2,
      desc: '1ターンの間、光属性の攻撃が1.2倍。',
      effects: [ { type: 'atkBuff', attr: 'light', value: 1.2, turns: 1 } ]
    },
    leaderSkill: {
      name: 'バランスのオーラ',
      desc: 'バランスタイプのHP1.2倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'バランス', value: 1.2 } ]
    },
    evolutions: [ { to: 660, materials: [ { item: 'puzzle4', count: 6 } ] } ]
  },
  660: {
    id: 660,
    name: 'ホルード',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 490, max: 3250 }, atk: { min: 200, max: 1520 }, rec: { min: 67, max: 200 } },
    skill: {
      name: 'シャインエンハンス・中',
      sp: 4,
      desc: '1ターンの間、光属性の攻撃が1.5倍。',
      effects: [ { type: 'atkBuff', attr: 'light', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'バランスのオーラ・中',
      desc: 'バランスタイプのHP1.7倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'バランス', value: 1.7 } ]
    }
  },
  661: {
    id: 661,
    name: 'ヤヤコマ',
    rarity: 1,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 160, max: 350 }, atk: { min: 110, max: 250 }, rec: { min: 5, max: 9 } },
    skill: { name: 'エコーボイス', sp: 2, desc: '1ターンの間、敵全体に攻撃。', effects: [ { type: 'allAttackBuff', turns: 1 } ] },
    leaderSkill: {
      name: 'シックスセンス・小',
      desc: '6コンボ以上で攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 6, value: 1.5 } ]
    },
    evolutions: [ { to: 662, materials: [ { item: 'puzzle1', count: 3 }, { item: 'spuzzle_1', count: 2 } ] } ]
  },
  662: {
    id: 662,
    name: 'ヒノヤコマ',
    rarity: 2,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 280, max: 1020 }, atk: { min: 210, max: 750 }, rec: { min: 12, max: 26 } },
    skill: { name: 'エコーボイス', sp: 2, desc: '1ターンの間、敵全体に攻撃。', effects: [ { type: 'allAttackBuff', turns: 1 } ] },
    leaderSkill: {
      name: 'シックスセンス',
      desc: '6コンボ以上で攻撃1.8倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 6, value: 1.8 } ]
    },
    evolutions: [ { to: 663, materials: [ { item: 'puzzle13', count: 1 }, { item: 'puzzle12', count: 2 } ] } ]
  },
  663: {
    id: 663,
    name: 'ファイアロー',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 3500,
    stats: { hp: { min: 410, max: 2790 }, atk: { min: 300, max: 1980 }, rec: { min: 100, max: 200 } },
    skill: {
      name: 'スカイハント',
      sp: 2,
      desc: '1ターンの間、敵全体に攻撃。\n全ドロップをロック。',
      effects: [ { type: 'allAttackBuff', turns: 1 }, { type: 'orbLock', target: 'all', orb_heal: true } ]
    },
    leaderSkill: {
      name: 'はやてのつばさ',
      desc: '【落ちコンなし】7コンボ以上で攻撃2倍。\nこうげきタイプの回復力1.5倍。',
      effects: [
        { type: 'atk', condition: 'combo', count: 7, value: 2 },
        { type: 'noDrop', value: true },
        { type: 'rec', condition: 'type', attr: 'こうげき', value: 1.5 }
      ]
    }
  },
  664: {
    id: 664,
    name: 'コフキムシ',
    rarity: 1,
    attr: 'wood',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 160, max: 350 }, atk: { min: 60, max: 130 }, rec: { min: 27, max: 49 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: {
      name: 'かいふくのソウル・小',
      desc: 'かいふくタイプの攻撃1.2倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 1.2 } ]
    },
    evolutions: [ { to: 665, materials: [ { item: 'puzzle3', count: 5 } ] } ]
  },
  665: {
    id: 665,
    name: 'コフーライ',
    rarity: 2,
    attr: 'wood',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 300, max: 2450 }, atk: { min: 95, max: 250 }, rec: { min: 65, max: 300 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: {
      name: 'かいふくのオーラ・中',
      desc: 'かいふくタイプのHP1.7倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.7 } ]
    },
    evolutions: [ { to: 666, materials: [ { item: 'puzzle32', count: 2 }, { item: 'spuzzle_42', count: 2 } ] } ]
  },
  666: {
    id: 666,
    name: 'ビビヨン',
    rarity: 3,
    attr: 'wood',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 410, max: 2700 }, atk: { min: 170, max: 1130 }, rec: { min: 139, max: 398 } },
    skill: {
      name: 'いやしのりんぷん',
      sp: 2,
      desc: '回復ドロップをランダムで3つ生成。\n1ターンの間、火と水属性の攻撃が激減。',
      effects: [
        { type: 'orbChangeRandom', attr: 'heal', count: 3 },
        { type: 'atkBuff', attr: 'fire', value: 0.25, turns: 1 },
        { type: 'atkBuff', attr: 'water', value: 0.25, turns: 1 }
      ]
    },
    leaderSkill: { name: '木のアミュレット', desc: '木属性の全パラメータが1.2倍。', effects: [ { type: 'allStat', attr: 'wood', value: 1.2 } ] },
    soulUpgrades: {
      '2': { desc: '木属性の全パラメータが1.5倍。', effects: [ { type: 'allStat', attr: 'wood', value: 1.5 } ] },
      '5': { desc: '木属性の全パラメータが1.8倍。', effects: [ { type: 'allStat', attr: 'wood', value: 1.8 } ] }
    }
  },
  667: {
    id: 667,
    name: 'シシコ',
    rarity: 1,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 150, max: 340 }, atk: { min: 110, max: 250 }, rec: { min: 5, max: 9 } },
    skill: { name: 'いかく', sp: 4, desc: '敵全体の行動を1ターン遅らせる。', effects: [ { type: 'enemyDelay', target: 'all', turns: 1 } ] },
    leaderSkill: {
      name: 'ハーフアップ',
      desc: 'HP50%以上で攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 0.5, value: 1.3 } ]
    },
    evolutions: [ { to: 668, materials: [ { item: 'puzzle13', count: 1 }, { item: 'puzzle1', count: 4 } ] } ]
  },
  668: {
    id: 668,
    name: 'カエンジシ',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 620, max: 2620 }, atk: { min: 400, max: 2200 }, rec: { min: 30, max: 80 } },
    skill: { name: 'おおいかく', sp: 5, desc: '敵全体の行動を2ターン遅らせる。', effects: [ { type: 'enemyDelay', target: 'all', turns: 2 } ] },
    leaderSkill: {
      name: 'かがやきのひとみ',
      desc: '5色同時に消すと攻撃2.2倍、受けるダメージ10%軽減。',
      effects: [ { type: 'atk', condition: 'colorCount', count: 5, value: 2.2, reduce: 0.1 } ]
    }
  },
  669: {
    id: 669,
    name: 'フラベベ',
    rarity: 1,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 170, max: 380 }, atk: { min: 65, max: 150 }, rec: { min: 30, max: 55 } },
    skill: {
      name: 'チェンジハート・闇',
      sp: 3,
      desc: '光ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'light', to: 'heal' } ]
    },
    leaderSkill: { name: '闇のルーン', desc: '闇属性の回復力1.3倍。', effects: [ { type: 'rec', attr: 'dark', value: 1.3 } ] },
    evolutions: [ { to: 670, materials: [ { item: 'spuzzle_5', count: 4 }, { item: 'puzzle32', count: 1 } ] } ]
  },
  670: {
    id: 670,
    name: 'フラエッテ',
    rarity: 2,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 300, max: 2580 }, atk: { min: 120, max: 800 }, rec: { min: 70, max: 250 } },
    skill: {
      name: 'スリードロップ・木闇',
      sp: 3,
      desc: '木と闇ドロップをランダムで3つずつ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'wood', count: 3 }, { type: 'orbChangeRandom', attr: 'dark', count: 3 } ]
    },
    leaderSkill: { name: '闇のルーン・中', desc: '闇属性の回復力1.7倍。', effects: [ { type: 'rec', attr: 'dark', value: 1.7 } ] },
    evolutions: [ { to: 671, materials: [ { item: 'puzzle33', count: 1 }, { item: 'puzzle5', count: 2 } ] } ]
  },
  671: {
    id: 671,
    name: 'フラージェス',
    rarity: 3,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 460, max: 3000 }, atk: { min: 180, max: 1100 }, rec: { min: 154, max: 510 } },
    skill: {
      name: 'ロックチェンジハート・闇',
      sp: 4,
      desc: '光ドロップを回復ドロップに変化。\n闇と回復ドロップをロック。',
      effects: [
        { type: 'orbConvert', from: 'light', to: 'heal' },
        { type: 'orbLock', target: 'attrs', orb_heal: true, orb_dark: true }
      ]
    },
    leaderSkill: {
      name: 'フラワーベール',
      desc: '木と闇ドロップを同時に5個以上つなげて消すと攻撃2倍、1コンボ加算。\nかいふくタイプの回復力1.2倍。',
      effects: [
        { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 5, value: 2, attr2: 'dark', comboAdd: 1 },
        { type: 'rec', condition: 'type', attr: 'かいふく', value: 1.25 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '木と闇ドロップを同時に5個以上つなげて消すと攻撃2.2倍、1コンボ加算。\nかいふくタイプの回復力1.25倍。',
        effects: [
          { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 5, value: 2.2, attr2: 'dark', comboAdd: 1 },
          { type: 'rec', condition: 'type', attr: 'かいふく', value: 1.25 }
        ]
      },
      '5': {
        desc: '木と闇ドロップを同時に5個以上つなげて消すと攻撃2.5倍、1コンボ加算。\nかいふくタイプの回復力1.25倍。',
        effects: [
          { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 5, value: 2.5, attr2: 'dark', comboAdd: 1 },
          { type: 'rec', condition: 'type', attr: 'かいふく', value: 1.25 }
        ]
      }
    }
  },
  672: {
    id: 672,
    name: 'メェークル',
    rarity: 1,
    attr: 'wood',
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 300,
    stats: { hp: { min: 260, max: 580 }, atk: { min: 90, max: 200 }, rec: { min: 7, max: 12 } },
    skill: {
      name: 'ドロップチェンジ・木',
      sp: 3,
      desc: '水ドロップを木ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'wood' } ]
    },
    leaderSkill: { name: 'いやし', desc: 'ドロップを消すと最大HPの20%回復。', effects: [ { type: 'hpRecovery', value: 0.15 } ] },
    soulUpgrades: {
      '2': { desc: 'ドロップを消すと最大HPの20%回復。', effects: [ { type: 'hpRecovery', value: 0.2 } ] },
      '5': { desc: 'ドロップを消すと最大HPの25%回復。', effects: [ { type: 'hpRecovery', value: 0.25 } ] }
    },
    evolutions: [ { to: 673, materials: [ { item: 'puzzle32', count: 4 } ] } ]
  },
  673: {
    id: 673,
    name: 'ゴーゴート',
    rarity: 3,
    attr: 'wood',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 670, max: 4470 }, atk: { min: 220, max: 1510 }, rec: { min: 33, max: 90 } },
    skill: {
      name: 'ドロップチェンジ・木',
      sp: 3,
      desc: '水ドロップを木ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'wood' } ]
    },
    leaderSkill: {
      name: 'ウッドストロング',
      desc: '木をちょうど4個消すと攻撃1.5倍。\n木をちょうど5個消すと攻撃1.8倍。',
      effects: [
        { type: 'atk', condition: 'exactCount', attr: 'wood', count: 5, value: 1.5 },
        { type: 'atk', condition: 'exactCount', attr: 'wood', count: 4, value: 1.8 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '木をちょうど5個消すと攻撃2倍。\n木をちょうど4個消すと攻撃1.8倍。',
        effects: [
          { type: 'atk', condition: 'exactCount', attr: 'wood', count: 5, value: 2 },
          { type: 'atk', condition: 'exactCount', attr: 'wood', count: 4, value: 1.8 }
        ]
      },
      '5': {
        desc: '木をちょうど5個消すと攻撃2.1倍。\n木をちょうど4個消すと攻撃2倍。',
        effects: [
          { type: 'atk', condition: 'exactCount', attr: 'wood', count: 5, value: 2.1 },
          { type: 'atk', condition: 'exactCount', attr: 'wood', count: 4, value: 2 }
        ]
      }
    }
  },
  674: {
    id: 674,
    name: 'ヤンチャム',
    rarity: 1,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 180, max: 390 }, atk: { min: 130, max: 280 }, rec: { min: 5, max: 10 } },
    skill: {
      name: 'からてチョップ',
      sp: 3,
      desc: '最左の縦1列を火ドロップに変化。',
      effects: [ { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'fire' } ]
    },
    leaderSkill: { name: 'パワーパンチ', desc: 'HP満タン時、攻撃1.5倍。', effects: [ { type: 'atk', condition: 'hpFull', value: 1.5 } ] },
    evolutions: [ { to: 675, materials: [ { item: 'spuzzle_12', count: 1 }, { item: 'puzzle52', count: 3 } ] } ]
  },
  675: {
    id: 675,
    name: 'ゴロンダ',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5500,
    stats: { hp: { min: 450, max: 2850 }, atk: { min: 400, max: 2100 }, rec: { min: 25, max: 50 } },
    skill: {
      name: 'からてチョップ',
      sp: 3,
      desc: '最左の縦1列を火ドロップに変化。',
      effects: [ { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'fire' } ]
    },
    leaderSkill: {
      name: 'メガトンパンチ',
      desc: 'HP満タン時、攻撃1.8倍。\n7コンボ以上で攻撃1.8倍。',
      effects: [ { type: 'atk', condition: 'hpFull', value: 1.8 }, { type: 'atk', condition: 'combo', count: 7, value: 1.8 } ]
    }
  },
  676: {
    id: 676,
    name: 'トリミアン',
    rarity: 2,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 300,
    stats: { hp: { min: 500, max: 3250 }, atk: { min: 225, max: 1500 }, rec: { min: 75, max: 175 } },
    skill: { name: 'いかく', sp: 4, desc: '敵全体の行動を1ターン遅らせる。', effects: [ { type: 'enemyDelay', target: 'all', turns: 1 } ] },
    leaderSkill: {
      name: 'トライテクニカル',
      desc: '十字/L字消しすると攻撃1.3倍。\nちょうど4個消しで攻撃1.3倍。',
      effects: [
        { type: 'atk', condition: 'cross', value: 1.35 },
        { type: 'atk', condition: 'lShapes', value: 1.35 },
        { type: 'atk', condition: 'exact4', value: 1.35 }
      ]
    }
  },
  677: {
    id: 677,
    name: 'ニャスパー',
    rarity: 1,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 1000,
    stats: { hp: { min: 210, max: 460 }, atk: { min: 95, max: 210 }, rec: { min: 15, max: 80 } },
    skill: { name: 'ハートエンハンス', sp: 3, desc: '1ターンの間、回復力が1.5倍。', effects: [ { type: 'recMult', turns: 1, value: 1.5 } ] },
    leaderSkill: { name: '闇のルーン・中', desc: '闇属性の回復力1.7倍。', effects: [ { type: 'rec', attr: 'dark', value: 1.7 } ] },
    soulUpgrades: {
      '2': { desc: '闇属性の回復力2.2倍。', effects: [ { type: 'rec', attr: 'dark', value: 2.2 } ] },
      '5': {
        desc: '闇属性の回復力2.2倍。\n闇ドロップの2コンボ以上で攻撃1.5倍。',
        effects: [
          { type: 'rec', attr: 'dark', value: 2.2 },
          { type: 'atk', condition: 'attrCombos', attr: 'dark', count: 2, value: 1.5 }
        ]
      }
    },
    evolutions: [ { to: 678, materials: [ { item: 'puzzle52', count: 4 } ] } ]
  },
  678: {
    id: 678,
    name: 'ニャオニクス',
    rarity: 3,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 1500,
    stats: { hp: { min: 580, max: 3000 }, atk: { min: 250, max: 1580 }, rec: { min: 200, max: 380 } },
    skill: { name: 'ハイハートエンハンス', sp: 4, desc: '1ターンの間、回復力が2倍。', effects: [ { type: 'recMult', turns: 1, value: 2 } ] },
    leaderSkill: {
      name: 'ハートフルコンボ',
      desc: '回復ドロップの2コンボ以上で攻撃2.2倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'heal', count: 2, value: 2.2 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '回復ドロップの2コンボ以上で攻撃2.8倍。',
        effects: [ { type: 'atk', condition: 'attrCombos', attr: 'heal', count: 2, value: 2.8 } ]
      },
      '5': {
        desc: '回復ドロップの2コンボ以上で攻撃2.8倍、受けるダメージ15%軽減。',
        effects: [ { type: 'atk', condition: 'attrCombos', attr: 'heal', count: 2, value: 2.8, reduce: 0.2 } ]
      }
    }
  },
  679: {
    id: 679,
    name: 'ヒトツキ',
    rarity: 1,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 260, max: 570 }, atk: { min: 90, max: 200 }, rec: { min: 7, max: 12 } },
    skill: {
      name: 'ダークエンハンス',
      sp: 2,
      desc: '1ターンの間、闇属性の攻撃が1.2倍。',
      effects: [ { type: 'atkBuff', attr: 'dark', value: 1.2, turns: 1 } ]
    },
    leaderSkill: {
      name: 'フォースパワー',
      desc: 'ドロップをちょうど4個消す度に攻撃1.1倍。',
      effects: [ { type: 'atk', condition: 'exact4', value: 1.1, exponential: true } ]
    },
    evolutions: [ { to: 680, materials: [ { item: 'puzzle5', count: 5 } ] } ]
  },
  680: {
    id: 680,
    name: 'ニダンギル',
    rarity: 2,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 210, max: 2100 }, atk: { min: 160, max: 1600 }, rec: { min: 6, max: 60 } },
    skill: {
      name: 'ダークエンハンス・中',
      sp: 4,
      desc: '1ターンの間、闇属性の攻撃が1.5倍。',
      effects: [ { type: 'atkBuff', attr: 'dark', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'つるぎのまい',
      desc: 'ドロップをちょうど4個消す度に攻撃1.1倍。',
      effects: [ { type: 'atk', condition: 'exact4', value: 1.1, exponential: true } ]
    },
    evolutions: [ { to: 681, materials: [ { item: 'puzzle53', count: 1 }, { item: 'spuzzle_52', count: 2 } ] } ]
  },
  681: {
    id: 681,
    name: 'ギルガルド',
    rarity: 4,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 680, max: 4570 }, atk: { min: 200, max: 1500 }, rec: { min: 32, max: 90 } },
    skill: {
      name: 'キングシールド',
      sp: 7,
      desc: '1ターンの間、ダメージを75%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.75 } ]
    },
    leaderSkill: {
      name: 'ハイシールド',
      desc: 'HP満タン時、受けるダメージ50%軽減。',
      effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.5 } ]
    },
    soulUpgrades: {
      '2': { desc: 'HP満タン時、受けるダメージ55%軽減。', effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.55 } ] },
      '5': { desc: 'HP満タン時、受けるダメージ60%軽減。', effects: [ { type: 'atk', condition: 'hpFull', value: 1, reduce: 0.6 } ] }
    }
  },
  682: {
    id: 682,
    name: 'シュシュプ',
    rarity: 1,
    attr: 'fire',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 220, max: 480 }, atk: { min: 90, max: 200 }, rec: { min: 15, max: 27 } },
    skill: {
      name: 'ダブルドロップチェンジ・火',
      sp: 5,
      desc: '水と木ドロップを火ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'fire' }, { type: 'orbConvert', from: 'wood', to: 'fire' } ]
    },
    leaderSkill: { name: '火のルーン・中', desc: '火属性の回復力1.7倍。', effects: [ { type: 'rec', attr: 'fire', value: 1.7 } ] },
    evolutions: [ { to: 683, materials: [ { item: 'spuzzle_12', count: 4 } ] } ]
  },
  683: {
    id: 683,
    name: 'フレフワン',
    rarity: 3,
    attr: 'fire',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 15500,
    stats: { hp: { min: 500, max: 3400 }, atk: { min: 200, max: 1500 }, rec: { min: 50, max: 200 } },
    skill: {
      name: 'ダブルドロップチェンジ・火',
      sp: 5,
      desc: '水と木ドロップを火ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'fire' }, { type: 'orbConvert', from: 'wood', to: 'fire' } ]
    },
    leaderSkill: { name: '火のルーン・大', desc: '火属性の回復力2.2倍。', effects: [ { type: 'rec', attr: 'fire', value: 2.2 } ] },
    soulUpgrades: {
      '2': {
        desc: '火属性の回復力2.2倍。\n木属性から受けるダメージを10%軽減。',
        effects: [ { type: 'rec', attr: 'fire', value: 2.2 }, { type: 'dmgReduction', attr: 'wood', value: 0.1 } ]
      },
      '5': {
        desc: '火属性の回復力2.5倍。\n木属性から受けるダメージを10%軽減。',
        effects: [ { type: 'rec', attr: 'fire', value: 2.5 }, { type: 'dmgReduction', attr: 'wood', value: 0.1 } ]
      }
    }
  },
  684: {
    id: 684,
    name: 'ペロッパフ',
    rarity: 1,
    attr: 'fire',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 180, max: 400 }, atk: { min: 65, max: 150 }, rec: { min: 31, max: 57 } },
    skill: {
      name: 'どかもりスイーツ',
      sp: 5,
      desc: '3ターンの間、自分の攻撃力が2倍。\n回復ドロップをランダムで10つ生成。',
      effects: [ { type: 'selfAtkBuff', value: 2, turns: 3 }, { type: 'orbChangeRandom', attr: 'heal', count: 10 } ]
    },
    leaderSkill: {
      name: 'かいふくのソウル・大',
      desc: 'かいふくタイプの攻撃1.8倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 1.8 } ]
    },
    evolutions: [ { to: 685, materials: [ { item: 'puzzle1', count: 4 }, { item: 'spuzzle_12', count: 1 } ] } ]
  },
  685: {
    id: 685,
    name: 'ペロリーム',
    rarity: 3,
    attr: 'fire',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 440, max: 3200 }, atk: { min: 170, max: 1270 }, rec: { min: 147, max: 450 } },
    skill: {
      name: 'どかもりスイーツ',
      sp: 5,
      desc: '3ターンの間、自分の攻撃力が2倍。\n回復ドロップをランダムで10つ生成。',
      effects: [ { type: 'selfAtkBuff', value: 2, turns: 3 }, { type: 'orbChangeRandom', attr: 'heal', count: 10 } ]
    },
    leaderSkill: {
      name: 'かいふくのソウル・特大',
      desc: 'かいふくタイプの攻撃2.2倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 2.2 } ]
    }
  },
  686: {
    id: 686,
    name: 'マーイーカ',
    rarity: 1,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 5000,
    stats: { hp: { min: 190, max: 2430 }, atk: { min: 100, max: 1000 }, rec: { min: 0, max: 20 } },
    skill: {
      name: 'さいみんはどう',
      sp: 1,
      desc: '5ターンの間、両隣の属性が闇属性に変化。',
      effects: [ { type: 'attrChange', target: 'adjacent', attr: 'dark', turns: 5 } ]
    },
    leaderSkill: { name: '暗夜のソウル', desc: '闇属性の攻撃1.8倍。', effects: [ { type: 'atk', attr: 'dark', value: 1.8 } ] },
    evolutions: [ { to: 687, materials: [ { item: 'puzzle53', count: 1 }, { item: 'puzzle52', count: 2 } ] } ]
  },
  687: {
    id: 687,
    name: 'カラマネロ',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 3350 }, atk: { min: 230, max: 1820 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'さいみんこうせん',
      sp: 2,
      desc: '20ターンの間、右隣の属性が闇属性に変化。',
      effects: [ { type: 'attrChange', target: 'right', attr: 'dark', turns: 20 } ]
    },
    leaderSkill: { name: '常闇のソウル', desc: '闇属性の攻撃2.2倍。', effects: [ { type: 'atk', attr: 'dark', value: 2.2 } ] }
  },
  688: {
    id: 688,
    name: 'カメテテ',
    rarity: 1,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 170, max: 370 }, atk: { min: 110, max: 250 }, rec: { min: 5, max: 9 } },
    skill: {
      name: 'きりさきクロー',
      sp: 4,
      desc: '敵単体に20,000の固定ダメージ。',
      effects: [ { type: 'damageAll', target: 'single', value: 20000 } ]
    },
    leaderSkill: {
      name: 'ウォーターコンボ・大',
      desc: '水ドロップの2コンボ以上で攻撃2倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'water', count: 2, value: 2 } ]
    },
    evolutions: [ { to: 689, materials: [ { item: 'puzzle23', count: 3 }, { item: 'puzzle4', count: 12 } ] } ]
  },
  689: {
    id: 689,
    name: 'ガメノデス',
    rarity: 3,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 430, max: 2870 }, atk: { min: 300, max: 2020 }, rec: { min: 25, max: 71 } },
    skill: {
      name: '山麓崩壊',
      sp: 3,
      desc: '敵単体に100,000の固定ダメージ。',
      condition: { type: 'orbBoost', attr: 'water' },
      effects: [ { type: 'damageAll', target: 'single', value: 100000 } ]
    },
    leaderSkill: {
      name: 'ロッククロー',
      desc: '水ドロップ/光ドロップの2コンボ以上で攻撃2倍、受けるダメージ5%軽減。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'water', count: 2, value: 2, reduce: 0.05 },
        { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 2, reduce: 0.05 }
      ]
    }
  },
  690: {
    id: 690,
    name: 'クズモー',
    rarity: 1,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 200, max: 440 }, atk: { min: 90, max: 200 }, rec: { min: 15, max: 27 } },
    skill: {
      name: 'どくどく+',
      sp: 2,
      desc: '毒ドロップをランダムで4つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'poison', count: 4, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: {
      name: 'ポイズンチェイサー',
      desc: '毒をちょうど4個消すと攻撃2.1倍。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'poison', count: 4, value: 2.1 } ]
    },
    evolutions: [ { to: 691, materials: [ { item: 'spuzzle_52', count: 10 }, { item: 'puzzle2', count: 10 } ] } ]
  },
  691: {
    id: 691,
    name: 'ドラミドロ',
    rarity: 3,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 20500,
    stats: { hp: { min: 510, max: 3350 }, atk: { min: 230, max: 1520 }, rec: { min: 71, max: 200 } },
    skill: {
      name: 'どくのりょういき',
      sp: 3,
      desc: '20ターンの間、毒ドロップが落ちてくるようになる。\nHPを最大HPの25%回復。',
      effects: [ { type: 'orbSpawnBoost', attr: 'poison', rate: 0.15, turns: 20 }, { type: 'heal', value: 0.25 } ]
    },
    leaderSkill: {
      name: 'ポイズングロリアス',
      desc: '毒ダメージを無効化。\n毒属性のL字消しをすると攻撃2.5倍、受けるダメージ10%軽減。',
      effects: [
        { type: 'poisonImmune', value: true },
        { type: 'atk', condition: 'lShapes', shapeAttr: 'poison', value: 2.8, reduce: 0.1 },
        { type: 'rarity', condition: 'totalAbove', threshold: 19, value: 0.001 }
      ]
    }
  },
  692: {
    id: 692,
    name: 'ウデッポウ',
    rarity: 1,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 170, max: 380 }, atk: { min: 120, max: 480 }, rec: { min: 15, max: 50 } },
    skill: {
      name: 'ドロップチェンジ・水',
      sp: 3,
      desc: '火ドロップを水ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'fire', to: 'water' } ]
    },
    leaderSkill: {
      name: 'ウォーターコンボ',
      desc: '水ドロップの2コンボ以上で攻撃1.7倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'water', count: 2, value: 1.7 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '水ドロップの2コンボ以上で攻撃2.2倍。',
        effects: [ { type: 'atk', condition: 'attrCombos', attr: 'water', count: 2, value: 2.2 } ]
      },
      '5': {
        desc: '水ドロップの2コンボ以上で攻撃2.8倍。',
        effects: [ { type: 'atk', condition: 'attrCombos', attr: 'water', count: 2, value: 2.8 } ]
      }
    },
    evolutions: [ { to: 693, materials: [ { item: 'puzzle22', count: 1 }, { item: 'spuzzle_52', count: 3 } ] } ]
  },
  693: {
    id: 693,
    name: 'ブロスター',
    rarity: 3,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 1500,
    stats: { hp: { min: 760, max: 2780 }, atk: { min: 410, max: 2100 }, rec: { min: 30, max: 120 } },
    skill: {
      name: 'マリンコール',
      sp: 3,
      desc: '3ターンの間、水ドロップが少し落ちやすくなる。',
      condition: { type: 'orbCount', attr: 'water', value: 20 },
      effects: [ { type: 'orbSpawnBoost', attr: 'water', rate: 0.05, turns: 3 } ]
    },
    leaderSkill: {
      name: 'ウォーターコンボ・大',
      desc: '水ドロップの2コンボ以上で攻撃2倍。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'water', count: 2, value: 2 } ]
    }
  },
  694: {
    id: 694,
    name: 'エリキテル',
    rarity: 1,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 150, max: 340 }, atk: { min: 120, max: 260 }, rec: { min: 5, max: 9 } },
    skill: {
      name: 'でんきショック',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を光ドロップに変化。',
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'light' } ]
    },
    leaderSkill: {
      name: 'シックスセンス・小',
      desc: '6コンボ以上で攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 6, value: 1.5 } ]
    },
    evolutions: [ { to: 695, materials: [ { item: 'spuzzle_42', count: 3 } ] } ]
  },
  695: {
    id: 695,
    name: 'エレザード',
    rarity: 3,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 400, max: 2600 }, atk: { min: 310, max: 2000 }, rec: { min: 25, max: 200 } },
    skill: { name: 'ハイハートエンハンス', sp: 4, desc: '1ターンの間、回復力が2倍。', effects: [ { type: 'recMult', turns: 1, value: 2 } ] },
    leaderSkill: {
      name: 'セブンルーン',
      desc: '【落ちコンなし】7コンボ以上で攻撃2倍、受けるダメージ5%軽減。',
      effects: [
        { type: 'atk', condition: 'combo', count: 7, value: 2, reduce: 0.05 },
        { type: 'noDrop', value: true },
        { type: 'moveTimeAdd', value: 1 }
      ]
    }
  },
  696: {
    id: 696,
    name: 'チゴラス',
    rarity: 1,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 5000,
    stats: { hp: { min: 170, max: 390 }, atk: { min: 130, max: 280 }, rec: { min: 5, max: 10 } },
    skill: {
      name: 'ティラノハート',
      sp: 4,
      desc: 'HPを最大HPの75%回復。',
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [ { type: 'heal', value: 0.75 } ]
    },
    leaderSkill: {
      name: '起源の力',
      desc: '7コンボ以上で攻撃2.5倍、受けるダメージ20%軽減。\n全属性の回復力が0になる。',
      effects: [ { type: 'atk', condition: 'combo', count: 7, value: 2.5, reduce: 0.2 }, { type: 'rec', value: 0.1 } ]
    },
    evolutions: [ { to: 697, materials: [ { item: 'puzzle12', count: 3 } ] } ]
  },
  697: {
    id: 697,
    name: 'ガチゴラス',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 3000 }, atk: { min: 400, max: 2400 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ティラノハート',
      sp: 3,
      desc: 'HPを最大HPの75%回復。',
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [ { type: 'heal', value: 0.7 } ]
    },
    leaderSkill: {
      name: '起源の力',
      desc: '7コンボ以上で攻撃2.5倍、受けるダメージ20%軽減。\n全属性の回復力が0になる。',
      effects: [ { type: 'atk', condition: 'combo', count: 7, value: 2.4, reduce: 0.2 }, { type: 'rec', value: 0.1 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '7コンボ以上で攻撃2.6倍、受けるダメージ20%軽減。\n全属性の回復力が0になる。',
        effects: [ { type: 'atk', condition: 'combo', count: 7, value: 2.6, reduce: 0.2 }, { type: 'rec', value: 0.1 } ]
      },
      '5': {
        desc: '7コンボ以上で攻撃2.5倍、受けるダメージ20%軽減。\n全属性の回復力が下がる。',
        effects: [ { type: 'atk', condition: 'combo', count: 7, value: 2.4, reduce: 0.2 }, { type: 'rec', value: 0.5 } ]
      }
    }
  },
  698: {
    id: 698,
    name: 'アマルス',
    rarity: 1,
    attr: 'water',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 5000,
    stats: { hp: { min: 270, max: 600 }, atk: { min: 90, max: 200 }, rec: { min: 7, max: 12 } },
    skill: {
      name: 'オーロラヒール',
      sp: 3,
      desc: '光ドロップを水ドロップに変化。10ターンの間、右隣の攻撃力が2倍。\nバインドを10ターン回復。',
      condition: { type: 'orbBoost', attr: 'water' },
      effects: [
        { type: 'orbConvert', from: 'light', to: 'water' },
        { type: 'selfAtkBuff', value: 2, turns: 10, target: 'right' },
        { type: 'bindRecover', turns: 10 }
      ]
    },
    leaderSkill: { name: '水流のソウル', desc: '水属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'water', value: 1.5 } ] },
    evolutions: [ { to: 699, materials: [ { item: 'puzzle23', count: 1 } ] } ]
  },
  699: {
    id: 699,
    name: 'アマルルガ',
    rarity: 3,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 680, max: 4570 }, atk: { min: 220, max: 1500 }, rec: { min: 32, max: 90 } },
    skill: {
      name: 'オーロラヒール',
      sp: 3,
      desc: '光ドロップを水ドロップに変化。10ターンの間、右隣の攻撃力が2倍。\nバインドを10ターン回復。',
      condition: { type: 'orbBoost', attr: 'water' },
      effects: [
        { type: 'orbConvert', from: 'light', to: 'water' },
        { type: 'selfAtkBuff', value: 2, turns: 10, target: 'right' },
        { type: 'bindRecover', turns: 10 }
      ]
    },
    leaderSkill: {
      name: '水のアミュレット',
      desc: '水属性の全パラメータが1.2倍。',
      effects: [
        { type: 'hp', attr: 'water', value: 1.39 },
        { type: 'atk', attr: 'water', value: 1.39 },
        { type: 'rec', attr: 'water', value: 1.39 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '水属性の全パラメータが1.3倍。',
        effects: [
          { type: 'hp', attr: 'water', value: 1.45 },
          { type: 'atk', attr: 'water', value: 1.45 },
          { type: 'rec', attr: 'water', value: 1.39 }
        ]
      },
      '5': {
        desc: '水属性の全パラメータが1.5倍。',
        effects: [
          { type: 'hp', attr: 'water', value: 1.6 },
          { type: 'atk', attr: 'water', value: 1.6 },
          { type: 'rec', attr: 'water', value: 1.6 }
        ]
      }
    },
    bindImmune: true
  },
  700: {
    id: 700,
    name: 'ニンフィア',
    rarity: 4,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 3000 }, atk: { min: 150, max: 1500 }, rec: { min: 200, max: 500 } },
    skill: { name: 'ハートエンハンス・改', sp: 5, desc: '2ターンの間、回復力が1.5倍。', effects: [ { type: 'recMult', turns: 2, value: 1.5 } ] },
    leaderSkill: {
      name: 'アルレアパワー18',
      desc: 'チームの総レア度が18以下の場合、攻撃力と回復力が1.8倍。',
      effects: [ { type: 'rarity', condition: 'totalBelow', threshold: 18, value: 1.8, atk: true, rec: true } ]
    }
  },
  701: {
    id: 701,
    name: 'ルチャブル',
    rarity: 3,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 410, max: 2650 }, atk: { min: 300, max: 2000 }, rec: { min: 25, max: 50 } },
    skill: {
      name: 'からてチョップ',
      sp: 3,
      desc: '最左の縦1列を火ドロップに変化。',
      effects: [ { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'fire' } ]
    },
    leaderSkill: {
      name: 'こうげきのソウル',
      desc: 'こうげきタイプの攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'こうげき', value: 1.5 } ]
    }
  },
  702: {
    id: 702,
    name: 'デデンネ',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 460, max: 2800 }, atk: { min: 220, max: 1400 }, rec: { min: 67, max: 200 } },
    skill: {
      name: 'デデンドロップ',
      sp: 2,
      desc: '闇ドロップを回復ドロップに変化。\n最下段の横1列を光ドロップに変化。',
      condition: { type: 'orbBoost', attr: 'light' },
      effects: [
        { type: 'orbConvert', from: 'dark', to: 'heal' },
        { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'light' }
      ]
    },
    leaderSkill: {
      name: 'バランスのソウル',
      desc: 'バランスタイプの攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'バランス', value: 1.5 } ]
    }
  },
  703: {
    id: 703,
    name: 'メレシー',
    rarity: 3,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 700, max: 3200 }, atk: { min: 40, max: 1270 }, rec: { min: 100, max: 450 } },
    skill: {
      name: 'バリアー',
      sp: 6,
      desc: '3ターンの間、ダメージを25%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 3, value: 0.25 } ]
    },
    leaderSkill: {
      name: 'ハイダークフォース',
      desc: '闇をちょうど4個消すと攻撃1.8倍、受けるダメージ3%軽減。',
      effects: [ { type: 'atk', condition: 'exactCount', attr: 'dark', count: 4, value: 1.8, reduce: 0.03 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '闇をちょうど4個消すと攻撃1.8倍、受けるダメージ8%軽減。',
        effects: [ { type: 'atk', condition: 'exactCount', attr: 'dark', count: 4, value: 1.8, reduce: 0.08 } ]
      },
      '5': {
        desc: '闇をちょうど4個消すと攻撃2倍、受けるダメージ10%軽減。',
        effects: [ { type: 'atk', condition: 'exactCount', attr: 'dark', count: 4, value: 2, reduce: 0.1 } ]
      }
    }
  },
  704: {
    id: 704,
    name: 'ヌメラ',
    rarity: 1,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 250, max: 550 }, atk: { min: 85, max: 180 }, rec: { min: 6, max: 12 } },
    skill: {
      name: 'りゅうのいかり',
      sp: 6,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横2列を水と闇ドロップに変化。',
      effects: [
        { type: 'damageAll', value: 1000 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'dark' }
      ]
    },
    leaderSkill: {
      name: 'シックスセンス・小',
      desc: '6コンボ以上で攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 6, value: 1.5 } ]
    },
    evolutions: [ { to: 705, materials: [ { item: 'puzzle5', count: 2 }, { item: 'puzzle2', count: 1 } ] } ]
  },
  705: {
    id: 705,
    name: 'ヌメイル',
    rarity: 2,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 50,
    baseExp: 300,
    stats: { hp: { min: 470, max: 1670 }, atk: { min: 160, max: 560 }, rec: { min: 16, max: 36 } },
    skill: {
      name: 'りゅうのいかり',
      sp: 6,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横2列を水と闇ドロップに変化。',
      effects: [
        { type: 'damageAll', value: 1000 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'dark' }
      ]
    },
    leaderSkill: {
      name: 'シックスセンス',
      desc: '6コンボ以上で攻撃1.8倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 6, value: 1.8 } ]
    },
    evolutions: [ { to: 706, materials: [ { item: 'puzzle54', count: 2 } ] } ]
  },
  706: {
    id: 706,
    name: 'ヌメルゴン',
    rarity: 4,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 690, max: 4570 }, atk: { min: 230, max: 1500 }, rec: { min: 34, max: 90 } },
    skill: {
      name: 'バスターテール',
      sp: 6,
      desc: '1ターンの間、たいりょくタイプの攻撃が1.5倍。\n最上段の横2列を水と闇ドロップに変化。',
      effects: [
        { type: 'atkBuff', monType: 'たいりょく', value: 1.5, turns: 1 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'dark' }
      ]
    },
    leaderSkill: {
      name: 'ぬめぬめコンボ',
      desc: '【操作時間1秒延長】\n6コンボ以上で攻撃1.8倍、受けるダメージ10%軽減。',
      effects: [ { type: 'atk', condition: 'combo', count: 6, value: 1.8, reduce: 0.1 }, { type: 'moveTimeAdd', value: 1 } ]
    }
  },
  707: {
    id: 707,
    name: 'クレッフィ',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 480, max: 3200 }, atk: { min: 220, max: 1400 }, rec: { min: 75, max: 250 } },
    skill: { name: 'オープンロック', sp: 2, desc: '全ドロップのロックを解除。', effects: [ { type: 'orbUnlock', target: 'all' } ] },
    leaderSkill: {
      name: 'バランスのルーン・中',
      desc: 'バランスタイプの回復力1.7倍。',
      effects: [ { type: 'rec', condition: 'type', attr: 'バランス', value: 1.7 } ]
    },
    soulUpgrades: {
      '2': { desc: 'バランスタイプの回復力2倍。', effects: [ { type: 'rec', condition: 'type', attr: 'バランス', value: 2 } ] },
      '5': {
        desc: 'バランスタイプの回復力2倍。\n光属性の攻撃1.2倍。',
        effects: [ { type: 'rec', condition: 'type', attr: 'バランス', value: 2 }, { type: 'atk', attr: 'light', value: 1.2 } ]
      }
    }
  },
  708: {
    id: 708,
    name: 'ボクレー',
    rarity: 1,
    attr: 'dark',
    type: 'こうげき',
    baseExp: 200,
    stats: { hp: { min: 290, max: 406 }, atk: { min: 96, max: 263 }, rec: { min: 5, max: 15 } },
    skill: {
      name: 'ドロップチェンジ・邪火',
      sp: 2,
      desc: '火ドロップをお邪魔ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'fire', to: 'ojama' } ]
    },
    leaderSkill: {
      name: 'トリートオア',
      desc: '闇属性のHP1.1倍。\nお邪魔と光ドロップを同時に6個以上つなげて消すと攻撃2倍。',
      effects: [
        { type: 'atk', condition: 'orbConnect', attr: 'ojama', count: 6, value: 2, attr2: 'light' },
        { type: 'hp', attr: 'dark', value: 1.1 }
      ]
    },
    evolutions: [ { to: 709, materials: [ { item: 'puzzle52', count: 2 }, { item: 'puzzle32', count: 2 } ] } ]
  },
  709: {
    id: 709,
    name: 'オーロット',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 1500,
    stats: { hp: { min: 450, max: 2900 }, atk: { min: 300, max: 2000 }, rec: { min: 5, max: 45 } },
    skill: {
      name: 'ドロップチェンジ・邪火',
      sp: 2,
      desc: '火ドロップをお邪魔ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'fire', to: 'ojama' } ]
    },
    leaderSkill: {
      name: 'トリックオアトリート',
      desc: '闇属性のHP1.2倍。\nお邪魔と光のドロップを同時に6個以上つなげて消すと攻撃2倍。\n',
      effects: [
        { type: 'atk', condition: 'orbConnect', attr: 'ojama', count: 6, value: 2, attr2: 'light' },
        { type: 'hp', attr: 'dark', value: 1.2 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: 'お邪魔と光ドロップを同時に6個以上つなげて消すと攻撃2倍。\n闇属性のHP1.4倍。',
        effects: [
          { type: 'atk', condition: 'orbConnect', attr: 'ojama', count: 6, value: 2, attr2: 'light' },
          { type: 'hp', attr: 'dark', value: 1.4 }
        ]
      },
      '5': {
        desc: 'お邪魔と光ドロップを同時に6個以上つなげて消すと攻撃2倍。\n闇属性のHP1.5倍。',
        effects: [
          { type: 'atk', condition: 'orbConnect', attr: 'ojama', count: 6, value: 2, attr2: 'light' },
          { type: 'hp', attr: 'dark', value: 1.5 }
        ]
      }
    }
  },
  710: {
    id: 710,
    name: 'バケッチャ',
    rarity: 1,
    attr: 'dark',
    type: 'バランス',
    baseExp: 200,
    stats: { hp: { min: 306, max: 2066 }, atk: { min: 156, max: 253 }, rec: { min: 25, max: 250 } },
    skill: {
      name: 'ミニドロップ・邪光',
      sp: 1,
      desc: '光とお邪魔ドロップをランダムで2つずつ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'light', count: 2 }, { type: 'orbChangeRandom', attr: 'ojama', count: 2 } ]
    },
    leaderSkill: {
      name: 'トリックオア',
      desc: '【落ちコンなし】お邪魔を6個以上つなげて消すと攻撃1.8倍、1コンボ加算。',
      effects: [
        { type: 'noDrop', value: true },
        { type: 'atk', condition: 'orbConnect', attr: 'ojama', count: 6, value: 1.8, comboAdd: 1 }
      ]
    },
    evolutions: [ { to: 711, materials: [ { item: 'spuzzle_5', count: 3 }, { item: 'puzzle32', count: 2 } ] } ]
  },
  711: {
    id: 711,
    name: 'パンプジン',
    rarity: 3,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 3000,
    stats: { hp: { min: 560, max: 3900 }, atk: { min: 210, max: 1480 }, rec: { min: 151, max: 230 } },
    skill: {
      name: 'スリードロップ・邪光改',
      sp: 4,
      desc: '光とお邪魔ドロップをランダムで6つずつ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'light', count: 6 }, { type: 'orbChangeRandom', attr: 'ojama', count: 6 } ]
    },
    leaderSkill: {
      name: 'ハロウィーン',
      desc: '闇属性の回復力1.3倍。\nお邪魔と光ドロップを同時に5個以上つなげて消すと攻撃2倍。\n',
      effects: [
        { type: 'atk', condition: 'orbConnect', attr: 'ojama', count: 5, value: 2, attr2: 'light' },
        { type: 'rec', attr: 'dark', value: 1.3 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: 'お邪魔と光ドロップを同時に5個以上つなげて消すと攻撃2倍。\n闇属性の回復力1.5倍。',
        effects: [
          { type: 'atk', condition: 'orbConnect', attr: 'ojama', count: 5, value: 2, attr2: 'light' },
          { type: 'rec', attr: 'dark', value: 1.5 }
        ]
      },
      '5': {
        desc: 'お邪魔と光ドロップを同時に5個以上つなげて消すと攻撃2.5倍。\n闇属性の回復力1.5倍。',
        effects: [
          { type: 'atk', condition: 'orbConnect', attr: 'ojama', count: 5, value: 2.5, attr2: 'light' },
          { type: 'rec', attr: 'dark', value: 1.5 }
        ]
      }
    }
  },
  712: {
    id: 712,
    name: 'カチコール',
    rarity: 1,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 100,
    stats: { hp: { min: 260, max: 570 }, atk: { min: 85, max: 190 }, rec: { min: 6, max: 12 } },
    skill: {
      name: 'かたくなる',
      sp: 3,
      desc: '1ターンの間、ダメージを25%軽減。',
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 0.25 } ]
    },
    leaderSkill: { name: '水のオーラ・中', desc: '水属性のHP1.5倍。', effects: [ { type: 'hp', attr: 'water', value: 1.5 } ] },
    evolutions: [ { to: 713, materials: [ { item: 'puzzle22', count: 3 } ] } ]
  },
  713: {
    id: 713,
    name: 'クレベース',
    rarity: 3,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 690, max: 5600 }, atk: { min: 140, max: 1500 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ひょうざんくずし',
      sp: 6,
      desc: '最下段横2列を水ドロップに変化。\n1ターンの間、ダメージを25%軽減。',
      condition: { type: 'hpBelow', value: 75 },
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 3, count: 2, attr: 'water' },
        { type: 'dmgReductionBuff', turns: 1, value: 0.25 }
      ]
    },
    leaderSkill: { name: '水のオーラ・大', desc: '水属性のHP1.7倍。', effects: [ { type: 'hp', attr: 'water', value: 1.7 } ] }
  },
  714: {
    id: 714,
    name: 'オンバット',
    rarity: 2,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 500,
    stats: { hp: { min: 180, max: 390 }, atk: { min: 85, max: 190 }, rec: { min: 13, max: 24 } },
    skill: {
      name: 'リフレッシュ・ファイブ',
      sp: 3,
      desc: '5属性ドロップをランダムで2つずつ生成。',
      effects: [
        { type: 'orbChangeRandom', attr: 'fire', count: 2 },
        { type: 'orbChangeRandom', attr: 'water', count: 2 },
        { type: 'orbChangeRandom', attr: 'wood', count: 2 },
        { type: 'orbChangeRandom', attr: 'light', count: 2 },
        { type: 'orbChangeRandom', attr: 'dark', count: 2 }
      ]
    },
    leaderSkill: {
      name: 'そらのひとみ',
      desc: '4色以上同時に消すと攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'colorCount', value: 1.3, count: 4 } ]
    },
    evolutions: [ { to: 715, materials: [ { item: 'puzzle5', count: 5 } ] } ]
  },
  715: {
    id: 715,
    name: 'オンバーン',
    rarity: 4,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 15500,
    stats: { hp: { min: 500, max: 3350 }, atk: { min: 240, max: 1450 }, rec: { min: 100, max: 400 } },
    skill: {
      name: 'ラジエントハント',
      sp: 3,
      desc: '敵全体に攻撃力×10倍の闇属性攻撃。ロックを解除し、ドロップを5属性＋回復ドロップに変化。\n敵全体の行動を1ターン遅らせる。',
      condition: { type: 'orbBoost', attr: 'heal' },
      effects: [
        { type: 'damagePartyAtkMult', target: 'all', value: 10, attr: 'dark' },
        { type: 'orbUnlock', target: 'all' },
        { type: 'orbChange5ColorHeal' },
        { type: 'enemyDelay', target: 'all', turns: 1 }
      ]
    },
    leaderSkill: {
      name: 'ホルスのひとみ',
      desc: '【チームの総レア度が28以上の場合発動】\n5色＋回復を同時に消すと攻撃1.8倍、受けるダメージ30%軽減。\nSP上限が7上がる。(最大SP17)',
      effects: [
        { type: 'rarity', condition: 'totalAbove', threshold: 28, atk: true, value: 4, monType: 'かいふく' },
        { type: 'atk', condition: 'colorCountHeal', count: 6, value: 1.8, reduce: 0.35 },
        { type: 'allStat', condition: 'type', attr: 'バランス', value: 0.001 },
        { type: 'allStat', condition: 'type', attr: 'こうげき', value: 0.001 },
        { type: 'allStat', condition: 'type', attr: 'たいりょく', value: 0.001 },
        { type: 'allStat', condition: 'type', attr: '神秘', value: 0.001 },
        { type: 'rarity', condition: 'totalBelow', threshold: 27, value: 0.001 },
        { type: 'eggDropUp', value: 20 },
        { type: 'spCharge', size: 'medium' },
        { type: 'spCapUp', value: 7 },
        { type: 'expMult', value: 2 },
        { type: 'moveTimeAdd', value: 1.5 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '【チームの総レア度が28以上の場合発動】\n5色＋回復を同時に消すと攻撃1.9倍、受けるダメージ30%軽減。\nSP上限が7上がる。(最大SP17)',
        effects: [
          { type: 'rarity', condition: 'totalAbove', threshold: 28, atk: true, value: 4, monType: 'かいふく' },
          { type: 'atk', condition: 'colorCountHeal', count: 6, value: 1.9, reduce: 0.35 },
          { type: 'allStat', condition: 'type', attr: 'バランス', value: 0.001 },
          { type: 'allStat', condition: 'type', attr: 'こうげき', value: 0.001 },
          { type: 'allStat', condition: 'type', attr: 'たいりょく', value: 0.001 },
          { type: 'allStat', condition: 'type', attr: '神秘', value: 0.001 },
          { type: 'rarity', condition: 'totalBelow', threshold: 27, value: 0.001 },
          { type: 'eggDropUp', value: 20 },
          { type: 'spCharge', size: 'medium' },
          { type: 'spCapUp', value: 7 },
          { type: 'expMult', value: 2 },
          { type: 'moveTimeAdd', value: 1.5 }
        ]
      },
      '5': {
        desc: '【チームの総レア度が28以上の場合発動】\n5色＋回復を同時に消すと攻撃1.9倍、受けるダメージ40%軽減。\nSP上限が7上がる。(最大SP17)',
        effects: [
          { type: 'rarity', condition: 'totalAbove', threshold: 28, atk: true, value: 4, monType: 'かいふく' },
          { type: 'atk', condition: 'colorCountHeal', count: 6, value: 1.9, reduce: 0.4 },
          { type: 'allStat', condition: 'type', attr: 'バランス', value: 0.001 },
          { type: 'allStat', condition: 'type', attr: 'こうげき', value: 0.001 },
          { type: 'allStat', condition: 'type', attr: 'たいりょく', value: 0.001 },
          { type: 'allStat', condition: 'type', attr: '神秘', value: 0.001 },
          { type: 'rarity', condition: 'totalBelow', threshold: 27, value: 0.001 },
          { type: 'eggDropUp', value: 20 },
          { type: 'spCharge', size: 'medium' },
          { type: 'spCapUp', value: 7 },
          { type: 'expMult', value: 2 },
          { type: 'moveTimeAdd', value: 1.5 }
        ]
      }
    },
    bindImmune: true
  },
  716: {
    id: 716,
    name: 'ゼルネアス',
    rarity: 5,
    attr: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 300, max: 3200 }, atk: { min: 100, max: 1130 }, rec: { min: 400, max: 777 } },
    skill: {
      name: 'ジオコントロール',
      sp: 5,
      desc: 'HPとバインドを全回復する。',
      effects: [ { type: 'heal', value: 1 }, { type: 'bindRecover', turns: 99 } ]
    },
    leaderSkill: { name: '生命', desc: 'ドロップを消すと最大HPの35%回復。', effects: [ { type: 'hpRecovery', value: 0.35 } ] }
  },
  717: {
    id: 717,
    name: 'イベルタル',
    rarity: 5,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 717, max: 3200 }, atk: { min: 717, max: 3200 }, rec: { min: -717, max: -717 } },
    skill: {
      name: 'デスウイング',
      sp: 4,
      desc: 'HPが1になる。\nロックを解除し、ドロップを闇ドロップに変化。',
      condition: { type: 'hpBelow', value: 5 },
      effects: [
        { type: 'selfDamage', mode: 'toOne', value: 0.5 },
        { type: 'orbUnlock', target: 'all' },
        { type: 'orbChangeMulti', orb_dark: true }
      ]
    },
    leaderSkill: {
      name: '破壊',
      desc: 'HP1で攻撃2.8倍。',
      effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.01, value: 2.8 } ]
    },
    soulUpgrades: {
      '2': { desc: 'HP1で攻撃3倍。', effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.01, value: 3 } ] },
      '5': { desc: 'HP1%以下で攻撃4倍。', effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.01, value: 4 } ] }
    }
  },
  718: {
    id: 718,
    name: 'ジガルデ',
    rarity: 5,
    attr: 'wood',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 3500,
    stats: { hp: { min: 680, max: 4570 }, atk: { min: 220, max: 1500 }, rec: { min: 33, max: 90 } },
    skill: {
      name: 'グランドフォース',
      sp: 6,
      desc: '木と光のロックを解除し、最上段の横1列を木ドロップに変化。\n最下段の横1列を光ドロップに変化。',
      effects: [
        { type: 'orbUnlock', target: 'all', orb_wood: true, orb_light: true },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' },
        { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'light' }
      ]
    },
    leaderSkill: {
      name: 'コアパニッシャー',
      desc: '木と光ドロップを同時に6個以上つなげて消すと攻撃2倍。\n受けるダメージ3%軽減、1コンボ加算。',
      effects: [
        {
          type: 'atk',
          condition: 'orbConnect',
          attr: 'wood',
          count: 6,
          value: 2,
          attr2: 'light',
          comboAdd: 1,
          reduce: 0.03
        }
      ]
    }
  },
  719: {
    id: 719,
    name: 'ディアンシー',
    rarity: 5,
    type: 'バランス',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 520, max: 3500 }, atk: { min: 230, max: 1520 }, rec: { min: 74, max: 212 } }
  },
  720: {
    id: 720,
    name: 'フーパ',
    rarity: 5,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 430, max: 2850 }, atk: { min: 330, max: 2180 }, rec: { min: 26, max: 74 } },
    skill: { name: '', sp: 1, desc: '', effects: [] },
    leaderSkill: { name: '', desc: '', effects: [] }
  },
  721: {
    id: 721,
    name: 'ボルケニオン',
    rarity: 5,
    attr: 'water',
    sub: 'fire',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 510, max: 3420 }, atk: { min: 250, max: 1650 }, rec: { min: 74, max: 212 } },
    skill: {
      name: 'スチームバースト',
      sp: 6,
      desc: '火と水のロックを解除し、最上段の横1列を水ドロップに変化。\n最下段の横1列を火ドロップに変化。',
      effects: [
        { type: 'orbUnlock', target: 'all', orb_fire: true, orb_water: true },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: {
      name: 'フレイムウォーター',
      desc: '火と水を同時に6個以上つなげて消すと攻撃2倍。\n受けるダメージ3%軽減、1コンボ加算。',
      effects: [
        {
          type: 'atk',
          condition: 'orbConnect',
          attr: 'fire',
          count: 6,
          value: 2,
          attr2: 'water',
          comboAdd: 1,
          reduce: 0.03
        }
      ]
    }
  },
  722: {
    id: 722,
    name: 'モクロー',
    rarity: 1,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 170, max: 380 }, atk: { min: 130, max: 280 }, rec: { min: 7, max: 12 } },
    skill: {
      name: 'はっぱとばし',
      sp: 3,
      desc: '敵全体に攻撃力の木属性攻撃。\n最上段の横1列を木ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 1, attr: 'wood' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' }
      ]
    },
    leaderSkill: {
      name: 'フォース・カインド',
      desc: '4コンボ以上で攻撃1.2倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 4, value: 1.2 } ]
    },
    evolutions: [ { to: 723, materials: [ { item: 'puzzle2', count: 5 }, { item: 'puzzle3', count: 5 } ] } ]
  },
  723: {
    id: 723,
    name: 'フクスロー',
    rarity: 2,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 1000,
    stats: { hp: { min: 310, max: 1090 }, atk: { min: 220, max: 800 }, rec: { min: 15, max: 34 } },
    skill: {
      name: 'はっぱとばし',
      sp: 3,
      desc: '敵全体に攻撃力の木属性攻撃。\n最上段の横1列を木ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 1, attr: 'wood' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' }
      ]
    },
    leaderSkill: {
      name: 'ファイブステップ',
      desc: '5コンボ以上で攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 5, value: 1.3 } ]
    },
    evolutions: [ { to: 724, materials: [ { item: 'puzzle54', count: 1 }, { item: 'puzzle3', count: 10 } ] } ]
  },
  724: {
    id: 724,
    name: 'ジュナイパー',
    rarity: 4,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 490, max: 2930 }, atk: { min: 340, max: 2150 }, rec: { min: 31, max: 93 } },
    skill: {
      name: 'はっぱとばし',
      sp: 3,
      desc: '敵全体に攻撃力の木属性攻撃。\n最上段の横1列を木ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 1, attr: 'wood' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' }
      ]
    },
    leaderSkill: {
      name: '「星＆世界」のタロット',
      desc: '7コンボ以上で攻撃2.4倍。',
      effects: [ { type: 'atk', condition: 'combo', count: 7, value: 2.4 }, { type: 'rec', value: 0.001 } ]
    }
  },
  725: {
    id: 725,
    name: 'ニャビー',
    rarity: 1,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 170, max: 370 }, atk: { min: 120, max: 270 }, rec: { min: 6, max: 11 } },
    skill: {
      name: 'ひとばし',
      sp: 3,
      desc: '敵全体に攻撃力×1倍の火属性攻撃。\n最上段の横1列を火ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 1, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: { name: '火のソウル', desc: '火属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'fire', value: 1.2 } ] },
    evolutions: [ { to: 726, materials: [ { item: 'puzzle13', count: 2 } ] } ]
  },
  726: {
    id: 726,
    name: 'ニャヒート',
    rarity: 2,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 1000,
    stats: { hp: { min: 300, max: 1080 }, atk: { min: 220, max: 770 }, rec: { min: 14, max: 31 } },
    skill: {
      name: 'ひとばし',
      sp: 3,
      desc: '敵全体に攻撃力×1倍の火属性攻撃。\n最上段の横1列を火ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 1, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: { name: '火炎のソウル', desc: '火属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'fire', value: 1.5 } ] },
    evolutions: [ { to: 727, materials: [ { item: 'puzzle14', count: 2 } ] } ]
  },
  727: {
    id: 727,
    name: 'ガオガエン',
    rarity: 4,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 490, max: 2920 }, atk: { min: 330, max: 2080 }, rec: { min: 28, max: 83 } },
    skill: {
      name: 'ひとばし',
      sp: 3,
      desc: '敵全体に攻撃力×1倍の火属性攻撃。\n最上段の横1列を火ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 1, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: {
      name: '業火のソウル',
      desc: '火属性の攻撃1.8倍。',
      effects: [ { type: 'atk', attr: 'fire', value: 1.8 }, { type: 'atk', condition: 'type', attr: 'こうげき', value: 0.75 } ]
    }
  },
  728: {
    id: 728,
    name: 'アシマリ',
    rarity: 1,
    attr: 'water',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 180, max: 390 }, atk: { min: 80, max: 170 }, rec: { min: 30, max: 54 } },
    skill: {
      name: 'みずとばし',
      sp: 3,
      desc: '敵全体に攻撃力×1倍の水属性攻撃。\n最上段の横1列を水ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' }
      ]
    },
    leaderSkill: { name: '水のルーン', desc: '水属性の回復力1.3倍。', effects: [ { type: 'rec', attr: 'water', value: 1.3 } ] },
    evolutions: [ { to: 729, materials: [ { item: 'puzzle22', count: 4 } ] } ]
  },
  729: {
    id: 729,
    name: 'オシャマリ',
    rarity: 2,
    attr: 'water',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 1000,
    stats: { hp: { min: 320, max: 1140 }, atk: { min: 140, max: 490 }, rec: { min: 69, max: 157 } },
    skill: {
      name: 'みずとばし',
      sp: 3,
      desc: '敵全体に攻撃力×1倍の水属性攻撃。\n最上段の横1列を水ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' }
      ]
    },
    leaderSkill: { name: '水のルーン・中', desc: '水属性の回復力1.7倍。', effects: [ { type: 'rec', attr: 'water', value: 1.7 } ] },
    evolutions: [ { to: 730, materials: [ { item: 'puzzle23', count: 2 } ] } ]
  },
  730: {
    id: 730,
    name: 'アシレーヌ',
    rarity: 4,
    attr: 'water',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 470, max: 3080 }, atk: { min: 200, max: 1320 }, rec: { min: 144, max: 424 } },
    skill: {
      name: 'うたかたのアリア',
      sp: 3,
      desc: '敵全体に攻撃力×15倍の水属性攻撃。\n最上段の横1列を水ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 15, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' }
      ]
    },
    leaderSkill: {
      name: '水のアミュレット',
      desc: '水属性の全パラメータが1.2倍。',
      effects: [
        { type: 'hp', attr: 'water', value: 1.3 },
        { type: 'atk', attr: 'water', value: 1.3 },
        { type: 'rec', attr: 'water', value: 1.3 }
      ]
    }
  },
  731: {
    id: 731,
    name: 'ツツケラ',
    rarity: 1,
    attr: 'none',
    sub: 'light',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 160, max: 360 }, atk: { min: 120, max: 260 }, rec: { min: 6, max: 11 } },
    skill: { name: 'エコーボイス', sp: 2, desc: '1ターンの間、敵全体に攻撃。', effects: [ { type: 'allAttackBuff', turns: 1 } ] },
    leaderSkill: {
      name: 'げんきいっぱい',
      desc: 'HP満タン時、攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 1, value: 1.3 } ]
    },
    evolutions: [ { to: 732, materials: [ { item: 'puzzle4', count: 3 } ] } ]
  },
  732: {
    id: 732,
    name: 'ケララッパ',
    rarity: 2,
    attr: 'none',
    sub: 'light',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 1000,
    stats: { hp: { min: 290, max: 1030 }, atk: { min: 210, max: 760 }, rec: { min: 14, max: 31 } },
    skill: { name: 'エコーボイス', sp: 2, desc: '1ターンの間、敵全体に攻撃。', effects: [ { type: 'allAttackBuff', turns: 1 } ] },
    leaderSkill: {
      name: 'ヘルスパワー',
      desc: 'HP満タン時、攻撃1.7倍。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 1, value: 1.7 } ]
    },
    evolutions: [ { to: 733, materials: [ { item: 'puzzle32', count: 2 }, { item: 'spuzzle_12', count: 2 } ] } ]
  },
  733: {
    id: 733,
    name: 'ドデカバシ',
    rarity: 3,
    attr: 'none',
    sub: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 470, max: 2780 }, atk: { min: 330, max: 2070 }, rec: { min: 28, max: 284 } },
    skill: { name: 'いかく', sp: 4, desc: '敵全体の行動を1ターン遅らせる。', effects: [ { type: 'enemyDelay', target: 'all', turns: 1 } ] },
    leaderSkill: {
      name: 'シールドヘルスパワー',
      desc: 'HP満タン時、攻撃1.7倍、受けるダメージ20%軽減。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 1, value: 1.7, reduce: 0.2 } ]
    }
  },
  734: {
    id: 734,
    name: 'ヤングース',
    rarity: 1,
    attr: 'light',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 200, max: 440 }, atk: { min: 90, max: 200 }, rec: { min: 14, max: 26 } },
    skill: {
      name: 'はりこみ',
      sp: 2,
      desc: '光ドロップをランダムで2つ生成。\n光ドロップをロック。',
      effects: [ { type: 'orbChangeRandom', attr: 'light', count: 2 }, { type: 'orbLock', target: 'attrs', orb_light: true } ]
    },
    leaderSkill: { name: '光のソウル', desc: '光属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'light', value: 1.2 } ] },
    evolutions: [ { to: 735, materials: [ { item: 'puzzle4', count: 3 }, { item: 'spuzzle_42', count: 3 } ] } ]
  },
  735: {
    id: 735,
    name: 'デカグース',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 510, max: 3410 }, atk: { min: 230, max: 1540 }, rec: { min: 70, max: 100 } },
    skill: {
      name: 'はりこみ',
      sp: 2,
      desc: '光ドロップをランダムで2つ生成。\n光ドロップをロック。',
      effects: [ { type: 'orbChangeRandom', attr: 'light', count: 2 }, { type: 'orbLock', target: 'attrs', orb_light: true } ]
    },
    leaderSkill: {
      name: '閃光のソウル',
      desc: '光属性の攻撃1.5倍。',
      effects: [ { type: 'atk', attr: 'light', value: 1.5 }, { type: 'allStat', condition: 'type', attr: 'かいふく', value: 1.5 } ]
    }
  },
  736: {
    id: 736,
    name: 'アゴジムシ',
    rarity: 1,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 190, max: 410 }, atk: { min: 90, max: 200 }, rec: { min: 15, max: 28 } },
    skill: {
      name: 'でんきショック',
      sp: 3,
      desc: '最左の縦1列を光ドロップに変化。',
      effects: [ { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'light' } ]
    },
    leaderSkill: { name: '木のソウル', desc: '木属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'wood', value: 1.2 } ] },
    evolutions: [ { to: 737, materials: [ { item: 'puzzle32', count: 3 } ] } ]
  },
  737: {
    id: 737,
    name: 'デンヂムシ',
    rarity: 2,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 1000,
    stats: { hp: { min: 330, max: 1190 }, atk: { min: 160, max: 570 }, rec: { min: 35, max: 80 } },
    skill: {
      name: 'でんきショック',
      sp: 3,
      desc: '最左の縦1列を光ドロップに変化。',
      effects: [ { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'light' } ]
    },
    leaderSkill: { name: '木霊のソウル', desc: '木属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'wood', value: 1.5 } ] },
    evolutions: [ { to: 738, materials: [ { item: 'spuzzle_42', count: 8 } ] } ]
  },
  738: {
    id: 738,
    name: 'クワガノン',
    rarity: 3,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 3230 }, atk: { min: 225, max: 1670 }, rec: { min: 25, max: 50 } },
    skill: {
      name: 'でんきショック',
      sp: 3,
      desc: '最左の縦1列を光ドロップに変化。',
      effects: [ { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'light' } ]
    },
    leaderSkill: { name: '新緑のソウル', desc: '木属性の攻撃1.8倍。', effects: [ { type: 'atk', attr: 'wood', value: 1.8 } ] },
    soulUpgrades: {
      '2': { desc: '木属性の攻撃2倍。', effects: [ { type: 'atk', attr: 'wood', value: 2 } ] },
      '5': {
        desc: '木と光属性の攻撃2倍。',
        effects: [ { type: 'atk', attr: 'wood', value: 2 }, { type: 'atk', attr: 'light', value: 2 } ]
      }
    }
  },
  739: {
    id: 739,
    name: 'マケンカニ',
    rarity: 1,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 170, max: 380 }, atk: { min: 120, max: 260 }, rec: { min: 7, max: 12 } },
    skill: {
      name: 'アイスパンチ',
      sp: 3,
      desc: '水ドロップをランダムで4つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'water', count: 4 } ]
    },
    leaderSkill: { name: 'ハイパーパンチ', desc: 'HP満タン時、攻撃1.7倍。', effects: [ { type: 'atk', condition: 'hpFull', value: 1.7 } ] },
    evolutions: [ { to: 740, materials: [ { item: 'puzzle23', count: 1 }, { item: 'spuzzle_2', count: 1 } ] } ]
  },
  740: {
    id: 740,
    name: 'ケケンカニ',
    rarity: 3,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 3250 }, atk: { min: 330, max: 2050 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'アイスハンマー',
      sp: 3,
      desc: '水ドロップをランダムで5つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'water', count: 5 } ]
    },
    leaderSkill: {
      name: 'メガトンパンチ-B',
      desc: 'HP満タン時、攻撃1.5倍。\n7コンボ以上で攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'hpFull', value: 1.5 }, { type: 'atk', condition: 'combo', count: 7, value: 1.5 } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'HP満タン時、攻撃1.6倍。\n7コンボ以上で攻撃1.6倍。',
        effects: [
          { type: 'atk', condition: 'hpFull', value: 1.6 },
          { type: 'atk', condition: 'combo', count: 7, value: 1.6 }
        ]
      },
      '5': {
        desc: 'HP満タン時、攻撃1.7倍。\n7コンボ以上で攻撃1.7倍。',
        effects: [
          { type: 'atk', condition: 'hpFull', value: 1.7 },
          { type: 'atk', condition: 'combo', count: 7, value: 1.7 }
        ]
      }
    }
  },
  741: {
    id: 741,
    name: 'オドリドリ(めらめら)',
    rarity: 3,
    attr: 'fire',
    sub: 'fire',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 490, max: 3310 }, atk: { min: 240, max: 1580 }, rec: { min: 67, max: 191 } },
    skill: {
      name: 'ストレート',
      sp: 4,
      desc: '敵単体に攻撃力×7倍の火属性攻撃。\n最左の縦1列を火ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'single', value: 7, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: {
      name: 'バランスのソウル',
      desc: 'バランスタイプの攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'バランス', value: 1.5 } ]
    }
  },
  742: {
    id: 742,
    name: 'アブリー',
    rarity: 1,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 180, max: 390 }, atk: { min: 70, max: 160 }, rec: { min: 30, max: 55 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: {
      name: 'かいふくのルーン',
      desc: 'かいふくタイプの回復力1.3倍。',
      effects: [ { type: 'rec', condition: 'type', attr: 'かいふく', value: 1.3 } ]
    },
    evolutions: [ { to: 743, materials: [ { item: 'spuzzle_52', count: 8 } ] } ]
  },
  743: {
    id: 743,
    name: 'アブリボン',
    rarity: 3,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 460, max: 3020 }, atk: { min: 190, max: 600 }, rec: { min: 146, max: 480 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: {
      name: 'かいふくのルーン・中',
      desc: 'かいふくタイプの回復力1.7倍。',
      effects: [ { type: 'rec', condition: 'type', attr: 'かいふく', value: 1.7 } ]
    }
  },
  744: {
    id: 744,
    name: 'イワンコ',
    rarity: 1,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 160, max: 360 }, atk: { min: 120, max: 260 }, rec: { min: 6, max: 11 } },
    skill: { name: 'ステルスロック', sp: 2, desc: '全ドロップをロック。', effects: [ { type: 'orbLock', target: 'all' } ] },
    leaderSkill: { name: '光のソウル', desc: '光属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'light', value: 1.2 } ] },
    evolutions: [ { to: 745, materials: [ { item: 'puzzle42', count: 6 } ] } ]
  },
  745: {
    id: 745,
    name: 'ルガルガン',
    rarity: 3,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 480, max: 2840 }, atk: { min: 320, max: 2010 }, rec: { min: 30, max: 89 } },
    skill: { name: 'ステルスロック', sp: 2, desc: '全ドロップをロック。', effects: [ { type: 'orbLock', target: 'all' } ] },
    leaderSkill: { name: '閃光のソウル', desc: '光属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'light', value: 1.5 } ] }
  },
  746: {
    id: 746,
    name: 'ヨワシ',
    rarity: 5,
    attr: 'water',
    sub: 'water',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 1000,
    stats: { hp: { min: 50, max: 3000 }, atk: { min: 50, max: 2000 }, rec: { min: 50, max: 100 } },
    skill: {
      name: 'ねらいうち',
      sp: 3,
      desc: '敵全体に5,000の固定ダメージ。\n最上段の横1列を水ドロップに変化。',
      effects: [ { type: 'damageAll', value: 5000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' } ]
    },
    leaderSkill: {
      name: 'よわよわ〜',
      desc: 'チームの総レア度が30以上の場合、全パラメータが1.6倍。',
      effects: [ { type: 'rarity', condition: 'allSame', value: 1.5 } ]
    },
    soulUpgrades: {
      '2': { desc: 'チームの総レア度が30以上の場合、全パラメータが1.65倍。', effects: [ { type: 'rarity', condition: 'allSame', value: 1.6 } ] },
      '5': { desc: 'チームの総レア度が30以上の場合、全パラメータが1.7倍。', effects: [ { type: 'rarity', condition: 'allSame', value: 1.7 } ] }
    }
  },
  747: {
    id: 747,
    name: 'ヒドイデ',
    rarity: 1,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 260, max: 560 }, atk: { min: 90, max: 190 }, rec: { min: 7, max: 12 } },
    skill: {
      name: 'どくのきり',
      sp: 3,
      desc: '毒ドロップをランダムで6つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'poison', count: 6, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: {
      name: 'めんえきどく',
      desc: '毒ドロップを消すと受けるダメージ30%軽減。',
      effects: [ { type: 'atk', condition: 'poison', value: 1, reduce: 0.3 } ]
    },
    evolutions: [ { to: 748, materials: [ { item: 'puzzle52', count: 2 }, { item: 'spuzzle_2', count: 2 } ] } ]
  },
  748: {
    id: 748,
    name: 'ドヒドイデ',
    rarity: 3,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 600, max: 4600 }, atk: { min: 200, max: 1000 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'トーチカ',
      sp: 1,
      desc: 'HPが最大HPの20%減る。\n毒ドロップをランダムで3つ生成。',
      effects: [ { type: 'selfDamage', mode: 'percent', value: 0.2 }, { type: 'orbChangeRandom', attr: 'poison', count: 3 } ]
    },
    leaderSkill: {
      name: 'もうどくのシールド',
      desc: '毒ダメージを無効化。\n毒ドロップを消すと攻撃1.5倍。',
      effects: [ { type: 'poisonImmune', value: true }, { type: 'atk', condition: 'poison', value: 1.5 } ]
    }
  },
  749: {
    id: 749,
    name: 'ドロバンコ',
    rarity: 1,
    attr: 'fire',
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 270, max: 590 }, atk: { min: 80, max: 180 }, rec: { min: 7, max: 12 } },
    skill: { name: 'ステルスロック', sp: 2, desc: '全ドロップをロック。', effects: [ { type: 'orbLock', target: 'all' } ] },
    leaderSkill: {
      name: 'たいりょくのソウル・小',
      desc: 'たいりょくタイプの攻撃1.2倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'たいりょく', value: 1.2 } ]
    },
    evolutions: [ { to: 750, materials: [ { item: 'spuzzle_1', count: 10 } ] } ]
  },
  750: {
    id: 750,
    name: 'バンバドロ',
    rarity: 3,
    attr: 'fire',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 690, max: 4640 }, atk: { min: 210, max: 1440 }, rec: { min: 34, max: 92 } },
    skill: { name: 'ステルスロック', sp: 2, desc: '全ドロップをロック。', effects: [ { type: 'orbLock', target: 'all' } ] },
    leaderSkill: {
      name: 'たいりょくのソウル',
      desc: 'たいりょくタイプの攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'たいりょく', value: 1.5 } ]
    }
  },
  751: {
    id: 751,
    name: 'シズクモ',
    rarity: 1,
    attr: 'water',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 200, max: 440 }, atk: { min: 90, max: 190 }, rec: { min: 14, max: 25 } },
    skill: {
      name: 'バランスエンハンス・中',
      sp: 2,
      desc: '1ターンの間、バランスタイプの攻撃が1.2倍。',
      effects: [ { type: 'atkBuff', value: 1.2, turns: 1, monType: 'バランス' } ]
    },
    leaderSkill: {
      name: 'バランスのソウル',
      desc: 'バランスタイプの攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'バランス', value: 1.5 } ]
    },
    evolutions: [ { to: 752, materials: [ { item: 'puzzle23', count: 1 }, { item: 'puzzle33', count: 2 } ] } ]
  },
  752: {
    id: 752,
    name: 'オニシズクモ',
    rarity: 3,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 520, max: 3480 }, atk: { min: 220, max: 1500 }, rec: { min: 69, max: 196 } },
    skill: {
      name: 'バランスエンハンス・中',
      sp: 4,
      desc: '1ターンの間、バランスタイプの攻撃が1.5倍。',
      effects: [ { type: 'atkBuff', value: 1.5, turns: 1, monType: 'バランス' } ]
    },
    leaderSkill: {
      name: 'すいほう',
      desc: '水属性の攻撃2.2倍。',
      effects: [ { type: 'moveTimeAdd', value: -1 }, { type: 'atk', attr: 'water', value: 2.2 }, { type: 'rec', value: 0.25 } ]
    }
  },
  753: {
    id: 753,
    name: 'カリキリ',
    rarity: 1,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 160, max: 350 }, atk: { min: 120, max: 260 }, rec: { min: 7, max: 12 } },
    skill: {
      name: 'はなきりまい',
      sp: 2,
      desc: '敵全体に1,000の固定ダメージ。\n最上段の横1列を木ドロップに変化。',
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [ { type: 'damageAll', value: 1000 }, { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' } ]
    },
    leaderSkill: {
      name: 'こうげきのソウル・小',
      desc: 'こうげきタイプの攻撃1.2倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'こうげき', value: 1.2 } ]
    },
    evolutions: [
      {
        to: 754,
        materials: [ { item: 'puzzle33', count: 1 }, { item: 'puzzle3', count: 2 }, { item: 'spuzzle_3', count: 2 } ]
      }
    ]
  },
  754: {
    id: 754,
    name: 'ラランテス',
    rarity: 3,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 960, max: 2750 }, atk: { min: 620, max: 2030 }, rec: { min: 131, max: 292 } },
    skill: {
      name: 'はなきりまい+',
      sp: 2,
      desc: '敵全体に1,000の固定ダメージ、最上段の横1列を木ドロップに変化。\n1ターンの間、自分の攻撃力が1.2倍。',
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [
        { type: 'damageAll', value: 1000 },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' },
        { type: 'selfAtkBuff', value: 1.2, turns: 1 }
      ]
    },
    leaderSkill: {
      name: 'こうげきのソウル・大',
      desc: 'こうげきタイプの攻撃1.8倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'こうげき', value: 1.8 } ]
    }
  },
  755: {
    id: 755,
    name: 'ネマシュ',
    rarity: 1,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 190, max: 410 }, atk: { min: 70, max: 160 }, rec: { min: 29, max: 53 } },
    skill: {
      name: 'ドロップチェンジ・木',
      sp: 3,
      desc: '水ドロップを木ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'wood' } ]
    },
    leaderSkill: { name: '闇のソウル', desc: '闇属性の攻撃1.2倍。', effects: [ { type: 'atk', attr: 'dark', value: 1.2 } ] }
  },
  756: {
    id: 756,
    name: 'マシェード',
    rarity: 3,
    attr: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 480, max: 3190 }, atk: { min: 190, max: 1290 }, rec: { min: 140, max: 410 } },
    skill: {
      name: 'ドロップチェンジ・木',
      sp: 3,
      desc: '水ドロップを木ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'wood' } ]
    },
    leaderSkill: { name: '暗闇のソウル', desc: '闇属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'dark', value: 1.5 } ] }
  },
  757: {
    id: 757,
    name: 'ヤトウモリ',
    rarity: 1,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 160, max: 360 }, atk: { min: 120, max: 260 }, rec: { min: 7, max: 12 } },
    skill: {
      name: 'どくどく+',
      sp: 2,
      desc: '毒ドロップをランダムで4つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'poison', count: 4, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: {
      name: 'どくのシールド',
      desc: '毒ダメージを無効化。\n毒ドロップを消すと攻撃1.1倍。',
      effects: [ { type: 'poisonImmune', value: true }, { type: 'atk', condition: 'poison', value: 1.1 } ]
    },
    evolutions: [ { to: 758, materials: [ { item: 'puzzle53', count: 2 }, { item: 'spuzzle_12', count: 5 } ] } ]
  },
  758: {
    id: 758,
    name: 'エンニュート',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 470, max: 2810 }, atk: { min: 320, max: 2030 }, rec: { min: 31, max: 93 } },
    skill: {
      name: 'どくのきり',
      sp: 3,
      desc: '毒ドロップをランダムで6つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'poison', count: 6, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: {
      name: 'めんえきどく',
      desc: '毒ドロップを消すと受けるダメージ30%軽減。',
      effects: [ { type: 'atk', condition: 'poison', value: 1, reduce: 0.3 } ]
    }
  },
  759: {
    id: 759,
    name: 'ヌイコグマ',
    rarity: 1,
    attr: 'none',
    sub: 'fire',
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 270, max: 600 }, atk: { min: 90, max: 190 }, rec: { min: 6, max: 11 } },
    skill: {
      name: 'とつげき',
      sp: 1,
      desc: '敵単体に攻撃力×3倍の木属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', target: 'single', value: 3, attr: 'wood' } ]
    },
    leaderSkill: {
      name: 'かいふくのオーラ',
      desc: 'かいふくタイプのHP1.2倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.2 } ]
    },
    evolutions: [ { to: 760, materials: [ { item: 'puzzle1', count: 12 } ] } ]
  },
  760: {
    id: 760,
    name: 'キテルグマ',
    rarity: 3,
    attr: 'none',
    sub: 'fire',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 700, max: 4660 }, atk: { min: 210, max: 1450 }, rec: { min: 31, max: 84 } },
    skill: {
      name: 'とつげき',
      sp: 1,
      desc: '敵単体に攻撃力×3倍の木属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', target: 'single', value: 3, attr: 'wood' } ]
    },
    leaderSkill: {
      name: 'たいりょくのオーラ・中',
      desc: 'たいりょくタイプのHP1.7倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'たいりょく', value: 1.7 } ]
    }
  },
  761: {
    id: 761,
    name: 'アマカジ',
    rarity: 1,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 200, max: 440 }, atk: { min: 90, max: 190 }, rec: { min: 14, max: 25 } },
    skill: {
      name: 'かじつ',
      sp: 2,
      desc: '木ドロップをランダムで2つ生成。\n回復ドロップをロック。',
      effects: [ { type: 'orbChangeRandom', attr: 'wood', count: 2 }, { type: 'orbLock', target: 'attrs', orb_wood: true } ]
    },
    leaderSkill: {
      name: 'かいふくのオーラ',
      desc: 'かいふくタイプのHP1.2倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.2 } ]
    },
    evolutions: [ { to: 762, materials: [ { item: 'spuzzle_3', count: 8 } ] } ]
  },
  762: {
    id: 762,
    name: 'アママイコ',
    rarity: 2,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 1000,
    stats: { hp: { min: 360, max: 1270 }, atk: { min: 150, max: 550 }, rec: { min: 32, max: 73 } },
    skill: {
      name: 'かじつ',
      sp: 2,
      desc: '木ドロップをランダムで2つ生成。\n回復ドロップをロック。',
      effects: [ { type: 'orbChangeRandom', attr: 'wood', count: 2 }, { type: 'orbLock', target: 'attrs', orb_wood: true } ]
    },
    leaderSkill: {
      name: 'かいふくのオーラ',
      desc: 'かいふくタイプのHP1.2倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.2 } ]
    },
    evolutions: [ { to: 763, materials: [ { item: 'puzzle33', count: 5 } ] } ]
  },
  763: {
    id: 763,
    name: 'アマージョ',
    rarity: 3,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 510, max: 3430 }, atk: { min: 230, max: 1500 }, rec: { min: 69, max: 196 } },
    skill: {
      name: 'かじつ',
      sp: 2,
      desc: '木ドロップをランダムで2つ生成。\n回復ドロップをロック。',
      effects: [ { type: 'orbChangeRandom', attr: 'wood', count: 2 }, { type: 'orbLock', target: 'attrs', orb_wood: true } ]
    },
    leaderSkill: {
      name: 'かいふくのオーラ・中',
      desc: 'かいふくタイプのHP1.7倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.7 } ]
    }
  },
  764: {
    id: 764,
    name: 'キュワワー',
    rarity: 3,
    attr: 'none',
    sub: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 450, max: 2980 }, atk: { min: 190, max: 1240 }, rec: { min: 159, max: 465 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: {
      name: 'バランスのオーラ・中',
      desc: 'バランスタイプのHP1.7倍。',
      effects: [ { type: 'hp', condition: 'type', attr: 'バランス', value: 1.7 } ]
    }
  },
  765: {
    id: 765,
    name: 'ヤレユータン',
    rarity: 3,
    attr: 'none',
    sub: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 460, max: 3040 }, atk: { min: 190, max: 990 }, rec: { min: 155, max: 455 } },
    skill: {
      name: 'ダークエンハンス',
      sp: 2,
      desc: '1ターンの間、闇属性の攻撃が1.2倍。',
      effects: [ { type: 'atkBuff', attr: 'dark', value: 1.2, turns: 1 } ]
    },
    leaderSkill: {
      name: '木のアミュレット',
      desc: '木属性の全パラメータが1.2倍。',
      effects: [
        { type: 'hp', attr: 'wood', value: 1.3 },
        { type: 'atk', attr: 'wood', value: 1.3 },
        { type: 'rec', attr: 'wood', value: 1.3 }
      ]
    }
  },
  766: {
    id: 766,
    name: 'ナゲツケサル',
    rarity: 3,
    attr: 'none',
    sub: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 470, max: 2800 }, atk: { min: 320, max: 2020 }, rec: { min: 31, max: 94 } },
    skill: { name: 'ハートエンハンス', sp: 3, desc: '1ターンの間、回復力が1.5倍。', effects: [ { type: 'recMult', turns: 1, value: 1.5 } ] },
    leaderSkill: {
      name: 'かいふくのソウル',
      desc: 'かいふくタイプの攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'かいふく', value: 1.5 } ]
    }
  },
  767: {
    id: 767,
    name: 'コソクムシ',
    rarity: 1,
    attr: 'none',
    sub: 'dark',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 160, max: 350 }, atk: { min: 120, max: 250 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ガサゴソの方が',
      sp: 1,
      desc: '敵単体に攻撃力×3倍の木属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', target: 'single', value: 3, attr: 'wood' } ]
    },
    leaderSkill: { name: '木のオーラ', desc: '木属性のHP1.2倍。', effects: [ { type: 'hp', attr: 'wood', value: 1.2 } ] },
    evolutions: [ { to: 768, materials: [ { item: 'puzzle33', count: 3 }, { item: 'puzzle23', count: 1 } ] } ]
  },
  768: {
    id: 768,
    name: 'グソクムシャ',
    rarity: 3,
    attr: 'none',
    sub: 'wood',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 2768 }, atk: { min: 100, max: 2768 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ききかいひ',
      sp: 2,
      desc: 'HPを最大HPの50%回復。',
      condition: { type: 'hpBelow', value: 10 },
      effects: [ { type: 'heal', value: 0.5 } ]
    },
    leaderSkill: {
      name: 'であいがしら',
      desc: 'チームのレア度が全員同じ場合、攻撃力が2倍。',
      effects: [ { type: 'rarity', condition: 'allSame', atk: true, value: 2 }, { type: 'hp', value: 0.5 } ]
    }
  },
  769: {
    id: 769,
    name: 'スナバァ',
    rarity: 1,
    attr: 'light',
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 270, max: 590 }, atk: { min: 90, max: 200 }, rec: { min: 7, max: 12 } },
    skill: {
      name: 'ガードクラッシュ',
      sp: 2,
      desc: '1ターンの間、敵全体の防御力を75%ダウン。',
      effects: [ { type: 'defenseDown', target: 'all', value: 0.75, turns: 1, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: { name: '光のルーン', desc: '光属性の回復力1.3倍。', effects: [ { type: 'rec', attr: 'light', value: 1.3 } ] },
    evolutions: [ { to: 770, materials: [ { item: 'puzzle4', count: 3 }, { item: 'spuzzle_5', count: 3 } ] } ]
  },
  770: {
    id: 770,
    name: 'シロデスナ',
    rarity: 3,
    attr: 'light',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 690, max: 4580 }, atk: { min: 230, max: 1540 }, rec: { min: 34, max: 93 } },
    skill: {
      name: 'シールドクラッシュ',
      sp: 3,
      desc: '3ターンの間、敵全体の防御力を75%ダウン。',
      effects: [ { type: 'defenseDown', target: 'all', value: 0.75, turns: 3, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: { name: '光のルーン・中', desc: '光属性の回復力1.7倍。', effects: [ { type: 'rec', attr: 'light', value: 1.7 } ] }
  },
  771: {
    id: 771,
    name: 'ナマコブシ',
    rarity: 2,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 50,
    baseExp: 1000,
    stats: { hp: { min: 750, max: 5000 }, atk: { min: 50, max: 100 }, rec: { min: 0, max: 100 } },
    skill: {
      name: 'どくどく',
      sp: 2,
      desc: '毒ドロップをランダムで3つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'poison', count: 3, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: { name: '暗闇のソウル', desc: '闇属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'dark', value: 1.5 } ] }
  },
  772: {
    id: 772,
    name: 'タイプ：ヌル',
    rarity: 3,
    attr: 'none',
    sub: 'wood',
    type: 'バランス',
    maxLevel: 25,
    baseExp: 5000,
    stats: { hp: { min: 200, max: 430 }, atk: { min: 90, max: 200 }, rec: { min: 15, max: 27 } },
    skill: {
      name: 'ミラクルメモリー',
      sp: 1,
      desc: '99ターンの間、自分の属性がランダムな属性に変化。',
      effects: [ { type: 'attrChange', attr: 'random', turns: 99 } ]
    },
    leaderSkill: { name: 'オールエレメント-I', desc: '全属性の攻撃1.1倍。', effects: [ { type: 'atk', value: 1.1 } ] },
    evolutions: [
      {
        to: 773,
        materials: [
          { item: 'puzzle1', count: 10 },
          { item: 'puzzle2', count: 10 },
          { item: 'puzzle3', count: 10 },
          { item: 'puzzle4', count: 10 },
          { item: 'puzzle5', count: 10 }
        ]
      }
    ]
  },
  773: {
    id: 773,
    name: 'シルヴァディ',
    rarity: 5,
    attr: 'none',
    sub: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 510, max: 3440 }, atk: { min: 240, max: 1590 }, rec: { min: 75, max: 215 } },
    skill: {
      name: 'ミラクルメモリー',
      sp: 1,
      desc: '99ターンの間、自分の属性がランダムな属性に変化。',
      cutin: true,
      effects: [ { type: 'attrChange', attr: 'random', turns: 99 } ]
    },
    leaderSkill: { name: 'オールエレメント-II', desc: '全属性の攻撃1.2倍。', effects: [ { type: 'atk', value: 1.2 } ] }
  },
  774: {
    id: 774,
    name: 'メテノ',
    rarity: 3,
    attr: 'fire',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 510, max: 3390 }, atk: { min: 220, max: 1470 }, rec: { min: 71, max: 202 } },
    skill: {
      name: 'ステルスロック+',
      sp: 2,
      desc: '全ドロップをロックし、1ターンの間、ダメージ10%軽減。',
      effects: [ { type: 'orbLock', target: 'all' }, { type: 'dmgReductionBuff', turns: 1, value: 0.1 } ]
    },
    leaderSkill: { name: 'オールエレメント-II', desc: '全属性の攻撃1.2倍。', effects: [ { type: 'atk', value: 1.2 } ] },
    soulUpgrades: {
      '2': { desc: '全属性の攻撃1.5倍。', effects: [ { type: 'atk', value: 1.5 } ] },
      '5': { desc: '全属性の攻撃1.8倍。', effects: [ { type: 'atk', value: 1.8 } ] }
    }
  },
  775: {
    id: 775,
    name: 'ネッコアラ',
    rarity: 3,
    attr: 'none',
    sub: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 490, max: 2920 }, atk: { min: 2500, max: 6600 }, rec: { min: 28, max: 180 } },
    skill: {
      name: 'ウォーターエンハンス・大',
      sp: 4,
      desc: '1ターンの間、水属性の攻撃が2倍。',
      condition: { type: 'orbCount', attr: 'heal', value: 8 },
      effects: [ { type: 'atkBuff', attr: 'water', value: 2, turns: 1 } ]
    },
    leaderSkill: { name: '水のルーン・中', desc: '水属性の回復力1.7倍。', effects: [ { type: 'rec', attr: 'water', value: 1.7 } ] }
  },
  776: {
    id: 776,
    name: 'バクガメス',
    rarity: 3,
    attr: 'fire',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 670, max: 4470 }, atk: { min: 210, max: 1450 }, rec: { min: 32, max: 88 } },
    skill: {
      name: 'とっしん',
      sp: 3,
      desc: '敵単体に攻撃力×10倍の火属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', value: 10, attr: 'fire', target: 'single' } ]
    },
    leaderSkill: { name: '火炎のソウル', desc: '火属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'fire', value: 1.5 } ] }
  },
  777: {
    id: 777,
    name: 'トゲデマル',
    rarity: 3,
    attr: 'none',
    sub: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 3370 }, atk: { min: 230, max: 1500 }, rec: { min: 74, max: 212 } },
    skill: {
      name: 'とっしん',
      sp: 3,
      desc: '敵単体に攻撃力×10倍の光属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', value: 10, attr: 'light', target: 'single' } ]
    },
    leaderSkill: { name: '閃光のソウル', desc: '光属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'light', value: 1.5 } ] }
  },
  778: {
    id: 778,
    name: 'ミミッキュ',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 2960 }, atk: { min: 330, max: 2050 }, rec: { min: 29, max: 86 } },
    skill: {
      name: 'どくどく',
      sp: 2,
      desc: '毒ドロップをランダムで3つ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'poison', count: 3, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: {
      name: 'どくぼうそう',
      desc: '【落ちコンなし】毒を6個以上つなげて消すと攻撃1.8倍。',
      effects: [
        { type: 'noDrop', value: true },
        { type: 'atk', condition: 'orbConnect', attr: 'poison', count: 6, value: 1.8 }
      ]
    }
  },
  779: {
    id: 779,
    name: 'ハギギシリ',
    rarity: 3,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 2960 }, atk: { min: 320, max: 2010 }, rec: { min: 29, max: 87 } },
    skill: {
      name: 'なみのり',
      sp: 6,
      desc: '最下段横2列を水ドロップに変化。',
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 3, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'water' }
      ]
    },
    leaderSkill: {
      name: 'だいこうずい',
      desc: '水を8個以上つなげて消すと攻撃2倍、1コンボ加算。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 8, value: 2, comboAdd: 1 } ]
    }
  },
  780: {
    id: 780,
    name: 'ジジーロン',
    rarity: 3,
    attr: 'none',
    sub: 'light',
    type: '神秘',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 3400 }, atk: { min: 230, max: 1500 }, rec: { min: 0, max: 50 } },
    skill: {
      name: 'ドロップチェンジ・闇',
      sp: 3,
      desc: '光ドロップを闇ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'light', to: 'dark' } ]
    },
    leaderSkill: { name: '火のルーン', desc: '火属性の回復力1.3倍。', effects: [ { type: 'rec', attr: 'fire', value: 1.3 } ] }
  },
  781: {
    id: 781,
    name: 'ダダリン',
    rarity: 3,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 470, max: 2780 }, atk: { min: 320, max: 2030 }, rec: { min: 30, max: 89 } },
    skill: {
      name: 'グリーンイエロー',
      sp: 4,
      desc: '最上段横2列を木と光ドロップに変化。',
      condition: { type: 'battleBefore', value: 3 },
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'light' }
      ]
    },
    leaderSkill: { name: '大滝のソウル', desc: '水属性の攻撃1.8倍。', effects: [ { type: 'atk', attr: 'water', value: 1.8 } ] },
    soulUpgrades: {
      '2': {
        desc: '水属性の攻撃1.8倍。\n水と木ドロップを同時に5個以上つなげて消すと攻撃2倍。',
        effects: [
          { type: 'atk', attr: 'water', value: 1.8 },
          { type: 'atk', condition: 'orbConnect', attr: 'water', count: 5, value: 2, attr2: 'wood' }
        ]
      },
      '5': {
        desc: '水属性の攻撃2倍。\n水と木ドロップを同時に5個以上つなげて消すと攻撃2倍。',
        effects: [
          { type: 'atk', attr: 'water', value: 2 },
          { type: 'atk', condition: 'orbConnect', attr: 'water', count: 5, value: 2, attr2: 'wood' }
        ]
      }
    }
  },
  782: {
    id: 782,
    name: 'ジャラコ',
    rarity: 1,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 500,
    stats: { hp: { min: 170, max: 370 }, atk: { min: 120, max: 260 }, rec: { min: 7, max: 12 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: {
      name: 'ハーフアップ',
      desc: 'HP50%以上で攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 0.5, value: 1.3 } ]
    },
    evolutions: [ { to: 783, materials: [ { item: 'puzzle42', count: 10 } ] } ]
  },
  783: {
    id: 783,
    name: 'ジャランゴ',
    rarity: 2,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 1000,
    stats: { hp: { min: 300, max: 1060 }, atk: { min: 210, max: 740 }, rec: { min: 15, max: 34 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: {
      name: 'ハーフアップ',
      desc: 'HP50%以上で攻撃1.3倍。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 0.5, value: 1.3 } ]
    },
    evolutions: [ { to: 784, materials: [ { item: 'puzzle44', count: 1 } ] } ]
  },
  784: {
    id: 784,
    name: 'ジャラランガ',
    rarity: 4,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 480, max: 2880 }, atk: { min: 320, max: 2000 }, rec: { min: 30, max: 91 } },
    skill: { name: 'キュアー', sp: 2, desc: 'バインドを2ターン回復。', effects: [ { type: 'bindRecover', turns: 2 } ] },
    leaderSkill: {
      name: 'スーパーハーフアップ',
      desc: 'HP50%以上で攻撃1.7倍、受けるダメージ3%軽減。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 0.5, value: 1.7, reduce: 0.03 } ]
    }
  },
  785: {
    id: 785,
    name: 'カプ・コケコ',
    rarity: 5,
    attr: 'none',
    sub: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 490, max: 1890 }, atk: { min: 340, max: 3130 }, rec: { min: 30, max: 90 } },
    skill: {
      name: 'でんきショック',
      sp: 3,
      desc: '最左の縦1列を光ドロップに変化。',
      effects: [ { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'light' } ]
    },
    leaderSkill: { name: '光のオーラ・中', desc: '光属性のHP1.5倍。', effects: [ { type: 'hp', attr: 'light', value: 1.5 } ] },
    soulUpgrades: {
      '2': { desc: '光属性のHP1.6倍。', effects: [ { type: 'hp', attr: 'light', value: 1.6 } ] },
      '5': { desc: '光属性のHP1.8倍。', effects: [ { type: 'hp', attr: 'light', value: 1.8 } ] }
    }
  },
  786: {
    id: 786,
    name: 'カプ・テテフ',
    rarity: 5,
    attr: 'none',
    sub: 'fire',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 480, max: 3170 }, atk: { min: 1900, max: 6270 }, rec: { min: 158, max: 465 } },
    skill: {
      name: 'ふしぎなりんぷん',
      sp: 4,
      desc: 'HPを最大HPの50%回復。\n1ターンの間、ダメージを50%軽減。',
      condition: { type: 'orbBoost', attr: 'fire' },
      effects: [ { type: 'heal', value: 0.5 }, { type: 'dmgReductionBuff', turns: 1, value: 0.5 } ]
    },
    leaderSkill: {
      name: 'アーカラ島の守り神',
      desc: 'チームのレア度が全員同じ場合、かいふくタイプのHPが2倍。',
      effects: [ { type: 'rarity', condition: 'allSame', value: 2.1, hp: true, monType: 'かいふく' } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'チームのレア度が全員同じ場合、かいふくタイプのHPが2.2倍。',
        effects: [ { type: 'rarity', condition: 'allSame', value: 2.2, hp: true, monType: 'かいふく' } ]
      },
      '5': {
        desc: 'チームのレア度が全員同じ場合、かいふくタイプのHPが2.3倍。',
        effects: [ { type: 'rarity', condition: 'allSame', value: 2.3, hp: true, monType: 'かいふく' } ]
      }
    }
  },
  787: {
    id: 787,
    name: 'カプ・ブルル',
    rarity: 5,
    attr: 'none',
    sub: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 30, max: 1230 }, atk: { min: 840, max: 4590 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ジャミングウッド',
      sp: 3,
      desc: 'お邪魔と木ドロップをランダムで3つずつ生成。',
      effects: [ { type: 'orbChangeRandom', attr: 'ojama', count: 3 }, { type: 'orbChangeRandom', attr: 'wood', count: 3 } ]
    },
    leaderSkill: {
      name: 'たいりょくのアミュレット',
      desc: 'たいりょくタイプの全パラメータが1.2倍。',
      effects: [ { type: 'allStat', condition: 'type', attr: 'たいりょく', value: 1 } ]
    },
    soulUpgrades: {
      '2': { desc: 'たいりょくタイプの全パラメータが1.3倍。', effects: [ { type: 'allStat', condition: 'type', attr: 'たいりょく', value: 1 } ] },
      '5': { desc: 'たいりょくタイプの全パラメータが1.5倍。', effects: [ { type: 'allStat', condition: 'type', attr: 'たいりょく', value: 1 } ] }
    }
  },
  788: {
    id: 788,
    name: 'カプ・レヒレ',
    rarity: 5,
    attr: 'none',
    sub: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 690, max: 4620 }, atk: { min: 220, max: 1510 }, rec: { min: 32, max: 86 } },
    skill: {
      name: 'オールヒール',
      sp: 8,
      desc: 'HPとバインドを全回復する。',
      effects: [ { type: 'heal', value: 1 }, { type: 'bindRecover', turns: 99 } ]
    },
    leaderSkill: {
      name: 'ポニ島の守り神',
      desc: 'HP1%以下で攻撃1.5倍、受けるダメージ50%軽減。',
      effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.01, value: 1.5, reduce: 0.5, recValue: 2 } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'HP1%以下で攻撃2倍、受けるダメージ50%軽減。',
        effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.01, value: 2, reduce: 0.5, recValue: 2 } ]
      },
      '5': {
        desc: 'HP1%以下で攻撃2倍、受けるダメージ60%軽減。',
        effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.01, value: 2, reduce: 0.6, recValue: 2 } ]
      }
    }
  },
  789: {
    id: 789,
    name: 'コスモッグ',
    rarity: 1,
    attr: 'none',
    sub: 'dark',
    type: 'バランス',
    maxLevel: 75,
    baseExp: 500,
    stats: { hp: { min: 210, max: 450 }, atk: { min: 90, max: 190 }, rec: { min: 14, max: 25 } },
    skill: {
      name: 'ほしのかご',
      sp: 3,
      desc: '回復ドロップをランダムで3つ生成。',
      effects: [
        { type: 'orbChangeRandom', attr: 'heal', count: 3 },
        { type: 'atkBuff', monType: 'こうげき', value: 0.0001, turns: 99 }
      ]
    },
    leaderSkill: { name: 'なし', desc: '', effects: [] },
    evolutions: [
      {
        to: 790,
        materials: [ { item: 'puzzle12', count: 10 }, { item: 'puzzle22', count: 10 }, { item: 'puzzle32', count: 10 } ]
      }
    ]
  },
  790: {
    id: 790,
    name: 'コスモウム',
    rarity: 2,
    attr: 'none',
    sub: 'dark',
    type: 'バランス',
    maxLevel: 75,
    baseExp: 1000,
    stats: { hp: { min: 360, max: 1290 }, atk: { min: 150, max: 550 }, rec: { min: 32, max: 72 } },
    skill: {
      name: 'ほしのかご',
      sp: 3,
      desc: '回復ドロップをランダムで3つ生成。',
      effects: [
        { type: 'orbChangeRandom', attr: 'heal', count: 3 },
        { type: 'atkBuff', monType: 'こうげき', value: 0.0001, turns: 99 }
      ]
    },
    leaderSkill: { name: 'なし', desc: '', effects: [] },
    evolutions: [
      { to: 791, materials: [ { item: 'puzzle43', count: 10 } ] },
      { to: 792, materials: [ { item: 'puzzle53', count: 10 } ] }
    ]
  },
  791: {
    id: 791,
    name: 'ソルガレオ',
    rarity: 5,
    attr: 'none',
    sub: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 480, max: 2860 }, atk: { min: 350, max: 2220 }, rec: { min: 29, max: 87 } },
    skill: {
      name: 'メテオドライブ',
      sp: 3,
      desc: '光ドロップを火ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'light', to: 'fire' } ]
    },
    leaderSkill: {
      name: '業火のソウル',
      desc: '火属性の攻撃1.8倍。',
      effects: [ { type: 'atk', attr: 'fire', value: 1.8 }, { type: 'atk', condition: 'type', attr: 'こうげき', value: 0.75 } ]
    }
  },
  792: {
    id: 792,
    name: 'ルナアーラ',
    rarity: 5,
    attr: 'none',
    sub: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 490, max: 3260 }, atk: { min: 190, max: 1260 }, rec: { min: 158, max: 464 } },
    skill: {
      name: '裏ドロップチェンジ・水',
      sp: 3,
      desc: '木ドロップを水ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'wood', to: 'water' } ]
    },
    leaderSkill: { name: '大滝のソウル', desc: '水属性の攻撃1.8倍。', effects: [ { type: 'atk', attr: 'water', value: 1.8 } ] }
  },
  793: {
    id: 793,
    name: 'ウツロイド',
    rarity: 4,
    attr: 'none',
    sub: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 500, max: 2940 }, atk: { min: 350, max: 7230 }, rec: { min: 32, max: 295 } },
    skill: {
      name: 'ウルトラブースト+',
      sp: 3,
      desc: '3ターンの間、自分の攻撃力が1.2倍。\n1ターンの間、ダメージを25%軽減。',
      condition: { type: 'orbBoost', attr: 'water' },
      effects: [
        { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 3 },
        { type: 'dmgReductionBuff', turns: 1, value: 0.25 }
      ]
    },
    leaderSkill: {
      name: 'ウルトラポイズンシールド',
      desc: '毒ドロップを消すと受けるダメージ50%軽減。',
      effects: [ { type: 'atk', condition: 'poison', value: 1, reduce: 0.5 } ]
    }
  },
  794: {
    id: 794,
    name: 'マッシブーン',
    rarity: 4,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 490, max: 2930 }, atk: { min: 330, max: 2080 }, rec: { min: 31, max: 93 } },
    skill: {
      name: 'ウルトラブースト',
      sp: 3,
      desc: '1ターンの間、自分の攻撃力が1.5倍。',
      effects: [ { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ウルトラアップ',
      desc: '神秘タイプの攻撃1.33倍。',
      effects: [ { type: 'atk', condition: 'type', attr: '神秘', value: 1.23 } ]
    }
  },
  795: {
    id: 795,
    name: 'フェローチェ',
    rarity: 4,
    attr: 'none',
    sub: 'wood',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 490, max: 2910 }, atk: { min: 330, max: 2100 }, rec: { min: 30, max: 90 } },
    skill: {
      name: 'ウルトラブースト',
      sp: 3,
      desc: '1ターンの間、自分の攻撃力が1.5倍。',
      effects: [ { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ウルトラアップ',
      desc: '神秘タイプの攻撃1.33倍。',
      effects: [ { type: 'atk', condition: 'type', attr: '神秘', value: 1.23 } ]
    }
  },
  796: {
    id: 796,
    name: 'デンジュモク',
    rarity: 4,
    attr: 'none',
    sub: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 510, max: 3450 }, atk: { min: 230, max: 1520 }, rec: { min: 77, max: 221 } },
    skill: {
      name: 'ウルトラブースト',
      sp: 3,
      desc: '1ターンの間、自分の攻撃力が1.5倍。',
      effects: [ { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ウルトラアップ',
      desc: '神秘タイプの攻撃1.33倍。',
      effects: [ { type: 'atk', condition: 'type', attr: '神秘', value: 1.23 } ]
    }
  },
  797: {
    id: 797,
    name: 'テッカグヤ',
    rarity: 4,
    attr: 'wood',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 690, max: 4620 }, atk: { min: 230, max: 1580 }, rec: { min: 31, max: 86 } },
    skill: {
      name: 'ウルトラブースト',
      sp: 3,
      desc: '1ターンの間、自分の攻撃力が1.5倍。',
      effects: [ { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ウルトラアップ',
      desc: '神秘タイプの攻撃1.33倍。',
      effects: [ { type: 'atk', condition: 'type', attr: '神秘', value: 1.23 } ]
    }
  },
  798: {
    id: 798,
    name: 'カミツルギ',
    rarity: 4,
    attr: 'none',
    sub: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 480, max: 2840 }, atk: { min: 340, max: 2120 }, rec: { min: 32, max: 97 } },
    skill: {
      name: 'ウルトラブースト',
      sp: 3,
      desc: '1ターンの間、自分の攻撃力が1.5倍。',
      effects: [ { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ウルトラアップ',
      desc: '神秘タイプの攻撃1.33倍。',
      effects: [ { type: 'atk', condition: 'type', attr: '神秘', value: 1.23 } ]
    }
  },
  799: {
    id: 799,
    name: 'アクジキング',
    rarity: 4,
    attr: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 720, max: 4800 }, atk: { min: 220, max: 1530 }, rec: { min: 35, max: 95 } },
    skill: {
      name: 'ウルトラブースト',
      sp: 3,
      desc: '1ターンの間、自分の攻撃力が1.5倍。',
      effects: [ { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ウルトラアップ',
      desc: '神秘タイプの攻撃1.33倍。',
      effects: [ { type: 'atk', condition: 'type', attr: '神秘', value: 1.23 } ]
    }
  },
  800: {
    id: 800,
    name: 'ネクロズマ',
    rarity: 5,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 820, max: 3400 }, atk: { min: 740, max: 2700 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'フォトンゲイザー',
      sp: 2,
      desc: '全ドロップを闇ドロップに変化。\nHPが最大HPの25%減る。',
      effects: [
        { type: 'orbChangeRandom', attr: 'dark', count: 30 },
        { type: 'selfDamage', mode: 'toOne', value: 0.25 },
        { type: 'attrChange', target: 'subs', attr: 'dark', turns: 3, includeSelf: true }
      ]
    },
    leaderSkill: {
      name: 'プリズムレーザー',
      desc: '闇を12個以上つなげて消すと攻撃6倍、受けるダメージ25%軽減、1コンボ加算。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'dark', count: 12, value: 6, comboAdd: 1, reduce: 0.25 } ]
    }
  },
  801: {
    id: 801,
    name: 'マギアナ',
    rarity: 5,
    attr: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 520, max: 3480 }, atk: { min: 230, max: 1560 }, rec: { min: 68, max: 193 } }
  },
  802: {
    id: 802,
    name: 'マーシャドー',
    rarity: 5,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 490, max: 2890 }, atk: { min: 340, max: 2130 }, rec: { min: 32, max: 95 } }
  },
  803: {
    id: 803,
    name: 'ベベノム',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 25,
    baseExp: 5000,
    stats: { hp: { min: 160, max: 360 }, atk: { min: 120, max: 260 }, rec: { min: 7, max: 12 } },
    skill: {
      name: 'ウルトラブースト',
      sp: 3,
      desc: '1ターンの間、自分の攻撃力が1.5倍。',
      effects: [ { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ウルトラアップ',
      desc: '神秘タイプの攻撃1.33倍。',
      effects: [ { type: 'atk', condition: 'type', attr: '神秘', value: 1.23 } ]
    },
    evolutions: [ { to: 804, materials: [ { item: 'puzzle54', count: 1 } ] } ]
  },
  804: {
    id: 804,
    name: 'アーゴヨン',
    rarity: 4,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 490, max: 2890 }, atk: { min: 330, max: 2100 }, rec: { min: 32, max: 95 } },
    skill: {
      name: 'ポイズンウルトラブースト',
      sp: 3,
      desc: '2ターンの間、自分の攻撃力が1.5倍。毒ドロップをランダムで3つ生成。\n1ターンの間、敵単体の防御力を50%ダウン。',
      effects: [
        { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 2 },
        { type: 'orbChangeRandom', attr: 'poison', count: 3 },
        { type: 'defenseDown', target: 'single', value: 0.5, turns: 1 }
      ]
    },
    leaderSkill: {
      name: 'ポイズンウルトラアップ',
      desc: '毒を10個以上つなげて消すと攻撃4倍、受けるダメージ25%軽減。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'poison', count: 10, value: 4, reduce: 0.25 } ]
    }
  },
  805: {
    id: 805,
    name: 'ツンデツンデ',
    rarity: 4,
    attr: 'none',
    sub: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 670, max: 4500 }, atk: { min: 230, max: 1600 }, rec: { min: 34, max: 94 } },
    skill: {
      name: 'ウルトラブースト',
      sp: 3,
      desc: '1ターンの間、自分の攻撃力が1.5倍。',
      effects: [ { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ウルトラアップ',
      desc: '神秘タイプの攻撃1.33倍。',
      effects: [ { type: 'atk', condition: 'type', attr: '神秘', value: 1.23 } ]
    }
  },
  806: {
    id: 806,
    name: 'ズガドーン',
    rarity: 4,
    attr: 'none',
    sub: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 480, max: 2830 }, atk: { min: 350, max: 2180 }, rec: { min: 33, max: 99 } },
    skill: {
      name: 'ウルトラブースト',
      sp: 3,
      desc: '1ターンの間、自分の攻撃力が1.5倍。',
      effects: [ { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 1 } ]
    },
    leaderSkill: {
      name: 'ウルトラアップ',
      desc: '神秘タイプの攻撃1.33倍。',
      effects: [ { type: 'atk', condition: 'type', attr: '神秘', value: 1.23 } ]
    }
  },
  807: {
    id: 807,
    name: 'ゼラオラ',
    rarity: 5,
    attr: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 500, max: 2940 }, atk: { min: 330, max: 2070 }, rec: { min: 32, max: 95 } }
  },
  808: {
    id: 808,
    name: 'メルタン',
    rarity: 3,
    attr: 'fire',
    type: 'たいりょく',
    maxLevel: 25,
    baseExp: 5000,
    stats: { hp: { min: 270, max: 590 }, atk: { min: 90, max: 200 }, rec: { min: 6, max: 11 } }
  },
  809: {
    id: 809,
    name: 'メルメタル',
    rarity: 5,
    attr: 'fire',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 720, max: 4790 }, atk: { min: 230, max: 1590 }, rec: { min: 33, max: 91 } }
  },
  4004: {
    id: 4004,
    name: 'クシャムシャ',
    rarity: 4,
    attr: 'fire',
    type: '神秘',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 310, max: 3200 }, atk: { min: 444, max: 2100 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'エルドクロー',
      sp: 4,
      desc: '敵単体に攻撃力×20倍の火属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', target: 'single', value: 15, attr: 'fire' } ]
    },
    leaderSkill: {
      name: '亡き者を従える武者',
      desc: 'チームの総レア度が15以下の場合、火属性の攻撃力が1.9倍。',
      effects: [ { type: 'rarity', condition: 'totalBelow', threshold: 15, value: 1.9, atk: true, attr: 'fire' } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'チームの総レア度が16以下の場合、火属性の攻撃力が1.9倍。',
        effects: [ { type: 'rarity', condition: 'totalBelow', threshold: 16, value: 1.9, atk: true, attr: 'fire' } ]
      },
      '5': {
        desc: 'チームの総レア度が17以下の場合、火属性の攻撃力が1.9倍。',
        effects: [ { type: 'rarity', condition: 'totalBelow', threshold: 17, value: 1.9, atk: true, attr: 'fire' } ]
      }
    }
  },
  4005: {
    id: 4005,
    name: 'キャストR',
    rarity: 2,
    attr: 'fire',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 250, max: 2500 }, atk: { min: 125, max: 1250 }, rec: { min: 25, max: 125 } },
    skill: {
      name: 'スキルR',
      sp: 3,
      desc: '火ドロップをランダムで3つ生成。\n火ドロップをロック。',
      effects: [
        { type: 'orbChangeRandom', attr: 'fire', count: 3 },
        { type: 'orbLock', target: 'attrs', orb_fire: true, orb_ojama: true, orb_poison: true }
      ]
    },
    leaderSkill: {
      name: 'リーダースキルR',
      desc: '火属性の攻撃1.3倍。\n火属性の十字消しをすると攻撃1.3倍、受けるダメージ5%軽減。',
      effects: [
        { type: 'atk', attr: 'fire', value: 1.3 },
        { type: 'atk', condition: 'type', attr: 'こうげき', value: 0.0001 },
        { type: 'atk', condition: 'cross', shapeAttr: 'fire', value: 1.3, reduce: 0.05 }
      ]
    }
  },
  4006: {
    id: 4006,
    name: 'キャストB',
    rarity: 2,
    attr: 'water',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 250, max: 2500 }, atk: { min: 125, max: 1250 }, rec: { min: 25, max: 125 } },
    skill: {
      name: 'スキルB',
      sp: 3,
      desc: '水ドロップをランダムで3つ生成。\n水と回復ドロップをロック。',
      effects: [
        { type: 'orbChangeRandom', attr: 'water', count: 3 },
        { type: 'orbLock', target: 'attrs', orb_water: true, orb_heal: true }
      ]
    },
    leaderSkill: {
      name: 'リーダースキルB',
      desc: '水属性の攻撃1.3倍。\n水ドロップのL字消しをすると攻撃1.5倍、受けるダメージ5%軽減。',
      effects: [
        { type: 'atk', attr: 'water', value: 1.3 },
        { type: 'atk', condition: 'type', attr: 'たいりょく', value: 0.0001 },
        { type: 'atk', condition: 'lShapes', shapeAttr: 'water', value: 1.5, reduce: 0.05 }
      ]
    }
  },
  4007: {
    id: 4007,
    name: 'キャストG',
    rarity: 2,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 250, max: 2500 }, atk: { min: 125, max: 1250 }, rec: { min: 25, max: 125 } },
    skill: {
      name: 'スキルG',
      sp: 2,
      desc: '木ドロップをランダムで3つ生成。\n毒とお邪魔ドロップをロック。',
      effects: [
        { type: 'orbChangeRandom', attr: 'wood', count: 3 },
        { type: 'orbLock', target: 'attrs', orb_ojama: true, orb_poison: true }
      ]
    },
    leaderSkill: {
      name: 'リーダースキルG',
      desc: 'チームの総レア度が27以上の場合、攻撃力が2.3倍。',
      effects: [
        { type: 'rarity', condition: 'totalAbove', threshold: 27, value: 2.3, atk: true },
        { type: 'atk', condition: 'type', attr: '神秘', value: 0.0001 },
        { type: 'hp', condition: 'type', attr: '神秘', value: 0.0001 }
      ]
    }
  },
  4008: {
    id: 4008,
    name: 'キャストY',
    rarity: 2,
    attr: 'light',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 250, max: 2500 }, atk: { min: 125, max: 1250 }, rec: { min: 25, max: 125 } },
    skill: {
      name: 'スキルY',
      sp: 3,
      desc: '回復ドロップをランダムで3つ生成。',
      effects: [
        { type: 'orbChangeRandom', attr: 'heal', count: 3 },
        { type: 'atkBuff', monType: 'こうげき', value: 0.0001, turns: 99 }
      ]
    },
    leaderSkill: {
      name: 'リーダースキルY',
      desc: 'かいふくタイプのHP1.5倍。\n光属性の攻撃1.1倍。',
      effects: [
        { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.5 },
        { type: 'atk', condition: 'type', attr: 'たいりょく', value: 0.0001 },
        { type: 'atk', attr: 'light', value: 1.1 }
      ]
    }
  },
  4009: {
    id: 4009,
    name: 'キャストP',
    rarity: 2,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 250, max: 2500 }, atk: { min: 125, max: 1250 }, rec: { min: 25, max: 125 } },
    skill: {
      name: 'スキルP',
      sp: 2,
      desc: 'HPが最大HPの75%減る。',
      effects: [
        { type: 'selfDamage', mode: 'percent', value: 0.75 },
        { type: 'orbLock', target: 'attrs', orb_ojama: true, orb_poison: true }
      ]
    },
    leaderSkill: {
      name: 'リーダースキルP',
      desc: '毒ダメージを無効化。\nHP25%以下で攻撃1.5倍、受けるダメージ20%軽減。',
      effects: [
        { type: 'atk', condition: 'type', attr: '神秘', value: 0.0001 },
        { type: 'poisonImmune', value: true },
        { type: 'atk', condition: 'hpBelow', threshold: 0.25, value: 1.5, reduce: 0.2 }
      ]
    }
  },
  4010: {
    id: 4010,
    name: 'ガブリエリ',
    rarity: 4,
    attr: 'light',
    sub: 'dark',
    type: 'かいふく',
    maxLevel: 75,
    baseExp: 10000,
    stats: { hp: { min: 600, max: 3000 }, atk: { min: 300, max: 1500 }, rec: { min: 75, max: 250 } },
    skill: {
      name: 'ハートエンハンス',
      sp: 4,
      desc: '1ターンの間、かいふくタイプの攻撃が1.5倍。',
      effects: [ { type: 'atkBuff', value: 1.5, turns: 1, monType: 'かいふく' } ]
    },
    leaderSkill: {
      name: '主の裁きに従え',
      desc: '回復ドロップの3コンボ以上で攻撃2.5倍、受けるダメージ10%軽減。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'heal', count: 3, value: 2.5, reduce: 0.1 },
        { type: 'eggDropUp', value: 10 }
      ]
    }
  },
  5000: {
    id: 5000,
    name: 'ホシノ',
    rarity: 4,
    attr: 'fire',
    type: '神秘',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 110, max: 2100 }, atk: { min: 110, max: 2100 }, rec: { min: 0, max: 0 } },
    skill: {
      name: '制圧射撃',
      sp: 5,
      desc: '1ターンの間、敵全体の防御力を85%ダウン。\n1ターンの間、自分の攻撃力が1.5倍。',
      condition: { type: 'battleAfter', value: 6 },
      effects: [
        { type: 'defenseDown', target: 'all', value: 0.85, turns: 1, message: '💥 防御力ダウン！' },
        { type: 'orbLock', target: 'attrs', orb_ojama: true, orb_poison: true },
        { type: 'selfAtkBuff', value: 1.2, turns: 1 }
      ]
    },
    leaderSkill: {
      name: '集中突破',
      desc: '火ドロップを消す度に攻撃1.1倍。\n6コンボ以上で攻撃1.3倍。',
      effects: [
        { type: 'atk', condition: 'eraseAttr', attr: 'fire', value: 1.05 },
        { type: 'atk', condition: 'combo', count: 6, value: 1.3 }
      ]
    }
  },
  5001: {
    id: 5001,
    name: 'ミカ',
    rarity: 4,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 300, max: 2500 }, atk: { min: 300, max: 2500 }, rec: { min: 10, max: 100 } },
    skill: {
      name: '星の呼び声',
      sp: 6,
      desc: '1ターンの間、高速ルーレットを1つ生成。\n1ターンの間、操作時間が2倍。',
      effects: [
        { type: 'roulette', turns: 1, count: 1, sec: '0.5' },
        { type: 'moveTimeBuff', turns: 1, seconds: 0, mult: 2 }
      ]
    },
    leaderSkill: {
      name: 'Kyrie Eleison',
      desc: 'ドロップを消す度に攻撃1.06倍。',
      effects: [ { type: 'atk', condition: 'eraseAny', value: 1.06 } ]
    },
    soulUpgrades: {
      '2': { desc: 'ドロップを消す度に攻撃1.08倍。', effects: [ { type: 'atk', condition: 'eraseAny', value: 1.08 } ] },
      '5': { desc: 'ドロップを消す度に攻撃1.1倍。', effects: [ { type: 'atk', condition: 'eraseAny', value: 1.1 } ] }
    }
  },
  5002: {
    id: 5002,
    name: 'ヒナ',
    rarity: 4,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 490, max: 2800 }, atk: { min: 490, max: 2490 }, rec: { min: -999, max: -999 } },
    skill: {
      name: '終幕：イシュ・ボシェテ',
      sp: 7,
      desc: '敵全体に攻撃力×20倍の闇属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', value: 20, attr: 'dark' } ]
    },
    leaderSkill: {
      name: '冷徹な風紀委員会',
      desc: '闇ドロップを消す度に攻撃1.12倍。',
      effects: [ { type: 'atk', condition: 'eraseAttr', attr: 'dark', value: 1.1 } ]
    }
  },
  5003: {
    id: 5003,
    name: 'セリナ',
    rarity: 1,
    attr: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 120, max: 2500 }, atk: { min: 20, max: 800 }, rec: { min: 300, max: 820 } },
    skill: {
      name: '集中治療セットA',
      sp: 7,
      desc: 'HPとバインドを全回復。\n回復ドロップをランダムで6つ生成。',
      effects: [
        { type: 'heal', value: 1 },
        { type: 'bindRecover', turns: 99 },
        { type: 'orbChangeRandom', attr: 'heal', count: 6 }
      ]
    },
    leaderSkill: {
      name: '白衣の天使',
      desc: 'かいふくタイプの攻撃1.5倍。\n回復ドロップの2コンボで攻撃と回復力1.6倍、ダメージ3%軽減。',
      effects: [
        { type: 'atk', condition: 'type', attr: 'かいふく', value: 1.5 },
        { type: 'atk', condition: 'attrCombos', attr: 'heal', count: 2, value: 1.6, recValue: 1.6, reduce: 0.03 }
      ]
    },
    evolutions: [ { to: 5127, materials: [ { item: 'puzzle44', count: 5 } ] } ]
  },
  5004: {
    id: 5004,
    name: 'ハナエ',
    rarity: 2,
    attr: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 120, max: 3100 }, atk: { min: 20, max: 1100 }, rec: { min: 300, max: 600 } },
    skill: { name: '治療の時間ですよ～！', sp: 3, desc: '1ターンの間、回復力が1.5倍。', effects: [ { type: 'recMult', turns: 1, value: 1.5 } ] },
    leaderSkill: {
      name: 'ハッピースマイリー',
      desc: 'かいふくタイプのHP1.3倍。\n回復ドロップの2コンボ以上で攻撃2.2倍。',
      effects: [
        { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.3 },
        { type: 'atk', condition: 'attrCombos', attr: 'heal', count: 2, value: 2.2 }
      ]
    }
  },
  5005: {
    id: 5005,
    name: 'モモイ',
    rarity: 3,
    attr: 'fire',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 500, max: 2700 }, atk: { min: 200, max: 1600 }, rec: { min: 50, max: 100 } },
    skill: {
      name: 'せっかくだし、赤で！	',
      sp: 3,
      desc: '水ドロップを火ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'water', to: 'fire' } ]
    },
    leaderSkill: {
      name: 'バーチャル・メイドウェポン！',
      desc: '火と木属性の攻撃1.4倍。\nバランスタイプのHP1.1倍。',
      effects: [
        { type: 'atk', attr: 'fire', value: 1.4 },
        { type: 'atk', attr: 'wood', value: 1.4 },
        { type: 'hp', condition: 'type', attr: 'バランス', value: 1.1 }
      ]
    }
  },
  5006: {
    id: 5006,
    name: 'ミドリ',
    rarity: 3,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 500, max: 2700 }, atk: { min: 100, max: 1200 }, rec: { min: 100, max: 200 } },
    skill: {
      name: 'せっかくですから、緑で',
      sp: 3,
      desc: '回復ドロップを木ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'heal', to: 'wood' } ]
    },
    leaderSkill: {
      name: 'バーチャル・メイドショット',
      desc: '火と木属性の攻撃1.2倍。\n火と木ドロップを同時に4個以上つなげて消すと攻撃1.3倍、受けるダメージ5%軽減。',
      effects: [
        { type: 'atk', attr: 'fire', value: 1.2 },
        { type: 'atk', attr: 'wood', value: 1.2 },
        { type: 'atk', condition: 'orbConnect', attr: 'fire', count: 4, value: 1.2, attr2: 'wood', reduce: 0.05 }
      ]
    }
  },
  5007: {
    id: 5007,
    name: 'キサキ',
    rarity: 4,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 400, max: 3030 }, atk: { min: 200, max: 1500 }, rec: { min: 50, max: 300 } },
    skill: {
      name: '詔令：格物致知',
      sp: 5,
      desc: '1ターンの間、水属性の攻撃が1.2倍。\n左上に水を逆L字型に生成。',
      effects: [ { type: 'atkBuff', attr: 'water', value: 1.2, turns: 1 }, { type: 'orbChangeReverseL', attr: 'water' } ]
    },
    leaderSkill: {
      name: '勅令：修身斉家',
      desc: '十字消しをすると攻撃1.4倍、受けるダメージ8%軽減。\n水ドロップのL字消しをすると攻撃1.4倍、受けるダメージ8%軽減。',
      effects: [
        { type: 'atk', condition: 'cross', value: 1.4, reduce: 0.08 },
        { type: 'atk', condition: 'lShapes', shapeAttr: 'water', value: 1.4, reduce: 0.08 }
      ]
    }
  },
  5008: {
    id: 5008,
    name: 'ジョナサン',
    rarity: 4,
    attr: 'fire',
    type: '神秘',
    maxLevel: 99,
    baseExp: 1500,
    stats: { hp: { min: 230, max: 2200 }, atk: { min: 205, max: 2100 }, rec: { min: 45, max: 110 } },
    skill: {
      name: '波紋を込めて！',
      sp: 6,
      desc: '最下段横2列を火ドロップに変化。',
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 3, count: 1, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: {
      name: '太陽の波紋',
      desc: '火と光ドロップを同時に6個以上つなげて消すと攻撃2倍。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'fire', count: 6, value: 2, attr2: 'light' } ]
    },
    soulUpgrades: {
      '2': {
        desc: '火と光ドロップを同時に6個以上つなげて消すと攻撃2.2倍。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'fire', count: 6, value: 2.2, attr2: 'light' } ]
      },
      '5': {
        desc: '火と光ドロップを同時に5個以上つなげて消すと攻撃2.3倍。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'fire', count: 5, value: 2.3, attr2: 'light' } ]
      }
    }
  },
  5009: {
    id: 5009,
    name: '承太郎',
    rarity: 4,
    attr: 'dark',
    type: '神秘',
    maxLevel: 99,
    baseExp: 1500,
    stats: { hp: { min: 270, max: 2700 }, atk: { min: 205, max: 2050 }, rec: { min: 0, max: 0 } },
    skill: { name: 'ザ・ワールド', sp: 4, desc: '5秒間、時を止める。', effects: [ { type: 'timeStop', seconds: 5 } ] },
    leaderSkill: {
      name: '「星」のタロット',
      desc: '10コンボ以上で攻撃2倍、受けるダメージ25%軽減。',
      effects: [ { type: 'atk', condition: 'combo', count: 10, value: 2, reduce: 0.25 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '10コンボ以上で攻撃2倍、受けるダメージ30%軽減。',
        effects: [ { type: 'atk', condition: 'combo', count: 10, value: 2, reduce: 0.25 } ]
      },
      '5': {
        desc: '10コンボ以上で攻撃2倍、受けるダメージ50%軽減。',
        effects: [ { type: 'atk', condition: 'combo', count: 10, value: 2, reduce: 0.25 } ]
      }
    }
  },
  5010: {
    id: 5010,
    name: 'DIO',
    rarity: 4,
    attr: 'dark',
    type: '神秘',
    maxLevel: 99,
    baseExp: 1500,
    stats: { hp: { min: 290, max: 2741 }, atk: { min: 210, max: 2159 }, rec: { min: 0, max: 0 } },
    skill: { name: '時よ止まれッ！', sp: 5, desc: '9秒間、時を止める。', effects: [ { type: 'timeStop', seconds: 9 } ] },
    leaderSkill: {
      name: '「世界」のタロット',
      desc: '【落ちコンなし】8コンボ以上で攻撃2倍、受けるダメージ10%軽減。',
      effects: [ { type: 'atk', condition: 'combo', count: 8, value: 2, reduce: 0.1 }, { type: 'noDrop', value: true } ]
    },
    soulUpgrades: {
      '2': {
        desc: '【落ちコンなし】8コンボ以上で攻撃2倍、受けるダメージ15%軽減。',
        effects: [ { type: 'atk', condition: 'combo', count: 8, value: 2, reduce: 0.15 }, { type: 'noDrop', value: true } ]
      },
      '5': {
        desc: '【落ちコンなし】8コンボ以上で攻撃2倍、受けるダメージ20%軽減。',
        effects: [ { type: 'atk', condition: 'combo', count: 8, value: 2, reduce: 0.2 }, { type: 'noDrop', value: true } ]
      }
    }
  },
  5011: {
    id: 5011,
    name: 'ポルナレフ',
    rarity: 3,
    attr: 'water',
    type: '神秘',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 410, max: 2650 }, atk: { min: 300, max: 2000 }, rec: { min: 25, max: 50 } },
    skill: {
      name: 'シルバーチャリオッツ',
      sp: 3,
      desc: '2ターンの間、敵単体の防御力を80%ダウン。',
      effects: [ { type: 'defenseDown', target: 'single', value: 0.75, turns: 2, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: {
      name: '「戦車」のタロット',
      desc: '【落ちコンなし】水をちょうど5個消すと攻撃1.5倍、受けるダメージ10%軽減。',
      effects: [
        { type: 'atk', condition: 'exactCount', attr: 'water', count: 5, value: 1.5, reduce: 0.1 },
        { type: 'noDrop', value: true },
        { type: 'hp', value: 0.9 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '【落ちコンなし】水をちょうど5個消すと攻撃1.8倍、受けるダメージ10%軽減。',
        effects: [
          { type: 'atk', condition: 'exactCount', attr: 'water', count: 5, value: 1.8, reduce: 0.1 },
          { type: 'noDrop', value: true },
          { type: 'hp', value: 0.9 }
        ]
      },
      '5': {
        desc: '【落ちコンなし】水をちょうど5個消すと攻撃2倍、受けるダメージ10%軽減。',
        effects: [
          { type: 'atk', condition: 'exactCount', attr: 'water', count: 5, value: 2, reduce: 0.1 },
          { type: 'noDrop', value: true },
          { type: 'hp', value: 0.9 }
        ]
      }
    }
  },
  5012: {
    id: 5012,
    name: 'コハク',
    rarity: 5,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 400, max: 2400 }, atk: { min: 350, max: 2000 }, rec: { min: 20, max: 40 } },
    skill: {
      name: '烈火の華',
      sp: 2,
      desc: '火と回復ドロップをランダムで4つずつ生成。\n火と回復ドロップをロック。',
      condition: { type: 'orbBoost', attr: 'fire' },
      effects: [
        { type: 'orbChangeRandom', attr: 'fire', count: 4, message: '☠️ 毒ドロップ生成！' },
        { type: 'orbChangeRandom', attr: 'heal', count: 4 },
        { type: 'orbLock', target: 'attrs', orb_fire: true, orb_heal: true }
      ]
    },
    leaderSkill: {
      name: '黒猫の気配',
      desc: '火属性/こうげきタイプのHP1.25倍。',
      effects: [ { type: 'hp', attr: 'fire', value: 1.25 }, { type: 'hp', condition: 'type', attr: 'こうげき', value: 1.25 } ]
    },
    evolutions: [
      { to: 5013, materials: [ { item: 'puzzle13', count: 1 }, { item: 'puzzle1', count: 5 } ] },
      { to: 5052, materials: [ { item: 'puzzle22', count: 2 }, { item: 'spuzzle_22', count: 3 } ] },
      { to: 5064, materials: [ { item: 'puzzle1', count: 1 } ] }
    ]
  },
  5013: {
    id: 5013,
    name: 'コハク(覚醒)',
    rarity: 5,
    attr: 'fire',
    sub: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 400, max: 2500 }, atk: { min: 700, max: 2500 }, rec: { min: 20, max: 40 } },
    skill: {
      name: 'アークブラスト',
      sp: 4,
      desc: 'ロックを解除し、ドロップを火・回復ドロップに変化。\n1ターンの間、敵全体が木属性に変化。',
      condition: { type: 'orbBoost', attr: 'fire' },
      effects: [
        { type: 'orbUnlock', target: 'all' },
        { type: 'orbChangeMulti', orb_fire: true, orb_heal: true },
        { type: 'enemyAttrChange', turns: 1, attr: 'wood' }
      ]
    },
    leaderSkill: {
      name: 'デュアルファイア',
      desc: '火ドロップを消す度に攻撃1.1倍、受けるダメージ5%軽減。\nスキル使用時、攻撃1.3倍、受けるダメージ20%軽減。',
      effects: [
        { type: 'atk', condition: 'eraseAttr', attr: 'fire', value: 1.15, reduce: 0.05 },
        { type: 'atk', condition: 'skillUsed', value: 1.3, reduce: 0.2 },
        { type: 'expMult', value: 1.3 },
        { type: 'spCharge', size: 'medium' }
      ]
    }
  },
  5014: {
    id: 5014,
    name: 'チトセ',
    rarity: 4,
    attr: 'water',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 270, max: 2700 }, atk: { min: 220, max: 2200 }, rec: { min: 50, max: 150 } },
    skill: {
      name: '連段滝',
      sp: 3,
      desc: '最上段の横1列を水ドロップに変化。\nスキル2に変化。',
      effects: [ { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' } ],
      stages: [
        {
          name: '連段滝+',
          sp: 2,
          desc: 'ロックを解除し、最上段の横1列を水ドロップに変化。\nスキル1に変化。',
          effects: [
            { type: 'orbUnlock', target: 'all' },
            { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' }
          ]
        }
      ]
    },
    leaderSkill: {
      name: '引波の型',
      desc: '水と闇ドロップを同時に6個以上つなげて消すと攻撃と回復力2倍、2コンボ加算。',
      effects: [
        {
          type: 'atk',
          condition: 'orbConnect',
          attr: 'water',
          count: 6,
          value: 2,
          attr2: 'dark',
          recValue: 2,
          comboAdd: 2
        }
      ]
    },
    evolutions: [
      { to: 5015, materials: [ { item: 'puzzle22', count: 2 }, { item: 'spuzzle_52', count: 2 } ] },
      { to: 5053, materials: [ { item: 'spuzzle_22', count: 2 }, { item: 'puzzle52', count: 3 } ] }
    ]
  },
  5015: {
    id: 5015,
    name: 'チトセ(覚醒）',
    rarity: 5,
    attr: 'water',
    sub: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 340, max: 2800 }, atk: { min: 260, max: 2300 }, rec: { min: 40, max: 180 } },
    skill: {
      name: '漣',
      sp: 4,
      desc: '敵単体に攻撃力×50倍の水属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', value: 100, attr: 'water', target: 'single' } ]
    },
    leaderSkill: {
      name: '龍薙閃',
      desc: '水ドロップ/闇ドロップをちょうど4個つなげて消す度に攻撃1.25倍、受けるダメージ8%軽減。',
      effects: [
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'water',
          count: 4,
          value: 1.25,
          exponential: true,
          exact: true,
          reduce: 0.08
        },
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'dark',
          count: 4,
          value: 1.25,
          exponential: true,
          reduce: 0.08,
          exact: true
        }
      ]
    }
  },
  5016: {
    id: 5016,
    name: 'ナズナ',
    rarity: 4,
    attr: 'wood',
    type: 'かいふく',
    maxLevel: 75,
    baseExp: 500,
    stats: { hp: { min: 251, max: 752 }, atk: { min: 122, max: 280 }, rec: { min: 39, max: 88 } },
    skill: {
      name: 'みんな頼んだ！',
      sp: 1,
      desc: '敵単体に攻撃力×3倍の木属性攻撃。',
      effects: [ { type: 'damageSelfAtkMult', target: 'single', value: 3, attr: 'wood' } ]
    },
    leaderSkill: {
      name: 'バランスのソウル',
      desc: 'バランスタイプの攻撃1.5倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'バランス', value: 1.5 } ]
    },
    evolutions: [ { to: 5017, materials: [ { item: 'puzzle33', count: 1 }, { item: 'puzzle43', count: 1 } ] } ]
  },
  5017: {
    id: 5017,
    name: 'ナズナ(覚醒)',
    rarity: 5,
    attr: 'wood',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 260, max: 2600 }, atk: { min: 60, max: 1100 }, rec: { min: 100, max: 300 } },
    skill: {
      name: 'ハグしてドカン',
      sp: 7,
      desc: '最上段横2列を木と光ドロップに変化。',
      cutin: true,
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'wood' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'light' }
      ]
    },
    leaderSkill: { name: 'なにがでるかな？', desc: 'ダンジョン潜入時にリーダー/フレンドの時、タマゴドロップ率が少し上昇。', effects: [] }
  },
  5018: {
    id: 5018,
    name: 'セイナ',
    rarity: 4,
    attr: 'light',
    type: 'バランス',
    maxLevel: 75,
    baseExp: 1500,
    stats: { hp: { min: 285, max: 2850 }, atk: { min: 180, max: 1850 }, rec: { min: 150, max: 200 } },
    skill: {
      name: '廻風剣舞',
      sp: 6,
      desc: '1ターンの間、光属性の攻撃が1.5倍。\n1ターンの間、操作時間が2秒延長。',
      effects: [
        { type: 'atkBuff', attr: 'light', value: 1.5, turns: 1 },
        { type: 'moveTimeBuff', turns: 1, seconds: 2, mult: 1 }
      ]
    },
    leaderSkill: {
      name: '裂風撃',
      desc: '木ドロップの2コンボ以上で攻撃1.4倍、受けるダメージ5%軽減。\n5色同時に消すと攻撃1.4倍。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'wood', count: 2, value: 1.4, reduce: 0.05 },
        { type: 'atk', condition: 'colorCount', count: 5, value: 1.4 }
      ]
    },
    evolutions: [ { to: 5019, materials: [ { item: 'puzzle43', count: 1 }, { item: 'spuzzle_22', count: 3 } ] } ]
  },
  5019: {
    id: 5019,
    name: 'セイナ(覚醒)',
    rarity: 5,
    attr: 'light',
    sub: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 1500,
    stats: { hp: { min: 350, max: 3350 }, atk: { min: 270, max: 1600 }, rec: { min: 140, max: 240 } },
    skill: {
      name: '旋・二重奏！',
      sp: 4,
      desc: 'ドロップを5属性＋回復ドロップに変化。\n1ターンの間、敵全体に攻撃。',
      cutin: true,
      effects: [ { type: 'orbChange5ColorHeal' }, { type: 'allAttackBuff', turns: 1 } ]
    },
    leaderSkill: {
      name: '無名の剣術',
      desc: '光ドロップの2コンボ以上で攻撃1.4倍、受けるダメージ5%軽減。\n5色同時に消すと攻撃1.4倍。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 1.4, reduce: 0.05 },
        { type: 'atk', condition: 'colorCount', count: 5, value: 1.4 }
      ]
    }
  },
  5020: {
    id: 5020,
    name: 'エレノア',
    rarity: 5,
    attr: 'wood',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 25500,
    stats: { hp: { min: 200, max: 3500 }, atk: { min: 500, max: 2500 }, rec: { min: 50, max: 250 } },
    skill: {
      name: 'フリーダムペイント',
      sp: 3,
      desc: '左の縦1列を木ドロップに変化、右は闇ドロップに変化。\n木・闇・回復ドロップをロック。',
      cutin: true,
      effects: [
        { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'wood' },
        { type: 'orbChangeLine', dir: 'col', index: 5, count: 1, attr: 'dark' },
        { type: 'orbLock', target: 'attrs', orb_wood: true, orb_dark: true, orb_heal: true }
      ]
    },
    leaderSkill: {
      name: 'フローラルストーム',
      desc: '木ドロップ/闇ドロップをちょうど5個つなげて消す度に攻撃1.6倍。\nかいふくタイプの回復力1.2倍、SP上限が上がる。',
      effects: [
        { type: 'atk', condition: 'connectEach', attr: 'wood', count: 5, value: 1.6, exponential: true, exact: true },
        { type: 'atk', condition: 'connectEach', attr: 'dark', count: 5, value: 1.6, exponential: true, exact: true },
        { type: 'rec', condition: 'type', attr: 'かいふく', value: 1.2 },
        { type: 'coinMult', value: 1.5 },
        { type: 'spCapUp', value: 10 }
      ]
    },
    evolutions: [
      { to: 5021, materials: [ { item: 'puzzle32', count: 2 }, { item: 'puzzle33', count: 1 } ] },
      { to: 5062, materials: [ { item: 'spuzzle_32', count: 3 }, { item: 'puzzle3', count: 1 } ] }
    ]
  },
  5021: {
    id: 5021,
    name: 'エレノア(覚醒)',
    rarity: 5,
    attr: 'wood',
    sub: 'wood',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 600, max: 4000 }, atk: { min: 200, max: 1800 }, rec: { min: 100, max: 500 } },
    skill: {
      name: 'ロケットパーティー',
      sp: 5,
      desc: 'ドロップを木・闇ドロップに変化、敵全体に追加攻撃。\n1ターンの間、敵全体が水属性に変化。',
      cutin: true,
      effects: [
        { type: 'orbChangeMulti', orb_wood: true, orb_dark: true },
        { type: 'damagePartyAtkMult', target: 'all', value: 10, attr: 'poison' },
        { type: 'enemyAttrChange', turns: 1, attr: 'water' }
      ]
    },
    leaderSkill: {
      name: 'エレガントチェイン',
      desc: '木ドロップ/闇ドロップをちょうど5個つなげて消す度に攻撃1.6倍、受けるダメージ8%軽減。\n木と闇ドロップを同時に5個以上つなげて消すと1コンボ加算。',
      effects: [
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'wood',
          count: 5,
          value: 1.6,
          exponential: true,
          reduce: 0.08,
          exact: true
        },
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'dark',
          count: 6,
          value: 1.6,
          exponential: true,
          exact: true,
          reduce: 0.08
        },
        { type: 'atk', condition: 'orbConnect', attr: 'wood', count: 5, value: 1, attr2: 'dark', comboAdd: 1 },
        { type: 'eggDropUp', value: 20 },
        { type: 'spCharge', size: 'medium' },
        { type: 'moveTimeFixed', value: 5000 }
      ]
    }
  },
  5022: {
    id: 5022,
    name: 'ニコ',
    rarity: 3,
    attr: 'fire',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 400, max: 2500 }, atk: { min: 50, max: 1000 }, rec: { min: 200, max: 600 } },
    skill: {
      name: 'CSAR',
      sp: 5,
      desc: 'HPを最大HPの50%回復。\nバインドを5ターン回復。',
      effects: [ { type: 'heal', value: 0.5 }, { type: 'bindRecover', turns: 5 } ]
    },
    leaderSkill: {
      name: 'ブロークンアロー',
      desc: '火と光ドロップを同時に5個以上つなげて消すと攻撃1.4倍、1コンボ加算。\nかいふくタイプの回復力1.2倍、攻撃は1.5倍。',
      effects: [
        { type: 'atk', condition: 'orbConnect', attr: 'fire', count: 5, value: 1.4, attr2: 'light', comboAdd: 1 },
        { type: 'rec', condition: 'type', attr: 'かいふく', value: 1.25 },
        { type: 'atk', condition: 'type', attr: 'かいふく', value: 1.5 }
      ]
    }
  },
  5023: {
    id: 5023,
    name: 'ノア',
    rarity: 5,
    attr: 'water',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 100000,
    stats: { hp: { min: 500, max: 2800 }, atk: { min: 430, max: 1600 }, rec: { min: 150, max: 400 } },
    skill: {
      name: '記録はスピードが命ですから',
      sp: 4,
      desc: '1ターンの間、操作時間が1秒延長。\n全ドロップのロックを解除。',
      effects: [ { type: 'moveTimeBuff', turns: 1, seconds: 1, mult: 1 }, { type: 'orbUnlock', target: 'all' } ]
    },
    leaderSkill: {
      name: '書記のこだわり',
      desc: 'L字消しする度に攻撃1.4倍、受けるダメージ3%軽減。',
      effects: [ { type: 'atk', condition: 'lShapes', value: 1.4, exponential: true, reduce: 0.03 } ]
    }
  },
  5024: {
    id: 5024,
    name: 'ココロ',
    rarity: 3,
    attr: 'water',
    type: '神秘',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 650, max: 3200 }, atk: { min: 200, max: 1600 }, rec: { min: 150, max: 300 } },
    skill: {
      name: '水中ブリーチング',
      sp: 4,
      desc: '敵単体の行動を1ターン遅らせる。\n1ターンの間、火と木属性の攻撃が激減。',
      effects: [
        { type: 'enemyDelay', target: 'single', turns: 1 },
        { type: 'atkBuff', attr: 'fire', value: 0.1, turns: 1 },
        { type: 'atkBuff', attr: 'wood', value: 0.1, turns: 1 }
      ]
    },
    leaderSkill: {
      name: 'ダイビング、開始！',
      desc: '神秘タイプのHP1.2倍。\nスキル使用時、攻撃1.8倍。',
      effects: [
        { type: 'hp', condition: 'type', attr: '神秘', value: 1.2 },
        { type: 'atk', condition: 'skillUsed', value: 1.8 }
      ]
    }
  },
  5025: {
    id: 5025,
    name: 'アイリ',
    rarity: 5,
    attr: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 500, max: 2700 }, atk: { min: 430, max: 2000 }, rec: { min: 170, max: 330 } },
    skill: {
      name: 'チョコミントな音の階段',
      sp: 5,
      desc: '2ターンの間、木と闇ドロップが少し落ちやすくなる。\n2ターンの間、落ちコンなし。',
      effects: [
        { type: 'orbSpawnBoost2', attr: 'wood', rate: 0.05, attr2: 'dark', rate2: 0.05, turns: 2 },
        { type: 'noFallBuff', turns: 2 }
      ]
    },
    leaderSkill: {
      name: '幸せのメロディ',
      desc: '毒ダメージを無効化。\n木属性の回復力1.3倍。',
      effects: [ { type: 'poisonImmune', value: true }, { type: 'rec', attr: 'wood', value: 1.3 } ]
    }
  },
  5026: {
    id: 5026,
    name: 'ハレ',
    rarity: 5,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 1000,
    stats: { hp: { min: 550, max: 2350 }, atk: { min: 550, max: 2350 }, rec: { min: 150, max: 300 } },
    skill: {
      name: '広がる温もり',
      sp: 6,
      desc: '毒とお邪魔ドロップのロックを解除し、お邪魔ドロップを木ドロップに変化。\n毒ドロップを闇ドロップに変化。',
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [
        { type: 'orbUnlock', target: 'attrs', orb_ojama: true, orb_poison: true },
        { type: 'orbConvert', from: 'ojama', to: 'wood' },
        { type: 'orbConvert', from: 'poison', to: 'dark' }
      ]
    },
    leaderSkill: {
      name: 'EMPドローン展開',
      desc: 'こうげきタイプの攻撃1.5倍。',
      effects: [ { type: 'moveTimeAdd', value: 1 }, { type: 'atk', condition: 'type', attr: 'こうげき', value: 1.5 } ]
    }
  },
  5027: {
    id: 5027,
    name: 'コタマ',
    rarity: 3,
    attr: 'light',
    type: '神秘',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 500, max: 2700 }, atk: { min: 300, max: 1900 }, rec: { min: 100, max: 300 } },
    skill: {
      name: '傍受開始',
      sp: 4,
      desc: '1ターンの間、神秘タイプの攻撃が1.5倍。\n',
      effects: [
        { type: 'atkBuff', value: 1.5, turns: 1, monType: '神秘' },
        { type: 'atkBuff', attr: 'fire', value: 0.01, turns: 1 },
        { type: 'atkBuff', attr: 'wood', value: 0.01, turns: 1 }
      ]
    },
    leaderSkill: {
      name: '電波干渉',
      desc: '3色以上同時に消すと攻撃1.4倍。\nHP50%以下で攻撃1.4倍。',
      effects: [
        { type: 'atk', condition: 'colorCount', count: 3, value: 1.4 },
        { type: 'atk', condition: 'hpBelow', threshold: 0.5, value: 1.4 }
      ]
    }
  },
  5028: {
    id: 5028,
    name: 'ヒフミ',
    rarity: 5,
    attr: 'light',
    type: '神秘',
    maxLevel: 99,
    baseExp: 1500,
    stats: { hp: { min: 500, max: 2600 }, atk: { min: 300, max: 2200 }, rec: { min: 100, max: 250 } },
    skill: {
      name: 'AP弾装填',
      sp: 4,
      desc: 'ドロップを光・回復ドロップに変化。\n1ターンの間、属性吸収を無効化。',
      condition: { type: 'orbBoost', attr: 'light' },
      effects: [ { type: 'orbChangeMulti', orb_heal: true, orb_light: true }, { type: 'absorbVoid', turns: 1 } ]
    },
    leaderSkill: {
      name: 'ペロロ様の応援',
      desc: '神秘タイプの回復力1.5倍。\n7コンボ以上で攻撃1.5倍。',
      effects: [
        { type: 'atk', attr: 'fire', value: 0.1 },
        { type: 'rec', condition: 'type', attr: '神秘', value: 1.5 },
        { type: 'atk', condition: 'combo', count: 7, value: 1.5 }
      ]
    }
  },
  5029: {
    id: 5029,
    name: 'アズサ',
    rarity: 3,
    attr: 'dark',
    type: '神秘',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 800, max: 4250 }, atk: { min: 250, max: 1800 }, rec: { min: 50, max: 150 } },
    skill: {
      name: 'Macte Virtute',
      sp: 2,
      desc: '光と闇ドロップをランダムで2つずつ生成。\n1ターンの間、神秘タイプ以外の攻撃が激減。',
      effects: [
        { type: 'orbChangeRandom', attr: 'light', count: 2, message: '☠️ 毒ドロップ生成！' },
        { type: 'orbChangeRandom', attr: 'dark', count: 2 },
        { type: 'atkBuff', monType: 'バランス', value: 0.01, turns: 1 },
        { type: 'atkBuff', monType: 'こうげき', value: 0.01, turns: 1 },
        { type: 'atkBuff', monType: 'たいりょく', value: 0.01, turns: 1 },
        { type: 'atkBuff', monType: 'かいふく', value: 0.01, turns: 1 }
      ]
    },
    leaderSkill: {
      name: 'Fortiter',
      desc: '神秘タイプの攻撃1.5倍。\nスキル使用時、攻撃1.4倍。',
      effects: [
        { type: 'atk', condition: 'type', attr: '神秘', value: 1.5 },
        { type: 'atk', condition: 'skillUsed', value: 1.4 }
      ]
    }
  },
  5030: {
    id: 5030,
    name: 'ヒメ',
    rarity: 5,
    attr: 'fire',
    sub: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 7500,
    stats: { hp: { min: 500, max: 2750 }, atk: { min: 400, max: 2150 }, rec: { min: 150, max: 300 } },
    skill: {
      name: '気功修練',
      sp: 2,
      desc: '4ターンの間、火と水ドロップが少し落ちやすくなる。',
      cutin: true,
      effects: [
        { type: 'orbSpawnBoost2', attr: 'fire', rate: 0.15, attr2: 'water', rate2: 0.15, turns: 4 },
        { type: 'atkBuff', monType: '神秘', value: 0.001, turns: 99 }
      ]
    },
    leaderSkill: {
      name: 'エネルギー保存',
      desc: '火ドロップを消す度に攻撃1.1倍。\n水ドロップを消す度に受けるダメージ8%軽減。',
      effects: [
        { type: 'atk', condition: 'eraseAttr', attr: 'fire', value: 1.1 },
        { type: 'atk', condition: 'eraseAttr', attr: 'water', value: 1, reduce: 0.08 }
      ]
    }
  },
  5031: {
    id: 5031,
    name: 'ユメ',
    rarity: 5,
    attr: 'water',
    sub: 'wood',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 7500,
    stats: { hp: { min: 700, max: 3100 }, atk: { min: 150, max: 1300 }, rec: { min: 100, max: 500 } },
    skill: {
      name: 'お手伝い完璧',
      sp: 2,
      desc: '1ターンの間、回復力が1.5倍、敵全体が火属性に変化。\n水・木・回復ドロップをロック。',
      cutin: true,
      effects: [
        { type: 'recMult', turns: 1, value: 1.5 },
        { type: 'enemyAttrChange', turns: 1, attr: 'fire' },
        { type: 'orbLock', target: 'attrs', orb_water: true, orb_wood: true, orb_heal: true }
      ]
    },
    leaderSkill: {
      name: '白沢よ、福を与えよ',
      desc: '【落ちコンなし】水ドロップ/木ドロップをちょうど4個つなげて消す度に攻撃1.2倍、受けるダメージ8%軽減。',
      effects: [
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'water',
          count: 4,
          value: 1.25,
          exponential: true,
          reduce: 0.08,
          exact: true
        },
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'wood',
          count: 4,
          value: 1.25,
          exponential: true,
          exact: true,
          reduce: 0.08
        },
        { type: 'noDrop', value: true },
        { type: 'expMult', value: 1.2 }
      ]
    },
    evolutions: [ { to: 5032, materials: [ { item: 'puzzle23', count: 1 }, { item: 'puzzle33', count: 2 } ] } ]
  },
  5032: {
    id: 5032,
    name: 'ユメ（白澤）',
    rarity: 5,
    attr: 'water',
    sub: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 20000,
    stats: { hp: { min: 750, max: 3100 }, atk: { min: 1000, max: 1800 }, rec: { min: 250, max: 600 } },
    skill: {
      name: '急急如律令！！',
      sp: 4,
      desc: 'ドロップを水・木・回復ドロップに変化。',
      effects: [ { type: 'orbChangeMulti', orb_heal: true, orb_wood: true, orb_water: true } ]
    },
    leaderSkill: {
      name: '禍福倚伏',
      desc: '水ドロップか木ドロップをちょうど5個消すと攻撃1.5倍、受けるダメージ8%軽減。',
      effects: [
        { type: 'expMult', value: 2 },
        { type: 'eggDropUp', value: 15 },
        { type: 'atk', attr: 'wood', value: 1.5 },
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'water',
          count: 5,
          value: 1.59,
          exponential: true,
          comboAdd: 0.08
        },
        { type: 'atk', condition: 'connectEach', attr: 'wood', count: 2, value: 1.59, exponential: true }
      ]
    }
  },
  5033: {
    id: 5033,
    name: 'ルル',
    rarity: 1,
    attr: 'wood',
    sub: 'dark',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 7500,
    stats: { hp: { min: 150, max: 3100 }, atk: { min: 50, max: 1300 }, rec: { min: 350, max: 650 } },
    skill: {
      name: '癒しの粘液',
      sp: 2,
      desc: '1ターンの間、回復力が1.5倍。\n毒とお邪魔ドロップのロックを解除し、左上に回復を逆L字型に生成。',
      cutin: true,
      effects: [
        { type: 'recMult', turns: 1, value: 1.5 },
        { type: 'orbUnlock', target: 'attrs', orb_ojama: true, orb_poison: true },
        { type: 'orbChangeReverseL', attr: 'heal' }
      ]
    },
    leaderSkill: {
      name: '粘着スライム',
      desc: 'かいふくタイプの回復力1.2倍。\nチームの総レア度が26以上の場合、木属性の攻撃力が2.3倍。',
      effects: [
        { type: 'rec', condition: 'type', attr: 'かいふく', value: 1.2 },
        { type: 'rarity', condition: 'totalAbove', threshold: 26, atk: true, value: 2.3, attr: 'wood' },
        { type: 'eggDropUp', value: 8 }
      ]
    }
  },
  5034: {
    id: 5034,
    name: 'ボニー',
    rarity: 4,
    attr: 'light',
    sub: 'fire',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 7500,
    stats: { hp: { min: 250, max: 2500 }, atk: { min: 250, max: 2000 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'インシークレット',
      sp: 4,
      desc: '1ターンの間、高速ルーレットを1つ生成し、操作時間2倍。\n敵単体の行動を1ターン遅らせる。',
      cutin: true,
      condition: { type: 'orbBoost', attr: 'heal' },
      effects: [
        { type: 'roulette', turns: 1, count: 1, sec: '0.5' },
        { type: 'moveTimeBuff', turns: 1, seconds: 0, mult: 2 },
        { type: 'enemyDelay', target: 'single', turns: 1 }
      ]
    },
    leaderSkill: {
      name: '真実への鍵',
      desc: '【落ちコンなし】4色以上同時に消すと攻撃倍率上昇、最大2.3倍。',
      effects: [
        { type: 'atk', condition: 'colorRamp', count: 4, healCounts: true, value: 1.2, maxValue: 2.1 },
        { type: 'noDrop', value: true }
      ]
    }
  },
  5035: {
    id: 5035,
    name: 'パッドマン',
    rarity: 4,
    attr: 'dark',
    sub: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 700, max: 2900 }, atk: { min: 700, max: 2450 }, rec: { min: -800, max: -800 } },
    skill: {
      name: 'マジで怒ったぞ',
      sp: 7,
      desc: '1ターンの間、敵単体の防御力を100%ダウン。',
      cutin: true,
      effects: [ { type: 'defenseDown', target: 'single', value: 1, turns: 1, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: { name: '自己主張なし', desc: '闇属性の全パラメータが1.2倍。', effects: [ { type: 'allStat', attr: 'dark', value: 1.2 } ] }
  },
  5036: {
    id: 5036,
    name: 'ミサキ',
    rarity: 4,
    attr: 'fire',
    sub: 'wood',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 7500,
    stats: { hp: { min: 300, max: 2150 }, atk: { min: 600, max: 2700 }, rec: { min: 10, max: 100 } },
    skill: { name: '桜裂空斬', sp: 1, desc: '敵全体に100の固定ダメージ。', effects: [ { type: 'damageAll', target: 'all', value: 100 } ] },
    leaderSkill: {
      name: '剣気',
      desc: '【落ちコンなし】7コンボ以上で攻撃1.5倍。\nチームのレア度が全員同じ場合、HPと攻撃力が1.1倍。',
      effects: [
        { type: 'atk', condition: 'combo', count: 7, value: 1.5 },
        { type: 'noDrop', value: true },
        { type: 'rarity', condition: 'allSame', atk: true, value: 1.1, hp: true }
      ]
    },
    evolutions: [ { to: 5037, materials: [ { item: 'puzzle13', count: 1 }, { item: 'puzzle23', count: 2 } ] } ]
  },
  5037: {
    id: 5037,
    name: 'ミサキ（真龍御札）',
    rarity: 5,
    attr: 'fire',
    sub: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 300, max: 2000 }, atk: { min: 900, max: 2900 }, rec: { min: 10, max: 100 } },
    skill: {
      name: 'ガオー切り',
      sp: 6,
      desc: '1ターンの間、こうげきタイプの攻撃が2倍。',
      cutin: true,
      condition: { type: 'battleAfter', value: 4 },
      effects: [ { type: 'atkBuff', value: 2, turns: 1, monType: 'こうげき' } ]
    },
    leaderSkill: {
      name: '真龍の力',
      desc: 'ドロップをちょうど4個消す度に攻撃1.1倍。',
      effects: [ { type: 'atk', condition: 'exact4', value: 1.1, exponential: true } ]
    }
  },
  5038: {
    id: 5038,
    name: '天川真夢梓',
    rarity: 5,
    attr: 'water',
    sub: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 12500,
    stats: { hp: { min: 600, max: 2700 }, atk: { min: 600, max: 2300 }, rec: { min: 100, max: 200 } },
    skill: {
      name: '連鎖反応',
      sp: 2,
      desc: '【3ターン後に発動】水ドロップと闇ドロップをランダムで3つずつ生成、\n1ターンの間、自分の攻撃力が1.2倍。',
      cutin: true,
      effects: [
        {
          type: 'delayedEffect',
          turns: 3,
          desc: '水と闇ドロップをランダムで3つずつ生成、1ターンの間、自分の攻撃力が1.2倍',
          effects: [
            { type: 'orbChangeRandom', attr: 'water', count: 3 },
            { type: 'orbChangeRandom', attr: 'dark', count: 3 },
            { type: 'selfAtkBuff', target: 'self', value: 1.2, turns: 1 }
          ]
        }
      ]
    },
    leaderSkill: {
      name: '水海の主',
      desc: '水と闇のドロップを同時に6個以上つなげて消すと攻撃2倍、1コンボ加算。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'water', count: 6, value: 2, attr2: 'dark', comboAdd: 1 } ]
    }
  },
  5039: {
    id: 5039,
    name: 'ジャスミン',
    rarity: 5,
    attr: 'wood',
    sub: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 690, max: 2600 }, atk: { min: 700, max: 2350 }, rec: { min: 10, max: 100 } },
    skill: {
      name: 'オーバードライブ',
      sp: 3,
      desc: '水と木ドロップをランダムで3つずつ生成。',
      cutin: true,
      effects: [ { type: 'orbChangeRandom', attr: 'water', count: 3 }, { type: 'orbChangeRandom', attr: 'wood', count: 3 } ]
    },
    leaderSkill: {
      name: 'チャージステップ',
      desc: '水ドロップ/木ドロップの2コンボ以上で攻撃1.5倍、受けるダメージ5%軽減。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'water', count: 2, value: 1.5, reduce: 0.05 },
        { type: 'atk', condition: 'attrCombos', attr: 'wood', count: 2, value: 1.5, reduce: 0.05 }
      ]
    }
  },
  5040: {
    id: 5040,
    name: 'リン',
    rarity: 5,
    attr: 'light',
    sub: 'light',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 500, max: 3350 }, atk: { min: 50, max: 500 }, rec: { min: 75, max: 150 } },
    skill: {
      name: 'ライフ・ブック',
      sp: 1,
      desc: '敵単体に味方のレベルに比例した光属性攻撃。',
      cutin: true,
      effects: [ { type: 'damagePartyAtkMult', target: 'single', value: 0.3, attr: 'light' } ]
    },
    leaderSkill: { name: '調査結果', desc: '全属性の攻撃1.1倍。', effects: [ { type: 'atk', value: 1.2 }, { type: 'coinMult', value: 1.1 } ] }
  },
  5041: {
    id: 5041,
    name: 'サイクス',
    rarity: 5,
    attr: 'dark',
    sub: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 15000,
    stats: { hp: { min: 500, max: 3350 }, atk: { min: 225, max: 500 }, rec: { min: 75, max: 250 } },
    skill: {
      name: 'アビサルゾーン',
      sp: 5,
      desc: '敵全体の行動を1ターン遅らせる。\n毒とお邪魔ドロップを回復ドロップに変化。',
      cutin: true,
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [
        { type: 'enemyDelay', target: 'all', turns: 1 },
        { type: 'orbConvert', from: 'ojama', to: 'heal' },
        { type: 'orbConvert', from: 'poison', to: 'heal' }
      ]
    },
    leaderSkill: {
      name: 'テンタクルアビス',
      desc: '闇ドロップを消す度に攻撃1.1倍、回復1.05倍。',
      effects: [
        { type: 'atk', condition: 'eraseAttr', attr: 'dark', value: 1.19, recValue: 1.05 },
        { type: 'eggDropUp', value: 10 }
      ]
    }
  },
  5042: {
    id: 5042,
    name: 'フユカ',
    rarity: 5,
    attr: 'fire',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 400, max: 2300 }, atk: { min: 300, max: 2100 }, rec: { min: 50, max: 100 } },
    skill: {
      name: 'チェンジハート・火+',
      sp: 2,
      desc: '木ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'wood', to: 'heal' } ]
    },
    leaderSkill: {
      name: 'レイジングソウル',
      desc: '火属性の全パラメータが1.2倍。\nSPの上限が3アップ（最大13）。',
      effects: [
        { type: 'allStat', attr: 'fire', value: 1.28 },
        { type: 'spCapUp', value: 3 },
        { type: 'spCharge', size: 'medium' },
        { type: 'eggDropUp', value: 10 }
      ]
    },
    evolutions: [ { to: 5043, materials: [ { item: 'puzzle1', count: 3 }, { item: 'spuzzle_22', count: 2 } ] } ]
  },
  5043: {
    id: 5043,
    name: 'フユカ(覚醒)',
    rarity: 5,
    attr: 'fire',
    sub: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 25500,
    stats: { hp: { min: 500, max: 2750 }, atk: { min: 500, max: 2450 }, rec: { min: 20, max: 100 } },
    skill: {
      name: '閃火の心',
      sp: 2,
      desc: 'HPが最大HPの20%減る。\n火と水ドロップをランダムで4つずつ生成。',
      cutin: true,
      condition: { type: 'orbBoost', attr: 'fire' },
      effects: [
        { type: 'selfDamage', mode: 'percent', value: 0.2 },
        { type: 'orbChangeRandom', attr: 'fire', count: 4 },
        { type: 'orbChangeRandom', attr: 'water', count: 4 }
      ]
    },
    leaderSkill: {
      name: 'マーシャルヒーツ',
      desc: '火ドロップ/水ドロップを消す度に攻撃1.1倍。',
      effects: [
        { type: 'atk', condition: 'eraseAttr', attr: 'fire', value: 1.19 },
        { type: 'atk', condition: 'eraseAttr', attr: 'water', value: 1.19 },
        { type: 'eggDropUp', value: 10 },
        { type: 'spCharge', size: 'medium' }
      ]
    }
  },
  5044: {
    id: 5044,
    name: 'フリージア',
    rarity: 5,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 50,
    baseExp: 12500,
    stats: { hp: { min: 1200, max: 4800 }, atk: { min: 300, max: 1600 }, rec: { min: 100, max: 200 } },
    skill: {
      name: '激情戦斧',
      sp: 2,
      desc: 'ロックを解除し、バインドを全回復。',
      effects: [ { type: 'orbUnlock', target: 'all' }, { type: 'bindRecover', turns: 99 } ]
    },
    leaderSkill: {
      name: 'ウォーターコンボ・超',
      desc: '水ドロップの2コンボ以上で攻撃2倍、受けるダメージ10%軽減。\nSPの上限が5アップ（最大15）。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'water', count: 2, value: 2.1, reduce: 0.15 },
        { type: 'spCapUp', value: 5 }
      ]
    },
    bindImmune: true,
    evolutions: [
      { to: 5045, materials: [ { item: 'puzzle22', count: 2 }, { item: 'puzzle2', count: 3 } ] },
      { to: 5054, materials: [ { item: 'spuzzle_22', count: 2 }, { item: 'spuzzle_12', count: 2 } ] }
    ]
  },
  5045: {
    id: 5045,
    name: 'フリージア（覚醒）',
    rarity: 5,
    attr: 'water',
    sub: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 12500,
    stats: { hp: { min: 600, max: 2300 }, atk: { min: 600, max: 2500 }, rec: { min: 30, max: 200 } },
    skill: {
      name: '霜華乱咲',
      sp: 3,
      desc: '7秒間、時を止める。\n左上に水を逆L字型に生成。',
      cutin: true,
      effects: [ { type: 'timeStop', seconds: 8 }, { type: 'orbChangeReverseL', attr: 'water' } ]
    },
    leaderSkill: {
      name: '氷鋒斧踏',
      desc: '水ドロップ/闇ドロップをちょうど5個つなげて消す度に攻撃1.3倍。\nバランスタイプのHP1.2倍。',
      effects: [
        { type: 'atk', condition: 'connectEach', attr: 'water', count: 5, value: 1.2, exponential: true, exact: true },
        { type: 'atk', condition: 'connectEach', attr: 'dark', count: 5, value: 1.1, exponential: true, exact: true },
        { type: 'hp', condition: 'type', attr: 'バランス', value: 1.2 }
      ]
    }
  },
  5046: {
    id: 5046,
    name: 'ティリア',
    rarity: 5,
    attr: 'light',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 10000,
    stats: { hp: { min: 1000, max: 2500 }, atk: { min: 500, max: 2000 }, rec: { min: 50, max: 300 } },
    skill: {
      name: '護りの力・光',
      sp: 5,
      desc: '1ターンの間、ダメージを無効化。',
      condition: { type: 'orbBoost', attr: 'light' },
      effects: [ { type: 'dmgReductionBuff', turns: 1, value: 1 } ]
    },
    leaderSkill: {
      name: '護りの力・祝',
      desc: '光属性のHP1.7倍。\nスキル使用時、攻撃1.3倍。',
      effects: [ { type: 'hp', attr: 'light', value: 1.7 }, { type: 'atk', condition: 'skillUsed', value: 1.3 } ]
    },
    evolutions: [
      { to: 5047, materials: [ { item: 'puzzle42', count: 1 }, { item: 'spuzzle_4', count: 4 } ] },
      { to: 5055, materials: [ { item: 'spuzzle_4', count: 2 }, { item: 'spuzzle_22', count: 3 } ] }
    ]
  },
  5047: {
    id: 5047,
    name: 'ティリア（覚醒）',
    rarity: 5,
    attr: 'light',
    sub: 'light',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 1200, max: 4500 }, atk: { min: 250, max: 1500 }, rec: { min: 25, max: 100 } },
    skill: {
      name: '閃光の加護',
      sp: 2,
      desc: '20ターンの間、光ドロップが少し落ちやすくなる。',
      effects: [ { type: 'orbSpawnBoost', attr: 'light', rate: 0.15, turns: 20 } ]
    },
    leaderSkill: { name: '聖誓・光明賛歌', desc: 'スキル使用時、攻撃1.8倍。', effects: [ { type: 'atk', condition: 'skillUsed', value: 1.8 } ] }
  },
  5048: {
    id: 5048,
    name: 'キャラメル',
    rarity: 4,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 12500,
    stats: { hp: { min: 1200, max: 3800 }, atk: { min: 300, max: 1600 }, rec: { min: 100, max: 200 } },
    skill: {
      name: '共鳴する音色',
      sp: 2,
      desc: '4ターンの間、光と闇ドロップが少し落ちやすくなる。',
      effects: [ { type: 'orbSpawnBoost2', attr: 'light', rate: 0.15, attr2: 'dark', rate2: 0.15, turns: 4 } ]
    },
    leaderSkill: {
      name: 'ノリノリセッション',
      desc: '闇ドロップを消す度に攻撃1.2倍。',
      effects: [
        { type: 'atk', condition: 'eraseAttr', attr: 'dark', value: 1.25 },
        { type: 'spCharge', size: 'medium' },
        { type: 'eggDropUp', value: 10 }
      ]
    },
    evolutions: [
      { to: 5049, materials: [ { item: 'puzzle42', count: 2 }, { item: 'puzzle52', count: 2 } ] },
      { to: 5056, materials: [ { item: 'spuzzle_42', count: 2 }, { item: 'puzzle43', count: 1 } ] }
    ]
  },
  5049: {
    id: 5049,
    name: 'キャラメル(覚醒)',
    rarity: 5,
    attr: 'dark',
    sub: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 600, max: 3000 }, atk: { min: 300, max: 2300 }, rec: { min: 50, max: 200 } },
    skill: {
      name: 'ファントムノーツ',
      sp: 2,
      desc: 'HPが最大HPの20%減る。\n光と闇ドロップをランダムで4つずつ生成。',
      effects: [
        { type: 'selfDamage', mode: 'percent', value: 0.2 },
        { type: 'orbChangeRandom', attr: 'light', count: 4 },
        { type: 'orbChangeRandom', attr: 'dark', count: 4 }
      ]
    },
    leaderSkill: {
      name: '堕天使降臨',
      desc: '【落ちコンなし】\n光ドロップ/闇ドロップをちょうど4個つなげて消す度に攻撃1.4倍。',
      effects: [
        { type: 'atk', condition: 'connectEach', attr: 'light', count: 4, value: 1.4, exponential: true, exact: true },
        { type: 'atk', condition: 'connectEach', attr: 'dark', count: 4, value: 1.4, exponential: true, exact: true },
        { type: 'noDrop', value: true },
        { type: 'eggDropUp', value: 15 }
      ]
    }
  },
  5050: {
    id: 5050,
    name: 'ミスティ',
    rarity: 4,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 50,
    baseExp: 12500,
    stats: { hp: { min: 1200, max: 3800 }, atk: { min: 300, max: 1600 }, rec: { min: 100, max: 200 } },
    skill: {
      name: '代わりによろしく★',
      sp: 2,
      desc: '1ターンの間、闇ドロップが落ちやすくなる。\n【1ターン後に発動】HPを最大HPの50%回復。',
      effects: [
        { type: 'orbSpawnBoost', attr: 'dark', rate: 0.3, turns: 1 },
        { type: 'delayedEffect', turns: 1, desc: 'HPを最大HPの50%回復', effects: [ { type: 'heal', value: 0.5 } ] }
      ]
    },
    leaderSkill: {
      name: '流星のように★',
      desc: 'SPの上限が5アップ（最大15）。',
      effects: [
        { type: 'spCapUp', value: 5 },
        { type: 'spCharge', size: 'medium' },
        { type: 'eggDropUp', value: 5 },
        { type: 'allStat', attr: 'dark', value: 1.5 }
      ]
    },
    evolutions: [
      { to: 5051, materials: [ { item: 'puzzle53', count: 1 }, { item: 'puzzle52', count: 2 } ] },
      { to: 5065, materials: [ { item: 'puzzle52', count: 2 }, { item: 'puzzle12', count: 2 } ] }
    ]
  },
  5051: {
    id: 5051,
    name: 'ミスティ(覚醒)',
    rarity: 5,
    attr: 'dark',
    sub: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 12500,
    stats: { hp: { min: 600, max: 2300 }, atk: { min: 600, max: 2200 }, rec: { min: 100, max: 400 } },
    skill: {
      name: 'ベストショット',
      sp: 2,
      desc: 'HPを最大HPの75%回復。',
      cutin: true,
      condition: { type: 'hpBelow', value: 10 },
      effects: [ { type: 'heal', value: 0.75 } ]
    },
    leaderSkill: {
      name: '寝ない子だ～れだ★',
      desc: 'HP3%以下で攻撃2.5倍。',
      effects: [
        { type: 'eggDropUp', value: 20 },
        { type: 'expMult', value: 1.5 },
        { type: 'atk', condition: 'hpBelow', threshold: 0.03, value: 2.5, recValue: 2 }
      ]
    }
  },
  5052: {
    id: 5052,
    name: 'コハク(水着)',
    rarity: 5,
    attr: 'fire',
    sub: 'water',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 600, max: 3000 }, atk: { min: 200, max: 1600 }, rec: { min: 150, max: 450 } },
    skill: {
      name: '散火の舞',
      sp: 3,
      desc: '最上段横2列を火と水ドロップに変化。\n1ターンの間、敵単体の防御力を50%ダウン。',
      cutin: true,
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'water' },
        { type: 'defenseDown', target: 'single', value: 0.5, turns: 1 }
      ]
    },
    leaderSkill: {
      name: '追魂の華',
      desc: '【落ちコンなし】火と水ドロップを同時に6個以上つなげて消すと攻撃2.5倍、受けるダメージ25%軽減、1コンボ加算。',
      effects: [
        {
          type: 'atk',
          condition: 'orbConnect',
          attr: 'fire',
          count: 6,
          value: 2.5,
          attr2: 'water',
          comboAdd: 1,
          reduce: 0.25
        },
        { type: 'noDrop', value: true },
        { type: 'spCharge', size: 'medium' },
        { type: 'moveTimeAdd', value: 1 }
      ]
    }
  },
  5053: {
    id: 5053,
    name: 'チトセ(朝顔ノ乙女）',
    rarity: 5,
    attr: 'water',
    sub: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 12500,
    stats: { hp: { min: 440, max: 3230 }, atk: { min: 300, max: 2600 }, rec: { min: 60, max: 220 } },
    skill: {
      name: '暴れまわる蛟龍',
      sp: 3,
      desc: '1ターンの間、水属性の攻撃が1.5倍。\n最上段の横1列を水ドロップに変化。最下段の横1列を闇ドロップに変化。',
      effects: [
        { type: 'atkBuff', value: 1.5, turns: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'dark' }
      ]
    },
    leaderSkill: {
      name: '蛟龍の型',
      desc: '水ドロップ/闇ドロップをちょうど4個つなげて消す度に攻撃1.2倍、受けるダメージ9%軽減。',
      effects: [
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'water',
          count: 4,
          value: 1.2,
          exponential: true,
          exact: true,
          reduce: 0.09
        },
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'dark',
          count: 4,
          value: 1.2,
          exponential: true,
          reduce: 0.09,
          exact: true
        },
        { type: 'spCharge', size: 'medium' },
        { type: 'expMult', value: 2 }
      ]
    }
  },
  5054: {
    id: 5054,
    name: 'フリージア（聖夜)',
    rarity: 5,
    attr: 'water',
    sub: 'fire',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 12500,
    stats: { hp: { min: 900, max: 3200 }, atk: { min: 600, max: 1800 }, rec: { min: 100, max: 300 } },
    skill: {
      name: '前進的論証',
      sp: 4,
      desc: 'ドロップを火・水ドロップに変化。\n1ターンの間、属性吸収を無効化。',
      cutin: true,
      effects: [ { type: 'orbChangeMulti', orb_fire: true, orb_water: true }, { type: 'absorbVoid', turns: 1 } ]
    },
    leaderSkill: {
      name: '義・理・善',
      desc: 'かいふくタイプの攻撃2倍。\nバランスタイプの攻撃2倍。',
      effects: [
        { type: 'atk', condition: 'type', attr: 'かいふく', value: 2 },
        { type: 'atk', condition: 'type', attr: 'バランス', value: 2 },
        { type: 'spCharge', size: 'medium' },
        { type: 'eggDropUp', value: 10 },
        { type: 'expMult', value: 2 },
        { type: 'moveTimeAdd', value: 1 }
      ]
    }
  },
  5055: {
    id: 5055,
    name: 'ティリア(チア)',
    rarity: 5,
    attr: 'light',
    sub: 'water',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 12500,
    stats: { hp: { min: 800, max: 3100 }, atk: { min: 200, max: 1300 }, rec: { min: 200, max: 600 } },
    skill: {
      name: 'ブライトアップ',
      sp: 3,
      desc: '火ドロップを光ドロップに変化。10ターンの間、自分の攻撃力が1.5倍。\nバインドを10ターン回復。',
      effects: [
        { type: 'orbConvert', from: 'fire', to: 'light' },
        { type: 'selfAtkBuff', value: 2, turns: 10 },
        { type: 'bindRecover', turns: 10 }
      ]
    },
    leaderSkill: {
      name: 'チアアップ',
      desc: '7コンボ以上で攻撃2倍。\nかいふくタイプの全パラメータが1.1倍。',
      effects: [
        { type: 'atk', condition: 'combo', count: 7, value: 2 },
        { type: 'allStat', condition: 'type', attr: 'かいふく', value: 1.1 },
        { type: 'spCharge', size: 'medium' },
        { type: 'eggDropUp', value: 10 }
      ]
    }
  },
  5056: {
    id: 5056,
    name: 'キャラメル(アナザー)',
    rarity: 1,
    attr: 'light',
    sub: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 600, max: 2900 }, atk: { min: 300, max: 2000 }, rec: { min: 50, max: 700 } },
    skill: {
      name: '星ノ塔の音',
      sp: 2,
      desc: '回復ドロップをランダムで3つ生成。\n1ターンの間、ダメージを10%軽減。',
      effects: [ { type: 'orbChangeRandom', attr: 'heal', count: 3 }, { type: 'dmgReductionBuff', turns: 1, value: 0.1 } ]
    },
    leaderSkill: {
      name: '悪魔のステージ',
      desc: '【落ちコンなし】\n光ドロップ/闇ドロップをちょうど4個つなげて消す度に攻撃1.2倍、受けるダメージ8%軽減。',
      effects: [
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'light',
          count: 4,
          value: 1.2,
          exponential: true,
          exact: true,
          recValue: 1.2
        },
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'dark',
          count: 4,
          value: 1.2,
          exponential: true,
          exact: true,
          reduce: 0.08
        },
        { type: 'noDrop', value: true },
        { type: 'spCharge', size: 'medium' },
        { type: 'eggDropUp', value: 10 },
        { type: 'chipDropUp', value: 10 }
      ]
    }
  },
  5057: {
    id: 5057,
    name: 'ベスティナ',
    rarity: 1,
    attr: 'none',
    sub: 'light',
    type: 'かいふく',
    baseExp: 15000,
    stats: { hp: { min: 1000, max: 3000 }, atk: { min: 3000, max: 6000 }, rec: { min: 300, max: 700 } },
    skill: {
      name: 'プリチーエンハンス',
      sp: 2,
      desc: '99ターンの間、自分の攻撃力が1.5倍。',
      cutin: true,
      effects: [
        { type: 'selfAtkBuff', value: 1.5, turns: 99 },
        { type: 'orbSpawnBoost', attr: 'heal', rate: 0.05, turns: 99 }
      ]
    },
    leaderSkill: {
      name: 'プリチーなベスティナ',
      desc: 'チームの総レア度が8以下の場合、かいふくタイプの攻撃力が2.6倍。\nL字消しをすると受けるダメージ15%軽減。',
      effects: [
        { type: 'rarity', condition: 'totalBelow', threshold: 8, atk: true, value: 2.8, monType: 'かいふく' },
        { type: 'atk', condition: 'lShapes', value: 1, reduce: 0.15 },
        { type: 'eggDropUp', value: 15 },
        { type: 'spCharge', size: 'medium' }
      ]
    }
  },
  5058: {
    id: 5058,
    name: 'トーナ',
    rarity: 1,
    attr: 'water',
    type: 'こうげき',
    baseExp: 12500,
    stats: { hp: { min: 440, max: 3000 }, atk: { min: 300, max: 2200 }, rec: { min: 60, max: 220 } },
    skill: {
      name: 'パペットキャンペーン',
      sp: 3,
      desc: '4ターンの間、自分の攻撃力が1.5倍。\n水ドロップをランダムで9つ生成。',
      condition: { type: 'orbBoost', attr: 'water' },
      effects: [ { type: 'selfAtkBuff', value: 1.5, turns: 4 }, { type: 'orbChangeRandom', attr: 'water', count: 9 } ]
    },
    leaderSkill: {
      name: 'アイシクルデリバリー',
      desc: '水ドロップをちょうど4個つなげて消す度に攻撃1.5倍、受けるダメージ9%軽減。',
      effects: [
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'water',
          count: 4,
          value: 1.5,
          exponential: true,
          exact: true,
          reduce: 0.09
        },
        { type: 'spCharge', size: 'medium' },
        { type: 'moveTimeFixed', value: 6000 }
      ]
    },
    evolutions: [ { to: 5059, materials: [ { item: 'puzzle1', count: 4 }, { item: 'puzzle2', count: 4 } ] } ]
  },
  5059: {
    id: 5059,
    name: 'トーナ（覚醒）',
    rarity: 1,
    attr: 'water',
    sub: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 12500,
    stats: { hp: { min: 440, max: 3000 }, atk: { min: 300, max: 2350 }, rec: { min: 60, max: 180 } },
    skill: {
      name: 'トーミナスペシャル',
      sp: 2,
      desc: '1ターンの間、水ドロップが落ちやすくなる。',
      cutin: true,
      effects: [ { type: 'orbSpawnBoost', attr: 'water', rate: 0.4, turns: 1 } ]
    },
    leaderSkill: {
      name: 'スプラッシュシュート',
      desc: '火ドロップか水ドロップを消す度に攻撃1.1倍。\nHP50%以下で受けるダメージ25%軽減。',
      effects: [
        { type: 'atk', condition: 'eraseAttr', attr: 'fire', value: 1.1 },
        { type: 'atk', condition: 'eraseAttr', attr: 'water', value: 1.1 },
        { type: 'eggDropUp', value: 10 },
        { type: 'spCharge', size: 'medium' },
        { type: 'atk', condition: 'hpBelow', threshold: 0.5, value: 1, reduce: 0.25 }
      ]
    }
  },
  5060: {
    id: 5060,
    name: 'ナツカ',
    rarity: 4,
    attr: 'wood',
    type: '神秘',
    maxLevel: 75,
    baseExp: 2500,
    stats: { hp: { min: 300, max: 1800 }, atk: { min: 300, max: 600 }, rec: { min: 25, max: 25 } },
    skill: {
      name: '花びらの詩',
      sp: 2,
      desc: '1ターンの間、かいふくタイプの攻撃が1.2倍。',
      effects: [
        { type: 'atkBuff', value: 1.2, turns: 1, monType: 'かいふく' },
        { type: 'atkBuff', monType: '神秘', value: 0.001, turns: 99 }
      ]
    },
    leaderSkill: { name: '凪の誘い', desc: 'リーダー/フレンドの時、タマゴとチップドロップ率が上昇。', effects: [ { type: 'atk', value: 0.75 } ] },
    evolutions: [ { to: 5061, materials: [ { item: 'puzzle33', count: 3 } ] } ]
  },
  5061: {
    id: 5061,
    name: 'ナツカ(覚醒)',
    rarity: 5,
    attr: 'wood',
    sub: 'water',
    type: '神秘',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 450, max: 2700 }, atk: { min: 350, max: 2050 }, rec: { min: 25, max: 100 } },
    skill: {
      name: '散華の夢',
      sp: 3,
      desc: 'HPが1になる。\n木ドロップをお邪魔ドロップに変化。',
      cutin: true,
      effects: [ { type: 'selfDamage', mode: 'toOne', value: 0 }, { type: 'orbConvert', from: 'wood', to: 'ojama' } ]
    },
    leaderSkill: {
      name: '天つ花風',
      desc: '【落ちコンなし】残りドロップ3個以下で回復力2.5倍。',
      effects: [
        { type: 'atk', condition: 'remainingOrbs', threshold: 3, value: 1, recValue: 2.5 },
        { type: 'noDrop', value: true }
      ]
    }
  },
  5062: {
    id: 5062,
    name: 'エレノア(令嬢)',
    rarity: 5,
    attr: 'none',
    sub: 'wood',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 600, max: 4200 }, atk: { min: 6000, max: 8000 }, rec: { min: 100, max: 300 } },
    skill: {
      name: 'キャンバス拡張',
      sp: 1,
      desc: '99ターンの間、自分の属性が木属性に変化。\n1ターンの間、操作時間が1秒延長。\nスキル2に変化。',
      cutin: true,
      effects: [ { type: 'attrChange', attr: 'wood', turns: 99 }, { type: 'moveTimeBuff', turns: 1, seconds: 1, mult: 1 } ],
      stages: [
        {
          name: '令嬢戦術：爆花',
          sp: 2,
          cutin: true,
          desc: '木と闇と回復を生成する。\n1ターンの間、落ちコンなし。\nスキル1に変化。',
          effects: [
            { type: 'orbChangeLine', dir: 'col', index: 0, count: 3, attr: 'dark' },
            { type: 'orbChangeReverseL', attr: 'wood' },
            { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'heal' },
            { type: 'moveTimeBuff', turns: 1, seconds: 1, mult: 1 },
            { type: 'noFallBuff', turns: 1 }
          ]
        }
      ]
    },
    leaderSkill: {
      name: '令嬢戦術：爆花',
      desc: 'チームのレア度が全員同じ場合、攻撃力とHPが1.3倍。\n木ドロップ/闇ドロップのL字消しする度に攻撃1.6倍、受けるダメージ5%軽減。',
      effects: [
        { type: 'rarity', condition: 'allSame', atk: true, value: 1.3, hp: true },
        { type: 'atk', condition: 'lShapes', shapeAttr: 'wood', value: 1.6, exponential: true, reduce: 0.05 },
        { type: 'atk', condition: 'lShapes', shapeAttr: 'dark', value: 1.6, exponential: true, reduce: 0.05 },
        { type: 'eggDropUp', value: 15 },
        { type: 'coinMult', value: 2 },
        { type: 'spCharge', size: 'medium' },
        { type: 'moveTimeFixed', value: 5500 }
      ]
    }
  },
  5063: {
    id: 5063,
    name: 'ヴェルジュ(バニー)',
    rarity: 2,
    attr: 'none',
    sub: 'dark',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 15000,
    stats: { hp: { min: 1600, max: 3600 }, atk: { min: 4000, max: 7000 }, rec: { min: 20, max: 100 } },
    skill: {
      name: '破滅',
      sp: 3,
      desc: 'HPが1になる。\n1ターンの間、かいふくタイプの攻撃が1.5倍。',
      cutin: true,
      condition: { type: 'orbCount', attr: 'dark', value: 5 },
      effects: [
        { type: 'selfDamage', mode: 'toOne', value: 0.2 },
        { type: 'atkBuff', monType: 'かいふく', value: 1.5, turns: 1 }
      ]
    },
    leaderSkill: {
      name: '悪魔のような天使',
      desc: 'チームの総レア度が6以下の場合、かいふくタイプの攻撃力が2.6倍。\nかいふくタイプのHP1.3倍。',
      effects: [
        { type: 'rarity', condition: 'totalBelow', threshold: 6, atk: true, value: 2.6, monType: 'かいふく' },
        { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.3 }
      ]
    }
  },
  5064: {
    id: 5064,
    name: 'コハク(正月)',
    rarity: 5,
    attr: 'none',
    sub: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 1000, max: 3000 }, atk: { min: 5550, max: 8420 }, rec: { min: 50, max: 100 } },
    skill: {
      name: '銃火の余韻',
      sp: 2,
      desc: '99ターンの間、火ドロップが少し落ちやすくなる。\n99ターンの間、自分の属性が火属性に変化。',
      cutin: true,
      effects: [
        { type: 'orbSpawnBoost', attr: 'fire', rate: 0.1, turns: 99 },
        { type: 'attrChange', attr: 'fire', turns: 99 }
      ]
    },
    leaderSkill: {
      name: 'アルティメットバーン',
      desc: '火ドロップを消す度に攻撃1.15倍、受けるダメージ3%軽減。',
      effects: [
        { type: 'atk', condition: 'eraseAttr', attr: 'fire', value: 1.2, reduce: 0.03 },
        { type: 'eggDropUp', value: 10 },
        { type: 'expMult', value: 2 }
      ]
    }
  },
  5065: {
    id: 5065,
    name: 'ミスティ(水着)',
    rarity: 5,
    attr: 'dark',
    sub: 'fire',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 12500,
    stats: { hp: { min: 2000, max: 3600 }, atk: { min: 700, max: 2300 }, rec: { min: 150, max: 300 } },
    skill: {
      name: '夜間疾走',
      sp: 2,
      desc: 'HPが1になる。\n火と闇ドロップをランダムで4つずつ生成。',
      cutin: true,
      effects: [
        { type: 'selfDamage', mode: 'toOne', value: 0.5 },
        { type: 'orbChangeRandom', attr: 'fire', count: 4 },
        { type: 'orbChangeRandom', attr: 'dark', count: 4 }
      ]
    },
    leaderSkill: {
      name: '魔女の微笑み',
      desc: 'HP1で攻撃2.5倍。',
      effects: [
        { type: 'atk', condition: 'hpBelow', threshold: 0.01, value: 2.5 },
        { type: 'spCharge', size: 'medium' },
        { type: 'atk', condition: 'combo', count: 7, value: 1, recValue: 2 },
        { type: 'eggDropUp', value: 10 }
      ]
    }
  },
  5066: {
    id: 5066,
    name: 'ディノバルド',
    rarity: 4,
    attr: 'fire',
    sub: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 400, max: 3200 }, atk: { min: 400, max: 2000 }, rec: { min: 0, max: 0 } },
    skill: {
      name: '尻尾砥ぎ',
      sp: 4,
      desc: '1ターンの間、自分の攻撃力が1.5倍。\n左から2列目の縦1列を火ドロップに変化。',
      condition: { type: 'battleAfter', value: 5 },
      effects: [
        { type: 'selfAtkBuff', value: 1.5, turns: 1 },
        { type: 'orbChangeLine', dir: 'col', index: 1, count: 1, attr: 'fire' }
      ]
    },
    leaderSkill: {
      name: '灼熱の刃',
      desc: '火属性の十字消しする度に攻撃1.4倍。\n闇属性の十字消しする度に攻撃1.4倍。',
      effects: [
        { type: 'atk', condition: 'cross', shapeAttr: 'fire', value: 1.4, exponential: true },
        { type: 'hp', condition: 'type', attr: '神秘', value: 0.001 },
        { type: 'atk', condition: 'type', attr: '神秘', value: 0.01 },
        { type: 'atk', condition: 'cross', shapeAttr: 'dark', value: 1.4, exponential: true }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '火属性の十字消しする度に攻撃1.6倍。\n闇属性の十字消しする度に攻撃1.6倍。',
        effects: [
          { type: 'atk', condition: 'cross', shapeAttr: 'fire', value: 1.6, exponential: true },
          { type: 'hp', condition: 'type', attr: '神秘', value: 0.001 },
          { type: 'atk', condition: 'type', attr: '神秘', value: 0.01 },
          { type: 'atk', condition: 'cross', shapeAttr: 'dark', value: 1.6, exponential: true }
        ]
      },
      '5': {
        desc: '火属性の十字消しする度に攻撃1.8倍。\n闇属性の十字消しする度に攻撃1.8倍。',
        effects: [
          { type: 'atk', condition: 'cross', shapeAttr: 'fire', value: 1.8, exponential: true },
          { type: 'hp', condition: 'type', attr: '神秘', value: 0.001 },
          { type: 'atk', condition: 'type', attr: '神秘', value: 0.01 },
          { type: 'atk', condition: 'cross', shapeAttr: 'dark', value: 1.8, exponential: true }
        ]
      }
    }
  },
  5067: {
    id: 5067,
    name: 'ジンオウガ',
    rarity: 4,
    attr: 'light',
    sub: 'wood',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 600, max: 3900 }, atk: { min: 300, max: 1700 }, rec: { min: 0, max: 0 } },
    skill: {
      name: '落雷放電',
      sp: 4,
      desc: 'ドロップを5属性＋回復ドロップに変化。\n光ドロップをランダムで3つ生成。',
      effects: [ { type: 'orbChange5ColorHeal' }, { type: 'orbChangeRandom', attr: 'light', count: 5 } ]
    },
    leaderSkill: {
      name: '真なる覚醒',
      desc: '5色同時に消すと攻撃2倍。',
      effects: [ { type: 'atk', condition: 'colorCount', count: 5, value: 2 } ]
    },
    soulUpgrades: {
      '2': { desc: '5色同時に消すと攻撃2.1倍。', effects: [ { type: 'atk', condition: 'colorCount', count: 5, value: 2.1 } ] },
      '5': { desc: '5色同時に消すと攻撃2.3倍。', effects: [ { type: 'atk', condition: 'colorCount', count: 5, value: 2.3 } ] }
    }
  },
  5068: {
    id: 5068,
    name: 'バルファルク',
    rarity: 4,
    attr: 'fire',
    sub: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 400, max: 3200 }, atk: { min: 400, max: 2000 }, rec: { min: 20, max: 100 } },
    skill: {
      name: '彗星',
      sp: 3,
      desc: '敵全体に1,000の固定ダメージ。\nロックを解除し、ドロップを5属性＋回復ドロップに変化。',
      cutin: true,
      condition: { type: 'battleAfter', value: 6 },
      effects: [
        { type: 'damageAll', target: 'all', value: 1000 },
        { type: 'orbUnlock', target: 'all' },
        { type: 'orbChange5ColorHeal' }
      ]
    },
    leaderSkill: {
      name: '銀翼の凶星',
      desc: '【操作時間2秒固定】5コンボ以上で攻撃1.9倍。',
      effects: [ { type: 'moveTimeFixed', value: 1900 }, { type: 'atk', condition: 'combo', count: 5, value: 1.9 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '【操作時間2秒固定】5コンボ以上で攻撃2倍。',
        effects: [ { type: 'moveTimeFixed', value: 1850 }, { type: 'atk', condition: 'combo', count: 5, value: 2 } ]
      },
      '5': {
        desc: '【操作時間2秒固定】5コンボ以上で攻撃2.1倍。',
        effects: [ { type: 'moveTimeFixed', value: 1850 }, { type: 'atk', condition: 'combo', count: 5, value: 2 } ]
      }
    }
  },
  5069: {
    id: 5069,
    name: 'ゴア・マガラ',
    rarity: 4,
    attr: 'dark',
    sub: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 30000,
    stats: { hp: { min: 600, max: 3200 }, atk: { min: 1200, max: 2800 }, rec: { min: -250, max: -250 } },
    skill: {
      name: '狂竜ブレス',
      sp: 2,
      desc: '4ターンの間、毒ドロップが落ちてくるようになる。',
      cutin: true,
      effects: [ { type: 'orbSpawnBoost', attr: 'poison', rate: 0.15, turns: 4 } ]
    },
    leaderSkill: {
      name: '黒蝕竜',
      desc: '毒を5個以上つなげて消すと攻撃2倍、受けるダメージ25%軽減。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'poison', count: 5, value: 2, reduce: 0.25 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '毒を5個以上つなげて消すと攻撃2.1倍、受けるダメージ25%軽減。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'poison', count: 5, value: 2.1, reduce: 0.25 } ]
      },
      '5': {
        desc: '毒を5個以上つなげて消すと攻撃2.2倍、受けるダメージ25%軽減。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'poison', count: 5, value: 2.2, reduce: 0.25 } ]
      }
    }
  },
  5070: {
    id: 5070,
    name: 'ブラキディオス',
    rarity: 4,
    attr: 'light',
    sub: 'fire',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 40000,
    stats: { hp: { min: 800, max: 2800 }, atk: { min: 800, max: 2800 }, rec: { min: 0, max: 0 } },
    skill: {
      name: '粘菌大爆発',
      sp: 6,
      desc: '敵単体に攻撃力×40倍の火属性攻撃。\n最上段と最下段の横1列をお邪魔ドロップに変化。',
      cutin: true,
      effects: [
        { type: 'damageSelfAtkMult', value: 40, attr: 'fire', target: 'single' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'ojama' },
        { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'ojama' }
      ]
    },
    leaderSkill: {
      name: '傷砕のパンチファイター',
      desc: 'お邪魔ドロップの2コンボ以上で攻撃2倍、受けるダメージ10%軽減。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'ojama', count: 2, value: 2, reduce: 0.1 } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'お邪魔ドロップの2コンボ以上で攻撃2.2倍、受けるダメージ10%軽減。',
        effects: [ { type: 'atk', condition: 'attrCombos', attr: 'ojama', count: 2, value: 2.2, reduce: 0.1 } ]
      },
      '5': {
        desc: 'お邪魔ドロップの2コンボ以上で攻撃2.5倍、受けるダメージ10%軽減。',
        effects: [ { type: 'atk', condition: 'attrCombos', attr: 'ojama', count: 2, value: 2.5, reduce: 0.1 } ]
      }
    }
  },
  5071: {
    id: 5071,
    name: 'ネルギガンテ',
    rarity: 4,
    attr: 'dark',
    sub: 'wood',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 800, max: 3800 }, atk: { min: 500, max: 2000 }, rec: { min: 25, max: 50 } },
    skill: {
      name: '突進かち上げ',
      sp: 3,
      desc: '左端縦1列を闇ドロップ、右端縦1列を回復ドロップに変化。\n1ターンの間、敵単体の防御を無視する。',
      cutin: true,
      condition: { type: 'orbBoost', attr: 'dark' },
      effects: [
        { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'dark' },
        { type: 'orbChangeLine', dir: 'col', index: 4, count: 1, attr: 'heal' },
        { type: 'defenseDown', target: 'single', value: 1, turns: 1 }
      ]
    },
    leaderSkill: {
      name: '滅尽龍',
      desc: '闇属性のHP1.2倍。\n残りドロップ5個以下で攻撃2.2倍、受けるダメージ5%軽減。',
      effects: [
        { type: 'hp', attr: 'dark', value: 1.2 },
        { type: 'atk', condition: 'remainingOrbs', threshold: 6, value: 2.2, reduce: 0.05 },
        { type: 'moveTimeAdd', value: 1 },
        { type: 'eggDropUp', value: 15 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '闇属性のHP1.3倍。\n残りドロップ6個以下で攻撃2.5倍、受けるダメージ5%軽減。',
        effects: [
          { type: 'hp', attr: 'dark', value: 1.3 },
          { type: 'atk', condition: 'remainingOrbs', threshold: 6, value: 2.5, reduce: 0.05 },
          { type: 'moveTimeAdd', value: 1 },
          { type: 'eggDropUp', value: 15 }
        ]
      },
      '5': {
        desc: '闇属性のHP1.3倍。\n残りドロップ6個以下で攻撃3.5倍、受けるダメージ10%軽減。',
        effects: [
          { type: 'hp', attr: 'dark', value: 1.3 },
          { type: 'atk', condition: 'remainingOrbs', threshold: 6, value: 4, reduce: 0.1 },
          { type: 'moveTimeAdd', value: 1 },
          { type: 'eggDropUp', value: 15 }
        ]
      }
    }
  },
  5072: {
    id: 5072,
    name: 'ヒメ（鯉のぼり）',
    rarity: 5,
    attr: 'fire',
    sub: 'water',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 105500,
    stats: { hp: { min: 500, max: 3250 }, atk: { min: 400, max: 1650 }, rec: { min: 150, max: 400 } },
    skill: {
      name: '気功修練B',
      sp: 3,
      desc: '20ターンの間、回復ドロップが少し落ちやすくなる。\n1ターンの間、かいふくタイプの攻撃が1.5倍。',
      cutin: true,
      effects: [
        { type: 'orbSpawnBoost', attr: 'heal', rate: 0.05, turns: 20 },
        { type: 'atkBuff', value: 1.5, turns: 1, monType: 'かいふく' },
        { type: 'selfAtkBuff', target: 'leaderFriend', value: 2, turns: 1, includeSelf: true }
      ]
    },
    leaderSkill: {
      name: 'エネルギー保存B',
      desc: '火ドロップを消す度に受けるダメージ8%軽減。\n水ドロップを消す度に攻撃1.1倍。',
      effects: [
        { type: 'atk', condition: 'eraseAttr', attr: 'water', value: 1.1 },
        { type: 'atk', condition: 'eraseAttr', attr: 'fire', value: 1, reduce: 0.08 }
      ]
    },
    bindImmune: true
  },
  5073: {
    id: 5073,
    name: 'ユメ(契約)',
    rarity: 5,
    attr: 'water',
    sub: 'wood',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 30000,
    stats: { hp: { min: 2000, max: 4000 }, atk: { min: 1500, max: 2100 }, rec: { min: 200, max: 400 } },
    skill: {
      name: '私に任せて！',
      sp: 3,
      desc: '99ターンの間、水ドロップがほんの少し落ちやすくなる。\n敵全体の行動を1ターン遅らせる。',
      cutin: true,
      effects: [
        { type: 'orbSpawnBoost', attr: 'water', rate: 0.2, turns: 99 },
        { type: 'enemyDelay', target: 'all', turns: 1 }
      ]
    },
    leaderSkill: {
      name: '禍福倚伏！',
      desc: '水属性とかいふくタイプの攻撃1.5倍。',
      effects: [
        { type: 'coinMult', value: 2 },
        { type: 'chipDropUp', value: 20 },
        { type: 'atk', condition: 'type', attr: 'かいふく', value: 1.5 },
        { type: 'atk', attr: 'water', value: 1.5 },
        { type: 'spCharge', size: 'medium' },
        { type: 'atk', attr: 'wood', value: 1.5 },
        { type: 'dmgReduction', value: 0.01 }
      ]
    }
  },
  5074: {
    id: 5074,
    name: 'ユメ (水着)',
    rarity: 5,
    attr: 'water',
    sub: 'water',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 30000,
    stats: { hp: { min: 2000, max: 3000 }, atk: { min: 2000, max: 3000 }, rec: { min: 150, max: 300 } },
    skill: {
      name: '大丈夫、きっと！',
      sp: 3,
      desc: '6ターンの間、ダメージを20%軽減。',
      cutin: true,
      effects: [ { type: 'dmgReductionBuff', turns: 6, value: 0.2 }, { type: 'bindRecover', turns: 3 } ]
    },
    leaderSkill: {
      name: '禍福倚伏',
      desc: '水ドロップを消す度に攻撃1.15倍、受けるダメージ9%軽減。',
      effects: [
        { type: 'eggDropUp', value: 20 },
        { type: 'chipDropUp', value: 20 },
        { type: 'atk', condition: 'eraseAttr', attr: 'water', value: 1.16, reduce: 0.09 },
        { type: 'spCharge', size: 'small' }
      ]
    }
  },
  5075: {
    id: 5075,
    name: 'さるのびっくり箱',
    rarity: 1,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 5000,
    stats: { hp: { min: 50, max: 2400 }, atk: { min: 50, max: 1900 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'びっくりストライク',
      sp: 2,
      desc: '木ドロップをランダムで3つ生成。',
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [ { type: 'orbChangeRandom', attr: 'wood', count: 3, message: '☠️ 毒ドロップ生成！' } ]
    },
    leaderSkill: { name: 'なし', desc: '', effects: [] }
  },
  5076: {
    id: 5076,
    name: 'さるの助手君',
    rarity: 2,
    attr: 'wood',
    type: 'こうげき',
    maxLevel: 50,
    baseExp: 7500,
    stats: { hp: { min: 50, max: 2000 }, atk: { min: 50, max: 2200 }, rec: { min: 0, max: 0 } },
    skill: {
      name: '名医助手君',
      sp: 2,
      desc: 'HPを最大HPの40%回復。',
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [ { type: 'heal', value: 0.4 } ]
    },
    leaderSkill: {
      name: 'よちよちのお飴ちゃん',
      desc: 'こうげきタイプの全パラメータが1.2倍。',
      effects: [ { type: 'allStat', condition: 'type', attr: 'こうげき', value: 1.2 } ]
    }
  },
  5077: {
    id: 5077,
    name: 'ゴリフランケンちゃん',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    baseExp: 10000,
    stats: { hp: { min: 100, max: 1600 }, atk: { min: 100, max: 2900 }, rec: { min: 0, max: 50 } },
    skill: {
      name: '不穏な改造パワー',
      sp: 2,
      desc: '1ターンの間、自分の攻撃力が2倍。',
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [ { type: 'selfAtkBuff', value: 2, turns: 1 } ]
    },
    leaderSkill: {
      name: 'パワー系',
      desc: 'こうげきタイプの攻撃1.6倍。',
      effects: [ { type: 'atk', condition: 'type', attr: 'こうげき', value: 1.6 } ]
    }
  },
  5078: {
    id: 5078,
    name: '人工生命ー天崩',
    rarity: 3,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 75,
    baseExp: 7500,
    stats: { hp: { min: 50, max: 3500 }, atk: { min: 50, max: 1500 }, rec: { min: 0, max: 100 } },
    skill: { name: 'スタープラチナ・ザ・ワールド', sp: 3, desc: '4秒間、時を止める。', effects: [ { type: 'timeStop', seconds: 4 } ] },
    leaderSkill: { name: 'つまり、自己防衛', desc: '受けるダメージ20%軽減。', effects: [ { type: 'dmgReduction', value: 0.2 } ] }
  },
  5079: {
    id: 5079,
    name: '人工生命ー厄兆',
    rarity: 3,
    attr: 'fire',
    type: 'たいりょく',
    maxLevel: 75,
    baseExp: 7500,
    stats: { hp: { min: 50, max: 3500 }, atk: { min: 50, max: 1500 }, rec: { min: 0, max: 100 } },
    skill: {
      name: 'つまーり、自己防衛。',
      sp: 4,
      desc: '2ターンの間、敵単体の防御力を80%ダウン。',
      effects: [ { type: 'defenseDown', target: 'single', value: 0.8, turns: 2, message: '💥 防御力ダウン！' } ]
    },
    leaderSkill: {
      name: 'つまーり、自己防衛。',
      desc: '【落ちコンなし】火と闇ドロップを同時に5個以上つなげて消すと攻撃2倍。\n残りドロップ3個以下で攻撃1.5倍、受けるダメージ5%軽減。',
      effects: [
        { type: 'atk', condition: 'orbConnect', attr: 'fire', count: 5, value: 2, attr2: 'dark' },
        { type: 'atk', condition: 'remainingOrbs', threshold: 3, value: 1.5, reduce: 0.1 },
        { type: 'noDrop', value: true }
      ]
    }
  },
  5080: {
    id: 5080,
    name: '人工生命ー混乱',
    rarity: 3,
    attr: 'fire',
    type: 'たいりょく',
    maxLevel: 75,
    baseExp: 7500,
    stats: { hp: { min: 50, max: 3000 }, atk: { min: 50, max: 1500 }, rec: { min: 0, max: 300 } },
    skill: {
      name: '連鎖反応',
      sp: 1,
      desc: '火ドロップ目覚めの効果がさらに上がり、ターンが延長する。',
      condition: { type: 'orbBoost', attr: 'fire' },
      effects: [ { type: 'orbSpawnBoost', attr: 'fire', rate: 0.2, turns: 99 } ]
    },
    leaderSkill: {
      name: 'つまーーーり、自己防衛。',
      desc: '【落ちコンなし】火と闇ドロップを同時に9個以上つなげて消すと攻撃2倍。\n残りドロップ3個以下で攻撃1.8倍、受けるダメージ25%軽減。',
      effects: [
        { type: 'atk', condition: 'orbConnect', attr: 'fire', count: 9, value: 2, attr2: 'dark' },
        { type: 'atk', condition: 'remainingOrbs', threshold: 3, value: 1.8, reduce: 0.25 },
        { type: 'noDrop', value: true }
      ]
    }
  },
  5081: {
    id: 5081,
    name: 'マサオシュタイン',
    rarity: 5,
    attr: 'wood',
    sub: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 20000,
    stats: { hp: { min: 50, max: 2600 }, atk: { min: 50, max: 1600 }, rec: { min: 0, max: 400 } },
    skill: {
      name: '身体改造',
      sp: 1,
      desc: '99ターンの間、自分の攻撃力が2倍。\nランダムで改造モンスターへ変身。',
      cutin: true,
      effects: [
        { type: 'selfAtkBuff', value: 2, turns: 99 },
        { type: 'transformRandom', ids: [ 5075, 5076, 5077, 5078, 5079, 5080 ] },
        { type: 'attrChange', attr: 'wood', turns: 99 }
      ]
    },
    leaderSkill: {
      name: '深層改造',
      desc: 'チームのレア度が全員同じ場合、木属性の攻撃力が3倍。\nかいふくタイプのHPと回復力が1.2倍。',
      effects: [
        { type: 'rarity', condition: 'allSame', atk: true, value: 3, monType: 'かいふく', attr: 'wood' },
        { type: 'rarity', condition: 'allDiff', hp: true, value: 1.2, rec: true, monType: 'かいふく', attr: 'wood' }
      ]
    }
  },
  5082: {
    id: 5082,
    name: 'ルル（チア）',
    rarity: 5,
    attr: 'none',
    sub: 'wood',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 50000,
    stats: { hp: { min: 150, max: 3100 }, atk: { min: 3000, max: 8800 }, rec: { min: 350, max: 650 } },
    skill: {
      name: 'エールスライム',
      sp: 2,
      desc: '99ターンの間、木と闇ドロップが少し落ちやすくなる。\nHPを最大HPの10%回復。',
      cutin: true,
      effects: [
        { type: 'orbSpawnBoost2', attr: 'wood', rate: 0.2, attr2: 'dark', rate2: 0.2, turns: 99 },
        { type: 'heal', value: 0.2 }
      ]
    },
    leaderSkill: {
      name: '粘着スライム',
      desc: '木属性/かいふくタイプの攻撃2倍。\n木属性でかいふくタイプのHP1.5倍。',
      effects: [
        { type: 'eggDropUp', value: 15 },
        { type: 'expMult', value: 2 },
        { type: 'atk', attr: 'wood', value: 2 },
        { type: 'atk', condition: 'type', attr: 'かいふく', value: 2 },
        { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.5 },
        { type: 'spCharge', size: 'medium' }
      ]
    }
  },
  5083: {
    id: 5083,
    name: '猛り爆ぜるブラキディオス',
    rarity: 5,
    attr: 'fire',
    sub: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 40000,
    stats: { hp: { min: 1500, max: 3600 }, atk: { min: 1500, max: 3000 }, rec: { min: 0, max: 0 } },
    skill: {
      name: '咆哮粘菌大爆発',
      sp: 4,
      desc: '敵単体に攻撃力×30倍の火属性攻撃。\n最上段の横1列をお邪魔ドロップに変化。最下段の横1列をお邪魔ドロップに変化。',
      effects: [
        { type: 'damageSelfAtkMult', value: 30, attr: 'fire', target: 'single' },
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'ojama' },
        { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'ojama' }
      ]
    },
    leaderSkill: {
      name: '粘菌落下爆発',
      desc: 'お邪魔ドロップの2コンボ以上で攻撃2倍、受けるダメージ5%軽減。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'ojama', count: 2, value: 2, reduce: 0.05 } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'お邪魔ドロップの2コンボ以上で攻撃2.5倍、受けるダメージ5%軽減。',
        effects: [ { type: 'atk', condition: 'attrCombos', attr: 'ojama', count: 2, value: 2.5, reduce: 0.05 } ]
      },
      '5': {
        desc: 'お邪魔ドロップの2コンボ以上で攻撃2.5倍、受けるダメージ10%軽減。',
        effects: [ { type: 'atk', condition: 'attrCombos', attr: 'ojama', count: 2, value: 2.5, reduce: 0.1 } ]
      }
    }
  },
  5084: {
    id: 5084,
    name: '十時愛梨',
    rarity: 5,
    attr: 'fire',
    sub: 'fire',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 50000,
    stats: { hp: { min: 120, max: 3800 }, atk: { min: 20, max: 800 }, rec: { min: 300, max: 700 } },
    skill: {
      name: 'あいされトッピング',
      sp: 2,
      desc: 'バインドを全回復。\n回復ドロップをランダムで3つ生成。',
      yumekawa: true,
      effects: [ { type: 'bindRecover', turns: 99 }, { type: 'orbChangeRandom', attr: 'heal', count: 3 } ]
    },
    leaderSkill: {
      name: 'ゴールは、プロデューサーさんのところかな',
      desc: '火の2コンボ以上で攻撃2.2倍、受けるダメージ25%軽減。\nSPの上限が5アップ（最大15）。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'fire', count: 2, value: 2.2, reduce: 0.25 },
        { type: 'eggDropUp', value: 20 },
        { type: 'expMult', value: 2 },
        { type: 'spCapUp', value: 5 },
        { type: 'rarity', condition: 'allDiff', value: 0.01 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '火の2コンボ以上で攻撃2.5倍、受けるダメージ25%軽減。\nSPの上限が5アップ（最大15）。',
        effects: [
          { type: 'atk', condition: 'attrCombos', attr: 'fire', count: 2, value: 2.5, reduce: 0.25 },
          { type: 'eggDropUp', value: 20 },
          { type: 'expMult', value: 2 },
          { type: 'spCapUp', value: 5 },
          { type: 'rarity', condition: 'allDiff', value: 0.01 }
        ]
      },
      '5': {
        desc: '火の2コンボ以上で攻撃2.5倍、受けるダメージ30%軽減。\nSPの上限が5アップ（最大15）。',
        effects: [
          { type: 'atk', condition: 'attrCombos', attr: 'fire', count: 2, value: 2.5, reduce: 0.3 },
          { type: 'eggDropUp', value: 20 },
          { type: 'expMult', value: 2 },
          { type: 'spCapUp', value: 5 },
          { type: 'rarity', condition: 'allDiff', value: 0.01 }
        ]
      }
    },
    bindImmune: true,
    evolutions: [ { to: 5085, materials: [ { item: 'puzzle1', count: 5 }, { item: 'spuzzle_1', count: 5 } ] } ]
  },
  5085: {
    id: 5085,
    name: '十時愛梨（メリー・メニー）',
    rarity: 5,
    attr: 'fire',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 120, max: 3600 }, atk: { min: 20, max: 1600 }, rec: { min: 300, max: 600 } },
    skill: {
      name: '私もプレゼントのひとつです',
      sp: 3,
      desc: 'ロックを解除し、火ドロップと回復ドロップをランダムで3つずつ生成。\n3ターンの間、両隣の攻撃力が1.5倍。1ターンの間、属性吸収を無効化。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'fire' },
      effects: [
        { type: 'orbUnlock', target: 'all' },
        { type: 'orbChangeRandom', attr: 'fire', count: 3 },
        { type: 'orbChangeRandom', attr: 'heal', count: 3 },
        { type: 'selfAtkBuff', value: 1.5, turns: 3, target: 'adjacent' },
        { type: 'absorbVoid', turns: 1 }
      ]
    },
    leaderSkill: {
      name: '欲しがりさんのクリスマス',
      desc: 'チームのレア度が全員同じ場合、HPが1.5倍。\n火ドロップの2コンボ以上で攻撃2倍。',
      effects: [
        { type: 'rarity', condition: 'allSame', hp: true, value: 1.5 },
        { type: 'atk', condition: 'attrCombos', attr: 'fire', count: 2, value: 2, comboAdd: 1 },
        { type: 'eggDropUp', value: 20 },
        { type: 'coinMult', value: 2 },
        { type: 'spCharge', size: 'medium' }
      ]
    }
  },
  5086: {
    id: 5086,
    name: 'ライザリン・シュタウト',
    rarity: 5,
    attr: 'none',
    sub: 'light',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 1000, max: 3500 }, atk: { min: 1500, max: 5000 }, rec: { min: 25, max: 150 } },
    skill: {
      name: 'フラム',
      sp: 2,
      desc: '敵全体に攻撃力×3倍の火属性攻撃。\n水ドロップを火ドロップに変化。\nスキル2に変化。',
      effects: [
        { type: 'damageSelfAtkMult', target: 'all', value: 5, attr: 'fire' },
        { type: 'orbConvert', from: 'water', to: 'fire' }
      ],
      stages: [
        {
          name: 'レヘルン',
          sp: 2,
          desc: '敵単体に攻撃力×5倍の水属性攻撃。\n1ターンの間、敵全体の防御力を25%ダウン。\nスキル3に変化。',
          effects: [
            { type: 'damageSelfAtkMult', target: 'single', value: 3, attr: 'water' },
            { type: 'defenseDown', target: 'all', value: 0.1, turns: 1 }
          ]
        },
        {
          name: 'プラジグ',
          sp: 2,
          desc: '敵単体に攻撃力×15倍の光属性攻撃。\n敵単体の行動を1ターン遅らせる。\nスキル4に変化。',
          effects: [
            { type: 'damageSelfAtkMult', target: 'single', value: 15, attr: 'light' },
            { type: 'enemyDelay', target: 'single', turns: 1 }
          ]
        },
        {
          name: 'ルフト',
          sp: 2,
          desc: '敵単体に攻撃力×20倍の木属性攻撃。\n1ターンの間、操作時間が1.5倍。\nスキル5に変化。',
          effects: [
            { type: 'damageSelfAtkMult', target: 'single', value: 20, attr: 'wood' },
            { type: 'moveTimeBuff', turns: 1, seconds: 0, mult: 1.5 }
          ]
        },
        {
          name: 'エリキシル剤',
          sp: 2,
          desc: 'HPを最大HPの75%回復。\nバインドを全回復。\nスキル1に変化。',
          effects: [ { type: 'heal', value: 0.75 }, { type: 'bindRecover', turns: 99 } ]
        }
      ]
    },
    leaderSkill: {
      name: 'ひと夏の大冒険',
      desc: '4色以上同時に消すと攻撃2倍。',
      effects: [ { type: 'atk', condition: 'colorCount', count: 4, value: 2 }, { type: 'moveTimeAdd', value: -0.5 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '4色以上同時に消すと攻撃2.1倍。',
        effects: [ { type: 'atk', condition: 'colorCount', count: 4, value: 2.1 }, { type: 'moveTimeAdd', value: -1 } ]
      },
      '5': {
        desc: '4色以上同時に消すと攻撃2.2倍。',
        effects: [ { type: 'atk', condition: 'colorCount', count: 4, value: 2.1 }, { type: 'moveTimeAdd', value: -1 } ]
      }
    }
  },
  5087: {
    id: 5087,
    name: 'イヴ・サンタクロース',
    rarity: 5,
    attr: 'light',
    sub: 'dark',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 50000,
    stats: { hp: { min: 800, max: 4500 }, atk: { min: 200, max: 1900 }, rec: { min: 0, max: 200 } },
    skill: {
      name: 'プレゼントの準備もバッチリ！',
      sp: 3,
      desc: '闇ドロップを光ドロップに変化。火ドロップを回復ドロップに変化。\n1ターンの間、ルーレットを1つ生成。バインドを全回復。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'light' },
      effects: [
        { type: 'orbConvert', from: 'dark', to: 'light' },
        { type: 'orbConvert', from: 'fire', to: 'heal' },
        { type: 'orbConvert', from: 'poison', to: 'light' },
        { type: 'roulette', turns: 1, count: 1, sec: '1' },
        { type: 'moveTimeBuff', turns: 1, seconds: 3, mult: 1 },
        { type: 'bindRecover', turns: 99 }
      ]
    },
    leaderSkill: {
      name: '毎日がプレゼント！',
      desc: '【チームのレア度が全員別の場合発動/落ちコンなし】光ドロップの2コンボ以上で攻撃2倍、受けるダメージ20%軽減。\n残りドロップ5個以下で攻撃と回復力1.1倍。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 2.3, reduce: 0.2 },
        { type: 'eggDropUp', value: 20 },
        { type: 'expMult', value: 2 },
        { type: 'noDrop', value: true },
        { type: 'rarity', condition: 'allDiff', value: 0.0001 },
        { type: 'atk', condition: 'remainingOrbs', threshold: 5, value: 1.3, recValue: 1.2 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '【チームのレア度が全員別の場合発動/落ちコンなし】光ドロップの2コンボ以上で攻撃2.5倍、受けるダメージ20%軽減。\n残りドロップ5個以下で攻撃と回復力1.1倍。',
        effects: [
          { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 2.5, reduce: 0.2 },
          { type: 'eggDropUp', value: 20 },
          { type: 'expMult', value: 2 },
          { type: 'noDrop', value: true },
          { type: 'rarity', condition: 'allDiff', value: 0.0001 },
          { type: 'atk', condition: 'remainingOrbs', threshold: 5, value: 1.3, recValue: 1.2 }
        ]
      },
      '5': {
        desc: '【チームのレア度が全員別の場合発動/落ちコンなし】光ドロップの2コンボ以上で攻撃2.5倍、受けるダメージ20%軽減。\n残りドロップ5個以下で攻撃2倍、回復力1.2倍。',
        effects: [
          { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 2.5, reduce: 0.2 },
          { type: 'eggDropUp', value: 20 },
          { type: 'expMult', value: 2 },
          { type: 'noDrop', value: true },
          { type: 'rarity', condition: 'allDiff', value: 0.0001 },
          { type: 'atk', condition: 'remainingOrbs', threshold: 5, value: 2, recValue: 1.2 }
        ]
      }
    },
    bindImmune: true,
    evolutions: [
      { to: 5088, materials: [ { item: 'puzzle43', count: 10 }, { item: 'spuzzle_52', count: 10 } ] },
      { to: 5103, materials: [ { item: 'puzzle4', count: 1 } ] }
    ]
  },
  5088: {
    id: 5088,
    name: 'イヴ・サンタクロース(神様！絶対だよ)',
    rarity: 5,
    attr: 'light',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 700, max: 5000 }, atk: { min: 300, max: 1600 }, rec: { min: 0, max: 400 } },
    skill: {
      name: '届くまで歌い続けます〜！',
      sp: 3,
      desc: 'ロックを解除し、光と回復ドロップをランダムで3つずつ生成。\n1ターンの間、回復力が2.5倍、さらに応援で何か起こる。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'light' },
      effects: [
        { type: 'orbUnlock', target: 'all' },
        { type: 'orbChangeRandom', attr: 'light', count: 3 },
        { type: 'orbChangeRandom', attr: 'heal', count: 3 },
        { type: 'recMult', turns: 1, value: 2.5 },
        {
          type: 'randomEvent',
          options: [
            {
              desc: '3ターンの間、自分と両隣の攻撃力が1.5倍、20ターンの間、光と回復ドロップが少し落ちやすくなる、3ターンの間、属性吸収を無効化',
              effects: [
                { type: 'selfAtkBuff', target: 'adjacent', includeSelf: true, value: 1.5, turns: 3 },
                { type: 'orbSpawnBoost2', attr: 'light', rate: 0.15, attr2: 'heal', rate2: 0.15, turns: 20 },
                { type: 'absorbVoid', turns: 3 }
              ]
            },
            {
              desc: '3ターンの間、両隣の攻撃力が2.5倍、5ターンの間、光と回復ドロップが落ちやすくなる、敵全体の行動を1ターン遅らせる',
              effects: [
                { type: 'selfAtkBuff', target: 'adjacent', value: 2.5, turns: 3 },
                { type: 'orbSpawnBoost2', attr: 'light', rate: 0.2, attr2: 'heal', rate2: 0.2, turns: 5 },
                { type: 'enemyDelay', target: 'all', turns: 1 }
              ]
            },
            {
              desc: '7ターンの間、サブ全員の属性が光属性に変化、3ターンの間、光と回復ドロップが落ちやすくなる、1ターンの間、操作時間が2倍',
              effects: [
                { type: 'attrChange', target: 'subs', attr: 'light', turns: 7 },
                { type: 'orbSpawnBoost2', attr: 'light', rate: 0.25, attr2: 'heal', rate2: 0.25, turns: 3 },
                { type: 'moveTimeBuff', turns: 1, seconds: 0, mult: 2 }
              ]
            }
          ]
        }
      ]
    },
    leaderSkill: {
      name: 'スペシャルの応援歌',
      desc: '光ドロップの2コンボ以上で攻撃1.5倍、受けるダメージ20%軽減。\n残りドロップ5個以下で攻撃と回復力2倍。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 2, reduce: 0.2 },
        { type: 'moveTimeAdd', value: 1.5 },
        { type: 'expMult', value: 2 },
        { type: 'rarity', condition: 'allDiff', value: 0.0001 },
        { type: 'atk', condition: 'remainingOrbs', threshold: 5, value: 2, recValue: 2 },
        { type: 'spCharge', size: 'medium' }
      ]
    },
    bindImmune: true
  },
  5089: {
    id: 5089,
    name: '秦 こころ',
    rarity: 5,
    attr: 'none',
    sub: 'dark',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 12525,
    stats: { hp: { min: 100, max: 3500 }, atk: { min: 1000, max: 7000 }, rec: { min: 0, max: 200 } },
    skill: {
      name: '感情を操る程度の能力',
      sp: 2,
      desc: '何かが起こる。',
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [
        {
          type: 'randomEvent',
          options: [
            {
              desc: 'HPが1になる、1ターンの間、回復力が0.25倍',
              effects: [ { type: 'selfDamage', mode: 'toOne', value: 0.2 }, { type: 'recMult', turns: 1, value: 0.25 } ]
            },
            {
              desc: '3ターンの間、落ちコンなし、3ターンの間、毒とお邪魔ドロップが落ちやすくなる',
              effects: [
                { type: 'noFallBuff', turns: 3 },
                { type: 'orbSpawnBoost2', attr: 'poison', rate: 0.3, attr2: 'ojama', rate2: 0.3, turns: 3 }
              ]
            },
            { desc: '1ターンの間、自分の攻撃力が1.1倍', effects: [ { type: 'selfAtkBuff', target: 'self', value: 1.1, turns: 1 } ] },
            {
              desc: '敵単体に攻撃力×5倍の闇属性攻撃',
              effects: [ { type: 'damageSelfAtkMult', target: 'single', value: 5, attr: 'dark' } ]
            }
          ]
        }
      ]
    },
    leaderSkill: { name: 'オールエレメント-II', desc: '全属性の攻撃1.2倍。', effects: [ { type: 'atk', value: 1.2 } ] },
    soulUpgrades: {
      '2': { desc: '全属性の攻撃1.5倍。', effects: [ { type: 'atk', value: 1.5 } ] },
      '5': { desc: '全属性の攻撃1.8倍。', effects: [ { type: 'atk', value: 1.8 } ] }
    }
  },
  5090: {
    id: 5090,
    name: '洩矢 諏訪子',
    rarity: 4,
    attr: 'light',
    sub: 'wood',
    type: '神秘',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 260, max: 2600 }, atk: { min: 60, max: 1100 }, rec: { min: 100, max: 300 } },
    skill: {
      name: '土着神「手長足長さま」',
      sp: 7,
      desc: '最上段横3列を火・水・木ドロップに変化。',
      effects: [
        { type: 'orbChangeLine', dir: 'row', index: 0, count: 1, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'row', index: 1, count: 1, attr: 'water' },
        { type: 'orbChangeLine', dir: 'row', index: 2, count: 1, attr: 'wood' }
      ]
    },
    leaderSkill: {
      name: '土着神の頂点',
      desc: '水属性の十字消しをすると攻撃1.4倍。木ドロップの2コンボ以上で攻撃1.4倍。\n光属性のL字消しをすると攻撃1.4倍。',
      effects: [
        { type: 'atk', condition: 'cross', shapeAttr: 'water', value: 1.4 },
        { type: 'atk', condition: 'attrCombos', attr: 'wood', count: 2, value: 1.4 },
        { type: 'atk', condition: 'lShapes', shapeAttr: 'light', value: 1.4 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '水属性の十字消しをすると攻撃1.5倍。木ドロップの2コンボ以上で攻撃1.5倍。\n光属性のL字消しをすると攻撃1.5倍。',
        effects: [
          { type: 'atk', condition: 'cross', shapeAttr: 'water', value: 1.5 },
          { type: 'atk', condition: 'attrCombos', attr: 'wood', count: 2, value: 1.5 },
          { type: 'atk', condition: 'lShapes', shapeAttr: 'light', value: 1.5 }
        ]
      },
      '5': {
        desc: '水属性の十字消しをすると攻撃1.6倍。木ドロップの2コンボ以上で攻撃1.6倍。\n光属性のL字消しをすると攻撃1.6倍。',
        effects: [
          { type: 'atk', condition: 'cross', shapeAttr: 'water', value: 1.5 },
          { type: 'atk', condition: 'attrCombos', attr: 'wood', count: 2, value: 1.5 },
          { type: 'atk', condition: 'lShapes', shapeAttr: 'light', value: 1.5 }
        ]
      }
    }
  },
  5091: {
    id: 5091,
    name: 'レミリア・スカーレット',
    rarity: 4,
    attr: 'dark',
    sub: 'fire',
    type: '神秘',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 310, max: 2600 }, atk: { min: 60, max: 2000 }, rec: { min: -10, max: -100 } },
    skill: {
      name: '運命「ミゼラブルフェイト」',
      sp: 6,
      desc: '1ターンの間、落ちコンなし、闇属性の攻撃が2倍。\nHPが最大HPの50%減る。',
      effects: [
        { type: 'noFallBuff', turns: 1 },
        { type: 'selfDamage', mode: 'percent', value: 0.5 },
        { type: 'atkBuff', attr: 'dark', value: 1.5, turns: 1 }
      ]
    },
    leaderSkill: {
      name: '紅色の運命',
      desc: 'HP75%以上で攻撃2倍。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 0.75, value: 2 }, { type: 'rec', value: 0.01 } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'HP75%以上で攻撃2.1倍。',
        effects: [ { type: 'atk', condition: 'hpAbove', threshold: 0.75, value: 2 }, { type: 'rec', value: 0.15 } ]
      },
      '5': {
        desc: 'HP50%以上で攻撃2.1倍。',
        effects: [ { type: 'atk', condition: 'hpAbove', threshold: 0.55, value: 2.1 }, { type: 'rec', value: 0.01 } ]
      }
    }
  },
  5092: {
    id: 5092,
    name: '日野下 花帆',
    rarity: 6,
    attr: 'none',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 20000,
    stats: { hp: { min: 522, max: 3000 }, atk: { min: 103, max: 7522 }, rec: { min: 105, max: 522 } },
    skill: {
      name: 'ラブアトラクト',
      sp: 4,
      desc: '1ターンの間、全員の攻撃力が1.5倍。\n全ドロップを光・回復ドロップに変化。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'heal' },
      effects: [
        { type: 'bindRecover', turns: 99 },
        { type: 'selfAtkBuff', target: 'subs', value: 2, turns: 1, includeSelf: true },
        { type: 'selfAtkBuff', target: 'leaderFriend', value: 2, turns: 1, includeSelf: true },
        { type: 'orbChangeMulti', orb_heal: true, orb_light: true }
      ]
    },
    leaderSkill: {
      name: 'ブルームマイセルフ',
      desc: '回復ドロップを消す度に攻撃1.1倍、受けるダメージ6%軽減。',
      effects: [ { type: 'atk', condition: 'eraseAttr', attr: 'heal', value: 1.1, reduce: 0.03 } ]
    },
    bindImmune: true
  },
  5093: {
    id: 5093,
    name: '村野 さやか',
    rarity: 6,
    attr: 'none',
    sub: 'water',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 100000,
    stats: { hp: { min: 1003, max: 5113 }, atk: { min: 1013, max: 9113 }, rec: { min: 157, max: 727 } },
    skill: {
      name: 'アイシイアクト',
      sp: 1,
      desc: '30ターンの間、自分の属性が水属性に変化。\n水ドロップと回復ドロップをランダムで3つ生成。\nスキル2に変化。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'water' },
      effects: [
        { type: 'attrChange', target: 'self', attr: 'water', turns: 30 },
        { type: 'orbChangeRandom', attr: 'water', count: 3 },
        { type: 'orbChangeRandom', attr: 'heal', count: 3 }
      ],
      stages: [
        {
          name: 'プライムスケーター',
          sp: 1,
          yumekawa: true,
          desc: '1ターンの間、操作時間が2倍、高速ルーレットを1つ生成。\nロックを解除し、水ドロップをランダムで3つ生成。\nスキル3に変化。',
          effects: [
            { type: 'moveTimeBuff', turns: 1, seconds: 0, mult: 2 },
            { type: 'roulette', turns: 1, count: 1, sec: '0.5' },
            { type: 'orbUnlock', target: 'all' },
            { type: 'orbChangeRandom', attr: 'water', count: 3 }
          ]
        },
        {
          name: 'フルブルームフィナーレ',
          sp: 1,
          yumekawa: true,
          desc: '1ターンの間、敵全体の防御力を無視し、属性吸収を無効化。\n水ドロップと回復ドロップをランダムで3つずつ生成。\nスキル4に変化。',
          effects: [
            { type: 'defenseDown', target: 'all', value: 1, turns: 1 },
            { type: 'absorbVoid', turns: 1 },
            { type: 'orbChangeRandom', attr: 'water', count: 3 },
            { type: 'orbChangeRandom', attr: 'heal', count: 3 }
          ]
        },
        {
          name: 'スノーギャザーブースト',
          sp: 1,
          yumekawa: true,
          desc: 'ロックを解除し、全ドロップを水・回復ドロップに変化。\n1ターンの間、水属性の攻撃が1.5倍。\nスキル5に変化。',
          effects: [
            { type: 'orbUnlock', target: 'all' },
            { type: 'orbChangeMulti', orb_water: true, orb_heal: true },
            { type: 'atkBuff', attr: 'water', value: 1.5, turns: 1 }
          ]
        },
        {
          name: 'アイシイ インフィニティ',
          sp: 5,
          yumekawa: true,
          desc: '敵全体に味方全員の攻撃力×15倍の水属性攻撃。\n敵単体の行動を4ターン遅らせる。\nスキル1に変化。',
          effects: [
            { type: 'damagePartyAtkMult', target: 'all', value: 20, attr: 'water' },
            { type: 'enemyDelay', target: 'all', turns: 4 }
          ]
        }
      ]
    },
    leaderSkill: {
      name: 'アグレッシブワイドビリーフ',
      desc: '【★4 以下or★6 2匹以上が居ると無効】\n水ドロップを消す度に攻撃1.15倍。\n水ドロップの2コンボ以上で1コンボ加算。',
      effects: [
        { type: 'eggDropUp', value: 20 },
        { type: 'expMult', value: 2 },
        { type: 'atk', condition: 'skillUsed', value: 1.5, reduce: 0.25 },
        { type: 'spCharge', size: 'medium' },
        { type: 'atk', condition: 'eraseAttr', attr: 'water', value: 1.2 },
        { type: 'atk', condition: 'attrCombos', attr: 'water', count: 2, value: 1, recValue: 2, comboAdd: 1 },
        { type: 'rarity', condition: 'countAtLeast', rarity: 6, count: 3, value: 0.001 },
        { type: 'rarity', condition: 'totalBelow', threshold: 31, value: 0.0001 },
        { type: 'rarity', condition: 'partyCount', rarity: 4, count: 1, value: 0.001 }
      ]
    },
    bindImmune: true
  },
  5094: {
    id: 5094,
    name: '大沢 瑠璃乃',
    rarity: 6,
    attr: 'none',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 100000,
    stats: { hp: { min: 831, max: 3831 }, atk: { min: 103, max: 6831 }, rec: { min: 105, max: 300 } },
    skill: {
      name: 'リシャッフル',
      sp: 2,
      desc: 'ドロップをシャッフルした後、ロックする。\nスキル2に変化。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'heal' },
      effects: [ { type: 'orbUnlock', target: 'all' }, { type: 'orbChange5ColorHeal' }, { type: 'orbLock', target: 'all' } ],
      stages: [
        {
          name: 'リシャッフル+',
          sp: 2,
          yumekawa: true,
          desc: 'ドロップをシャッフルした後、ロックする。\n1ターンの間、回復力が2倍。\nスキル1に変化。',
          effects: [
            { type: 'orbUnlock', target: 'all' },
            { type: 'orbChange5ColorHeal' },
            { type: 'orbUnlock', target: 'all' },
            { type: 'recMult', turns: 1, value: 2 }
          ]
        }
      ]
    },
    leaderSkill: {
      name: 'トモダチメモリーズ',
      desc: 'チームの総レア度が36以上の場合、攻撃力が2倍。',
      effects: [ { type: 'rarity', condition: 'totalAbove', threshold: 36, atk: true, value: 1.5 } ]
    },
    bindImmune: true
  },
  5095: {
    id: 5095,
    name: '百生 吟子',
    rarity: 4,
    attr: 'none',
    sub: 'wood',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 300, max: 3000 }, atk: { min: 600, max: 6000 }, rec: { min: 10, max: 100 } },
    skill: {
      name: 'トゥフューチャー',
      sp: 2,
      desc: 'HPを全回復。1ターンの間、全属性の攻撃が1.5倍。\n10秒間、時を止める。',
      yumekawa: true,
      condition: { type: 'hpBelow', value: 1 },
      effects: [
        { type: 'heal', value: 1 },
        { type: 'atkBuff', value: 2, turns: 1 },
        { type: 'timeStop', seconds: 10 },
        { type: 'atkBuff', monType: '神秘', value: 0.0001, turns: 99 }
      ]
    },
    leaderSkill: {
      name: 'アトラクトゲイン',
      desc: 'ダンジョン潜入時にリーダー/フレンドの時、チップとタマゴドロップ率が少し上昇。\n全属性のHP1.2倍。',
      effects: [ { type: 'hp', value: 1.1 } ]
    }
  },
  5096: {
    id: 5096,
    name: '徒町 小鈴',
    rarity: 4,
    attr: 'none',
    sub: 'wood',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 300, max: 3000 }, atk: { min: 600, max: 6000 }, rec: { min: 10, max: 100 } },
    skill: {
      name: 'メンタルプロテクト',
      sp: 2,
      desc: 'HPが1になる。\n3ターンの間、属性吸収を無効し、ダメージを10%軽減。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [
        { type: 'selfDamage', mode: 'toOne', value: 0.2 },
        { type: 'absorbVoid', turns: 3 },
        { type: 'dmgReductionBuff', turns: 3, value: 0.1 }
      ]
    },
    leaderSkill: {
      name: 'ちぇすとー！',
      desc: 'チームの総レア度が32以上の場合、攻撃力が2倍。\nHP3%以下で攻撃2倍、受けるダメージ30%軽減。',
      effects: [
        { type: 'eggDropUp', value: 20 },
        { type: 'expMult', value: 2 },
        { type: 'rarity', condition: 'totalAbove', threshold: 32, atk: true, value: 3 },
        { type: 'spCharge', size: 'medium' },
        { type: 'atk', condition: 'hpBelow', threshold: 0.03, value: 2, reduce: 0.3 }
      ]
    }
  },
  5097: {
    id: 5097,
    name: '安養寺 姫芽',
    rarity: 6,
    attr: 'dark',
    sub: 'light',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 100000,
    stats: { hp: { min: 300, max: 3000 }, atk: { min: 300, max: 3000 }, rec: { min: 10, max: 100 } },
    skill: {
      name: 'イグニッションモード',
      sp: 4,
      desc: 'ロックを解除し、全ドロップを光・闇ドロップに変化。\n99ターンの間、サブ全員の属性が闇属性に変化、\n自分とリーダーとフレンドの属性が光属性に変化。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'wood' },
      effects: [
        { type: 'orbUnlock', target: 'all' },
        { type: 'orbChangeMulti', orb_light: true, orb_dark: true },
        { type: 'attrChange', target: 'subs', attr: 'dark', turns: 99 },
        { type: 'attrChange', target: 'leaderFriend', attr: 'light', turns: 99, includeSelf: true }
      ]
    },
    leaderSkill: {
      name: 'チアフルボルテージブースト',
      desc: '【落ちコンなし】ダンジョン潜入時にリーダー/フレンドの時、タマゴドロップ率がそこそこ上昇。',
      effects: [ { type: 'noDrop', value: true } ]
    }
  },
  5098: {
    id: 5098,
    name: '錦上 マイカ',
    rarity: 5,
    attr: 'fire',
    sub: 'water',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 100, max: 4000 }, atk: { min: 100, max: 1819 }, rec: { min: 0, max: 100 } },
    skill: {
      name: 'レッドカラミティ',
      sp: 2,
      desc: '1ターンの間、火ドロップが落ちやすくなる。\nHPを最大HPの50%回復。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'fire' },
      effects: [ { type: 'orbSpawnBoost', attr: 'fire', rate: 0.4, turns: 1 }, { type: 'heal', value: 0.5 } ]
    },
    leaderSkill: { name: 'ブルームレッドアップ', desc: 'SPの上限が5アップ（最大15）。', effects: [ { type: 'spCapUp', value: 5 } ] }
  },
  5099: {
    id: 5099,
    name: '令沢 葵',
    rarity: 6,
    attr: 'none',
    sub: 'water',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 100000,
    stats: { hp: { min: 2000, max: 5700 }, atk: { min: 2000, max: 9200 }, rec: { min: 20, max: 220 } },
    skill: {
      name: 'ブルーカラミティ',
      sp: 1,
      desc: '99ターンの間、自分とサブの属性が水属性に変化。\n1ターンの間、水ドロップが落ちやすくなる。\nスキル2に変化。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'water' },
      effects: [
        { type: 'attrChange', target: 'subs', attr: 'water', turns: 99, includeSelf: true },
        { type: 'orbSpawnBoost', attr: 'water', rate: 0.35, turns: 1 }
      ],
      stages: [
        {
          name: 'ファイナルフォース',
          sp: 10,
          yumekawa: true,
          desc: '敵単体に攻撃力×150倍の水属性攻撃。\nスキル1に変化。',
          effects: [ { type: 'damageSelfAtkMult', target: 'single', value: 200, attr: 'water' } ]
        }
      ]
    },
    leaderSkill: {
      name: 'ブルーシャインワイドビリーフ',
      desc: '【★4 以下or★6 2匹以上が居ると無効】\n水ドロップを消す度に攻撃1.1倍。\n水ドロップの2コンボ以上で1コンボ加算。\nSP上限値+5',
      effects: [
        { type: 'eggDropUp', value: 20 },
        { type: 'coinMult', value: 2 },
        { type: 'spCapUp', value: 5 },
        { type: 'atk', condition: 'eraseAttr', attr: 'water', value: 1.2 },
        {
          type: 'atk',
          condition: 'attrCombos',
          attr: 'water',
          count: 2,
          value: 1,
          recValue: 2,
          comboAdd: 1,
          reduce: 0.03
        },
        { type: 'moveTimeAdd', value: 1 },
        { type: 'rarity', condition: 'totalBelow', threshold: 31, value: 0.0001 },
        { type: 'rarity', condition: 'countAtLeast', rarity: 6, count: 3, value: 0.001 },
        { type: 'rarity', condition: 'partyCount', rarity: 4, count: 1, value: 0.0001 }
      ]
    },
    bindImmune: true
  },
  5100: {
    id: 5100,
    name: 'スグハ',
    rarity: 6,
    attr: 'none',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 100000,
    stats: { hp: { min: 400, max: 3400 }, atk: { min: 6500, max: 10000 }, rec: { min: 100, max: 300 } },
    skill: {
      name: 'アーススキャニング',
      sp: 2,
      desc: '【3ターン後に発動】3ターンの間、属性吸収を無効化。\nスキル2に変化。',
      cutin: true,
      lace: true,
      effects: [
        { type: 'delayedEffect', turns: 3, desc: '3ターンの間、属性吸収を無効化', effects: [ { type: 'absorbVoid', turns: 3 } ] },
        { type: 'orbUnlock', target: 'all' }
      ],
      stages: [
        {
          name: 'ゼロポイントピラー',
          sp: 2,
          cutin: true,
          lace: true,
          desc: 'ロックを解除し、10ターンの間、サブの攻撃力が1.5倍。\nスキル3に変化。',
          effects: [
            { type: 'orbUnlock', target: 'all' },
            { type: 'selfAtkBuff', target: 'subs', value: 2, turns: 10, includeSelf: true }
          ]
        },
        {
          name: 'アースロケーション',
          sp: 2,
          cutin: true,
          lace: true,
          desc: 'ロックを解除し、火と光ドロップをランダムで15つずつ生成。\nHPを全回復。\nスキル1に変化。',
          effects: [
            { type: 'orbUnlock', target: 'all' },
            { type: 'orbChangeRandom', attr: 'fire', count: 15 },
            { type: 'orbChangeRandom', attr: 'light', count: 15 },
            { type: 'heal', value: 1 }
          ]
        }
      ]
    },
    leaderSkill: {
      name: '天才測量士',
      desc: '光属性のHP2倍。',
      effects: [
        { type: 'eggDropUp', value: 20 },
        { type: 'expMult', value: 2 },
        { type: 'spCharge', size: 'medium' },
        { type: 'moveTimeAdd', value: 1 },
        { type: 'hp', attr: 'light', value: 2 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '光属性のHP2.1倍。',
        effects: [
          { type: 'eggDropUp', value: 20 },
          { type: 'expMult', value: 2 },
          { type: 'spCharge', size: 'medium' },
          { type: 'moveTimeAdd', value: 1.5 },
          { type: 'hp', attr: 'light', value: 2.1 }
        ]
      },
      '5': {
        desc: '光属性のHP2.2倍。',
        effects: [
          { type: 'eggDropUp', value: 20 },
          { type: 'expMult', value: 2 },
          { type: 'spCharge', size: 'medium' },
          { type: 'moveTimeAdd', value: 1.5 },
          { type: 'hp', attr: 'light', value: 2.2 }
        ]
      }
    },
    bindImmune: true,
    evolutions: [
      { to: 5101, materials: [ { item: 'puzzle43', count: 3 }, { item: 'spuzzle_12', count: 3 } ] },
      { to: 5102, materials: [ { item: 'puzzle42', count: 5 } ] }
    ]
  },
  5101: {
    id: 5101,
    name: 'スグハ（覚醒）',
    rarity: 6,
    attr: 'light',
    sub: 'fire',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 500000,
    stats: { hp: { min: 1075, max: 3075 }, atk: { min: 1075, max: 4875 }, rec: { min: 75, max: 475 } },
    skill: {
      name: 'ファセットグロース',
      sp: 2,
      desc: '99ターンの間、火と光ドロップが落ちやすくなる。\n【1ターン後に発動】全ドロップを火・光・回復ドロップに変化。\nスキル2に変化。',
      cutin: true,
      lace: true,
      effects: [
        { type: 'orbSpawnBoost2', attr: 'fire', rate: 0.15, attr2: 'light', rate2: 0.15, turns: 99 },
        { type: 'attrChange', target: 'subs', attr: 'light', turns: 99 },
        {
          type: 'delayedEffect',
          turns: 1,
          desc: 'ドロップを火・光・回復ドロップに変化',
          effects: [ { type: 'orbChangeMulti', orb_heal: true, orb_fire: true, orb_light: true } ]
        }
      ],
      stages: [
        {
          name: 'アリダードサイト',
          sp: 1,
          cutin: true,
          lace: true,
          desc: 'ロックを解除し、1ターンの間、自分の攻撃力が2倍。\n敵全体の行動を1ターン遅らせる。\nスキル3に変化。',
          effects: [
            { type: 'orbUnlock', target: 'all' },
            { type: 'selfAtkBuff', target: 'self', value: 3, turns: 1 },
            { type: 'enemyDelay', target: 'all', turns: 1 }
          ]
        },
        {
          name: '夢の地図',
          sp: 2,
          cutin: true,
          lace: true,
          desc: 'ロックを解除し、全ドロップを火ドロップと光ドロップに変化。\nHP全回復。\nスキル4に変化。',
          effects: [
            { type: 'orbUnlock', target: 'all' },
            { type: 'orbChangeRandom', attr: 'fire', count: 15 },
            { type: 'orbChangeRandom', attr: 'light', count: 15 },
            { type: 'heal', value: 1 },
            { type: 'atkBuff', attr: 'light', value: 1.5, turns: 1 }
          ]
        },
        {
          name: '終わりなき測量',
          sp: 1,
          cutin: true,
          lace: true,
          desc: '1ターンの間、敵の防御を貫通。\nスキル1に変化。',
          effects: [
            { type: 'orbSpawnBoost2', attr: 'fire', rate: 0.25, attr2: 'light', rate2: 0.25, turns: 1 },
            { type: 'defenseDown', target: 'all', value: 1, turns: 1 }
          ]
        }
      ]
    },
    leaderSkill: {
      name: 'ジオ・マテリアライズ',
      desc: '光ドロップを消す度に攻撃1.3倍、受けるダメージ8%軽減。\n火ドロップを消す度に攻撃1.3倍、回復力1.1倍。',
      effects: [
        { type: 'eggDropUp', value: 25 },
        { type: 'coinMult', value: 2 },
        { type: 'spCharge', size: 'medium' },
        { type: 'atk', condition: 'eraseAttr', attr: 'light', value: 1.3, reduce: 0.1 },
        { type: 'atk', condition: 'eraseAttr', attr: 'fire', value: 1.3, recValue: 1.2 },
        { type: 'moveTimeAdd', value: 1 }
      ]
    },
    bindImmune: true
  },
  5102: {
    id: 5102,
    name: 'スグハ（パジャマ）',
    rarity: 6,
    attr: 'none',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 100000,
    stats: { hp: { min: 500, max: 5100 }, atk: { min: 500, max: 3705 }, rec: { min: 100, max: 705 } },
    skill: {
      name: 'メテオアンカー',
      sp: 2,
      desc: '【2ターン後に発動】1ターンの間、全員の攻撃力が1.2倍。\n1ターンの間、ダメージを25%軽減。\nスキル2に変化。',
      cutin: true,
      lace: true,
      effects: [
        {
          type: 'delayedEffect',
          turns: 2,
          desc: '1ターンの間、自分とサブ全員の攻撃力が2倍、1ターンの間、自分とリーダーとフレンドの攻撃力が2倍、1ターンの間、ダメージを25%軽減',
          effects: [
            { type: 'selfAtkBuff', target: 'subs', value: 2, turns: 1, includeSelf: true },
            { type: 'selfAtkBuff', target: 'leaderFriend', value: 2, turns: 1, includeSelf: true },
            { type: 'dmgReductionBuff', turns: 1, value: 0.25 }
          ]
        }
      ],
      stages: [
        {
          name: 'ガイアフォース',
          sp: 1,
          cutin: true,
          lace: true,
          desc: '【7ターン後に発動】\n敵全体に自分の攻撃力×200倍の光属性攻撃。\nスキル1に変化。',
          effects: [
            {
              type: 'delayedEffect',
              turns: 7,
              desc: '敵全体に味方全員の攻撃力合計×50倍の光属性攻撃',
              effects: [ { type: 'damagePartyAtkMult', target: 'all', value: 50, attr: 'light' } ]
            }
          ]
        }
      ]
    },
    leaderSkill: {
      name: '発破調査',
      desc: '火属性と光属性の全パラメータが1.7倍。',
      effects: [
        { type: 'eggDropUp', value: 20 },
        { type: 'expMult', value: 2 },
        { type: 'spCharge', size: 'medium' },
        { type: 'moveTimeAdd', value: 1 },
        { type: 'allStat', attr: 'light', value: 2 },
        { type: 'allStat', attr: 'fire', value: 2 }
      ]
    },
    bindImmune: true
  },
  5103: {
    id: 5103,
    name: 'イヴ・サンタクロース(シンデレラガール)',
    rarity: 5,
    attr: 'light',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 1500, max: 4500 }, atk: { min: 1500, max: 3000 }, rec: { min: 50, max: 200 } },
    skill: {
      name: 'トゥインクルプレゼント',
      sp: 2,
      desc: 'プレゼントで何かイイコトが起こる。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'light' },
      effects: [
        { type: 'orbUnlock', target: 'all' },
        {
          type: 'randomEvent',
          options: [
            {
              desc: '3ターンの間、自分とリーダーとフレンドの攻撃力が2倍、1ターンの間、ダメージを75%軽減、最下段の横1列を光ドロップに変化',
              effects: [
                { type: 'selfAtkBuff', target: 'leaderFriend', includeSelf: true, value: 2, turns: 3 },
                { type: 'dmgReductionBuff', turns: 1, value: 0.75 },
                { type: 'orbChangeLine', dir: 'row', index: 4, count: 1, attr: 'light' }
              ]
            },
            {
              desc: '1ターンの間、リーダーとフレンドの攻撃力が4倍、水ドロップを光ドロップに変化、敵単体の行動を2ターン遅らせる、バインドを99ターン回復',
              effects: [
                { type: 'selfAtkBuff', target: 'leaderFriend', value: 4, turns: 1 },
                { type: 'orbConvert', from: 'water', to: 'light' },
                { type: 'enemyDelay', target: 'single', turns: 2 },
                { type: 'bindRecover', turns: 99 }
              ]
            },
            {
              desc: '7ターンの間、自分の攻撃力が2倍、3ターンの間、敵全体の防御力を100%ダウン、1ターンの間、操作時間が3倍',
              effects: [
                { type: 'selfAtkBuff', target: 'self', value: 2, turns: 7, includeSelf: true },
                { type: 'defenseDown', target: 'all', value: 1, turns: 3 },
                { type: 'moveTimeBuff', turns: 1, seconds: 0, mult: 3 }
              ]
            }
          ]
        }
      ]
    },
    leaderSkill: {
      name: 'シンデレラプレゼント',
      desc: '光ドロップの2コンボ以上で受けるダメージ30%軽減。\n落とし2回以上の残りドロップ2個以下で攻撃力7倍。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'light', count: 2, value: 1, reduce: 0.35 },
        { type: 'moveTimeAdd', value: 1.5 },
        { type: 'expMult', value: 2 },
        { type: 'rarity', condition: 'allDiff', value: 0.0001 },
        { type: 'atk', condition: 'remainingOrbs', threshold: 2, value: 7, recValue: 3 },
        { type: 'spCharge', size: 'medium' },
        { type: 'eggDropUp', value: 30 },
        { type: 'chipDropUp', value: 30 }
      ]
    },
    bindImmune: true
  },
  5104: {
    id: 5104,
    name: 'テラグリジア',
    rarity: 5,
    attr: 'fire',
    sub: 'dark',
    type: '悪魔',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 400, max: 3200 }, atk: { min: 400, max: 2000 }, rec: { min: 0, max: 0 } },
    skill: {
      name: '夜焔崩',
      sp: 4,
      desc: '火ドロップをランダムで12つ生成。\n水ドロップを毒ドロップに変化。\nスキル2に変化。',
      cutin: true,
      lace: true,
      effects: [ { type: 'orbChangeRandom', attr: 'fire', count: 10 }, { type: 'orbConvert', from: 'water', to: 'poison' } ],
      stages: [
        {
          name: '灰燼の夜',
          sp: 8,
          desc: '火・闇・お邪魔ドロップをランダムで10つずつ生成。\n1ターンの間、闇属性の攻撃が3倍。\nスキル1に変化。',
          effects: [
            { type: 'orbChangeRandom', attr: 'fire', count: 10 },
            { type: 'orbChangeRandom', attr: 'ojama', count: 10 },
            { type: 'orbChangeRandom', attr: 'dark', count: 10 },
            { type: 'atkBuff', attr: 'dark', value: 2, turns: 1 }
          ]
        }
      ]
    },
    leaderSkill: {
      name: '朧夜竜',
      desc: '火と闇属性の攻撃1.8倍。',
      effects: [ { type: 'atk', attr: 'fire', value: 1.8 }, { type: 'atk', attr: 'dark', value: 1.8 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '火と闇属性の攻撃2倍。',
        effects: [ { type: 'atk', attr: 'fire', value: 2 }, { type: 'atk', attr: 'dark', value: 2 } ]
      },
      '5': {
        desc: '火と闇属性の攻撃2.3倍。',
        effects: [ { type: 'atk', attr: 'fire', value: 2.2 }, { type: 'atk', attr: 'dark', value: 2.2 } ]
      }
    }
  },
  5105: {
    id: 5105,
    name: 'クマティア',
    rarity: 5,
    attr: 'water',
    sub: 'dark',
    type: '悪魔',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 800, max: 3000 }, atk: { min: 200, max: 2200 }, rec: { min: 10, max: 100 } },
    skill: {
      name: '白刑',
      sp: 3,
      desc: '【1ターン後に発動】最左の縦1列を水ドロップに変化、\n1ターンの間、自分の攻撃力が3倍。\nスキル2に変化。',
      lace: true,
      effects: [
        {
          type: 'delayedEffect',
          turns: 1,
          desc: '最左の縦1列を水ドロップに変化、1ターンの間、自分の攻撃力が2倍',
          effects: [
            { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'water' },
            { type: 'selfAtkBuff', target: 'self', value: 2, turns: 1, includeSelf: true }
          ]
        }
      ],
      stages: [
        {
          name: '『氷獄』',
          sp: 6,
          lace: true,
          desc: '1ターンの間、ダメージを25%軽減。\n水ドロップをランダムで10つ生成。\nスキル1に変化。',
          effects: [
            { type: 'dmgReductionBuff', turns: 1, value: 0.25 },
            { type: 'orbChangeRandom', attr: 'water', count: 9 }
          ]
        }
      ]
    },
    leaderSkill: {
      name: '氷獄熊',
      desc: '水属性の攻撃2倍。\n悪魔タイプの回復力1.8倍。',
      effects: [ { type: 'atk', attr: 'water', value: 2 }, { type: 'rec', condition: 'type', attr: '悪魔', value: 1.5 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '水属性の攻撃2倍。\n悪魔タイプの回復力2倍。',
        effects: [ { type: 'atk', attr: 'water', value: 2 }, { type: 'rec', condition: 'type', attr: '悪魔', value: 1.8 } ]
      },
      '5': {
        desc: '水属性の攻撃2倍。\n悪魔タイプの回復力2.3倍。',
        effects: [ { type: 'atk', attr: 'water', value: 2 }, { type: 'rec', condition: 'type', attr: '悪魔', value: 2 } ]
      }
    }
  },
  5106: {
    id: 5106,
    name: 'ティアノア',
    rarity: 5,
    attr: 'dark',
    sub: 'water',
    type: '悪魔',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 800, max: 3000 }, atk: { min: 100, max: 1600 }, rec: { min: 30, max: 300 } },
    skill: {
      name: '紫獄',
      sp: 3,
      desc: '【1ターン後に発動】最右の縦1列を闇ドロップに変化、\n1ターンの間、リーダーの攻撃力が3倍。\nスキル2に変化。',
      lace: true,
      effects: [
        {
          type: 'delayedEffect',
          turns: 1,
          desc: '左から5列目の縦1列を闇ドロップに変化、1ターンの間、リーダーの攻撃力が2倍',
          effects: [
            { type: 'orbChangeLine', dir: 'col', index: 4, count: 1, attr: 'dark' },
            { type: 'selfAtkBuff', target: 'leader', value: 2, turns: 1 }
          ]
        }
      ],
      stages: [
        {
          name: '『冥牢砕』',
          sp: 6,
          lace: true,
          desc: '全ドロップをロックし、1ターンの間、悪魔タイプの攻撃が2.5倍。\nスキル1に変化。',
          effects: [ { type: 'orbLock', target: 'all' }, { type: 'atkBuff', monType: '悪魔', value: 2, turns: 1 } ]
        }
      ]
    },
    leaderSkill: {
      name: '紫獄熊',
      desc: '闇属性の攻撃2倍。\n悪魔タイプの回復力1.8倍。',
      effects: [ { type: 'atk', attr: 'dark', value: 2 }, { type: 'rec', condition: 'type', attr: '悪魔', value: 1.5 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '闇属性の攻撃2倍。\n悪魔タイプの回復力2倍。',
        effects: [ { type: 'atk', attr: 'dark', value: 2 }, { type: 'rec', condition: 'type', attr: '悪魔', value: 1.8 } ]
      },
      '5': {
        desc: '闇属性の攻撃2.1倍。\n悪魔タイプの回復力2.1倍。',
        effects: [ { type: 'atk', attr: 'dark', value: 2.1 }, { type: 'rec', condition: 'type', attr: '悪魔', value: 1.8 } ]
      }
    }
  },
  5107: {
    id: 5107,
    name: 'ドラグーン',
    rarity: 5,
    attr: 'wood',
    sub: 'dark',
    type: '悪魔',
    maxLevel: 99,
    baseExp: 15000,
    stats: { hp: { min: 300, max: 3050 }, atk: { min: 300, max: 1950 }, rec: { min: 20, max: 200 } },
    skill: {
      name: '四尾穿',
      sp: 2,
      desc: '【4ターン後に発動】左上に木ドロップを十字の形に生成。\nスキル2に変化。',
      lace: true,
      effects: [
        {
          type: 'delayedEffect',
          turns: 4,
          desc: '左上に木ドロップを十字の形に生成',
          effects: [ { type: 'orbChangeCross', row: 1, col: 1, attr: 'wood' } ]
        }
      ],
      stages: [
        {
          name: '翅刃旋風',
          sp: 8,
          lace: true,
          desc: '20ターンの間、自分の属性が火属性に変化。\n20ターンの間、自分の攻撃力が2倍。\nスキル1に変化。',
          effects: [
            { type: 'attrChange', target: 'self', attr: 'fire', turns: 20, includeSelf: true },
            { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 20 }
          ]
        }
      ]
    },
    leaderSkill: {
      name: '翠翅竜',
      desc: '木と闇属性の攻撃1.8倍。',
      effects: [ { type: 'atk', attr: 'wood', value: 1.8 }, { type: 'atk', attr: 'dark', value: 1.8 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '木と闇属性の攻撃2倍。',
        effects: [ { type: 'atk', attr: 'wood', value: 2 }, { type: 'atk', attr: 'dark', value: 2 } ]
      },
      '5': {
        desc: '木と闇属性の攻撃2.2倍。',
        effects: [ { type: 'atk', attr: 'wood', value: 2.2 }, { type: 'atk', attr: 'dark', value: 2.2 } ]
      }
    }
  },
  5108: {
    id: 5108,
    name: 'リディー',
    rarity: 1,
    attr: 'light',
    sub: 'water',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 500,
    stats: { hp: { min: 120, max: 2500 }, atk: { min: 20, max: 800 }, rec: { min: 300, max: 800 } },
    skill: {
      name: 'ゼーレキャンバス',
      sp: 3,
      desc: 'HPを最大HPの50%回復。\n1ターンの間、かいふくタイプの攻撃が1.5倍。',
      yumekawa: true,
      effects: [
        { type: 'heal', value: 0.5 },
        { type: 'atkBuff', monType: 'かいふく', value: 1.5, turns: 1 },
        { type: 'atkBuff', monType: 'バランス', value: 0.0001, turns: 99 },
        { type: 'atkBuff', monType: 'こうげき', value: 0.001, turns: 99 },
        { type: 'atkBuff', monType: 'たいりょく', value: 0.0001, turns: 99 },
        { type: 'atkBuff', monType: '悪魔', value: 0.0001, turns: 99 }
      ]
    },
    leaderSkill: {
      name: '賢く優しい姉',
      desc: 'スールがフレンドの場合発動。\nかいふくタイプのHP1.3倍。L字消しする度に攻撃1.3倍。\n闇属性から受けるダメージを10%軽減。',
      effects: [
        { type: 'monCond', ids: [ 5109 ], pos: 'friend' },
        { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.3 },
        { type: 'dmgReduction', attr: 'dark', value: 0.05 },
        { type: 'atk', condition: 'lShapes', value: 1.3, exponential: true }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: 'スールがフレンドの場合発動。\nかいふくタイプのHP1.3倍。L字消しする度に攻撃1.35倍。\n闇属性から受けるダメージを10%軽減。',
        effects: [
          { type: 'monCond', ids: [ 5109 ], pos: 'friend' },
          { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.3 },
          { type: 'dmgReduction', attr: 'dark', value: 0.1 },
          { type: 'atk', condition: 'lShapes', value: 1.35, exponential: true }
        ]
      },
      '5': {
        desc: 'スールがフレンドの場合発動。\nかいふくタイプのHP1.3倍。L字消しする度に攻撃1.35倍。\n闇属性から受けるダメージを15%軽減。',
        effects: [
          { type: 'monCond', ids: [ 5109 ], pos: 'friend' },
          { type: 'hp', condition: 'type', attr: 'かいふく', value: 1.3 },
          { type: 'dmgReduction', attr: 'dark', value: 0.1 },
          { type: 'atk', condition: 'lShapes', value: 1.35, exponential: true }
        ]
      }
    }
  },
  5109: {
    id: 5109,
    name: 'スール',
    rarity: 1,
    attr: 'none',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 25000,
    stats: { hp: { min: 500, max: 3100 }, atk: { min: 3000, max: 9000 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ファルコンストーム',
      sp: 3,
      desc: '敵単体に攻撃力×15倍の光属性攻撃。\n3ターンの間、自分の攻撃力が2倍。',
      yumekawa: true,
      effects: [
        { type: 'damageSelfAtkMult', target: 'single', value: 10, attr: 'light' },
        { type: 'selfAtkBuff', target: 'self', value: 1.3, turns: 3, includeSelf: true }
      ]
    },
    leaderSkill: {
      name: 'とても元気な妹',
      desc: 'リディーがリーダーの場合発動。\n光属性から受けるダメージを5%軽減。\nL字消しする度に攻撃1.3倍、受けるダメージ3%軽減。',
      effects: [
        { type: 'monCond', ids: [ 5108 ], pos: 'leader' },
        { type: 'dmgReduction', attr: 'light', value: 0.05 },
        { type: 'atk', condition: 'lShapes', value: 1.3, exponential: true, reduce: 0.03 },
        { type: 'eggDropUp', value: 0.5 },
        { type: 'chipDropUp', value: 0.5 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: 'リディーがリーダーの場合発動。\n光属性から受けるダメージを10%軽減。\nL字消しする度に攻撃1.3倍、受けるダメージ3%軽減。',
        effects: [
          { type: 'monCond', ids: [ 5108 ], pos: 'leader' },
          { type: 'dmgReduction', attr: 'light', value: 0.1 },
          { type: 'atk', condition: 'lShapes', value: 1.3, exponential: true, reduce: 0.03 }
        ]
      },
      '5': {
        desc: 'リディーがリーダーの場合発動。\n光属性から受けるダメージを10%軽減。\nL字消しする度に攻撃1.35倍、受けるダメージ3%軽減。',
        effects: [
          { type: 'monCond', ids: [ 5108 ], pos: 'leader' },
          { type: 'dmgReduction', attr: 'light', value: 0.1 },
          { type: 'atk', condition: 'lShapes', value: 1.33, exponential: true, reduce: 0.03 }
        ]
      }
    }
  },
  5110: {
    id: 5110,
    name: 'アズゴア',
    rarity: 3,
    attr: 'none',
    sub: 'fire',
    type: '悪魔',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 350, max: 3500 }, atk: { min: 250, max: 5000 }, rec: { min: 6, max: 6 } },
    skill: {
      name: '王の三叉槍',
      sp: 4,
      desc: '最左の縦1列を火ドロップ、最右は光ドロップに変化。\n1ターンの間、敵単体の防御力を50%ダウン。',
      manga: true,
      condition: { type: 'orbCount', attr: 'heal', value: 1 },
      effects: [
        { type: 'orbChangeLine', dir: 'col', index: 0, count: 1, attr: 'fire' },
        { type: 'orbChangeLine', dir: 'col', index: 4, count: 1, attr: 'light' },
        { type: 'defenseDown', target: 'single', value: 0.5, turns: 1 }
      ]
    },
    leaderSkill: {
      name: '地下世界を統べる王',
      desc: '【落ちコンなし】7コンボ以上で攻撃2倍。\n火光の同時攻撃で受けるダメージ15%軽減。',
      effects: [
        { type: 'atk', condition: 'combo', count: 7, value: 2 },
        { type: 'atk', condition: 'orbConnect', attr: 'fire', count: 3, value: 1, attr2: 'light', reduce: 0.1 },
        { type: 'noDrop', value: true }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '【落ちコンなし】7コンボ以上で攻撃2倍。\n火光の同時攻撃で受けるダメージ18%軽減。',
        effects: [
          { type: 'atk', condition: 'combo', count: 7, value: 2 },
          { type: 'atk', condition: 'orbConnect', attr: 'fire', count: 3, value: 1, attr2: 'light', reduce: 0.15 },
          { type: 'noDrop', value: true }
        ]
      },
      '5': {
        desc: '【落ちコンなし】7コンボ以上で攻撃2.1倍。\n火光の同時攻撃で受けるダメージ18%軽減。',
        effects: [
          { type: 'atk', condition: 'combo', count: 7, value: 2.1 },
          { type: 'atk', condition: 'orbConnect', attr: 'fire', count: 3, value: 1, attr2: 'light', reduce: 0.15 },
          { type: 'noDrop', value: true }
        ]
      }
    }
  },
  5111: {
    id: 5111,
    name: 'ロトルゲ',
    rarity: 4,
    attr: 'light',
    type: '悪魔',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 800, max: 3000 }, atk: { min: 200, max: 2200 }, rec: { min: 10, max: 100 } },
    skill: {
      name: 'ポルタータイム',
      sp: 4,
      desc: '【2ターン後に発動】1ターンの間、操作時間が2倍。',
      lace: true,
      effects: [
        {
          type: 'delayedEffect',
          turns: 2,
          desc: '1ターンの間、操作時間が2倍',
          effects: [ { type: 'moveTimeBuff', turns: 1, seconds: 0, mult: 2 } ]
        }
      ]
    },
    leaderSkill: {
      name: 'ポルターアミュレット',
      desc: '光属性の攻撃2倍。\n悪魔タイプのHP1.1倍。',
      effects: [ { type: 'atk', attr: 'light', value: 2 }, { type: 'hp', condition: 'type', attr: '悪魔', value: 1.1 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '光属性の攻撃2.1倍。\n悪魔タイプのHP1.1倍。',
        effects: [ { type: 'atk', attr: 'light', value: 2.1 }, { type: 'hp', condition: 'type', attr: '悪魔', value: 1.1 } ]
      },
      '5': {
        desc: '光属性の攻撃2.1倍。\n悪魔タイプのHP1.2倍。',
        effects: [ { type: 'atk', attr: 'light', value: 2.1 }, { type: 'hp', condition: 'type', attr: '悪魔', value: 1.2 } ]
      }
    },
    evolutions: [ { to: 5112, materials: [ { item: 'puzzle54', count: 1 }, { item: 'spuzzle_42', count: 2 } ] } ]
  },
  5112: {
    id: 5112,
    name: 'ゲルトロ',
    rarity: 4,
    attr: 'dark',
    type: '悪魔',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 800, max: 3000 }, atk: { min: 200, max: 2350 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ネースタイム',
      sp: 1,
      desc: '【2ターン後に発動】1ターンの間、操作時間が2倍。',
      lace: true,
      effects: [
        {
          type: 'delayedEffect',
          turns: 2,
          desc: '1ターンの間、操作時間が2倍',
          effects: [ { type: 'moveTimeBuff', turns: 1, seconds: 0, mult: 2 } ]
        }
      ]
    },
    leaderSkill: {
      name: 'ネースアミュレット',
      desc: '闇属性の攻撃2倍。\n悪魔タイプのHP1.3倍。',
      effects: [ { type: 'atk', attr: 'dark', value: 2 }, { type: 'hp', condition: 'type', attr: '悪魔', value: 1.3 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '闇属性の攻撃2倍。\n悪魔タイプのHP1.5倍。',
        effects: [ { type: 'atk', attr: 'dark', value: 2 }, { type: 'hp', condition: 'type', attr: '悪魔', value: 1.5 } ]
      },
      '5': {
        desc: '闇属性の攻撃2倍。\n悪魔タイプのHP1.7倍。',
        effects: [ { type: 'atk', attr: 'dark', value: 2 }, { type: 'hp', condition: 'type', attr: '悪魔', value: 1.7 } ]
      }
    },
    bindImmune: true
  },
  5113: {
    id: 5113,
    name: 'ネ・ラ',
    rarity: 4,
    attr: 'dark',
    type: '悪魔',
    maxLevel: 99,
    baseExp: 250000,
    stats: { hp: { min: 1000, max: 3800 }, atk: { min: 200, max: 2200 }, rec: { min: 0, max: 200 } },
    skill: {
      name: '虚空の雨',
      sp: 1,
      desc: '【5ターン後に発動】敵全体に攻撃力×100倍の闇属性攻撃。\nスキル2に変化。',
      lace: true,
      effects: [
        {
          type: 'delayedEffect',
          turns: 5,
          desc: '敵全体に攻撃力×100倍の闇属性攻撃',
          effects: [ { type: 'damageSelfAtkMult', target: 'all', value: 100, attr: 'dark' } ]
        }
      ],
      stages: [
        {
          name: '虚無の力',
          sp: 3,
          lace: true,
          desc: '1ターンの間、闇属性の攻撃が1.5倍。\nドロップを闇・回復・お邪魔ドロップに変化。\nスキル3に変化。',
          effects: [
            { type: 'atkBuff', attr: 'dark', value: 1.5, turns: 1 },
            { type: 'orbChangeMulti', orb_heal: true, orb_dark: true, orb_ojama: true }
          ]
        },
        {
          name: 'ヴォイドクロー',
          sp: 1,
          lace: true,
          desc: '敵全体に80,000の固定ダメージ。\nスキル1に変化。',
          effects: [ { type: 'damageAll', target: 'all', value: 100000 } ]
        }
      ]
    },
    leaderSkill: {
      name: 'ヴォイドアミュレット',
      desc: '闇属性の全パラメータが1.7倍。\nSPの上限が5アップ（最大15）。',
      effects: [
        { type: 'allStat', attr: 'dark', value: 1.8 },
        { type: 'chipDropUp', value: 20 },
        { type: 'spCharge', size: 'medium' },
        { type: 'spCapUp', value: 5 },
        { type: 'expMult', value: 2 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '闇属性の全パラメータが1.8倍。\nSPの上限が5アップ（最大15）。',
        effects: [
          { type: 'allStat', attr: 'dark', value: 1.85 },
          { type: 'chipDropUp', value: 20 },
          { type: 'spCharge', size: 'medium' },
          { type: 'spCapUp', value: 5 },
          { type: 'expMult', value: 2 }
        ]
      },
      '5': {
        desc: '闇属性の全パラメータが1.9倍。\nSPの上限が5アップ（最大15）。',
        effects: [
          { type: 'allStat', attr: 'dark', value: 2 },
          { type: 'chipDropUp', value: 20 },
          { type: 'spCharge', size: 'medium' },
          { type: 'spCapUp', value: 5 },
          { type: 'expMult', value: 2 }
        ]
      }
    },
    bindImmune: true
  },
  5114: {
    id: 5114,
    name: 'ネ・ティア',
    rarity: 4,
    attr: 'light',
    type: '悪魔',
    maxLevel: 99,
    baseExp: 250000,
    stats: { hp: { min: 1000, max: 3800 }, atk: { min: 100, max: 1800 }, rec: { min: 200, max: 400 } },
    skill: {
      name: '閃輝の雨',
      sp: 1,
      desc: '【5ターン後に発動】敵全体に攻撃力×20倍の光属性攻撃、敵全体の行動を3ターン遅らせる。\nスキル2に変化。',
      lace: true,
      effects: [
        {
          type: 'delayedEffect',
          turns: 5,
          desc: '敵全体に攻撃力×50倍の光属性攻撃、敵全体の行動を3ターン遅らせる',
          effects: [
            { type: 'damageSelfAtkMult', target: 'all', value: 50, attr: 'light' },
            { type: 'enemyDelay', target: 'all', turns: 3 }
          ]
        }
      ],
      stages: [
        {
          name: '閃輝の力',
          sp: 3,
          lace: true,
          desc: '1ターンの間、光属性の攻撃が2.5倍。\nドロップを光・お邪魔ドロップに変化。\nスキル3に変化。',
          effects: [
            { type: 'atkBuff', attr: 'light', value: 3, turns: 1 },
            { type: 'orbChangeMulti', orb_light: true, orb_ojama: true }
          ]
        },
        {
          name: 'スカイフレア',
          sp: 2,
          lace: true,
          desc: '2ターンの間、属性吸収を無効化。\nスキル1に変化。',
          effects: [ { type: 'absorbVoid', turns: 2 } ]
        }
      ]
    },
    leaderSkill: {
      name: 'スカイフレア・アミュレット',
      desc: '光属性の全パラメータが1.7倍。\nSPの上限が5アップ（最大15）。',
      effects: [
        { type: 'allStat', attr: 'light', value: 1.8 },
        { type: 'chipDropUp', value: 20 },
        { type: 'spCharge', size: 'medium' },
        { type: 'spCapUp', value: 5 },
        { type: 'expMult', value: 2 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '光属性の全パラメータが1.8倍。\nSPの上限が5アップ（最大15）。',
        effects: [
          { type: 'allStat', attr: 'light', value: 1.9 },
          { type: 'chipDropUp', value: 20 },
          { type: 'spCharge', size: 'medium' },
          { type: 'spCapUp', value: 5 },
          { type: 'expMult', value: 2 }
        ]
      },
      '5': {
        desc: '光属性の全パラメータが1.9倍。\nSPの上限が5アップ（最大15）。',
        effects: [
          { type: 'allStat', attr: 'light', value: 2 },
          { type: 'chipDropUp', value: 20 },
          { type: 'spCharge', size: 'medium' },
          { type: 'spCapUp', value: 5 },
          { type: 'expMult', value: 2 }
        ]
      }
    },
    bindImmune: true
  },
  5115: {
    id: 5115,
    name: 'ソフィー',
    rarity: 6,
    attr: 'wood',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 100000,
    stats: { hp: { min: 1500, max: 3000 }, atk: { min: 750, max: 1500 }, rec: { min: 250, max: 500 } },
    skill: {
      name: 'イージスゾーン',
      sp: 2,
      desc: 'HPを最大HPの50%回復。\n【1〜3ターン後にかけて再発動する】\nスキル2に変化。',
      condition: { type: 'orbBoost', attr: 'light' },
      effects: [
        { type: 'heal', value: 0.5 },
        { type: 'delayedEffect', turns: 1, desc: 'HPを最大HPの50%回復', effects: [ { type: 'heal', value: 0.5 } ] },
        { type: 'delayedEffect', turns: 2, desc: 'HPを最大HPの50%回復', effects: [ { type: 'heal', value: 0.5 } ] },
        { type: 'delayedEffect', turns: 3, desc: 'HPを最大HPの50%回復', effects: [ { type: 'heal', value: 0.5 } ] }
      ],
      stages: [
        {
          name: 'ソフィアブロウ',
          sp: 2,
          desc: '自分の攻撃力が2倍。\nスキル3に変化。',
          effects: [ { type: 'selfAtkBuff', target: 'self', value: 2, turns: 99, includeSelf: true } ]
        },
        {
          name: 'フォースブレイク',
          sp: 2,
          desc: '2ターンの間、敵全体の防御力を50%ダウン。\n2ターンの間、属性吸収を無効化。\nスキル4に変化。',
          effects: [ { type: 'defenseDown', target: 'all', value: 0.5, turns: 2 }, { type: 'absorbVoid', turns: 2 } ]
        },
        {
          name: 'ハートフルシャワー',
          sp: 2,
          desc: '99ターンの間、木と回復ドロップが落ちやすくなる。\n1ターンの間、回復力が3倍。\nスキル5に変化。',
          effects: [
            { type: 'orbSpawnBoost2', attr: 'wood', rate: 0.2, attr2: 'heal', rate2: 0.2, turns: 99 },
            { type: 'recMult', turns: 1, value: 3 }
          ]
        },
        {
          name: 'リリーフナレッジ',
          sp: 1,
          desc: '1ターンの間、木と光属性の攻撃が上がる。\nスキル1に変化。',
          effects: [
            { type: 'atkBuff', attr: 'light', value: 5, turns: 1 },
            { type: 'atkBuff', attr: 'wood', value: 5, turns: 1 }
          ]
        }
      ]
    },
    leaderSkill: {
      name: 'おばあちゃんから学んだこと',
      desc: 'チームのレア度が全員同じ場合、攻撃力と回復力が2倍。\n7コンボ以上で受けるダメージ25%軽減。',
      effects: [
        { type: 'rarity', condition: 'allSame', atk: true, value: 2, rec: true },
        { type: 'atk', condition: 'combo', count: 7, value: 1, reduce: 0.25 },
        { type: 'rarity', condition: 'allDiff', value: 0.001 },
        { type: 'coinMult', value: 2 },
        { type: 'expMult', value: 2 },
        { type: 'spCharge', size: 'medium' },
        { type: 'moveTimeAdd', value: 1 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: 'チームのレア度が全員同じ場合、攻撃力と回復力が2.2倍。\n7コンボ以上で受けるダメージ25%軽減。',
        effects: [
          { type: 'rarity', condition: 'allSame', atk: true, value: 2.2, rec: true },
          { type: 'atk', condition: 'combo', count: 7, value: 1, reduce: 0.25 },
          { type: 'rarity', condition: 'allDiff', value: 0.001 },
          { type: 'coinMult', value: 2 },
          { type: 'expMult', value: 2 },
          { type: 'spCharge', size: 'medium' },
          { type: 'moveTimeAdd', value: 1 }
        ]
      },
      '5': {
        desc: 'チームのレア度が全員同じ場合、攻撃力と回復力が2.5倍。\n7コンボ以上で受けるダメージ25%軽減。',
        effects: [
          { type: 'rarity', condition: 'allSame', atk: true, value: 3, rec: true },
          { type: 'atk', condition: 'combo', count: 7, value: 1, reduce: 0.25 },
          { type: 'rarity', condition: 'allDiff', value: 0.001 },
          { type: 'coinMult', value: 2 },
          { type: 'expMult', value: 2 },
          { type: 'spCharge', size: 'medium' },
          { type: 'moveTimeAdd', value: 1 }
        ]
      }
    },
    bindImmune: true
  },
  5116: {
    id: 5116,
    name: 'エピローグ',
    rarity: 5,
    attr: 'none',
    sub: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 50, max: 50 }, atk: { min: 999, max: 9999 }, rec: { min: 0, max: 0 } },
    skill: {
      name: '『貫』',
      sp: 3,
      desc: '1ターンの間、敵単体の防御を貫通する。\nHPが最大HPの50%減る。',
      effects: [
        { type: 'defenseDown', target: 'single', value: 1, turns: 1, message: '💥 防御力ダウン！' },
        { type: 'selfDamage', mode: 'percent', value: 0.5 }
      ]
    },
    leaderSkill: {
      name: '『剣』',
      desc: 'ドロップをちょうど4個消す度に攻撃1.05倍。',
      effects: [ { type: 'atk', condition: 'exact4', value: 1.05, exponential: true } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'ドロップをちょうど4個消す度に攻撃1.1倍。',
        effects: [ { type: 'atk', condition: 'exact4', value: 1.1, exponential: true } ]
      },
      '5': {
        desc: 'ドロップをちょうど4個消す度に攻撃1.13倍。',
        effects: [ { type: 'atk', condition: 'exact4', value: 1.13, exponential: true } ]
      }
    }
  },
  5117: {
    id: 5117,
    name: 'ジュノサイド',
    rarity: 3,
    attr: 'wood',
    type: '悪魔',
    maxLevel: 99,
    baseExp: 2500,
    stats: { hp: { min: 250, max: 2500 }, atk: { min: 200, max: 2000 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ダークエンハンス・中',
      sp: 4,
      desc: '1ターンの間、闇属性の攻撃が1.5倍。',
      effects: [ { type: 'atkBuff', attr: 'dark', value: 1.5, turns: 1 } ]
    },
    leaderSkill: { name: '暗闇のソウル', desc: '闇属性の攻撃1.5倍。', effects: [ { type: 'atk', attr: 'dark', value: 1.5 } ] },
    soulUpgrades: {
      '2': { desc: '闇属性の攻撃1.7倍。', effects: [ { type: 'atk', attr: 'dark', value: 1.7 } ] },
      '5': { desc: '闇属性の攻撃1.9倍。', effects: [ { type: 'atk', attr: 'dark', value: 1.9 } ] }
    }
  },
  5118: {
    id: 5118,
    name: 'ジコチュウ',
    rarity: 3,
    attr: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 10000,
    stats: { hp: { min: 300, max: 3000 }, atk: { min: 300, max: 3000 }, rec: { min: 10, max: 100 } },
    skill: {
      name: 'ジコチュウ',
      sp: 2,
      desc: 'ロックを解除し、2ターンの間、自分の攻撃力が1.5倍。',
      effects: [
        { type: 'orbUnlock', target: 'all' },
        { type: 'selfAtkBuff', target: 'self', value: 1.5, turns: 2, includeSelf: true }
      ]
    },
    leaderSkill: {
      name: 'スーパーヘルスパワー',
      desc: 'HP満タン時、攻撃2倍、受けるダメージ5%軽減。',
      effects: [ { type: 'atk', condition: 'hpAbove', threshold: 1, value: 2, reduce: 0.05 } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'HP満タン時、攻撃2.5倍、受けるダメージ10%軽減。',
        effects: [ { type: 'atk', condition: 'hpAbove', threshold: 1, value: 2.5, reduce: 0.1 } ]
      },
      '5': {
        desc: 'HP満タン時、攻撃3倍、受けるダメージ10%軽減。',
        effects: [ { type: 'atk', condition: 'hpAbove', threshold: 1, value: 3, reduce: 0.1 } ]
      }
    }
  },
  5119: {
    id: 5119,
    name: 'カタストリー',
    rarity: 3,
    attr: 'light',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 630, max: 4500 }, atk: { min: 190, max: 1500 }, rec: { min: 40, max: 150 } },
    skill: {
      name: 'トパーズチェンジ',
      sp: 2,
      desc: '毒ドロップを回復ドロップに変化。\nお邪魔ドロップを光ドロップに変化。',
      effects: [
        { type: 'orbUnlock', target: 'all' },
        { type: 'orbConvert', from: 'poison', to: 'heal' },
        { type: 'orbConvert', from: 'ojama', to: 'light' }
      ]
    },
    leaderSkill: {
      name: 'シャイニング',
      desc: '光を8個以上つなげて消すと攻撃2倍、1コンボ加算。',
      effects: [ { type: 'atk', condition: 'orbConnect', attr: 'light', count: 8, value: 2, comboAdd: 1 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '光を8個以上つなげて消すと攻撃2.5倍、1コンボ加算。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'light', count: 8, value: 2.5, comboAdd: 1 } ]
      },
      '5': {
        desc: '光を8個以上つなげて消すと攻撃3倍、1コンボ加算。',
        effects: [ { type: 'atk', condition: 'orbConnect', attr: 'light', count: 8, value: 3, comboAdd: 1 } ]
      }
    }
  },
  5120: {
    id: 5120,
    name: 'フリーナ',
    rarity: 3,
    attr: 'water',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 5000,
    stats: { hp: { min: 2000, max: 5700 }, atk: { min: 200, max: 1400 }, rec: { min: 10, max: 200 } },
    skill: {
      name: 'ダブルチェンジハート・水',
      sp: 3,
      desc: '火と木ドロップを回復ドロップに変化。',
      effects: [ { type: 'orbConvert', from: 'wood', to: 'heal' }, { type: 'orbConvert', from: 'fire', to: 'heal' } ]
    },
    leaderSkill: {
      name: 'アクアファンファーレ',
      desc: '水ドロップの3コンボ以上で攻撃2.5倍、受けるダメージ15%軽減。\nHP50%以下で攻撃1.5倍。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'water', count: 3, value: 2.5, reduce: 0.15 },
        { type: 'atk', condition: 'hpBelow', threshold: 0.5, value: 1.5 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '水ドロップの3コンボ以上で攻撃2.5倍、受けるダメージ20%軽減。\nHP50%以下で攻撃1.5倍。',
        effects: [
          { type: 'atk', condition: 'attrCombos', attr: 'water', count: 3, value: 2.5, reduce: 0.2 },
          { type: 'atk', condition: 'hpBelow', threshold: 0.5, value: 1.5 }
        ]
      },
      '5': {
        desc: '水ドロップの3コンボ以上で攻撃2.5倍、受けるダメージ25%軽減。\nHP50%以下で攻撃2.5倍。',
        effects: [
          { type: 'atk', condition: 'attrCombos', attr: 'water', count: 3, value: 2.5, reduce: 0.25 },
          { type: 'atk', condition: 'hpBelow', threshold: 0.5, value: 2.5 }
        ]
      }
    }
  },
  5121: {
    id: 5121,
    name: 'バネフルメン',
    rarity: 2,
    attr: 'water',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 15000,
    stats: { hp: { min: 600, max: 3600 }, atk: { min: 600, max: 1800 }, rec: { min: 20, max: 100 } },
    skill: { name: 'チェンジ・ザ・ワールド', sp: 4, desc: '9秒間、時を止める。', effects: [ { type: 'timeStop', seconds: 9 } ] },
    leaderSkill: {
      name: 'ホップ・ステップ',
      desc: '3色以上同時に消すと攻撃倍率上昇、最大2.2倍、受けるダメージ5%軽減。',
      effects: [ { type: 'atk', condition: 'colorRamp', count: 3, healCounts: true, value: 1.2, maxValue: 2.2, reduce: 0.05 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '3色以上同時に消すと攻撃倍率上昇、最大2.4倍、受けるダメージ5%軽減。',
        effects: [
          { type: 'atk', condition: 'colorRamp', count: 3, healCounts: true, value: 1.2, maxValue: 2.4, reduce: 0.05 }
        ]
      },
      '5': {
        desc: '3色以上同時に消すと攻撃倍率上昇、最大2.7倍、受けるダメージ5%軽減。',
        effects: [
          { type: 'atk', condition: 'colorRamp', count: 3, healCounts: true, value: 1.1, maxValue: 2.7, reduce: 0.05 }
        ]
      }
    }
  },
  5122: {
    id: 5122,
    name: 'アルデンテー',
    rarity: 2,
    attr: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 15000,
    stats: { hp: { min: 600, max: 3400 }, atk: { min: 600, max: 1800 }, rec: { min: 20, max: 200 } },
    skill: { name: 'ザ・フューチャー', sp: 5, desc: '12秒間、時を止める。', effects: [ { type: 'timeStop', seconds: 12 } ] },
    leaderSkill: {
      name: '氷鋒斧踏',
      desc: '闇属性から受けるダメージを20%軽減。\nバランスタイプの全パラメータが1.3倍。',
      effects: [
        { type: 'dmgReduction', attr: 'dark', value: 0.2 },
        { type: 'allStat', condition: 'type', attr: 'バランス', value: 1.3 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '闇属性から受けるダメージを20%軽減。\nバランスタイプの全パラメータが1.4倍。',
        effects: [
          { type: 'dmgReduction', attr: 'dark', value: 0.2 },
          { type: 'allStat', condition: 'type', attr: 'バランス', value: 1.4 }
        ]
      },
      '5': {
        desc: '闇属性から受けるダメージを20%軽減。\nバランスタイプの全パラメータが1.5倍。',
        effects: [
          { type: 'dmgReduction', attr: 'dark', value: 0.2 },
          { type: 'allStat', condition: 'type', attr: 'バランス', value: 1.5 }
        ]
      }
    }
  },
  5123: {
    id: 5123,
    name: 'アイスアヒル',
    rarity: 3,
    attr: 'none',
    sub: 'water',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 100000,
    stats: { hp: { min: 2000, max: 4000 }, atk: { min: 2000, max: 7000 }, rec: { min: 20, max: 250 } },
    skill: {
      name: 'アイスダンス',
      sp: 2,
      desc: 'ロックを解除し、闇ドロップを水ドロップに変化。',
      effects: [ { type: 'orbUnlock', target: 'all' }, { type: 'orbConvert', from: 'dark', to: 'water' } ]
    },
    leaderSkill: {
      name: 'ブルーシャインワイドダンス',
      desc: '水ドロップを消す度に攻撃1.2倍。\n水ドロップの3コンボ以上で受けるダメージ25%軽減。',
      effects: [
        { type: 'eggDropUp', value: 20 },
        { type: 'coinMult', value: 2 },
        { type: 'spCapUp', value: 5 },
        { type: 'atk', condition: 'eraseAttr', attr: 'water', value: 1.2 },
        { type: 'atk', condition: 'attrCombos', attr: 'water', count: 3, value: 1, recValue: 2, reduce: 0.25 },
        { type: 'moveTimeAdd', value: 1 }
      ]
    }
  },
  5124: {
    id: 5124,
    name: 'ゼッフチョウ',
    rarity: 3,
    attr: 'none',
    sub: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 100000,
    stats: { hp: { min: 2000, max: 3000 }, atk: { min: 2000, max: 12500 }, rec: { min: 20, max: 250 } },
    skill: {
      name: 'ジャミルダンス',
      sp: 2,
      desc: '3ターンの間、敵全体が光属性に変化。',
      effects: [ { type: 'enemyAttrChange', turns: 3, attr: 'light' } ]
    },
    leaderSkill: {
      name: 'ブルーシャインワイドダンス',
      desc: '光属性から受けるダメージを半減。\n4色以上同時に消すと攻撃2倍。',
      effects: [
        { type: 'chipDropUp', value: 20 },
        { type: 'coinMult', value: 2 },
        { type: 'spCharge', size: 'medium' },
        { type: 'moveTimeAdd', value: 1 },
        { type: 'dmgReduction', attr: 'light', value: 0.5 },
        { type: 'atk', condition: 'colorCount', count: 4, value: 2 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '光属性から受けるダメージを半減。\n4色以上同時に消すと攻撃2.5倍。',
        effects: [
          { type: 'chipDropUp', value: 20 },
          { type: 'coinMult', value: 2 },
          { type: 'spCharge', size: 'medium' },
          { type: 'moveTimeAdd', value: 1 },
          { type: 'dmgReduction', attr: 'light', value: 0.5 },
          { type: 'atk', condition: 'colorCount', count: 4, value: 2.5 }
        ]
      },
      '5': {
        desc: '光属性から受けるダメージを半減。\n4色以上同時に消すと攻撃3倍。',
        effects: [
          { type: 'chipDropUp', value: 20 },
          { type: 'coinMult', value: 2 },
          { type: 'spCharge', size: 'medium' },
          { type: 'moveTimeAdd', value: 1 },
          { type: 'dmgReduction', attr: 'light', value: 0.5 },
          { type: 'atk', condition: 'colorCount', count: 4, value: 3 }
        ]
      }
    },
    bindImmune: true
  },
  5125: {
    id: 5125,
    name: '木之本 桜',
    rarity: 5,
    attr: 'fire',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 1500, max: 4220 }, atk: { min: 1500, max: 2448 }, rec: { min: 100, max: 432 } },
    skill: {
      name: '封印解除『レリーズ』！',
      sp: 3,
      desc: '1ターンの間、自分と両隣の攻撃力が2倍。',
      yumekawa: true,
      condition: { type: 'orbCount', attr: 'light', value: 8 },
      effects: [ { type: 'selfAtkBuff', target: 'adjacent', value: 2, turns: 1, includeSelf: true } ]
    },
    leaderSkill: {
      name: '笑顔の魔法',
      desc: '火ドロップの3コンボ以上か光ドロップの3コンボ以上で攻撃2倍、受けるダメージ25%軽減。',
      effects: [
        { type: 'atk', condition: 'attrCombos', attr: 'light', count: 3, value: 2, reduce: 0.25 },
        { type: 'atk', condition: 'attrCombos', attr: 'fire', count: 3, value: 2, recValue: 1.5 }
      ]
    },
    bindImmune: true,
    evolutions: [ { to: 5126, materials: [ { item: 'puzzle44', count: 5 } ] } ]
  },
  5126: {
    id: 5126,
    name: '木之本桜＆ケロちゃん',
    rarity: 6,
    attr: 'fire',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 1500, max: 4541 }, atk: { min: 1000, max: 2999 }, rec: { min: 41, max: 650 } },
    skill: {
      name: '封印解除『レリーズ』！+',
      sp: 5,
      desc: '1ターンの間、自分と両隣の攻撃力が2.5倍。\nバインドを回復。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'fire' },
      effects: [
        { type: 'selfAtkBuff', target: 'adjacent', value: 5, turns: 1, includeSelf: true },
        { type: 'bindRecover', turns: 99 }
      ]
    },
    leaderSkill: {
      name: '元気いっぱいコンビ',
      desc: '【チームのレア度が全員同じ場合発動】全属性の攻撃2倍。\n火と光ドロップを同時に6個以上つなげて消すと攻撃2倍、\n受けるダメージ20%軽減、2コンボ加算。',
      effects: [
        { type: 'rarity', condition: 'allSame', atk: true, value: 2, monType: 'かいふく' },
        { type: 'rarity', condition: 'allSame', value: 1.5, monType: 'かいふく', rec: true },
        {
          type: 'atk',
          condition: 'orbConnect',
          attr: 'fire',
          count: 6,
          value: 2,
          attr2: 'light',
          comboAdd: 2,
          reduce: 0.25
        },
        { type: 'rarity', condition: 'allDiff', value: 0.0001 },
        { type: 'eggDropUp', value: 30 },
        { type: 'coinMult', value: 2 },
        { type: 'spCharge', size: 'medium' },
        { type: 'moveTimeFixed', value: 5000 },
        { type: 'expMult', value: 2 }
      ]
    },
    bindImmune: true
  },
  5127: {
    id: 5127,
    name: 'セリナ（クリスマス）',
    rarity: 1,
    attr: 'none',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 250000,
    stats: { hp: { min: 1200, max: 4500 }, atk: { min: 2500, max: 6200 }, rec: { min: 300, max: 800 } },
    skill: {
      name: '祝福の響き',
      sp: 3,
      desc: 'HPとバインドを回復。\n回復ドロップをランダムで6つ生成。\n1ターンの間、敵全体が木属性に変化。',
      yumekawa: true,
      condition: { type: 'orbBoost', attr: 'fire' },
      effects: [
        { type: 'heal', value: 1 },
        { type: 'bindRecover', turns: 99 },
        { type: 'orbChangeRandom', attr: 'heal', count: 6 },
        { type: 'enemyAttrChange', turns: 1, attr: 'wood' }
      ]
    },
    leaderSkill: {
      name: '聖なる加護',
      desc: 'ドロップを消すと最大HPの25%回復。\n回復ドロップの3コンボ以上で攻撃6倍、受けるダメージ20%軽減。',
      effects: [
        { type: 'hpRecovery', value: 0.25 },
        { type: 'atk', condition: 'attrCombos', attr: 'heal', count: 3, value: 6, recValue: 2, reduce: 0.2 },
        { type: 'spCharge', size: 'medium' },
        { type: 'coinMult', value: 2 },
        { type: 'expMult', value: 2 }
      ]
    },
    bindImmune: true
  },
  5128: {
    id: 5128,
    name: 'ミカ(水着)',
    rarity: 6,
    attr: 'none',
    sub: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 250000,
    stats: { hp: { min: 1500, max: 4500 }, atk: { min: 3000, max: 9500 }, rec: { min: 25, max: 100 } },
    skill: {
      name: 'Sassum Korda',
      sp: 2,
      desc: '敵全体に99,999の固定ダメージ。',
      effects: [ { type: 'damageAll', target: 'all', value: 99999 } ]
    },
    leaderSkill: {
      name: 'Pax Vobiscum',
      desc: 'ドロップを消す度に攻撃1.2倍。\n8コンボ以上で受けるダメージ25%軽減。',
      effects: [
        { type: 'atk', condition: 'eraseAny', value: 1.2, recValue: 1.08 },
        { type: 'atk', condition: 'combo', count: 8, value: 1, reduce: 0.25 },
        { type: 'moveTimeAdd', value: 1 },
        { type: 'coinMult', value: 2 },
        { type: 'eggDropUp', value: 10 },
        { type: 'spCharge', size: 'medium' }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: 'ドロップを消す度に攻撃1.25倍。\n8コンボ以上で受けるダメージ25%軽減。',
        effects: [
          { type: 'atk', condition: 'eraseAny', value: 1.25, recValue: 1.08 },
          { type: 'atk', condition: 'combo', count: 8, value: 1, reduce: 0.25 },
          { type: 'atk', attr: 'fire', value: 1.2 },
          { type: 'moveTimeAdd', value: 1 },
          { type: 'coinMult', value: 2 },
          { type: 'eggDropUp', value: 10 },
          { type: 'spCharge', size: 'medium' }
        ]
      },
      '5': {
        desc: 'ドロップを消す度に攻撃1.25倍。\n8コンボ以上で受けるダメージ28%軽減。',
        effects: [
          { type: 'atk', condition: 'eraseAny', value: 1.25, recValue: 1.1 },
          { type: 'atk', condition: 'combo', count: 8, value: 1, reduce: 0.3 },
          { type: 'atk', attr: 'fire', value: 1.2 },
          { type: 'moveTimeAdd', value: 1 },
          { type: 'coinMult', value: 2 },
          { type: 'eggDropUp', value: 10 },
          { type: 'spCharge', size: 'medium' }
        ]
      }
    },
    bindImmune: true
  },
  5129: {
    id: 5129,
    name: 'スグハ（水着）',
    rarity: 6,
    attr: 'none',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 750000,
    stats: { hp: { min: 2500, max: 5000 }, atk: { min: 4750, max: 8500 }, rec: { min: 250, max: 500 } },
    skill: {
      name: 'アースライザー',
      sp: 2,
      desc: '木ドロップを火ドロップに変化。\n闇ドロップを光ドロップに変化。',
      cutin: true,
      lace: true,
      effects: [
        { type: 'orbUnlock', target: 'all' },
        { type: 'orbConvert', from: 'wood', to: 'fire' },
        { type: 'orbConvert', from: 'dark', to: 'light' }
      ]
    },
    leaderSkill: {
      name: '未踏の地への旅',
      desc: '10コンボ以上で攻撃6倍、受けるダメージ半減。',
      effects: [
        { type: 'eggDropUp', value: 20 },
        { type: 'expMult', value: 2 },
        { type: 'spCharge', size: 'medium' },
        { type: 'moveTimeAdd', value: 1 },
        { type: 'atk', condition: 'combo', count: 10, value: 6, reduce: 0.5 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '光属性のHP2.1倍。',
        effects: [
          { type: 'eggDropUp', value: 20 },
          { type: 'expMult', value: 2 },
          { type: 'spCharge', size: 'medium' },
          { type: 'moveTimeAdd', value: 1.5 },
          { type: 'hp', attr: 'light', value: 2.1 }
        ]
      },
      '5': {
        desc: '光属性のHP2.2倍。',
        effects: [
          { type: 'eggDropUp', value: 20 },
          { type: 'expMult', value: 2 },
          { type: 'spCharge', size: 'medium' },
          { type: 'moveTimeAdd', value: 1.5 },
          { type: 'hp', attr: 'light', value: 2.2 }
        ]
      }
    },
    bindImmune: true
  },
  5130: {
    id: 5130,
    name: '詠',
    rarity: 5,
    attr: 'dark',
    sub: 'dark',
    type: 'たいりょく',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 1000, max: 4500 }, atk: { min: 500, max: 1250 }, rec: { min: 20, max: 100 } },
    skill: {
      name: 'シグムンド',
      sp: 1,
      desc: 'HPが最大HPの25%減る。',
      manga: true,
      effects: [ { type: 'selfDamage', mode: 'percent', value: 0.25 } ]
    },
    leaderSkill: {
      name: 'ニヴルヘイム',
      desc: 'HP75%以下で攻撃2.5倍、受けるダメージ10%軽減。',
      effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.75, value: 2.5, reduce: 0.1 } ]
    },
    soulUpgrades: {
      '2': {
        desc: 'HP75%以下で攻撃3倍、受けるダメージ10%軽減。',
        effects: [ { type: 'atk', condition: 'hpBelow', threshold: 0.75, value: 3, reduce: 0.1 } ]
      }
    }
  },
  5131: {
    id: 5131,
    name: 'ゴルヴァナ',
    rarity: 5,
    attr: 'wood',
    sub: 'wood',
    type: '悪魔',
    maxLevel: 50,
    baseExp: 25500,
    stats: { hp: { min: 500, max: 5000 }, atk: { min: 500, max: 3500 }, rec: { min: 50, max: 500 } },
    skill: {
      name: '粉砕',
      sp: 2,
      desc: '1ターンの間、自分の攻撃力が2.5倍。',
      manga: true,
      effects: [ { type: 'selfAtkBuff', target: 'self', value: 2, turns: 1 } ]
    },
    leaderSkill: {
      name: '太古のMPL',
      desc: 'ドロップをちょうど4個消す度に攻撃1.3倍。\n6コンボ以上で受けるダメージ20%軽減。',
      effects: [
        { type: 'atk', condition: 'exact4', value: 1.3, exponential: true },
        { type: 'atk', condition: 'combo', count: 6, value: 1, reduce: 0.2 },
        { type: 'spCharge', size: 'small' }
      ]
    }
  },
  5132: {
    id: 5132,
    name: '鸙',
    rarity: 5,
    attr: 'fire',
    sub: 'dark',
    type: 'バランス',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 1500, max: 3500 }, atk: { min: 400, max: 1800 }, rec: { min: 20, max: 200 } },
    skill: { name: '『華眼』', sp: 4, desc: '15秒間、時を止める。', manga: true, effects: [ { type: 'timeStop', seconds: 15 } ] },
    leaderSkill: {
      name: '運命の絲',
      desc: '【操作時間3秒延長】7コンボ以上で攻撃1.2倍。',
      effects: [ { type: 'moveTimeAdd', value: 3 }, { type: 'atk', condition: 'combo', count: 7, value: 1.2 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '【操作時間3秒延長】7コンボ以上で攻撃1.4倍。',
        effects: [ { type: 'moveTimeAdd', value: 3 }, { type: 'atk', condition: 'combo', count: 7, value: 1.4 } ]
      }
    }
  },
  5133: {
    id: 5133,
    name: 'ヴヴデルル',
    rarity: 5,
    attr: 'light',
    sub: 'water',
    type: 'かいふく',
    maxLevel: 50,
    baseExp: 25500,
    stats: { hp: { min: 500, max: 4500 }, atk: { min: 1300, max: 3000 }, rec: { min: 100, max: 650 } },
    skill: {
      name: 'アマツボシ',
      sp: 3,
      desc: '5ターンの間、光ドロップが少し落ちやすくなる。',
      manga: true,
      effects: [ { type: 'orbSpawnBoost', attr: 'light', rate: 0.1, turns: 5 } ]
    },
    leaderSkill: {
      name: '欲望のMPL',
      desc: 'ドロップをちょうど5個つなげて消す度に攻撃1.6倍。\nスキル使用時、受けるダメージ25%軽減。',
      effects: [
        { type: 'atk', condition: 'connectEach', attr: '', count: 5, value: 1.6, exponential: true, exact: true },
        { type: 'spCharge', size: 'small' },
        { type: 'atk', condition: 'skillUsed', value: 1, reduce: 0.25 }
      ]
    }
  },
  5134: {
    id: 5134,
    name: '黯',
    rarity: 5,
    attr: 'none',
    sub: 'dark',
    type: 'こうげき',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 1500, max: 3500 }, atk: { min: 2500, max: 8000 }, rec: { min: 0, max: 0 } },
    skill: {
      name: '『凶夢』',
      sp: 5,
      desc: '毒と闇ドロップをランダムで6つずつ生成。\n1ターンの間、闇属性の攻撃が1.5倍。',
      manga: true,
      effects: [
        { type: 'orbChangeRandom', attr: 'poison', count: 6 },
        { type: 'orbChangeRandom', attr: 'dark', count: 6 },
        { type: 'atkBuff', attr: 'dark', value: 1.5, turns: 1 }
      ]
    },
    leaderSkill: {
      name: '頸攫い',
      desc: '毒ドロップの2コンボ以上で攻撃3倍、受けるダメージ25%軽減。',
      effects: [ { type: 'atk', condition: 'attrCombos', attr: 'poison', count: 2, value: 3, reduce: 0.25 } ]
    },
    soulUpgrades: {
      '2': {
        desc: '毒ドロップの2コンボ以上で攻撃3.5倍、受けるダメージ25%軽減。',
        effects: [ { type: 'atk', condition: 'attrCombos', attr: 'poison', count: 2, value: 3.5, reduce: 0.25 } ]
      }
    }
  },
  5135: {
    id: 5135,
    name: 'アグナビス',
    rarity: 5,
    attr: 'fire',
    sub: 'light',
    type: '悪魔',
    maxLevel: 50,
    baseExp: 25500,
    stats: { hp: { min: 1500, max: 2500 }, atk: { min: 444, max: 3444 }, rec: { min: 0, max: 0 } },
    skill: {
      name: 'ブラッドドリル',
      sp: 5,
      desc: 'ドロップをリフレッシュ。\n1ターンの間、自分の攻撃力が2.5倍。',
      manga: true,
      effects: [ { type: 'orbChange5ColorHeal' }, { type: 'selfAtkBuff', target: 'self', value: 2, turns: 1 } ]
    },
    leaderSkill: {
      name: '殺戮のMPL',
      desc: '7コンボ以上で攻撃5倍。\nスキル使用時、回復力2倍。',
      effects: [
        { type: 'atk', condition: 'combo', count: 7, value: 5 },
        { type: 'atk', condition: 'skillUsed', value: 1, recValue: 2 }
      ]
    }
  },
  5136: {
    id: 5136,
    name: '[キャッチミー]島村 卯月',
    rarity: 5,
    attr: 'fire',
    sub: 'light',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 75000,
    stats: { hp: { min: 1300, max: 3900 }, atk: { min: 300, max: 1800 }, rec: { min: 424, max: 424 } },
    skill: {
      name: 'もっともっとドキドキしたいんです',
      sp: 3,
      desc: '3ターンの間、火属性の攻撃が2倍、属性吸収を無効化。\n3ターンの間、高速ルーレットを1つ生成。',
      yumekawa: true,
      condition: { type: 'orbCount', attr: 'fire', value: 9 },
      effects: [
        { type: 'atkBuff', attr: 'fire', value: 2, turns: 3 },
        { type: 'absorbVoid', turns: 3 },
        { type: 'roulette', turns: 3, count: 1, sec: '0.5' }
      ]
    },
    leaderSkill: {
      name: 'ヒロイン・センセーション',
      desc: '【落ちコンなし】火を9個ちょうど消すと攻撃3倍、受けるダメージ35%軽減、2コンボ加算。\nSPの上限が5アップ。',
      effects: [
        {
          type: 'atk',
          condition: 'connectEach',
          attr: 'fire',
          count: 9,
          value: 3,
          exponential: true,
          comboAdd: 2,
          reduce: 0.35,
          exact: true
        },
        { type: 'noDrop', value: true },
        { type: 'spCapUp', value: 5 }
      ]
    },
    soulUpgrades: {
      '2': {
        desc: '【落ちコンなし】火を9個ちょうど消すと攻撃3.5倍、受けるダメージ35%軽減、2コンボ加算。\nSPの上限が5アップ。',
        effects: [
          {
            type: 'atk',
            condition: 'connectEach',
            attr: 'fire',
            count: 9,
            value: 3.5,
            exponential: true,
            comboAdd: 2,
            reduce: 0.35,
            exact: true
          },
          { type: 'noDrop', value: true },
          { type: 'spCapUp', value: 5 }
        ]
      },
      '5': {
        desc: '【落ちコンなし】火を9個ちょうど消すと攻撃3.5倍、受けるダメージ40%軽減、2コンボ加算。\nSPの上限が5アップ。',
        effects: [
          {
            type: 'atk',
            condition: 'connectEach',
            attr: 'fire',
            count: 9,
            value: 3.5,
            exponential: true,
            comboAdd: 2,
            reduce: 0.4,
            exact: true
          },
          { type: 'noDrop', value: true },
          { type: 'spCapUp', value: 5 }
        ]
      }
    },
    bindImmune: true,
    evolutions: [ { to: 5137, materials: [ { item: 'puzzle14', count: 3 }, { item: 'puzzle44', count: 3 } ] } ]
  },
  5137: {
    id: 5137,
    name: '［普通の私に特別な魔法を］島村卯月',
    rarity: 5,
    attr: 'fire',
    sub: 'water',
    type: 'かいふく',
    maxLevel: 99,
    baseExp: 50000,
    stats: { hp: { min: 1000, max: 3400 }, atk: { min: 200, max: 2000 }, rec: { min: 424, max: 424 } },
    skill: {
      name: 'トリコロール・ユニゾン',
      sp: 4,
      desc: 'ロックを解除し、左上に回復を逆L字型に生成。\n1ターンの間、ダメージを75%軽減。',
      yumekawa: true,
      effects: [
        { type: 'orbUnlock', target: 'all' },
        { type: 'orbChangeReverseL', attr: 'heal' },
        { type: 'dmgReductionBuff', turns: 1, value: 0.75 }
      ]
    },
    leaderSkill: {
      name: '魔法使いのあなたと',
      desc: 'チームのレア度が全員同じ場合、HP1.5倍。\n火をちょうど9個つなげて消すと攻撃5倍。',
      effects: [
        { type: 'rarity', condition: 'allSame', value: 1.5 },
        { type: 'atk', condition: 'connectEach', attr: 'fire', count: 9, value: 5, exponential: true, exact: true },
        { type: 'eggDropUp', value: 20 },
        { type: 'coinMult', value: 2 },
        { type: 'spCharge', size: 'medium' },
        { type: 'moveTimeFixed', value: 6000 },
        { type: 'monCond', ids: [ 5136 ], pos: 'leader' }
      ]
    },
    bindImmune: true
  }
};

Object.values(MONSTER_DATA).forEach(m => { if (m.baseExp === undefined) m.baseExp = 100; });
