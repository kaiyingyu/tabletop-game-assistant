export interface AttackEntry {
  name: string;
  atkBonus: string;
  damage: string;
}

export interface Abilities {
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
}

export interface Character {
  id: string;
  name: string;
  race: string;
  characterClass: string;
  level: number;
  hpMax: number;
  hpCurrent: number;
  ac: number;
  speed: number;
  abilities: Abilities;
  background: string;
  alignment: string;
  equipment: string[];
  attacks: AttackEntry[];
  cantrips: string[];
  spells: string[];
  notes: string;
}

export const DEFAULT_CHARACTER: Character = {
  id: '',
  name: 'New Character',
  race: '',
  characterClass: '',
  level: 1,
  hpMax: 10,
  hpCurrent: 10,
  ac: 10,
  speed: 30,
  abilities: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
  background: '',
  alignment: '',
  equipment: [],
  attacks: [],
  cantrips: [],
  spells: [],
  notes: '',
};
