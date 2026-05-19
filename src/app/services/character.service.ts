import { Injectable } from '@angular/core';
import { Character, DEFAULT_CHARACTER } from '../models/character.model';

const STORAGE_KEY = 'dnd_characters';
const LEGACY_KEY  = 'dnd_character';

@Injectable({ providedIn: 'root' })
export class CharacterService {
  private characters: Character[] = [];

  constructor() { this.load(); }

  getAll(): Character[] { return this.characters; }

  getById(id: string): Character | undefined {
    return this.characters.find(c => c.id === id);
  }

  create(): Character {
    const c: Character = {
      ...DEFAULT_CHARACTER,
      abilities: { ...DEFAULT_CHARACTER.abilities },
      equipment: [],
      attacks: [],
      id: this.newId(),
    };
    this.characters = [...this.characters, c];
    this.persist();
    return c;
  }

  save(character: Character): void {
    const idx = this.characters.findIndex(c => c.id === character.id);
    if (idx >= 0) {
      this.characters = this.characters.map((c, i) => i === idx ? character : c);
    } else {
      this.characters = [...this.characters, character];
    }
    this.persist();
  }

  delete(id: string): void {
    this.characters = this.characters.filter(c => c.id !== id);
    this.persist();
  }

  exportCsv(character: Character): string {
    const q = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = [
      'field,value',
      `id,${q(character.id)}`,
      `name,${q(character.name)}`,
      `race,${q(character.race)}`,
      `characterClass,${q(character.characterClass)}`,
      `level,${q(String(character.level))}`,
      `hpMax,${q(String(character.hpMax))}`,
      `hpCurrent,${q(String(character.hpCurrent))}`,
      `ac,${q(String(character.ac))}`,
      `speed,${q(String(character.speed))}`,
      `str,${q(String(character.abilities.str))}`,
      `dex,${q(String(character.abilities.dex))}`,
      `con,${q(String(character.abilities.con))}`,
      `int,${q(String(character.abilities.int))}`,
      `wis,${q(String(character.abilities.wis))}`,
      `cha,${q(String(character.abilities.cha))}`,
      `background,${q(character.background)}`,
      `alignment,${q(character.alignment)}`,
      `equipment,${q(character.equipment.join('|'))}`,
      `attacks,${q(character.attacks.map(a => `${a.name}|${a.atkBonus}|${a.damage}`).join(';'))}`,
      `cantrips,${q((character.cantrips ?? []).join('|'))}`,
      `spells,${q((character.spells ?? []).join('|'))}`,
      `notes,${q(character.notes)}`,
    ];
    return rows.join('\n');
  }

  importFromCsv(csv: string): Character | null {
    try {
      const lines = csv.split(/\r?\n/).slice(1);
      const map: Record<string, string> = {};
      for (const line of lines) {
        if (!line.trim()) continue;
        const comma = line.indexOf(',');
        if (comma < 0) continue;
        const key = line.slice(0, comma).trim();
        let val = line.slice(comma + 1).trim();
        if (val.startsWith('"') && val.endsWith('"')) {
          val = val.slice(1, -1).replace(/""/g, '"');
        }
        map[key] = val;
      }
      if (!map['name']) return null;
      return {
        id: this.newId(),
        name: map['name'],
        race: map['race'] ?? '',
        characterClass: map['characterClass'] ?? '',
        level: parseInt(map['level'] ?? '1', 10) || 1,
        hpMax: parseInt(map['hpMax'] ?? '10', 10) || 10,
        hpCurrent: parseInt(map['hpCurrent'] ?? '10', 10) || 10,
        ac: parseInt(map['ac'] ?? '10', 10) || 10,
        speed: parseInt(map['speed'] ?? '30', 10) || 30,
        abilities: {
          str: parseInt(map['str'] ?? '10', 10) || 10,
          dex: parseInt(map['dex'] ?? '10', 10) || 10,
          con: parseInt(map['con'] ?? '10', 10) || 10,
          int: parseInt(map['int'] ?? '10', 10) || 10,
          wis: parseInt(map['wis'] ?? '10', 10) || 10,
          cha: parseInt(map['cha'] ?? '10', 10) || 10,
        },
        background: map['background'] ?? '',
        alignment: map['alignment'] ?? '',
        equipment: map['equipment'] ? map['equipment'].split('|').filter(Boolean) : [],
        attacks: map['attacks']
          ? map['attacks'].split(';').filter(Boolean).map(a => {
              const parts = a.split('|');
              return { name: parts[0] ?? '', atkBonus: parts[1] ?? '', damage: parts[2] ?? '' };
            })
          : [],
        cantrips: map['cantrips'] ? map['cantrips'].split('|').filter(Boolean) : [],
        spells:   map['spells']   ? map['spells'].split('|').filter(Boolean)   : [],
        notes: map['notes'] ?? '',
      };
    } catch {
      return null;
    }
  }

  getModifier(score: number): number {
    return Math.floor((score - 10) / 2);
  }

  getProficiencyBonus(level: number): number {
    return Math.floor((level - 1) / 4) + 2;
  }

  private newId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.characters));
  }

  private load(): void {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          this.characters = parsed;
          return;
        }
      } catch {}
    }
    // Migrate from legacy single-character storage
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      try {
        const c = JSON.parse(legacy) as Character;
        this.characters = [{
          ...DEFAULT_CHARACTER,
          ...c,
          id: this.newId(),
          equipment: (c as any).equipment ?? [],
          attacks: (c as any).attacks ?? [],
        }];
        this.persist();
      } catch {}
    }
  }
}
