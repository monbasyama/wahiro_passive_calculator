// ワーキングヒーローズ パッシブ計算サイト用ヒーローデータ
// データ行フォーマット（モンバス版と同じ並び）:
// 名前|タイプ|属性|第1パッシブ対象|攻撃力|防御力|素早さ|HP|SP|CR|第2パッシブ対象|攻撃力|防御力|素早さ|HP|SP|CR
// 第1パッシブはタイプ対象、第2パッシブは属性対象。片方だけのヒーローは該当する側のみに数値を入れる。
// 出典: Gamerch ワーヒロ攻略Wiki https://gamerch.com/workingheroes/ （2026-12-31取得）

const MONSTER_IMAGE_URLS = {
  '近藤勇': 'https://cdn.gamerch.com/contents/wiki/6161/entry/0LH6avd5.png',
  '雪女': 'https://cdn.gamerch.com/contents/wiki/6161/entry/LHdsBddz.png',
  '平賀源内': 'https://cdn.gamerch.com/contents/wiki/6161/entry/OIrhXTEa.png',
  'フランケンシュタイン': 'https://cdn.gamerch.com/contents/wiki/6161/entry/KuJOrA7C.png',
  '織姫': 'https://cdn.gamerch.com/contents/wiki/6161/entry/0y3vNM9M.png',
  'ジャックザリパー': 'https://cdn.gamerch.com/contents/wiki/6161/entry/ShtwU1Yy.png',
  'メロス': 'https://cdn.gamerch.com/contents/wiki/6161/entry/TqHMig98.png',
  'ナイチンゲール': 'https://cdn.gamerch.com/contents/wiki/6161/entry/DhJWPBJ4.png',
  '桃太郎': 'https://cdn.gamerch.com/contents/wiki/6161/entry/J1ku6ZMJ.png',
  '武田信玄': 'https://cdn.gamerch.com/contents/wiki/6161/entry/zeUH3IIh.png',
  '静御前': 'https://cdn.gamerch.com/contents/wiki/6161/entry/fVBsxbpG.png',
  'ケット・シー': 'https://cdn.gamerch.com/contents/wiki/6161/entry/z9RgelTS.png',
  'ノストラダムス': 'https://cdn.gamerch.com/contents/wiki/6161/entry/SBhkBQEm.png',
  '小泉八雲': 'https://cdn.gamerch.com/contents/wiki/6161/entry/AcPodsMw.png',
  '前田慶次': 'https://cdn.gamerch.com/contents/wiki/6161/entry/up91vS5p.png',
  '本多忠勝': 'https://cdn.gamerch.com/contents/wiki/6161/entry/WCXzfBr9.png',
  '石川五右衛門': 'https://cdn.gamerch.com/contents/wiki/6161/entry/5OFur9uh.png',
  'ジャンヌダルク': 'https://cdn.gamerch.com/contents/wiki/6161/entry/wHQ8Jz62.png',
  'マーリン': 'https://monbasyama.github.io/wahiro_passive_calculator/images/marlin.svg',
  '服部半蔵': 'https://monbasyama.github.io/wahiro_passive_calculator/images/hattori-hanzo.svg',
  '出雲阿国': 'https://monbasyama.github.io/wahiro_passive_calculator/images/izumo-okuni.svg',
  'マタ・ハリ': 'https://monbasyama.github.io/wahiro_passive_calculator/images/mata-hari.svg',
  'ベンジャミン・フランクリン': 'https://monbasyama.github.io/wahiro_passive_calculator/images/benjamin-franklin.svg',
  'ニコラ・テスラ': 'https://monbasyama.github.io/wahiro_passive_calculator/images/nikola-tesla.svg',
  '卑弥呼': 'https://monbasyama.github.io/wahiro_passive_calculator/images/himiko.svg',
  '金太郎': 'https://monbasyama.github.io/wahiro_passive_calculator/images/kintaro.svg',
  'ロビン・フッド': 'https://monbasyama.github.io/wahiro_passive_calculator/images/robin-hood.svg',
  'スパルタクス': 'https://monbasyama.github.io/wahiro_passive_calculator/images/spartacus.svg',
  '浦島太郎': 'https://monbasyama.github.io/wahiro_passive_calculator/images/urashima-taro.svg',
  'コロンブス': 'https://monbasyama.github.io/wahiro_passive_calculator/images/columbus.svg',
  'ハンムラビ': 'https://monbasyama.github.io/wahiro_passive_calculator/images/hammurabi.svg',
  '真田幸村': 'https://monbasyama.github.io/wahiro_passive_calculator/images/sanada-yukimura.svg',
  '諸葛孔明': 'https://monbasyama.github.io/wahiro_passive_calculator/images/shokatsu-komei.svg',
  '聖夜ナイチンゲール': 'https://monbasyama.github.io/wahiro_passive_calculator/images/seiya-nightingale.svg',
  'サンタクロース': 'https://monbasyama.github.io/wahiro_passive_calculator/images/santa-claus.svg',
  '前田慶次（ゾンビメイク）': 'https://monbasyama.github.io/wahiro_passive_calculator/images/maeda-keiji-zombie.svg',
  '斎藤一': 'https://monbasyama.github.io/wahiro_passive_calculator/images/saito-hajime.svg',
  '風魔小太郎': 'https://monbasyama.github.io/wahiro_passive_calculator/images/fuma-kotaro.svg',
  '怪電フランケンシュタイン': 'https://monbasyama.github.io/wahiro_passive_calculator/images/kaiden-frankenstein.svg',
  '猿飛佐助': 'https://monbasyama.github.io/wahiro_passive_calculator/images/sarutobi-sasuke.svg',
  '豊臣秀吉': 'https://monbasyama.github.io/wahiro_passive_calculator/images/toyotomi-hideyoshi.svg',
  '沖田総司': 'https://monbasyama.github.io/wahiro_passive_calculator/images/okita-soji.svg'
};

const MONSTER_WIKI_URLS = {
  '近藤勇': 'https://gamerch.com/workingheroes/987490',
  '雪女': 'https://gamerch.com/workingheroes/987492',
  '平賀源内': 'https://gamerch.com/workingheroes/987493',
  'フランケンシュタイン': 'https://gamerch.com/workingheroes/987494',
  '織姫': 'https://gamerch.com/workingheroes/987497',
  'ジャックザリパー': 'https://gamerch.com/workingheroes/987499',
  'メロス': 'https://gamerch.com/workingheroes/987500',
  'ナイチンゲール': 'https://gamerch.com/workingheroes/987502',
  '桃太郎': 'https://gamerch.com/workingheroes/987503',
  '武田信玄': 'https://gamerch.com/workingheroes/987504',
  '静御前': 'https://gamerch.com/workingheroes/987505',
  'ケット・シー': 'https://gamerch.com/workingheroes/987506',
  'ノストラダムス': 'https://gamerch.com/workingheroes/987507',
  '小泉八雲': 'https://gamerch.com/workingheroes/987508',
  '前田慶次': 'https://gamerch.com/workingheroes/987509',
  '本多忠勝': 'https://gamerch.com/workingheroes/987510',
  '石川五右衛門': 'https://gamerch.com/workingheroes/987511',
  'ジャンヌダルク': 'https://gamerch.com/workingheroes/987512'
};

const MONSTER_DATA = `
浦島太郎|ヒーロー課|水|ヒーロー課|6|0|0|0|0|2|水|6|0|0|0|0|2
出雲阿国|サポート課|無|光＆無|0|3|0|0|2|0
沖田総司|ヒーロー課|光|ヒーロー課|0|0|5|0|0|10|光|0|0|5|0|0|10
ジャックザリパー|ダークヒーロー課|闇|ダークヒーロー課|5|0|3|0|0|0|闇|5|0|3|0|0|0
ジャンヌダルク|サポート課|光||0|0|0|0|0|0|光|0|4|0|0|1|0
コロンブス|機動課|水||0|0|0|0|0|0|水|0|0|3|0|2|0
金太郎|特殊課|風||0|0|0|0|0|0|風|1|0|3|1|0|0
怪電フランケンシュタイン|特殊課|闇||0|0|0|0|0|0|闇|0|5|0|0|0|0
風魔小太郎|ダークヒーロー課|風|ダークヒーロー課|3|3|6|0|0|0|風|3|3|6|0|0|0
ケット・シー|機動課|風|機動課|5|0|0|0|0|0
斎藤一|ダークヒーロー課|闇|ダークヒーロー課|8|7|0|0|0|0|闇|8|7|0|0|0|0
サンタクロース|ヒーロー課|無|ヒーロー課|0|10|0|8|0|0
猿飛佐助|インテリ課|風||0|0|0|0|0|0|風|0|0|5|0|0|0
スパルタクス|防衛課|水||0|0|0|0|0|0|水|2|3|0|0|0|0
ニコラ・テスラ|ダークヒーロー課|光|ダークヒーロー課|2|2|0|0|3|1|光|2|2|0|0|3|1
聖夜ナイチンゲール|サポート課|光|サポート課|0|0|0|0|5|0
ナイチンゲール|サポート課|水||0|0|0|0|0|0|水|0|1|4|0|0|0
ノストラダムス|インテリ課|光|インテリ課|0|0|5|0|0|0
ハンムラビ|ヒーロー課|火|ヒーロー課|4|0|0|4|0|0|火|4|0|0|4|0|0
服部半蔵|ダークヒーロー課|無|ダークヒーロー課|0|0|5|0|3|0|無|0|0|5|0|3|0
卑弥呼|ヒーロー課|光|ヒーロー課|10|0|2|0|0|0|無|10|0|2|0|0|0
ベンジャミン・フランクリン|インテリ課|光||0|0|0|0|0|0|光|0|0|4|0|1|0
フランケンシュタイン|特殊課|闇|特殊課|0|5|0|0|0|0
マーリン|ダークヒーロー課|無|ダークヒーロー課|2|3|3|10|0|0
マタ・ハリ|機動課|闇||0|0|0|0|0|0|闇|0|0|5|0|0|0
メロス|機動課|風||0|0|0|0|0|0|風|5|0|0|0|0|0
ロビン・フッド|ヒーロー課|風|ヒーロー課|2|2|2|0|0|2|風|2|2|2|0|0|2
真田幸村|防衛課|火|防衛課|5|0|0|0|0|0
諸葛孔明|サポート課|火|火＆光|4|0|0|0|1|0
前田慶次（ゾンビメイク）|特殊課|闇|特殊課|2|0|3|0|0|0
前田慶次|防衛課前田慶次|防衛課|無||0|0|0|0|0|0|無|0|0|0|5|0|0
小泉八雲|インテリ課|闇||0|0|0|0|0|0|闇|3|0|0|0|2|0
平賀源内|ヒーロー課|光|ヒーロー課|5|0|0|3|0|0|光|5|0|0|3|0|0
本多忠勝|機動課|無|機動課|3|0|0|2|0|0
豊臣秀吉|ヒーロー課|風|ヒーロー課|6|3|3|0|0|0|風|6|3|3|0|0|0
桃太郎|防衛課|火|防衛課|0|5|0|0|0|0
武田信玄|特殊課|火|特殊課|0|0|0|0|5|0
石川五右衛門|インテリ課|無||0|0|0|0|0|0|無|1|0|0|4|0|0
織姫|特殊課|水||0|0|0|0|0|0|水|0|0|5|0|0|0
近藤勇|ヒーロー課|風|ヒーロー課|0|0|3|5|0|0|風|0|0|3|5|0|0
雪女|ダークヒーロー課|水|ダークヒーロー課|0|0|0|5|3|0|水|0|0|0|5|3|0
静御前|サポート課|火|サポート課|0|0|0|2|0|0
`.trim().split('\n').map((row, index) => {
  const [
    name, race, element, targets, attack, defense, agility, hp, sp, crt,
    secondTargets, secondAttack, secondDefense, secondAgility, secondHp, secondSp, secondCrt
  ] = row.split('|');
  const parseTargets = (value) => (!value || value === 'パッシブなし' ? [] : value.split(/[＆・]/u));
  return {
    id: `monster-supplied-${name}`,
    name,
    race,
    element,
    passiveTarget: parseTargets(targets),
    attack: Number(attack),
    defense: Number(defense),
    agility: Number(agility),
    hp: Number(hp),
    sp: Number(sp),
    crt: Number(crt),
    // 第2パッシブは任意項目。無い行は従来どおり null として扱う。
    secondPassive: secondTargets ? {
      target: parseTargets(secondTargets),
      attack: Number(secondAttack) || 0,
      defense: Number(secondDefense) || 0,
      agility: Number(secondAgility) || 0,
      hp: Number(secondHp) || 0,
      sp: Number(secondSp) || 0,
      crt: Number(secondCrt) || 0
    } : null,
    wikiUrl: MONSTER_WIKI_URLS[name] || '',
    imageUrl: MONSTER_IMAGE_URLS[name] || ''
  };
});

// 旧形式（データの並び順で付けた連番）のヒーローIDを、名前ベースのIDへ移行する。
// このファイルは app.js より先に読み込まれるので、アプリ起動前に移行が完了する。
// ※ストレージキーは app.js の STORAGE_KEYS と一致させること。
(function migrateLegacyMonsterIds() {
  try {
    if (typeof localStorage === 'undefined') return;
    const MONSTERS_KEY = 'wahiro_monsters_v1';
    const PARTIES_KEY = 'wahiro_parties_v1';
    const storedMonsters = localStorage.getItem(MONSTERS_KEY);
    if (!storedMonsters) return;
    const monsterList = JSON.parse(storedMonsters);
    if (!Array.isArray(monsterList)) return;
    const legacyIdPattern = /^monster-supplied-\d+$/;
    const idMap = new Map();
    const migratedMonsters = monsterList.map((monster) => {
      if (
        monster &&
        typeof monster.id === 'string' &&
        legacyIdPattern.test(monster.id) &&
        typeof monster.name === 'string' &&
        monster.name
      ) {
        const newId = `monster-supplied-${monster.name}`;
        if (newId !== monster.id) {
          idMap.set(monster.id, newId);
          return { ...monster, id: newId };
        }
      }
      return monster;
    });
    if (idMap.size === 0) return;
    localStorage.setItem(MONSTERS_KEY, JSON.stringify(migratedMonsters));
    const storedParties = localStorage.getItem(PARTIES_KEY);
    if (!storedParties) return;
    const partyList = JSON.parse(storedParties);
    if (!Array.isArray(partyList)) return;
    let changed = false;
    partyList.forEach((party) => {
      if (!party || !Array.isArray(party.slots)) return;
      party.slots = party.slots.map((slot) => {
        if (typeof slot === 'string' && idMap.has(slot)) {
          changed = true;
          return idMap.get(slot);
        }
        return slot;
      });
    });
    if (changed) {
      localStorage.setItem(PARTIES_KEY, JSON.stringify(partyList));
    }
  } catch (error) {
    // 移行に失敗してもアプリの読み込みは続行する
  }
})();
