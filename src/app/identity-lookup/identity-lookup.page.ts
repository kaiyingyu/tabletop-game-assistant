import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { DndApiService } from '../services/dnd-api.service';

@Component({
  selector: 'app-identity-lookup',
  templateUrl: './identity-lookup.page.html',
  styleUrls: ['./identity-lookup.page.scss'],
  standalone: false,
})
export class IdentityLookupPage implements OnInit {
  segment: 'races' | 'classes' | 'backgrounds' = 'races';
  races: any[] = [];
  classes: any[] = [];
  backgrounds: any[] = [];
  selectedItem: any = null;
  loading = false;

  returnToModal: string | null = null;
  private characterId: string | null = null;
  private pendingSegment: 'races' | 'classes' | 'backgrounds' | null = null;
  private pendingIndex: string | null = null;

  constructor(
    private dndApi: DndApiService,
    private navCtrl: NavController,
  ) {}

  ngOnInit() {
    this.dndApi.getRaces().subscribe({
      next: (res) => { this.races = res.results; this.resolvePending('races'); },
    });
    this.dndApi.getClasses().subscribe({
      next: (res) => { this.classes = res.results; this.resolvePending('classes'); },
    });
    this.dndApi.getBackgrounds().subscribe({
      next: (res) => { this.backgrounds = res.results; this.resolvePending('backgrounds'); },
    });
  }

  ionViewWillEnter() {
    const state = history.state as {
      raceIndex?: string;
      classIndex?: string;
      backgroundIndex?: string;
      returnToModal?: string;
      characterId?: string;
    };

    const raceIndex       = state?.raceIndex;
    const classIndex      = state?.classIndex;
    const backgroundIndex = state?.backgroundIndex;
    if (!raceIndex && !classIndex && !backgroundIndex) return;

    history.replaceState({}, document.title);
    this.returnToModal = state.returnToModal ?? null;
    this.characterId = state.characterId ?? null;

    if (raceIndex) {
      this.segment = 'races';
      this.tryAutoSelect('races', raceIndex);
    } else if (classIndex) {
      this.segment = 'classes';
      this.tryAutoSelect('classes', classIndex);
    } else if (backgroundIndex) {
      this.segment = 'backgrounds';
      this.tryAutoSelect('backgrounds', backgroundIndex);
    }
  }

  private listFor(seg: 'races' | 'classes' | 'backgrounds'): any[] {
    if (seg === 'races') return this.races;
    if (seg === 'classes') return this.classes;
    return this.backgrounds;
  }

  private tryAutoSelect(seg: 'races' | 'classes' | 'backgrounds', index: string) {
    const item = this.listFor(seg).find((i) => i.index === index);
    if (item) {
      this.selectItem(item);
    } else {
      this.pendingSegment = seg;
      this.pendingIndex = index;
    }
  }

  private resolvePending(seg: 'races' | 'classes' | 'backgrounds') {
    if (this.pendingSegment !== seg || !this.pendingIndex) return;
    const item = this.listFor(seg).find((i) => i.index === this.pendingIndex);
    if (item) {
      this.selectItem(item);
      this.pendingSegment = null;
      this.pendingIndex = null;
    }
  }

  backToModal() {
    const modal = this.returnToModal;
    const charId = this.characterId;
    this.returnToModal = null;
    this.characterId = null;
    this.selectedItem = null;
    const path = charId
      ? `/tabs/character-sheet/${charId}/edit`
      : '/tabs/character-sheet';
    this.navCtrl.navigateBack(path, { state: { reopenModal: modal } });
  }

  get currentList(): any[] {
    if (this.segment === 'races') return this.races;
    if (this.segment === 'classes') return this.classes;
    return this.backgrounds;
  }

  onSegmentChange(event: any) {
    this.segment = event.detail.value;
    this.selectedItem = null;
  }

  selectItem(item: any) {
    this.loading = true;
    this.selectedItem = null;
    const req = this.segment === 'races'
      ? this.dndApi.getRace(item.index)
      : this.segment === 'classes'
        ? this.dndApi.getClass(item.index)
        : this.dndApi.getBackground(item.index);
    req.subscribe({
      next: (data) => { this.selectedItem = data; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  back() {
    this.selectedItem = null;
  }

  abilityBonuses(race: any): string {
    if (!race.ability_bonuses?.length) return '—';
    return race.ability_bonuses
      .map((ab: any) => `${ab.ability_score.name} +${ab.bonus}`)
      .join(', ');
  }

  traits(race: any): string[] {
    return (race.traits ?? []).map((t: any) => t.name);
  }

  languages(race: any): string {
    return (race.languages ?? []).map((l: any) => l.name).join(', ') || '—';
  }

  savingThrows(cls: any): string {
    return (cls.saving_throws ?? []).map((s: any) => s.name).join(', ') || '—';
  }

  proficiencies(cls: any): string[] {
    return (cls.proficiencies ?? []).map((p: any) => p.name);
  }

  bgProficiencies(bg: any): string[] {
    return (bg.starting_proficiencies ?? []).map((p: any) => p.name);
  }

  bgOptions(optionSet: any): string[] {
    if (!optionSet?.from?.options) return [];
    return optionSet.from.options
      .map((o: any) => o.string ?? o.desc ?? '')
      .filter(Boolean);
  }
}
