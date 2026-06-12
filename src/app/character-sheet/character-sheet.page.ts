import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ModalController, NavController, PopoverController, ToastController } from '@ionic/angular';
import { Character, Abilities, AttackEntry, DEFAULT_CHARACTER } from '../models/character.model';
import { CharacterService } from '../services/character.service';
import {
  RACE_OPTIONS, CLASS_OPTIONS, BACKGROUND_OPTIONS,
  RaceOption, CharacterOption,
  RACE_ABILITY_BONUSES, CLASS_ABILITY_PRIORITY, STANDARD_ARRAY, AbilityKey, CLASS_HIT_DIE,
} from '../data/character-options.data';
import { suggestedEquipment, EQUIPMENT_INFO } from '../data/equipment-options.data';
import { AttackEntry as AttackData, SpellcastingInfo, getSpellcastingInfo, suggestedAttacks, CLASS_CANTRIPS, SUGGESTED_CANTRIPS, SUGGESTED_SPELLS } from '../data/attacks-options.data';
import { FIRST_NAMES, LAST_NAMES, pickRandom } from '../data/names.data';
import { RaceSelectModalComponent } from './race-select-modal.component';
import { OptionSelectModalComponent } from './option-select-modal.component';
import { AlignmentModalComponent } from './alignment-modal.component';
import { InfoPopoverComponent } from './info-popover.component';
import { CantripSelectModalComponent } from './cantrip-select-modal.component';
import { SpellSelectModalComponent } from './spell-select-modal.component';

@Component({
  selector: 'app-character-sheet',
  templateUrl: './character-sheet.page.html',
  styleUrls: ['./character-sheet.page.scss'],
  standalone: false,
})
export class CharacterSheetPage implements OnInit {
  character!: Character;
  abilityKeys: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

  raceOptions: RaceOption[] = RACE_OPTIONS;
  classOptions: CharacterOption[] = CLASS_OPTIONS;
  backgroundOptions: CharacterOption[] = BACKGROUND_OPTIONS;

  editMode = false;

  suggestedDefaults = false;
  suggestedEquipment = false;
  newEquipmentItem = '';

  suggestedAttackDefaults = false;
  showAddAttack = false;
  newAttack: AttackEntry = { name: '', atkBonus: '', damage: '' };

  suggestedCantripDefaults = false;
  suggestedSpellDefaults = false;

  firstName = '';
  lastName = '';
  firstNameLocked = false;
  lastNameLocked = false;

  readonly INFO: Record<string, { title: string; body: string }> = {
    hitPoints:    { title: 'Hit Points (HP)',        body: 'Your life total. When HP reaches 0 you fall unconscious and risk dying. Damage reduces it; healing restores it. Example: you have 12 HP, take 7 damage — now 5 HP remain.' },
    maxHp:        { title: 'Maximum HP',             body: 'The highest your HP can be. Calculated from your class hit die, CON modifier, and level. A level 1 Fighter with CON 14 (+2) and a d10 hit die starts at 12 Max HP.' },
    combat:       { title: 'Combat Stats',           body: 'The three numbers that define your fighting presence: how hard you are to hit, how far you can move each turn, and how skilled you are with weapons and trained abilities.' },
    ac:           { title: 'Armour Class (AC)',      body: 'How hard you are to hit. An attacker rolls a d20 plus their attack bonus — if the total meets or beats your AC, they hit. Wearing chain mail gives AC 16. Higher is better.' },
    speed:        { title: 'Speed',                  body: 'Feet you can move on your turn. 30 ft is average — enough to cross most rooms. Dwarves and Halflings move 25 ft. Difficult terrain costs double movement.' },
    prof:         { title: 'Proficiency Bonus',      body: 'Added to attack rolls, saving throws, and skill checks you are proficient in. Starts at +2 at level 1 and grows to +6 at level 17. Example: a level 5 character has +3 proficiency.' },
    abilityScores:{ title: 'Ability Scores',         body: 'Six core stats defining your character. Each generates a modifier: score 10 = +0, 14 = +2, 18 = +4. Roll a d20 and add the modifier for most actions.' },
    str:          { title: 'Strength (STR)',         body: 'Physical power. Added to melee attack and damage rolls, Athletics checks, and carrying capacity. Example: STR 16 (+3) means melee attacks are d20+3+weapon.' },
    dex:          { title: 'Dexterity (DEX)',        body: 'Agility and reflexes. Used for ranged attacks, Stealth, Acrobatics, initiative, and AC when unarmoured. Example: DEX 14 (+2) gives AC 12 without armour (10+2).' },
    con:          { title: 'Constitution (CON)',     body: 'Endurance and stamina. Your CON modifier is added to HP every level. Casters also need it for Concentration saves. Example: CON 14 (+2) = 2 extra HP per level.' },
    int:          { title: 'Intelligence (INT)',     body: 'Memory and reasoning. Wizards use it for spellcasting. Also covers Arcana, History, Investigation, and Nature skill checks.' },
    wis:          { title: 'Wisdom (WIS)',           body: 'Awareness and intuition. Clerics and Druids use it for spellcasting. Governs Perception — the most-rolled skill in the game. Example: WIS 16 = Perception +3 (before proficiency).' },
    cha:          { title: 'Charisma (CHA)',         body: 'Confidence and force of personality. Bards, Warlocks, Sorcerers, and Paladins use it for spellcasting. Also covers Persuasion, Deception, and Intimidation checks.' },
    attacks:      { title: 'Attacks & Spellcasting',body: 'Weapons and spells you can use in combat. Roll a d20, add the attack bonus — if the total meets the enemy\'s AC, you deal the listed damage.' },
    atkName:      { title: 'Attack Name',            body: 'The weapon or spell. Each has different range and properties. Example: a Greataxe deals 1d12 damage but needs two hands; a Dagger is quick and can be thrown 20 ft.' },
    atkBonus:     { title: 'Attack Bonus',           body: 'Added to a d20 roll to hit. If total meets or beats the enemy\'s AC, you hit. Example: +5 attack vs AC 14 — you need a 9 or higher on the d20 to hit.' },
    atkDamage:    { title: 'Damage & Type',          body: 'Dice rolled on a hit plus any bonus. Damage type matters — fire-resistant creatures halve fire damage. Example: 1d8+3 slashing means roll 1d8, add 3.' },
    spellAbility: { title: 'Spellcasting Ability',  body: 'The stat powering your spells. Wizards use INT, Clerics and Druids use WIS, Bards/Warlocks/Sorcerers/Paladins use CHA. A higher score means stronger spells.' },
    spellSaveDC:  { title: 'Spell Save DC',         body: 'The number enemies must roll equal or higher (d20 + their modifier) to resist your spells. Example: DC 14 — an enemy with +2 WIS needs to roll 12+ on the die to save.' },
    spellAtkBonus:{ title: 'Spell Attack Bonus',    body: 'Added to a d20 for spells that use attack rolls (like Fire Bolt). If the total beats the enemy\'s AC, the spell hits. Example: +7 vs AC 15 — you need an 8 or higher.' },
    cantrips:     { title: 'Cantrips Known',        body: 'Free spells usable every turn with no limit. Great for reliable ranged attacks when saving spell slots. Example: Fire Bolt deals 1d10 fire damage at no cost.' },
    spellSlots:   { title: 'Spell Slots',           body: 'Limited charges for casting spells. Higher slots deal more damage or improve effects. All recover on a long rest (Warlocks recover on a short rest). Example: a level 3 slot makes Fireball bigger.' },
    equipment:    { title: 'Equipment',             body: 'Items your character carries. Armour raises AC, weapons deal damage, adventuring gear helps exploration and roleplay. Example: a Healer\'s Kit lets you stabilise a dying ally without a Medicine roll.' },
  };

  constructor(
    private characterService: CharacterService,
    private toastCtrl: ToastController,
    private modalCtrl: ModalController,
    private navCtrl: NavController,
    private popoverCtrl: PopoverController,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  async showInfo(event: Event, key: string) {
    const info = this.INFO[key];
    if (!info) return;
    const popover = await this.popoverCtrl.create({
      component: InfoPopoverComponent,
      componentProps: { title: info.title, body: info.body },
      event,
      showBackdrop: false,
      dismissOnSelect: true,
    });
    await popover.present();
  }

  ionViewDidEnter() {
    const state = history.state as { reopenModal?: string };
    if (!state?.reopenModal) return;
    const modal = state.reopenModal;
    history.replaceState({}, document.title);
    if (modal === 'race-select')       this.openRaceModal();
    else if (modal === 'class-select') this.openClassModal();
    else if (modal === 'background-select') this.openBackgroundModal();
  }

  goBack() {
    if (this.editMode) {
      this.navCtrl.navigateBack(['/tabs/character-sheet', this.character.id]);
    } else {
      this.navCtrl.navigateBack('/tabs/character-sheet');
    }
  }

  openEditMode() {
    this.navCtrl.navigateForward(['/tabs/character-sheet', this.character.id, 'edit']);
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.editMode = this.route.snapshot.routeConfig?.path?.endsWith('/edit') ?? false;
    const found = this.characterService.getById(id);
    const saved = found ?? { ...DEFAULT_CHARACTER, id, abilities: { ...DEFAULT_CHARACTER.abilities } };
    this.character = {
      ...saved,
      abilities: { ...saved.abilities },
      equipment: saved.equipment ?? [],
      attacks:   saved.attacks   ?? [],
      cantrips:  saved.cantrips  ?? [],
      spells:    saved.spells    ?? [],
    };
    if (!this.character.name || this.character.name === 'New Character') {
      this.firstName = pickRandom(FIRST_NAMES);
      this.lastName  = pickRandom(LAST_NAMES);
      this.syncName();
    } else {
      const parts = this.character.name.trim().split(' ');
      this.firstName = parts[0] ?? '';
      this.lastName  = parts.slice(1).join(' ');
    }
  }

  // ── Name ─────────────────────────────────────────────────

  syncName() {
    this.character.name = [this.firstName, this.lastName].filter(Boolean).join(' ');
  }

  randomiseName() {
    if (!this.firstNameLocked)  this.firstName = pickRandom(FIRST_NAMES);
    if (!this.lastNameLocked)   this.lastName  = pickRandom(LAST_NAMES);
    this.syncName();
  }

  toggleFirstNameLock()  { this.firstNameLocked  = !this.firstNameLocked; }
  toggleLastNameLock()   { this.lastNameLocked   = !this.lastNameLocked; }

  // ── Modals ────────────────────────────────────────────────

  async openRaceModal() {
    const modal = await this.modalCtrl.create({
      component: RaceSelectModalComponent,
      componentProps: { currentRace: this.character.race, characterId: this.character.id },
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data?.race !== undefined) {
      this.character.race = data.race;
      this.suggestedDefaults = false;
      this.recalculateHP();
    }
  }

  async openClassModal() {
    const modal = await this.modalCtrl.create({
      component: OptionSelectModalComponent,
      componentProps: {
        title: 'Choose Class',
        options: this.classOptions,
        currentValue: this.character.characterClass,
        segment: 'classes',
        characterId: this.character.id,
      },
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data?.value !== undefined) {
      this.character.characterClass = data.value;
      this.suggestedDefaults = false;
      this.suggestedEquipment = false;
      this.suggestedAttackDefaults = false;
      this.suggestedCantripDefaults = false;
      this.suggestedSpellDefaults = false;
      this.character.cantrips = [];
      this.character.spells = [];
      this.recalculateHP();
    }
  }

  async openAlignmentModal() {
    const modal = await this.modalCtrl.create({
      component: AlignmentModalComponent,
      componentProps: { currentAlignment: this.character.alignment },
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data?.alignment !== undefined) {
      this.character.alignment = data.alignment;
    }
  }

  async openBackgroundModal() {
    const modal = await this.modalCtrl.create({
      component: OptionSelectModalComponent,
      componentProps: {
        title: 'Choose Background',
        options: this.backgroundOptions,
        currentValue: this.character.background,
        segment: 'backgrounds',
        characterId: this.character.id,
      },
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data?.value !== undefined) {
      this.character.background = data.value;
    }
  }

  // ── Display helpers ───────────────────────────────────────

  displayRace(value: string): string {
    if (!value || !value.includes(' – ')) return value;
    const [base, qualifier] = value.split(' – ');
    return `${qualifier} ${base}`;
  }

  get raceHint(): string {
    if (!this.character.race) return '';
    const direct = this.raceOptions.find(r => r.value === this.character.race && !r.subraces?.length);
    if (direct) return direct.hint;
    for (const race of this.raceOptions) {
      const sub = race.subraces?.find(s => s.value === this.character.race);
      if (sub) return sub.hint;
    }
    return '';
  }

  get classHint(): string {
    return this.classOptions.find(c => c.value === this.character.characterClass)?.hint ?? '';
  }

  get backgroundHint(): string {
    return this.backgroundOptions.find(b => b.value === this.character.background)?.hint ?? '';
  }

  // ── Equipment ─────────────────────────────────────────────

  get canSuggestEquipment(): boolean {
    return !!this.character.characterClass;
  }

  onEquipmentDefaultsChange() {
    if (this.suggestedEquipment && this.canSuggestEquipment) {
      this.character.equipment = suggestedEquipment(
        this.character.characterClass,
        this.character.level ?? 1,
      );
    }
  }

  async showEquipmentInfo(event: Event, name: string) {
    const body = EQUIPMENT_INFO[name] ?? 'A useful item for your adventure. Add your own notes in the Notes section below.';
    const popover = await this.popoverCtrl.create({
      component: InfoPopoverComponent,
      componentProps: { title: name, body },
      event,
      showBackdrop: false,
      dismissOnSelect: true,
    });
    await popover.present();
  }

  addEquipmentItem() {
    const item = this.newEquipmentItem.trim();
    if (!item) return;
    this.character.equipment = [...this.character.equipment, item];
    this.newEquipmentItem = '';
  }

  removeEquipmentItem(index: number) {
    this.character.equipment = this.character.equipment.filter((_, i) => i !== index);
  }

  // ── Attacks & Spellcasting ───────────────────────────────

  get canSuggestAttacks(): boolean {
    return !!this.character.characterClass;
  }

  get spellcastingInfo(): SpellcastingInfo | null {
    return getSpellcastingInfo(
      this.character.characterClass,
      this.character.level ?? 1,
      this.character.abilities,
      this.profBonus(),
    );
  }

  onAttackDefaultsChange() {
    if (this.suggestedAttackDefaults && this.canSuggestAttacks) {
      this.character.attacks = suggestedAttacks(
        this.character.characterClass,
        this.character.level ?? 1,
        this.character.abilities,
        this.profBonus(),
      );
    }
  }

  addAttack() {
    if (!this.newAttack.name.trim()) return;
    this.character.attacks = [...this.character.attacks, { ...this.newAttack }];
    this.newAttack = { name: '', atkBonus: '', damage: '' };
    this.showAddAttack = false;
  }

  removeAttack(index: number) {
    this.character.attacks = this.character.attacks.filter((_, i) => i !== index);
  }

  // ── Cantrips ──────────────────────────────────────────────

  get canSuggestCantrips(): boolean {
    return !!(CLASS_CANTRIPS[this.character.characterClass]?.length);
  }

  async openCantripModal() {
    const cantrips = CLASS_CANTRIPS[this.character.characterClass] ?? [];
    const modal = await this.modalCtrl.create({
      component: CantripSelectModalComponent,
      componentProps: {
        cantrips,
        selected: this.character.cantrips,
        max: this.spellcastingInfo?.cantripsKnown ?? cantrips.length,
      },
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data?.cantrips !== undefined) {
      this.character.cantrips = data.cantrips;
      this.suggestedCantripDefaults = false;
    }
  }

  removeCantrip(index: number) {
    this.character.cantrips = this.character.cantrips.filter((_, i) => i !== index);
    this.suggestedCantripDefaults = false;
  }

  onCantripDefaultsChange() {
    if (this.suggestedCantripDefaults && this.canSuggestCantrips) {
      const suggested = SUGGESTED_CANTRIPS[this.character.characterClass] ?? [];
      const limit = this.spellcastingInfo?.cantripsKnown ?? suggested.length;
      this.character.cantrips = suggested.slice(0, limit);
    }
  }

  // ── Spells ────────────────────────────────────────────────

  get canSuggestSpells(): boolean {
    return !!this.spellcastingInfo?.spellsAllowed;
  }

  async openSpellModal() {
    const sc = this.spellcastingInfo;
    if (!sc) return;
    const modal = await this.modalCtrl.create({
      component: SpellSelectModalComponent,
      componentProps: {
        classIndex: this.character.characterClass.toLowerCase(),
        selected: this.character.spells,
        max: sc.spellsAllowed,
        maxSpellLevel: sc.maxSpellLevel,
      },
    });
    await modal.present();
    const { data } = await modal.onWillDismiss();
    if (data?.spells !== undefined) {
      this.character.spells = data.spells;
      this.suggestedSpellDefaults = false;
    }
  }

  removeSpell(index: number) {
    this.character.spells = this.character.spells.filter((_, i) => i !== index);
    this.suggestedSpellDefaults = false;
  }

  onSpellDefaultsChange() {
    if (this.suggestedSpellDefaults && this.canSuggestSpells) {
      const suggested = SUGGESTED_SPELLS[this.character.characterClass] ?? [];
      const limit = this.spellcastingInfo?.spellsAllowed ?? suggested.length;
      this.character.spells = suggested.slice(0, limit);
    }
  }

  viewSpell(name: string) {
    const returnTo = this.editMode
      ? `/tabs/character-sheet/${this.character.id}/edit`
      : `/tabs/character-sheet/${this.character.id}`;
    this.router.navigate(['/tabs/spell-lookup'], { state: { spellName: name, returnTo } });
  }

  viewCantrip(name: string) {
    const returnTo = this.editMode
      ? `/tabs/character-sheet/${this.character.id}/edit`
      : `/tabs/character-sheet/${this.character.id}`;
    this.router.navigate(['/tabs/spell-lookup'], { state: { spellName: name, returnTo } });
  }

  // ── Suggested defaults ────────────────────────────────────

  get canSuggestDefaults(): boolean {
    return !!this.character.race && !!this.character.characterClass;
  }

  onSuggestedDefaultsChange() {
    if (this.suggestedDefaults && this.canSuggestDefaults) {
      this.character.abilities = this.computeSuggestedAbilities();
      this.recalculateHP();
    }
  }

  private computeSuggestedAbilities(): Abilities {
    const priority = CLASS_ABILITY_PRIORITY[this.character.characterClass] ?? this.abilityKeys;
    const raceBonuses = RACE_ABILITY_BONUSES[this.character.race] ?? {};

    const scores = {} as Abilities;
    priority.forEach((key, i) => { scores[key] = STANDARD_ARRAY[i]; });

    if (this.character.race === 'Half-Elf') {
      const topTwo = priority.filter(k => k !== 'cha').slice(0, 2);
      topTwo.forEach(k => { scores[k] += 1; });
    }

    (Object.keys(raceBonuses) as AbilityKey[]).forEach(key => {
      scores[key] = (scores[key] ?? 0) + (raceBonuses[key] ?? 0);
    });

    return scores;
  }

  // ── Level ─────────────────────────────────────────────────

  adjustLevel(delta: number) {
    this.character.level = Math.max(1, Math.min(20, (this.character.level ?? 1) + delta));
    this.recalculateHP();
  }

  onLevelChange() {
    this.character.level = Math.max(1, Math.min(20, this.character.level ?? 1));
    this.recalculateHP();
  }

  onAbilityChange(key: AbilityKey) {
    // ion-input type="number" emits strings via ngModel — coerce immediately
    const raw = Number(this.character.abilities[key]);
    this.character.abilities[key] = Math.max(1, Math.min(30, isNaN(raw) ? 10 : raw));
    // Manual edit supersedes the suggested toggle
    this.suggestedDefaults = false;
    if (key === 'con') this.recalculateHP();
    // Keep attack bonuses current if they are set to suggested
    if (this.suggestedAttackDefaults) this.onAttackDefaultsChange();
  }

  get levelHint(): string {
    const parts: string[] = [`Proficiency Bonus +${this.profBonus()}`];
    const hitDie = CLASS_HIT_DIE[this.character.characterClass];
    if (hitDie) parts.push(`HP from d${hitDie} + CON per level`);
    return parts.join(' · ');
  }

  recalculateHP() {
    if (!CLASS_HIT_DIE[this.character.characterClass]) return;
    const oldMax = this.character.hpMax;
    const newMax = this.calculateMaxHP(this.character.level ?? 1);
    const gained = newMax - oldMax;
    this.character.hpMax     = newMax;
    this.character.hpCurrent = Math.max(0, Math.min(newMax, this.character.hpCurrent + gained));
  }

  private calculateMaxHP(level: number): number {
    const hitDie = CLASS_HIT_DIE[this.character.characterClass] ?? 8;
    const conMod = this.characterService.getModifier(this.character.abilities.con);
    const avgPerLevel = Math.floor(hitDie / 2) + 1;
    return Math.max(1, hitDie + conMod + (level - 1) * (avgPerLevel + conMod));
  }

  // ── HP / stats ────────────────────────────────────────────

  adjustHP(delta: number) {
    this.character.hpCurrent = Math.min(
      this.character.hpMax,
      Math.max(0, this.character.hpCurrent + delta),
    );
    this.characterService.save(this.character);
  }

  modifier(score: number): string {
    const mod = this.characterService.getModifier(score);
    return mod >= 0 ? `+${mod}` : `${mod}`;
  }

  profBonus(): number {
    return this.characterService.getProficiencyBonus(this.character.level ?? 1);
  }

  async save() {
    this.characterService.save(this.character);
    const toast = await this.toastCtrl.create({
      message: 'Character saved!',
      duration: 1500,
      color: 'success',
      position: 'bottom',
    });
    await toast.present();
  }
}
