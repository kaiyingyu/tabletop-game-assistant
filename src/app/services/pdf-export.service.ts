import { Injectable } from '@angular/core';
import { PDFDocument } from 'pdf-lib';
import { Character } from '../models/character.model';
import { CharacterService } from './character.service';
import { CLASS_HIT_DIE } from '../data/character-options.data';
import { getSpellcastingInfo } from '../data/attacks-options.data';

// Cantrip name fields: Spells 1014–1033 (20 slots, SlotsTotal 19 = cantrips known)
const CANTRIP_FIELDS = Array.from({ length: 20 }, (_, i) => `Spells ${1014 + i}`);

// Leveled spell name fields grouped by level 1–9.
// SlotsTotal 20–27 = slot totals for levels 1–8 respectively.
const LEVEL_SPELL_FIELDS: string[][] = [
  // Level 1 (SlotsTotal 20): Spells 1034–1046
  Array.from({ length: 13 }, (_, i) => `Spells ${1034 + i}`),
  // Level 2 (SlotsTotal 21): Spells 1047–1059
  Array.from({ length: 13 }, (_, i) => `Spells ${1047 + i}`),
  // Level 3 (SlotsTotal 22): Spells 1060–1072
  Array.from({ length: 13 }, (_, i) => `Spells ${1060 + i}`),
  // Level 4 (SlotsTotal 23): Spells 1073–1081
  Array.from({ length: 9 },  (_, i) => `Spells ${1073 + i}`),
  // Level 5 (SlotsTotal 24): Spells 1082–1090
  Array.from({ length: 9 },  (_, i) => `Spells ${1082 + i}`),
  // Level 6 (SlotsTotal 25): Spells 1091–1099
  Array.from({ length: 9 },  (_, i) => `Spells ${1091 + i}`),
  // Level 7 (SlotsTotal 26): Spells 10100–10106
  Array.from({ length: 7 },  (_, i) => `Spells ${10100 + i}`),
  // Level 8 (SlotsTotal 27): Spells 10107–101013
  Array.from({ length: 7 },  (_, i) => `Spells ${10107 + i}`),
];

@Injectable({ providedIn: 'root' })
export class PdfExportService {
  constructor(private characterService: CharacterService) {}

  async exportCharacterSheet(character: Character): Promise<void> {
    const response = await fetch('assets/dnd5e-character-sheet.pdf');
    if (!response.ok) {
      throw new Error(
        'Character sheet PDF not found. Place the official WotC fillable PDF at src/assets/dnd5e-character-sheet.pdf'
      );
    }

    const pdfBytes = await response.arrayBuffer();
    const pdfDoc  = await PDFDocument.load(pdfBytes, { ignoreEncryption: true });
    const form    = pdfDoc.getForm();

    const mod = (score: number): string => {
      const m = this.characterService.getModifier(score);
      return m >= 0 ? `+${m}` : `${m}`;
    };
    const profBonus = this.characterService.getProficiencyBonus(character.level);

    const fill = (name: string, value: string) => {
      try { form.getTextField(name).setText(value); } catch {}
    };

    const { str, dex, con, int: int_, wis, cha } = character.abilities;

    // ─── Identity ────────────────────────────────────────────────────────────
    fill('CharacterName', character.name);
    fill('ClassLevel',    character.characterClass ? `${character.characterClass} ${character.level}` : '');
    fill('Background',    character.background);
    fill('Race ',         this.displayRace(character.race));
    fill('Alignment',     character.alignment);
    fill('ProfBonus',     `+${profBonus}`);

    // ─── Ability scores & modifiers ──────────────────────────────────────────
    // Field names verified from PDF: DEXmod has trailing space, CHamod uses lower 'a'
    fill('STR',    String(str));   fill('STRmod',   mod(str));
    fill('DEX',    String(dex));   fill('DEXmod ',  mod(dex));
    fill('CON',    String(con));   fill('CONmod',   mod(con));
    fill('INT',    String(int_));  fill('INTmod',   mod(int_));
    fill('WIS',    String(wis));   fill('WISmod',   mod(wis));
    fill('CHA',    String(cha));   fill('CHamod',   mod(cha));

    // ─── Saving throws ───────────────────────────────────────────────────────
    fill('ST Strength',     mod(str));
    fill('ST Dexterity',    mod(dex));
    fill('ST Constitution', mod(con));
    fill('ST Intelligence', mod(int_));
    fill('ST Wisdom',       mod(wis));
    fill('ST Charisma',     mod(cha));

    // ─── Skills ──────────────────────────────────────────────────────────────
    // Field names verified from PDF: several have trailing spaces or different names
    fill('Acrobatics',     mod(dex));
    fill('Animal',         mod(wis));   // "Animal Handling" is just "Animal" in this PDF
    fill('Arcana',         mod(int_));
    fill('Athletics',      mod(str));
    fill('Deception ',     mod(cha));
    fill('History ',       mod(int_));
    fill('Insight',        mod(wis));
    fill('Intimidation',   mod(cha));
    fill('Investigation ', mod(int_));
    fill('Medicine',       mod(wis));
    fill('Nature',         mod(int_));
    fill('Perception ',    mod(wis));
    fill('Performance',    mod(cha));
    fill('Persuasion',     mod(cha));
    fill('Religion',       mod(int_));
    fill('SleightofHand',  mod(dex));   // no spaces in this PDF
    fill('Stealth ',       mod(dex));
    fill('Survival',       mod(wis));

    fill('Passive', String(10 + this.characterService.getModifier(wis)));

    // ─── Combat ──────────────────────────────────────────────────────────────
    fill('AC',        String(character.ac));
    fill('Initiative', mod(dex));
    fill('Speed',     String(character.speed));
    fill('HPMax',     String(character.hpMax));
    fill('HPCurrent', String(character.hpCurrent));
    fill('HPTemp',    '');

    const hitDie = CLASS_HIT_DIE[character.characterClass] ?? 8;
    fill('HDTotal', `${character.level}d${hitDie}`);
    fill('HD',      `${character.level}d${hitDie}`);

    // ─── Attacks ─────────────────────────────────────────────────────────────
    // Row 2 & 3 field names have trailing spaces (verified from PDF log)
    const atks = character.attacks;
    if (atks[0]) {
      fill('Wpn Name',       atks[0].name);
      fill('Wpn1 AtkBonus',  atks[0].atkBonus);
      fill('Wpn1 Damage',    atks[0].damage);
    }
    if (atks[1]) {
      fill('Wpn Name 2',     atks[1].name);
      fill('Wpn2 AtkBonus ', atks[1].atkBonus);  // one trailing space
      fill('Wpn2 Damage ',   atks[1].damage);      // one trailing space
    }
    if (atks[2]) {
      fill('Wpn Name 3',      atks[2].name);
      fill('Wpn3 AtkBonus  ', atks[2].atkBonus);  // two trailing spaces
      fill('Wpn3 Damage ',    atks[2].damage);      // one trailing space
    }

    // Extra attacks beyond 3 rows
    const extras = atks.slice(3).map(a => `${a.name}  ${a.atkBonus}  ${a.damage}`);
    fill('AttacksSpellcasting', extras.join('\n'));

    // ─── Equipment ───────────────────────────────────────────────────────────
    fill('Equipment', character.equipment.join('\n'));

    // ─── Notes → Features & Traits ───────────────────────────────────────────
    fill('Features and Traits', character.notes);

    // ─── Spellcasting page (page 3) ──────────────────────────────────────────
    const scInfo = getSpellcastingInfo(
      character.characterClass, character.level, character.abilities, profBonus
    );

    if (scInfo) {
      // Header — field names verified from PDF log (all have ' 2' or '  2' suffix)
      fill('Spellcasting Class 2',  character.characterClass);
      fill('SpellcastingAbility 2', scInfo.abilityAbbr);
      fill('SpellSaveDC  2',        String(scInfo.saveDC));   // two spaces before 2
      fill('SpellAtkBonus 2',       scInfo.attackBonus);

      // Cantrips (SlotsTotal 19 = cantrips known; Spells 1014–1033 = name slots)
      fill('SlotsTotal 19', String(scInfo.cantripsKnown));
      character.cantrips.forEach((name, i) => {
        if (i < CANTRIP_FIELDS.length) fill(CANTRIP_FIELDS[i], name);
      });

      // Leveled spells — fill slot totals and spell names per level
      // scInfo.slots[i] = total slots for spell level i+1
      // App stores spells as a flat list without level; distribute across level fields
      const remainingSpells = [...character.spells];
      scInfo.slots.forEach((slotCount, i) => {
        const levelNum = i + 1; // spell level 1–9
        const slotsTotalField = `SlotsTotal ${19 + levelNum}`; // 20–28

        if (slotCount > 0) {
          fill(slotsTotalField, String(slotCount));
        }

        const nameFields = LEVEL_SPELL_FIELDS[i];
        if (!nameFields || remainingSpells.length === 0) return;
        nameFields.forEach(fieldName => {
          if (remainingSpells.length === 0) return;
          fill(fieldName, remainingSpells.shift()!);
        });
      });
    }

    const filledBytes = await pdfDoc.save();
    const blob = new Blob([filledBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `${character.name.replace(/\s+/g, '_')}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  }

  private displayRace(value: string): string {
    if (!value || !value.includes(' – ')) return value;
    const [base, qualifier] = value.split(' – ');
    return `${qualifier} ${base}`;
  }
}
