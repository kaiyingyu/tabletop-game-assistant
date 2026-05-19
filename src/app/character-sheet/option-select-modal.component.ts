import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { CharacterOption } from '../data/character-options.data';
import { DifficultyRating, CLASS_DIFFICULTY } from '../data/difficulty-options.data';

@Component({
  selector: 'app-option-select-modal',
  templateUrl: './option-select-modal.component.html',
  styleUrls: ['./option-select-modal.component.scss'],
  standalone: false,
})
export class OptionSelectModalComponent {
  @Input() title = '';
  @Input() options: CharacterOption[] = [];
  @Input() currentValue = '';
  @Input() segment: 'classes' | 'backgrounds' = 'classes';
  @Input() characterId = '';

  constructor(
    private modalCtrl: ModalController,
    private router: Router,
  ) {}

  difficulty(value: string): DifficultyRating | null {
    return this.segment === 'classes' ? CLASS_DIFFICULTY[value] ?? null : null;
  }

  difficultyDots(rating: number): string {
    return '●'.repeat(rating) + '○'.repeat(5 - rating);
  }

  select(option: CharacterOption) {
    this.modalCtrl.dismiss({ value: option.value });
  }

  async viewDetail(option: CharacterOption, event: Event) {
    event.stopPropagation();
    const index = option.value.toLowerCase().replace(/\s+/g, '-');
    const stateKey = this.segment === 'classes' ? 'classIndex' : 'backgroundIndex';
    const reopenModal = this.segment === 'classes' ? 'class-select' : 'background-select';
    await this.modalCtrl.dismiss();
    this.router.navigate(['/tabs/identity-lookup'], {
      state: { [stateKey]: index, returnToModal: reopenModal, characterId: this.characterId },
    });
  }

  dismiss() {
    this.modalCtrl.dismiss();
  }
}
