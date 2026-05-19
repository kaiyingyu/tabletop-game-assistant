import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { RACE_OPTIONS, RaceOption, SubraceOption } from '../data/character-options.data';
import { DifficultyRating, RACE_DIFFICULTY } from '../data/difficulty-options.data';

@Component({
  selector: 'app-race-select-modal',
  templateUrl: './race-select-modal.component.html',
  styleUrls: ['./race-select-modal.component.scss'],
  standalone: false,
})
export class RaceSelectModalComponent {
  @Input() currentRace = '';
  @Input() characterId = '';

  races = RACE_OPTIONS;
  activeRace: RaceOption | null = null;

  constructor(
    private modalCtrl: ModalController,
    private router: Router,
  ) {}

  selectRace(race: RaceOption) {
    if (race.subraces?.length) {
      this.activeRace = race;
    } else {
      this.modalCtrl.dismiss({ race: race.value });
    }
  }

  selectSubrace(sub: SubraceOption) {
    this.modalCtrl.dismiss({ race: sub.value });
  }

  async viewDetail(raceValue: string, event: Event) {
    event.stopPropagation();
    const index = this.toApiIndex(raceValue);
    await this.modalCtrl.dismiss();
    this.router.navigate(['/tabs/identity-lookup'], {
      state: { raceIndex: index, returnToModal: 'race-select', characterId: this.characterId },
    });
  }

  difficulty(raceValue: string): DifficultyRating | null {
    return RACE_DIFFICULTY[raceValue] ?? null;
  }

  difficultyDots(rating: number): string {
    return '●'.repeat(rating) + '○'.repeat(5 - rating);
  }

  qualifierOf(value: string): string {
    return value.includes(' – ') ? value.split(' – ')[1] : value;
  }

  back() {
    this.activeRace = null;
  }

  dismiss() {
    this.modalCtrl.dismiss();
  }

  private toApiIndex(raceValue: string): string {
    const base = raceValue.includes(' – ') ? raceValue.split(' – ')[0] : raceValue;
    return base.toLowerCase().replace(/\s+/g, '-');
  }
}
