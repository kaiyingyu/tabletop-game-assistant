import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DndApiService } from '../services/dnd-api.service';

@Component({
  selector: 'app-spell-lookup',
  templateUrl: './spell-lookup.page.html',
  styleUrls: ['./spell-lookup.page.scss'],
  standalone: false,
})
export class SpellLookupPage {
  spells: any[] = [];
  selectedSpell: any = null;
  searchTerm = '';
  selectedLevel: number | null = null;
  loading = false;
  searched = false;
  levels = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  returnTo: string | null = null;

  constructor(private dndApi: DndApiService, private router: Router) {}

  ionViewWillEnter() {
    this.returnTo = null;
    const state = history.state as { spellName?: string; returnTo?: string };
    if (!state?.spellName) return;
    history.replaceState({}, document.title);
    this.returnTo = state.returnTo ?? null;
    const index = state.spellName.toLowerCase().replace(/['']/g, '').replace(/\s+/g, '-');
    this.searchTerm = '';
    this.selectedLevel = null;
    this.spells = [];
    this.searched = false;
    this.selectedSpell = null;
    this.loading = true;
    this.dndApi.getSpell(index).subscribe({
      next: (data) => { this.selectedSpell = data; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  onSearchInput() {
    this.search();
  }

  setLevel(level: number) {
    this.selectedLevel = this.selectedLevel === level ? null : level;
    this.search();
  }

  search() {
    const hasFilter = this.searchTerm.trim() || this.selectedLevel !== null;
    if (!hasFilter) {
      this.spells = [];
      this.searched = false;
      return;
    }
    this.loading = true;
    this.searched = true;
    const params: { name?: string; level?: number } = {};
    if (this.searchTerm.trim()) params.name = this.searchTerm.trim();
    if (this.selectedLevel !== null) params.level = this.selectedLevel;
    this.dndApi.getSpells(params).subscribe({
      next: (res) => { this.spells = res.results; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  selectSpell(spell: any) {
    this.loading = true;
    this.dndApi.getSpell(spell.index).subscribe({
      next: (data) => { this.selectedSpell = data; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  back() {
    if (this.returnTo) {
      const dest = this.returnTo;
      this.returnTo = null;
      this.selectedSpell = null;
      this.router.navigate([dest]);
    } else {
      this.selectedSpell = null;
    }
  }

  levelLabel(level: number): string {
    return level === 0 ? 'Cantrip' : `Lvl ${level}`;
  }

  components(spell: any): string {
    const parts: string[] = spell.components ?? [];
    if (parts.includes('M') && spell.material) {
      return `${parts.join(', ')} (${spell.material})`;
    }
    return parts.join(', ');
  }

  classes(spell: any): string {
    return (spell.classes ?? []).map((c: any) => c.name).join(', ') || '—';
  }
}
