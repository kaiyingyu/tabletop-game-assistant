import { AbilityKey } from './character-options.data';

export interface AttackEntry {
  name: string;
  atkBonus: string;
  damage: string;
}

export interface SpellcastingInfo {
  abilityFull: string;
  abilityAbbr: string;
  saveDC: number;
  attackBonus: string;
  cantripsKnown: number;
  spellsAllowed: number;
  spellsLabel: string;    // 'Known' or 'Prepared'
  maxSpellLevel: number;  // highest slot level available
  slots: number[];        // indices 0-8 = spell levels 1-9
  isPactMagic: boolean;
  pactSlotLevel: number;  // relevant when isPactMagic
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function mod(score: number): number { return Math.floor((score - 10) / 2); }
function fmt(n: number): string     { return n >= 0 ? `+${n}` : `${n}`; }

// ── Spellcasting ability per class ────────────────────────────────────────────

const SPELL_ABILITY: Record<string, AbilityKey> = {
  Bard: 'cha', Cleric: 'wis', Druid: 'wis',
  Paladin: 'cha', Ranger: 'wis',
  Sorcerer: 'cha', Warlock: 'cha', Wizard: 'int',
};

const ABILITY_FULL: Record<AbilityKey, string> = {
  str: 'Strength', dex: 'Dexterity', con: 'Constitution',
  int: 'Intelligence', wis: 'Wisdom', cha: 'Charisma',
};

const ABILITY_ABBR: Record<AbilityKey, string> = {
  str: 'STR', dex: 'DEX', con: 'CON', int: 'INT', wis: 'WIS', cha: 'CHA',
};

// ── Cantrips known ────────────────────────────────────────────────────────────

function cantripsKnown(cls: string, level: number): number {
  const table: Record<string, number[]> = {
    // breakpoints: [threshold, count] – first matching threshold wins
    Bard:     [2, 2, 4, 3, 10, 4].map(Number),
    Cleric:   [2, 3, 4, 4, 10, 5].map(Number),
    Druid:    [2, 2, 4, 3, 10, 4].map(Number),
    Sorcerer: [2, 4, 4, 5, 10, 6].map(Number),
    Warlock:  [2, 2, 4, 3, 10, 4].map(Number),
    Wizard:   [2, 3, 4, 4, 10, 5].map(Number),
  };
  const t = table[cls];
  if (!t) return 0;
  // t is [default, default, threshA, countA, threshB, countB]
  const [def, , thA, cntA, thB, cntB] = t;
  if (level >= thB) return cntB;
  if (level >= thA) return cntA;
  return def;
}

// ── Spell slot tables (index = level-1, array = slots for spell levels 1-9) ──

const FULL_CASTER_SLOTS: number[][] = [
  [2,0,0,0,0,0,0,0,0],
  [3,0,0,0,0,0,0,0,0],
  [4,2,0,0,0,0,0,0,0],
  [4,3,0,0,0,0,0,0,0],
  [4,3,2,0,0,0,0,0,0],
  [4,3,3,0,0,0,0,0,0],
  [4,3,3,1,0,0,0,0,0],
  [4,3,3,2,0,0,0,0,0],
  [4,3,3,3,1,0,0,0,0],
  [4,3,3,3,2,0,0,0,0],
  [4,3,3,3,2,1,0,0,0],
  [4,3,3,3,2,1,0,0,0],
  [4,3,3,3,2,1,1,0,0],
  [4,3,3,3,2,1,1,0,0],
  [4,3,3,3,2,1,1,1,0],
  [4,3,3,3,2,1,1,1,0],
  [4,3,3,3,2,1,1,1,1],
  [4,3,3,3,3,1,1,1,1],
  [4,3,3,3,3,2,1,1,1],
  [4,3,3,3,3,2,2,1,1],
];

const HALF_CASTER_SLOTS: number[][] = [
  [0,0,0,0,0],
  [2,0,0,0,0],
  [3,0,0,0,0],
  [3,0,0,0,0],
  [4,2,0,0,0],
  [4,2,0,0,0],
  [4,3,0,0,0],
  [4,3,0,0,0],
  [4,3,2,0,0],
  [4,3,2,0,0],
  [4,3,3,0,0],
  [4,3,3,0,0],
  [4,3,3,1,0],
  [4,3,3,1,0],
  [4,3,3,2,0],
  [4,3,3,2,0],
  [4,3,3,3,1],
  [4,3,3,3,1],
  [4,3,3,3,2],
  [4,3,3,3,2],
];

// Warlock pact magic: [slotsCount, slotLevel]
const WARLOCK_PACT: [number, number][] = [
  [1,1],[2,1],[2,2],[2,2],[3,3],[3,3],[4,4],[4,4],[5,5],[5,5],
  [3,5],[3,5],[3,5],[3,5],[3,5],[3,5],[4,5],[4,5],[4,5],[4,5],
];

function spellSlots(cls: string, level: number): number[] {
  const i = Math.max(0, Math.min(19, level - 1));
  if (['Bard','Cleric','Druid','Sorcerer','Wizard'].includes(cls)) {
    return [...FULL_CASTER_SLOTS[i]];
  }
  if (['Paladin','Ranger'].includes(cls)) {
    const half = [...HALF_CASTER_SLOTS[i]];
    return [...half, ...Array(9 - half.length).fill(0)];
  }
  if (cls === 'Warlock') {
    const [slots, slotLv] = WARLOCK_PACT[i];
    const arr = Array(9).fill(0);
    arr[slotLv - 1] = slots;
    return arr;
  }
  return Array(9).fill(0);
}

// ── Martial Arts die (Monk) ───────────────────────────────────────────────────

function martialArtsDie(level: number): string {
  if (level >= 17) return '1d10';
  if (level >= 11) return '1d8';
  if (level >= 5)  return '1d6';
  return '1d4';
}

// ── Cantrip damage scaling ────────────────────────────────────────────────────

function cantripDice(level: number): string {
  if (level >= 17) return '4d10';
  if (level >= 11) return '3d10';
  if (level >= 5)  return '2d10';
  return '1d10';
}

// ── Sneak Attack dice (Rogue) ─────────────────────────────────────────────────

function sneakAttackDice(level: number): string {
  return `${Math.ceil(level / 2)}d6`;
}

// ── Spells known / prepared ───────────────────────────────────────────────────

const SPELLS_KNOWN_TABLE: Record<string, number[]> = {
  Bard:     [4, 5, 6, 7, 8, 9,10,11,12,14,15,15,16,18,19,19,20,22,22,22],
  Sorcerer: [2, 3, 4, 5, 6, 7, 8, 9,10,11,12,12,13,13,14,14,15,15,15,15],
  Warlock:  [2, 3, 4, 5, 6, 7, 8, 9,10,10,11,11,12,12,13,13,14,14,15,15],
  Ranger:   [0, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9,10,10,11,11],
};

function spellsAllowedCount(cls: string, level: number, abilities: Record<AbilityKey, number>): number {
  const i = Math.max(0, Math.min(19, level - 1));
  if (SPELLS_KNOWN_TABLE[cls]) return SPELLS_KNOWN_TABLE[cls][i];
  switch (cls) {
    case 'Cleric':  return Math.max(1, mod(abilities.wis) + level);
    case 'Druid':   return Math.max(1, mod(abilities.wis) + level);
    case 'Wizard':  return Math.max(1, mod(abilities.int) + level);
    case 'Paladin': return Math.max(1, mod(abilities.cha) + Math.floor(level / 2));
    default: return 0;
  }
}

// ── Public API ────────────────────────────────────────────────────────────────

export function getSpellcastingInfo(
  cls: string,
  level: number,
  abilities: Record<AbilityKey, number>,
  profBonus: number,
): SpellcastingInfo | null {
  const abilityKey = SPELL_ABILITY[cls];
  if (!abilityKey) return null;

  const abilityMod = mod(abilities[abilityKey] ?? 10);
  const isPactMagic = cls === 'Warlock';
  const i = Math.max(0, Math.min(19, level - 1));
  const pactSlotLevel = isPactMagic ? WARLOCK_PACT[i][1] : 0;
  const slots = spellSlots(cls, level);
  const maxSpellLevel = slots.reduce((max, count, idx) => count > 0 ? idx + 1 : max, 0);
  const isKnownCaster = ['Bard', 'Sorcerer', 'Warlock', 'Ranger'].includes(cls);

  return {
    abilityFull:    ABILITY_FULL[abilityKey],
    abilityAbbr:    ABILITY_ABBR[abilityKey],
    saveDC:         8 + profBonus + abilityMod,
    attackBonus:    fmt(profBonus + abilityMod),
    cantripsKnown:  cantripsKnown(cls, level),
    spellsAllowed:  spellsAllowedCount(cls, level, abilities),
    spellsLabel:    isKnownCaster ? 'Known' : 'Prepared',
    maxSpellLevel,
    slots,
    isPactMagic,
    pactSlotLevel,
  };
}

export function suggestedAttacks(
  cls: string,
  level: number,
  abilities: Record<AbilityKey, number>,
  profBonus: number,
): AttackEntry[] {
  const str = mod(abilities.str ?? 10);
  const dex = mod(abilities.dex ?? 10);
  const cha = mod(abilities.cha ?? 10);
  const wis = mod(abilities.wis ?? 10);
  const int = mod(abilities.int ?? 10);

  // Finesse: use whichever of STR or DEX is higher
  const finesse = Math.max(str, dex);

  const melee  = (m: number) => fmt(profBonus + m);
  const dmg    = (die: string, m: number, type: string) =>
    m !== 0 ? `${die} ${fmt(m)} ${type}` : `${die} ${type}`;

  switch (cls) {
    case 'Barbarian':
      return [
        { name: 'Greataxe',   atkBonus: melee(str), damage: dmg('1d12', str, 'slashing') },
        { name: 'Handaxe',    atkBonus: melee(str), damage: dmg('1d6',  str, 'slashing') },
      ];

    case 'Bard':
      return [
        { name: 'Rapier',     atkBonus: melee(finesse), damage: dmg('1d8', finesse, 'piercing') },
        { name: 'Dagger',     atkBonus: melee(finesse), damage: dmg('1d4', finesse, 'piercing') },
      ];

    case 'Cleric':
      return [
        { name: 'Mace',       atkBonus: melee(str), damage: dmg('1d6', str, 'bludgeoning') },
        { name: 'Sacred Flame (cantrip)', atkBonus: '(DEX save)', damage: `${cantripDice(level)} radiant` },
      ];

    case 'Druid':
      return [
        { name: 'Scimitar',   atkBonus: melee(finesse), damage: dmg('1d6', finesse, 'slashing') },
        { name: 'Shillelagh (cantrip)', atkBonus: melee(wis), damage: dmg('1d8', wis, 'bludgeoning') },
      ];

    case 'Fighter':
      return [
        { name: 'Longsword',  atkBonus: melee(str), damage: dmg('1d8', str, 'slashing') },
        { name: 'Light Crossbow', atkBonus: melee(dex), damage: dmg('1d8', dex, 'piercing') },
      ];

    case 'Monk': {
      const ma = martialArtsDie(level);
      const maMod = Math.max(str, dex);
      return [
        { name: 'Unarmed Strike', atkBonus: melee(maMod), damage: dmg(ma, maMod, 'bludgeoning') },
        { name: 'Shortsword',     atkBonus: melee(finesse), damage: dmg('1d6', finesse, 'piercing') },
      ];
    }

    case 'Paladin':
      return [
        { name: 'Longsword',  atkBonus: melee(str), damage: dmg('1d8', str, 'slashing') },
        { name: 'Divine Smite (on hit)', atkBonus: '—', damage: '2d8 + 1d8/slot level radiant' },
      ];

    case 'Ranger':
      return [
        { name: 'Longbow',    atkBonus: melee(dex), damage: dmg('1d8', dex, 'piercing') },
        { name: 'Shortsword', atkBonus: melee(finesse), damage: dmg('1d6', finesse, 'piercing') },
      ];

    case 'Rogue': {
      const sneak = sneakAttackDice(level);
      return [
        { name: 'Rapier',   atkBonus: melee(finesse), damage: `${dmg('1d8', finesse, 'piercing')} + ${sneak} sneak` },
        { name: 'Shortbow', atkBonus: melee(dex),     damage: `${dmg('1d6', dex,     'piercing')} + ${sneak} sneak` },
      ];
    }

    case 'Sorcerer': {
      const dice = cantripDice(level);
      return [
        { name: 'Fire Bolt',   atkBonus: fmt(profBonus + cha), damage: `${dice} fire` },
        { name: 'Ray of Frost', atkBonus: fmt(profBonus + cha), damage: `${dice} cold` },
      ];
    }

    case 'Warlock': {
      const beams = level >= 17 ? 4 : level >= 11 ? 3 : level >= 5 ? 2 : 1;
      const eab   = fmt(profBonus + cha);
      const agony = cha !== 0 ? ` ${fmt(cha)} per beam` : '';
      return [
        {
          name: 'Eldritch Blast',
          atkBonus: eab,
          damage: `${beams} × 1d10${agony} force`,
        },
        { name: 'Hex (concentration)', atkBonus: '—', damage: '+1d6 necrotic on hit' },
      ];
    }

    case 'Wizard': {
      const dice = cantripDice(level);
      return [
        { name: 'Fire Bolt',  atkBonus: fmt(profBonus + int), damage: `${dice} fire` },
        { name: 'Ray of Frost', atkBonus: fmt(profBonus + int), damage: `${dice} cold` },
      ];
    }

    default:
      return [];
  }
}

// ── DM-curated suggested leveled spells per class ────────────────────────────
// Ordered by priority so trimming to spellsAllowed always keeps the best picks.
// All selections are SRD-legal and reward beginners who don't know the system yet.

export const SUGGESTED_SPELLS: Record<string, string[]> = {
  // Healing Word is a bonus-action heal that keeps you fighting — arguably the
  // most important spell a Bard takes. Sleep ends low-level encounters outright.
  // Thunderwave blasts and repositions. Charm Person solves encounters socially.
  // Shatter (lvl 2) is reliable AoE that bypasses resistance. Suggestion (lvl 2)
  // ends fights or skips obstacles with a single sentence.
  Bard:     ['Healing Word', 'Sleep', 'Thunderwave', 'Charm Person', 'Shatter', 'Suggestion'],

  // Bless is arguably the best level 1 spell in the game — +1d4 to 3 allies'
  // attacks and saves every round. Guiding Bolt deals 4d6 and grants advantage
  // to the next attacker. Healing Word keeps allies up as a bonus action.
  // Spiritual Weapon (lvl 2) attacks without concentration. Hold Person (lvl 2)
  // auto-crits. Aid (lvl 2) adds 5 HP to three creatures for 8 hours.
  Cleric:   ['Bless', 'Guiding Bolt', 'Healing Word', 'Spiritual Weapon', 'Hold Person', 'Aid'],

  // Entangle restrains entire groups at level 1 — the best control spell for
  // the cost. Goodberry produces 10 HP of healing from one slot outside combat.
  // Healing Word covers in-combat emergencies. Thunderwave clears melee range.
  // Spike Growth (lvl 2) + forced movement is devastating. Pass Without Trace
  // (lvl 2) adds +10 to every party member's stealth — dungeon game-changer.
  Druid:    ['Entangle', 'Goodberry', 'Healing Word', 'Thunderwave', 'Spike Growth', 'Pass Without Trace'],

  // Mage Armor sets your AC to 13+DEX for 8 hours — essential for survival.
  // Magic Missile auto-hits and never wastes a slot. Sleep is overpowered at
  // levels 1–3. Shield (reaction +5 AC) turns hits into misses. Misty Step
  // (lvl 2) is the best mobility spell in the game. Mirror Image (lvl 2) makes
  // you nearly unhittable without concentration.
  Sorcerer: ['Mage Armor', 'Magic Missile', 'Sleep', 'Shield', 'Misty Step', 'Mirror Image'],

  // Hex adds 1d6 necrotic to every Eldritch Blast hit AND imposes disadvantage
  // on a chosen ability — pairs perfectly with the warlock's primary attack.
  // Armor of Agathys gives temp HP and punishes melee attackers with cold damage.
  // Hellish Rebuke punishes enemies who dare hit you. Charm Person handles
  // social encounters. Hold Person (lvl 2) paralyzes humanoids. Misty Step
  // (lvl 2) provides escape or aggressive repositioning.
  Warlock:  ['Hex', 'Armor of Agathys', 'Hellish Rebuke', 'Charm Person', 'Hold Person', 'Misty Step'],

  // Mage Armor is non-negotiable for any Wizard starting unarmored. Magic
  // Missile guarantees damage when you need it. Sleep wins entire encounters at
  // low levels. Shield (reaction) turns a hit into a miss when you need it most.
  // Misty Step (lvl 2) is the best mobility spell for a squishy back-liner.
  // Web (lvl 2) restrains a whole area — excellent control that lasts.
  Wizard:   ['Mage Armor', 'Magic Missile', 'Sleep', 'Shield', 'Misty Step', 'Web'],

  // Bless is worth taking on any Paladin — the +1d4 to attack rolls stacks with
  // your Divine Smite beautifully. Shield of Faith gives +2 AC to a front-liner.
  // Divine Favor adds 1d4 radiant to every weapon hit as a bonus action.
  // Cure Wounds is reliable in-combat healing. Aid (lvl 2) gives 5 extra HP
  // to three allies for 8 hours. Find Steed (lvl 2) summons a powerful mount.
  Paladin:  ['Bless', 'Shield of Faith', 'Divine Favor', 'Cure Wounds', 'Aid', 'Find Steed'],

  // Hunter's Mark is the Ranger's core spell — +1d6 to every hit on the marked
  // target for an hour. Fog Cloud blocks line of sight for ambushes and escapes.
  // Cure Wounds handles emergencies. Goodberry makes long rests matter less.
  // Pass Without Trace (lvl 2) gives the whole party +10 to stealth.
  // Spike Growth (lvl 2) pairs with Hunter's Mark to punish forced movement.
  Ranger:   ["Hunter's Mark", 'Fog Cloud', 'Cure Wounds', 'Goodberry', 'Pass Without Trace', 'Spike Growth'],
};

// ── PHB cantrip lists per class ───────────────────────────────────────────────

export const CLASS_CANTRIPS: Record<string, string[]> = {
  Bard:     ['Blade Ward', 'Dancing Lights', 'Friends', 'Light', 'Mage Hand', 'Mending', 'Message', 'Minor Illusion', 'Prestidigitation', 'True Strike', 'Vicious Mockery'],
  Cleric:   ['Guidance', 'Light', 'Mending', 'Resistance', 'Sacred Flame', 'Spare the Dying', 'Thaumaturgy'],
  Druid:    ['Druidcraft', 'Guidance', 'Mending', 'Poison Spray', 'Produce Flame', 'Resistance', 'Shillelagh', 'Thorn Whip'],
  Sorcerer: ['Acid Splash', 'Blade Ward', 'Chill Touch', 'Dancing Lights', 'Fire Bolt', 'Friends', 'Light', 'Mage Hand', 'Mending', 'Message', 'Minor Illusion', 'Poison Spray', 'Prestidigitation', 'Ray of Frost', 'Shocking Grasp', 'True Strike'],
  Warlock:  ['Blade Ward', 'Chill Touch', 'Eldritch Blast', 'Friends', 'Mage Hand', 'Minor Illusion', 'Prestidigitation', 'True Strike'],
  Wizard:   ['Acid Splash', 'Blade Ward', 'Chill Touch', 'Dancing Lights', 'Fire Bolt', 'Friends', 'Light', 'Mage Hand', 'Mending', 'Message', 'Minor Illusion', 'Poison Spray', 'Prestidigitation', 'Ray of Frost', 'Shocking Grasp', 'True Strike'],
};

// ── DM-curated suggested cantrips per class ───────────────────────────────────
// Picks optimised for new players: one reliable damage option, one essential
// utility, and flavour that fits the class fantasy.

export const SUGGESTED_CANTRIPS: Record<string, string[]> = {
  // Vicious Mockery is THE bard cantrip — damage + attack disadvantage.
  // Minor Illusion rewards clever thinking and roleplay. Mage Hand covers
  // everything a performative character wants to do at range. Prestidigitation
  // is the bard's bread-and-butter flavour tool.
  Bard:     ['Vicious Mockery', 'Minor Illusion', 'Mage Hand', 'Prestidigitation'],

  // Sacred Flame bypasses armour (DEX save) and deals rarely-resisted radiant
  // damage. Guidance is the single most impactful utility cantrip at any table.
  // Spare the Dying is a free lifesaver that costs no slot. Thaumaturgy gives
  // the cleric their divine gravitas in roleplay.
  Cleric:   ['Sacred Flame', 'Guidance', 'Spare the Dying', 'Thaumaturgy'],

  // Shillelagh lets the druid fight with WIS — critical for melee builds and
  // keeps STR as a dump stat. Guidance is always useful. Produce Flame gives a
  // reliable WIS-based ranged attack that doubles as a light source. Thorn Whip
  // pulls enemies off ledges or into hazards.
  Druid:    ['Shillelagh', 'Guidance', 'Produce Flame', 'Thorn Whip'],

  // Fire Bolt is the best damage cantrip in the game — 1d10 scaling to 4d10.
  // Mage Hand is irreplaceable utility. Minor Illusion rewards creative play.
  // Prestidigitation handles every mundane magical need outside combat.
  Sorcerer: ['Fire Bolt', 'Mage Hand', 'Minor Illusion', 'Prestidigitation'],

  // Eldritch Blast is non-negotiable — it is the warlock's primary identity.
  // Force damage is almost never resisted, and invocations supercharge it.
  // Minor Illusion and Mage Hand cover virtually all out-of-combat utility.
  // Prestidigitation matches the warlock's flair for unsettling theatrics.
  Warlock:  ['Eldritch Blast', 'Minor Illusion', 'Mage Hand', 'Prestidigitation'],

  // Fire Bolt is the go-to attack cantrip for any INT caster. Mage Hand is the
  // archetypal wizard utility. Minor Illusion rewards clever, clever players.
  // Prestidigitation is the quintessential "small magic" cantrip.
  Wizard:   ['Fire Bolt', 'Mage Hand', 'Minor Illusion', 'Prestidigitation'],
};
