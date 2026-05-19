/**
 * Standard starting equipment per class (PHB defaults, one choice selected).
 * Level tiers add adventuring consumables at higher levels.
 */
export const CLASS_STARTING_EQUIPMENT: Record<string, string[]> = {
  Barbarian: ['Greataxe', 'Two handaxes', "Explorer's pack", '4 javelins'],
  Bard:      ['Rapier', "Diplomat's pack", 'Lute', 'Leather armor', 'Dagger'],
  Cleric:    ['Mace', 'Scale mail', 'Light crossbow & 20 bolts', "Priest's pack", 'Shield', 'Holy symbol'],
  Druid:     ['Wooden shield', 'Scimitar', 'Leather armor', "Explorer's pack", 'Druidic focus'],
  Fighter:   ['Chain mail', 'Martial weapon & shield', 'Light crossbow & 20 bolts', "Dungeoneer's pack"],
  Monk:      ['Shortsword', "Dungeoneer's pack", '10 darts'],
  Paladin:   ['Martial weapon & shield', '5 javelins', "Priest's pack", 'Chain mail', 'Holy symbol'],
  Ranger:    ['Scale mail', 'Two shortswords', "Dungeoneer's pack", 'Longbow & 20 arrows'],
  Rogue:     ['Rapier', 'Shortbow & 20 arrows', "Burglar's pack", 'Leather armor', 'Two daggers', "Thieves' tools"],
  Sorcerer:  ['Light crossbow & 20 bolts', 'Component pouch', "Dungeoneer's pack", 'Two daggers'],
  Warlock:   ['Light crossbow & 20 bolts', 'Component pouch', "Scholar's pack", 'Leather armor', 'Two daggers'],
  Wizard:    ['Quarterstaff', 'Component pouch', "Scholar's pack", 'Spellbook'],
};

/** Extra items added at higher levels (cumulative with starting equipment). */
export const LEVEL_EQUIPMENT_TIERS: { minLevel: number; items: string[] }[] = [
  { minLevel:  5, items: ['Healing potion (×2)', 'Rope (50 ft)', 'Tinderbox'] },
  { minLevel: 11, items: ['Antitoxin (×2)', 'Climber\'s kit'] },
  { minLevel: 17, items: ['Bag of holding', 'Ioun stone (awareness)'] },
];

/** Beginner-friendly descriptions for all standard equipment items. */
export const EQUIPMENT_INFO: Record<string, string> = {
  'Greataxe':                 'A heavy two-handed axe dealing 1d12 slashing damage — the highest single-die damage of any weapon. Ideal for Barbarians who Rage for bonus damage on every hit.',
  'Two handaxes':             'Versatile one-handed axes that can be thrown up to 20 ft as a ranged option. Useful when you need to hit something you cannot reach in melee.',
  "Explorer's pack":          'A bundle of adventuring essentials: backpack, bedroll, mess kit, tinderbox, 10 torches, 10 days of rations, a waterskin, and 50 ft of hempen rope.',
  '4 javelins':               'Simple thrown weapons with a 30/120 ft range. Each is a separate item — once thrown you must retrieve it or find more. Good for engaging enemies before closing to melee.',
  '5 javelins':               'Simple thrown weapons with a 30/120 ft range. Paladins use these to soften a target before charging in for melee and Divine Smite.',
  'Rapier':                   'A precise one-handed piercing blade dealing 1d8 damage with the finesse property — you may use STR or DEX for attack and damage, whichever is higher.',
  "Diplomat's pack":          'Fine clothes, ink and quill, a lamp, oil flasks, paper, perfume, sealing wax, and soap. Suited to social encounters and formal settings.',
  'Lute':                     'A stringed instrument and spellcasting focus for Bards. Can be used in place of material spell components and to channel Bardic Inspiration.',
  'Leather armor':            'Light armor providing AC 11 + your full DEX modifier. No Strength requirement and no Stealth disadvantage — great for agile characters.',
  'Dagger':                   'A small blade dealing 1d4 piercing damage. Finesse (uses STR or DEX) and thrown (20/60 ft). Light, so it can be used in the off-hand for a bonus-action attack.',
  'Mace':                     'A simple bludgeoning weapon dealing 1d6 damage. The standard Cleric melee weapon — reliable and works with their Strength modifier.',
  'Scale mail':               'Medium armor providing AC 14 + DEX modifier (max +2). Imposes disadvantage on Stealth checks. Good balance of protection and accessibility.',
  'Light crossbow & 20 bolts':'A two-handed ranged weapon dealing 1d8 piercing at 80/320 ft. Requires reloading — only one bolt per turn regardless of extra attacks.',
  "Priest's pack":            'Contains a backpack, blanket, candles, tinderbox, alms box, 2 blocks of incense, a censer, vestments, 2 days of rations, and a waterskin.',
  'Shield':                   'A piece of armour held in one hand that adds +2 to your AC. You cannot wield a two-handed weapon and a shield at the same time.',
  'Holy symbol':              'A sacred emblem of your deity — amulet, embossed shield boss, or engraved badge. Required by Clerics and Paladins to cast many spells.',
  'Wooden shield':            'A +2 AC shield. Druids prefer this over a metal shield because their class feature forbids wearing metal armour.',
  'Scimitar':                 'A curved one-handed blade dealing 1d6 slashing damage with the finesse property. A common Druid melee weapon that works with DEX.',
  'Druidic focus':            'A sprig of mistletoe, totem, staff, or wand attuned to nature. Used by Druids in place of material spell components.',
  'Chain mail':               'Heavy armor providing AC 16 with no DEX bonus. Requires STR 13 and imposes Stealth disadvantage. Strong static protection for martial classes.',
  'Martial weapon & shield':  'A one-handed martial weapon of your choice plus a shield. A classic Fighter loadout — solid damage and +2 AC from the shield.',
  "Dungeoneer's pack":        'Contains a backpack, crowbar, hammer, 10 pitons, 10 torches, tinderbox, 10 days of rations, a waterskin, and 50 ft of hempen rope.',
  'Shortsword':               'A light finesse blade dealing 1d6 piercing. Light means it qualifies for the two-weapon fighting bonus action. Ideal for Monks and Rogues.',
  'Two shortswords':          'A dual-wielding setup. When you attack with a light weapon, you can use a bonus action to attack with the second sword — no ability modifier added to the offhand damage (unless you have the Two-Weapon Fighting style).',
  '10 darts':                 'Small thrown projectiles (range 20/60 ft) that count as simple weapons. Monks use them as a cheap ranged option when unarmed strikes are impractical.',
  'Longbow & 20 arrows':      'A two-handed ranged weapon dealing 1d8 piercing at 150/600 ft — the longest range of any standard bow. Rangers\' primary weapon against distant targets.',
  'Shortbow & 20 arrows':     'A two-handed ranged weapon dealing 1d6 piercing at 80/320 ft. Light enough for Rogues to carry alongside melee weapons for flexible combat options.',
  "Burglar's pack":           'Contains a backpack, ball bearings, string, a bell, candles, a crowbar, a hammer, pitons, a hooded lantern, 2 flasks of oil, 5 days of rations, a tinderbox, and a waterskin.',
  "Thieves' tools":           'Lockpicks and delicate instruments used to pick locks and disarm traps. Rogues are proficient with these by default — without them, some doors stay closed permanently.',
  'Component pouch':          'A small leather belt pouch holding material components for spellcasting. Lets you cast spells with material components without tracking individual items.',
  "Scholar's pack":           'Contains a backpack, a book of lore, a bottle of ink, an ink pen, 10 sheets of parchment, a small bag of sand, and a small knife.',
  'Two daggers':              'Backup melee or thrown weapons. Spellcasters carry these for when spell slots run out — a dagger in the ribs is better than nothing.',
  'Any simple weapon':        'A basic weapon of your choice from the simple weapons list: club, dagger, handaxe, javelin, light hammer, mace, quarterstaff, sickle, spear, or crossbow.',
  'Quarterstaff':             'A versatile staff dealing 1d6 (one hand) or 1d8 (two hands) bludgeoning damage. The classic Wizard walking stick — rarely used in combat but always at hand.',
  'Spellbook':                'A tome containing all spells your Wizard has learned. You prepare spells each day from this book. Losing it is catastrophic — consider copying spells to a backup.',
  'Healing potion (×2)':      'Each heals 2d4+2 HP. Drinking one yourself takes an action; administering it to an adjacent ally also takes an action. A vital safety net at any level.',
  'Rope (50 ft)':             'Hemp rope with 2 HP and AC 11, able to hold up to 1,000 lb. Used for climbing, binding enemies, rigging pulleys, or lowering a party member into a dungeon.',
  'Tinderbox':                'Flint, steel, and tinder. Takes 1 action to light a torch, or 1 minute to start a campfire. Essential for exploring dark dungeons without magic light.',
  'Antitoxin (×2)':           'Each vial grants advantage on saving throws against poison for 1 hour when consumed. Does not cure existing poison — use it before entering a known toxic area.',
  "Climber's kit":            'Pitons, boot tips, gloves, and a harness that, when used, grants advantage on Athletics (climbing) checks and prevents falling more than 25 ft on a failed check.',
  'Bag of holding':           'A magic bag that appears normal but holds up to 500 lb / 64 cubic ft inside a pocket dimension. One of the most useful magic items in the game for any party.',
  'Ioun stone (awareness)':   'A magic stone that orbits your head. Grants proficiency in Perception and prevents you from being surprised while conscious — extremely valuable for front-line characters.',
};

export function suggestedEquipment(characterClass: string, level: number): string[] {
  const base = CLASS_STARTING_EQUIPMENT[characterClass] ?? [];
  const extras: string[] = LEVEL_EQUIPMENT_TIERS
    .filter(tier => level >= tier.minLevel)
    .reduce((acc: string[], tier) => acc.concat(tier.items), []);
  return [...base, ...extras];
}
