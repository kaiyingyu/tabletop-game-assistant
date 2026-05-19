export interface DifficultyRating {
  rating: 1 | 2 | 3 | 4 | 5;
  label: 'Beginner' | 'Simple' | 'Moderate' | 'Complex' | 'Expert';
  reason: string;
}

export const CLASS_DIFFICULTY: Record<string, DifficultyRating> = {
  Barbarian: { rating: 1, label: 'Beginner',  reason: 'Rage and hit things — almost no resource tracking required' },
  Fighter:   { rating: 1, label: 'Beginner',  reason: 'Straightforward combat with no spellcasting' },
  Rogue:     { rating: 2, label: 'Simple',    reason: 'Sneak Attack positioning rewards awareness without overwhelming new players' },
  Paladin:   { rating: 2, label: 'Simple',    reason: 'Melee combat enhanced by supporting spells and a once-per-fight smite budget' },
  Ranger:    { rating: 3, label: 'Moderate',  reason: 'Balances spellcasting with hunter features and situational terrain bonuses' },
  Monk:      { rating: 3, label: 'Moderate',  reason: 'Ki points add resource management and many reactive combat options' },
  Cleric:    { rating: 3, label: 'Moderate',  reason: 'Full spellcaster with domain features and Channel Divinity to track' },
  Bard:      { rating: 3, label: 'Moderate',  reason: 'Versatile role juggling spells, support, and Bardic Inspiration counts' },
  Druid:     { rating: 4, label: 'Complex',   reason: 'Wild Shape means managing a second stat block alongside full spellcasting' },
  Sorcerer:  { rating: 4, label: 'Complex',   reason: 'Metamagic and Sorcery Points create meaningful but tricky tradeoff decisions' },
  Wizard:    { rating: 4, label: 'Complex',   reason: 'Daily spell preparation and a vast spell list demand strong game knowledge' },
  Warlock:   { rating: 5, label: 'Expert',    reason: 'Pact Magic, Eldritch Invocations, and patron lore reward experienced players' },
};

export const RACE_DIFFICULTY: Record<string, DifficultyRating> = {
  // Non-subrace races
  'Human':      { rating: 1, label: 'Beginner', reason: 'A straightforward +1 to everything — no special mechanics to track' },
  'Half-Orc':   { rating: 1, label: 'Beginner', reason: 'Relentless Endurance is simple and reactive, no extra bookkeeping' },
  'Half-Elf':   { rating: 2, label: 'Simple',   reason: 'Flexible ability scores require an upfront choice, then are fully passive' },
  'Tiefling':   { rating: 3, label: 'Moderate', reason: 'Infernal Legacy grants three spells to track across different recharge rates' },

  // Elf subraces
  'Elf':            { rating: 2, label: 'Simple',   reason: 'Darkvision and Trance add colour without complex mechanics' },
  'Elf – High':     { rating: 2, label: 'Simple',   reason: 'One free cantrip adds a small spell to learn alongside racial traits' },
  'Elf – Wood':     { rating: 1, label: 'Beginner', reason: 'Passive speed boost and hiding ability — nothing to track in play' },
  'Elf – Dark (Drow)': { rating: 3, label: 'Moderate', reason: 'Sunlight sensitivity is a situational penalty that requires awareness' },

  // Dwarf subraces
  'Dwarf':            { rating: 1, label: 'Beginner', reason: 'Passive resistances and tool proficiency — no active features' },
  'Dwarf – Hill':     { rating: 1, label: 'Beginner', reason: 'Bonus HP per level and passive Wisdom advantage — fully automatic' },
  'Dwarf – Mountain': { rating: 1, label: 'Beginner', reason: 'Purely passive stat bonuses and armour proficiency' },

  // Halfling subraces
  'Halfling':             { rating: 2, label: 'Simple',   reason: 'Lucky is a great passive but needs a reroll decision in the moment' },
  'Halfling – Lightfoot': { rating: 2, label: 'Simple',   reason: 'Lucky rerolls and the ability to hide behind allies add light decisions' },
  'Halfling – Stout':     { rating: 1, label: 'Beginner', reason: 'Poison resistance and Lucky with no active abilities to manage' },

  // Gnome subraces
  'Gnome':          { rating: 2, label: 'Simple',   reason: 'Gnome Cunning gives advantage on mental saves — purely passive' },
  'Gnome – Forest': { rating: 2, label: 'Simple',   reason: 'Minor Illusion cantrip and Speak with Small Beasts add roleplay depth' },
  'Gnome – Rock':   { rating: 1, label: 'Beginner', reason: 'Tool expertise and Artificer\'s Lore are mainly passive or out-of-combat' },

  // Dragonborn subraces (all share the same complexity)
  'Dragonborn':          { rating: 2, label: 'Simple', reason: 'Breath weapon is straightforward once per short rest with elemental resistance' },
  'Dragonborn – Black':  { rating: 2, label: 'Simple', reason: 'Breath weapon and acid resistance — simple once-per-rest ability' },
  'Dragonborn – Blue':   { rating: 2, label: 'Simple', reason: 'Lightning breath and resistance — simple once-per-rest ability' },
  'Dragonborn – Brass':  { rating: 2, label: 'Simple', reason: 'Fire breath and resistance — simple once-per-rest ability' },
  'Dragonborn – Bronze': { rating: 2, label: 'Simple', reason: 'Lightning breath and resistance — simple once-per-rest ability' },
  'Dragonborn – Copper': { rating: 2, label: 'Simple', reason: 'Acid breath and resistance — simple once-per-rest ability' },
  'Dragonborn – Gold':   { rating: 2, label: 'Simple', reason: 'Fire cone and resistance — simple once-per-rest ability' },
  'Dragonborn – Green':  { rating: 2, label: 'Simple', reason: 'Poison cone and resistance — simple once-per-rest ability' },
  'Dragonborn – Red':    { rating: 2, label: 'Simple', reason: 'Fire cone and resistance — simple once-per-rest ability' },
  'Dragonborn – Silver': { rating: 2, label: 'Simple', reason: 'Cold cone and resistance — simple once-per-rest ability' },
  'Dragonborn – White':  { rating: 2, label: 'Simple', reason: 'Cold cone and resistance — simple once-per-rest ability' },
};
