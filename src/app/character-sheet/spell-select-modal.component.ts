import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { forkJoin } from 'rxjs';
import { DndApiService } from '../services/dnd-api.service';

@Component({
  selector: 'app-spell-select-modal',
  templateUrl: './spell-select-modal.component.html',
  styleUrls: ['./spell-select-modal.component.scss'],
  standalone: false,
})
export class SpellSelectModalComponent implements OnInit {
  @Input() classIndex = '';
  @Input() selected: string[] = [];
  @Input() max = 0;
  @Input() maxSpellLevel = 9;

  pending: string[] = [];
  allSpells: any[] = [];
  levelFilter: number | null = null;
  loadingSpells = true;
  spellDetail: any = null;
  loadingSpell = false;

  constructor(private modalCtrl: ModalController, private dndApi: DndApiService) {}

  ngOnInit() {
    this.pending = [...this.selected];
    this.loadSpells();
  }

  private loadSpells() {
    const levels = Array.from({ length: this.maxSpellLevel }, (_, i) => i + 1);
    this.dndApi.getClassSpells(this.classIndex).subscribe({
      next: (res) => {
        const classIndices = new Set<string>((res.results ?? []).map((s: any) => s.index));
        if (!classIndices.size) { this.loadingSpells = false; return; }
        forkJoin(levels.map(level => this.dndApi.getSpells({ level }))).subscribe({
          next: (results: any[]) => {
            this.allSpells = results.reduce((acc: any[], levelRes: any, i) => {
              const matching = (levelRes.results ?? [])
                .filter((s: any) => classIndices.has(s.index))
                .map((s: any) => ({ ...s, level: levels[i] }));
              return acc.concat(matching);
            }, []);
            this.loadingSpells = false;
          },
          error: () => { this.loadingSpells = false; },
        });
      },
      error: () => { this.loadingSpells = false; },
    });
  }

  get availableLevels(): number[] {
    const seen = new Set<number>(this.allSpells.map((s: any) => s.level));
    return Array.from(seen).sort((a, b) => a - b);
  }

  get filteredSpells(): any[] {
    return this.levelFilter !== null
      ? this.allSpells.filter((s: any) => s.level === this.levelFilter)
      : this.allSpells;
  }

  setLevel(level: number) {
    this.levelFilter = this.levelFilter === level ? null : level;
  }

  isSelected(name: string): boolean { return this.pending.includes(name); }

  atMax(): boolean { return this.pending.length >= this.max; }

  toggle(spell: any) {
    if (this.isSelected(spell.name)) {
      this.pending = this.pending.filter(n => n !== spell.name);
    } else if (!this.atMax()) {
      this.pending = [...this.pending, spell.name];
    }
  }

  viewInfo(spell: any, event: Event) {
    event.stopPropagation();
    this.loadingSpell = true;
    this.spellDetail = null;
    this.dndApi.getSpell(spell.index).subscribe({
      next: (data) => { this.spellDetail = data; this.loadingSpell = false; },
      error: () => { this.loadingSpell = false; },
    });
  }

  backToList() { this.spellDetail = null; }

  components(spell: any): string {
    const parts: string[] = spell.components ?? [];
    if (parts.includes('M') && spell.material) return `${parts.join(', ')} (${spell.material})`;
    return parts.join(', ');
  }

  levelLabel(level: number): string {
    return level === 1 ? '1st' : level === 2 ? '2nd' : level === 3 ? '3rd' : `${level}th`;
  }

  confirm() { this.modalCtrl.dismiss({ spells: this.pending }); }
  dismiss() { this.modalCtrl.dismiss(); }
}
