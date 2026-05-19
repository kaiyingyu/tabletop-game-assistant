import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { DndApiService } from '../services/dnd-api.service';

@Component({
  selector: 'app-cantrip-select-modal',
  templateUrl: './cantrip-select-modal.component.html',
  styleUrls: ['./cantrip-select-modal.component.scss'],
  standalone: false,
})
export class CantripSelectModalComponent implements OnInit {
  @Input() cantrips: string[] = [];
  @Input() selected: string[] = [];
  @Input() max = 0;

  pending: string[] = [];
  spellDetail: any = null;
  loadingSpell = false;

  constructor(private modalCtrl: ModalController, private dndApi: DndApiService) {}

  ngOnInit() {
    this.pending = [...this.selected];
  }

  isSelected(cantrip: string): boolean {
    return this.pending.includes(cantrip);
  }

  atMax(): boolean {
    return this.pending.length >= this.max;
  }

  toggle(cantrip: string) {
    if (this.isSelected(cantrip)) {
      this.pending = this.pending.filter(c => c !== cantrip);
    } else if (!this.atMax()) {
      this.pending = [...this.pending, cantrip];
    }
  }

  viewInfo(cantrip: string, event: Event) {
    event.stopPropagation();
    this.loadingSpell = true;
    this.spellDetail = null;
    const index = cantrip.toLowerCase().replace(/\s+/g, '-');
    this.dndApi.getSpell(index).subscribe({
      next: (data) => { this.spellDetail = data; this.loadingSpell = false; },
      error: () => { this.loadingSpell = false; },
    });
  }

  backToList() {
    this.spellDetail = null;
  }

  components(spell: any): string {
    const parts: string[] = spell.components ?? [];
    if (parts.includes('M') && spell.material) {
      return `${parts.join(', ')} (${spell.material})`;
    }
    return parts.join(', ');
  }

  confirm() {
    this.modalCtrl.dismiss({ cantrips: this.pending });
  }

  dismiss() {
    this.modalCtrl.dismiss();
  }
}
