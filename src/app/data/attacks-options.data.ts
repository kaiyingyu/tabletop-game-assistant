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

  return {
    abilityFull:    ABILITY_FULL[abilityKey],
    abilityAbbr:    ABILITY_ABBR[abilityKey],
    saveDC:         8 + profBonus + abilityMod,
    attackBonus:    fmt(profBonus + abilityMod),
    cantripsKnown:  cantripsKnown(cls, level),
    slots:          spellSlots(cls, level),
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
