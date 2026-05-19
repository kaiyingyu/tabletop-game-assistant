export type AbilityKey = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';
export type AbilityBonuses = Partial<Record<AbilityKey, number>>;

export interface CharacterOption {
  value: string;
  hint: string;
}

/**
 * Standard array values assigned to abilities in the order defined by
 * CLASS_ABILITY_PRIORITY for the chosen class, then racial bonuses applied.
 */
export const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];

/** Ability score priority per class (most → least important). */
/** Hit die per class — used for HP calculation on level change. */
export const CLASS_HIT_DIE: Record<string, number> = {
  Barbarian: 12,
  Bard:       8,
  Cleric:     8,
  Druid:      8,
  Fighter:   10,
  Monk:       8,
  Paladin:   10,
  Ranger:    10,
  Rogue:      8,
  Sorcerer:   6,
  Warlock:    8,
  Wizard:     6,
};

export const CLASS_ABILITY_PRIORITY: Record<string, AbilityKey[]> = {
  Barbarian: ['str', 'con', 'dex', 'wis', 'int', 'cha'],
  Bard:      ['cha', 'dex', 'con', 'wis', 'int', 'str'],
  Cleric:    ['wis', 'con', 'str', 'dex', 'int', 'cha'],
  Druid:     ['wis', 'con', 'dex', 'int', 'str', 'cha'],
  Fighter:   ['str', 'con', 'dex', 'wis', 'int', 'cha'],
  Monk:      ['dex', 'wis', 'con', 'str', 'int', 'cha'],
  Paladin:   ['str', 'cha', 'con', 'dex', 'wis', 'int'],
  Ranger:    ['dex', 'wis', 'con', 'str', 'int', 'cha'],
  Rogue:     ['dex', 'int', 'con', 'wis', 'str', 'cha'],
  Sorcerer:  ['cha', 'con', 'dex', 'wis', 'int', 'str'],
  Warlock:   ['cha', 'con', 'dex', 'wis', 'int', 'str'],
  Wizard:    ['int', 'con', 'dex', 'wis', 'str', 'cha'],
};

/**
 * Fixed racial ability bonuses per race value.
 * Half-Elf's two free +1s are handled in code (top 2 non-CHA class priorities).
 */
export const RACE_ABILITY_BONUSES: Record<string, AbilityBonuses> = {
  'Human':                  { str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 },
  'Elf – High':             { dex: 2, int: 1 },
  'Elf – Wood':             { dex: 2, wis: 1 },
  'Elf – Dark (Drow)':     { dex: 2, cha: 1 },
  'Dwarf – Hill':           { con: 2, wis: 1 },
  'Dwarf – Mountain':       { str: 2, con: 2 },
  'Halfling – Lightfoot':   { dex: 2, cha: 1 },
  'Halfling – Stout':       { dex: 2, con: 1 },
  'Gnome – Forest':         { int: 2, dex: 1 },
  'Gnome – Rock':           { int: 2, con: 1 },
  'Half-Elf':               { cha: 2 },   // +1 to two others resolved from class priority
  'Half-Orc':               { str: 2, con: 1 },
  'Tiefling':               { cha: 2, int: 1 },
  'Dragonborn – Black':     { str: 2, cha: 1 },
  'Dragonborn – Blue':      { str: 2, cha: 1 },
  'Dragonborn – Brass':     { str: 2, cha: 1 },
  'Dragonborn – Bronze':    { str: 2, cha: 1 },
  'Dragonborn – Copper':    { str: 2, cha: 1 },
  'Dragonborn – Gold':      { str: 2, cha: 1 },
  'Dragonborn – Green':     { str: 2, cha: 1 },
  'Dragonborn – Red':       { str: 2, cha: 1 },
  'Dragonborn – Silver':    { str: 2, cha: 1 },
  'Dragonborn – White':     { str: 2, cha: 1 },
};

export interface SubraceOption {
  value: string;
  hint: string;
}

export interface RaceOption {
  value: string;
  hint: string;           // shown in the main race dropdown
  subraces?: SubraceOption[];
}

export const RACE_OPTIONS: RaceOption[] = [
  { value: 'Human',    hint: '+1 to all ability scores' },
  {
    value: 'Elf',      hint: 'choose subrace: High, Wood, Dark',
    subraces: [
      { value: 'Elf – High',       hint: '+2 DEX, +1 INT, extra cantrip, 60 ft darkvision' },
      { value: 'Elf – Wood',       hint: '+2 DEX, +1 WIS, 35 ft speed, mask of the wild' },
      { value: 'Elf – Dark (Drow)',hint: '+2 DEX, +1 CHA, 120 ft darkvision, sunlight sensitivity' },
    ],
  },
  {
    value: 'Dwarf',    hint: 'choose subrace: Hill, Mountain',
    subraces: [
      { value: 'Dwarf – Hill',    hint: '+2 CON, +1 WIS, 25 ft speed, +1 HP per level' },
      { value: 'Dwarf – Mountain',hint: '+2 STR, +2 CON, 25 ft speed, medium armor proficiency' },
    ],
  },
  {
    value: 'Halfling', hint: 'choose subrace: Lightfoot, Stout',
    subraces: [
      { value: 'Halfling – Lightfoot',hint: '+2 DEX, +1 CHA, 25 ft speed, can hide behind larger creatures' },
      { value: 'Halfling – Stout',    hint: '+2 DEX, +1 CON, 25 ft speed, poison resistance' },
    ],
  },
  {
    value: 'Gnome',    hint: 'choose subrace: Forest, Rock',
    subraces: [
      { value: 'Gnome – Forest',hint: '+2 INT, +1 DEX, 25 ft speed, speak with small animals' },
      { value: 'Gnome – Rock',  hint: '+2 INT, +1 CON, 25 ft speed, double proficiency on History (tools)' },
    ],
  },
  {
    value: 'Dragonborn', hint: 'choose ancestor – determines breath weapon & damage resistance',
    subraces: [
      { value: 'Dragonborn – Black', hint:  '+2 STR, +1 CHA, acid breath (line 5×30 ft), acid resistance' },
      { value: 'Dragonborn – Blue',  hint:  '+2 STR, +1 CHA, lightning breath (line 5×30 ft), lightning resistance' },
      { value: 'Dragonborn – Brass', hint:  '+2 STR, +1 CHA, fire breath (line 5×30 ft), fire resistance' },
      { value: 'Dragonborn – Bronze',hint:  '+2 STR, +1 CHA, lightning breath (line 5×30 ft), lightning resistance' },
      { value: 'Dragonborn – Copper',hint:  '+2 STR, +1 CHA, acid breath (line 5×30 ft), acid resistance' },
      { value: 'Dragonborn – Gold',  hint:  '+2 STR, +1 CHA, fire breath (cone 15 ft), fire resistance' },
      { value: 'Dragonborn – Green', hint:  '+2 STR, +1 CHA, poison breath (cone 15 ft), poison resistance' },
      { value: 'Dragonborn – Red',   hint:  '+2 STR, +1 CHA, fire breath (cone 15 ft), fire resistance' },
      { value: 'Dragonborn – Silver',hint:  '+2 STR, +1 CHA, cold breath (cone 15 ft), cold resistance' },
      { value: 'Dragonborn – White', hint:  '+2 STR, +1 CHA, cold breath (cone 15 ft), cold resistance' },
    ],
  },
  { value: 'Half-Elf', hint: '+2 CHA, +1 to two ability scores of your choice, 60 ft darkvision' },
  { value: 'Half-Orc', hint: '+2 STR, +1 CON, 60 ft darkvision, Relentless Endurance' },
  { value: 'Tiefling', hint: '+2 CHA, +1 INT, 60 ft darkvision, fire resistance' },
];

export const CLASS_OPTIONS: CharacterOption[] = [
  { value: 'Barbarian', hint: 'd12 HP, STR & CON saves, Rage, unarmored defense' },
  { value: 'Bard',      hint: 'd8 HP, DEX & CHA saves, spellcasting, Jack of All Trades' },
  { value: 'Cleric',    hint: 'd8 HP, WIS & CHA saves, spellcasting, Divine Domain' },
  { value: 'Druid',     hint: 'd8 HP, INT & WIS saves, spellcasting, Wild Shape' },
  { value: 'Fighter',   hint: 'd10 HP, STR & CON saves, Fighting Style, Second Wind' },
  { value: 'Monk',      hint: 'd8 HP, STR & DEX saves, Martial Arts, unarmored defense' },
  { value: 'Paladin',   hint: 'd10 HP, WIS & CHA saves, spellcasting, Divine Smite' },
  { value: 'Ranger',    hint: 'd10 HP, STR & DEX saves, Favored Enemy, Natural Explorer' },
  { value: 'Rogue',     hint: 'd8 HP, DEX & INT saves, Sneak Attack, Thieves\' Cant' },
  { value: 'Sorcerer',  hint: 'd6 HP, CON & CHA saves, spellcasting, Metamagic' },
  { value: 'Warlock',   hint: 'd8 HP, WIS & CHA saves, Eldritch Invocations, Pact Magic' },
  { value: 'Wizard',    hint: 'd6 HP, INT & WIS saves, spellcasting, Arcane Recovery' },
];

export const BACKGROUND_OPTIONS: CharacterOption[] = [
  { value: 'Acolyte',       hint: 'Insight, Religion' },
  { value: 'Charlatan',     hint: 'Deception, Sleight of Hand' },
  { value: 'Criminal',      hint: 'Deception, Stealth' },
  { value: 'Entertainer',   hint: 'Acrobatics, Performance' },
  { value: 'Folk Hero',     hint: 'Animal Handling, Survival' },
  { value: 'Guild Artisan', hint: 'Insight, Persuasion' },
  { value: 'Hermit',        hint: 'Medicine, Religion' },
  { value: 'Noble',         hint: 'History, Persuasion' },
  { value: 'Outlander',     hint: 'Athletics, Survival' },
  { value: 'Sage',          hint: 'Arcana, History' },
  { value: 'Sailor',        hint: 'Athletics, Perception' },
  { value: 'Soldier',       hint: 'Athletics, Intimidation' },
  { value: 'Urchin',        hint: 'Sleight of Hand, Stealth' },
];
