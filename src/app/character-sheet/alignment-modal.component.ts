import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';

interface Alignment {
  value: string;
  abbr: string;
  desc: string;
  moral: 'good' | 'neutral' | 'evil';
}

@Component({
  selector: 'app-alignment-modal',
  templateUrl: './alignment-modal.component.html',
  styleUrls: ['./alignment-modal.component.scss'],
  standalone: false,
})
export class AlignmentModalComponent {
  @Input() currentAlignment = '';

  readonly alignments: Alignment[] = [
    { value: 'Lawful Good',     abbr: 'LG', desc: 'Honour & compassion',   moral: 'good'    },
    { value: 'Neutral Good',    abbr: 'NG', desc: 'Kindness without bias',  moral: 'good'    },
    { value: 'Chaotic Good',    abbr: 'CG', desc: 'Freedom & goodness',     moral: 'good'    },
    { value: 'Lawful Neutral',  abbr: 'LN', desc: 'Order above all',        moral: 'neutral' },
    { value: 'True Neutral',    abbr: 'N',  desc: 'Balance in all things',  moral: 'neutral' },
    { value: 'Chaotic Neutral', abbr: 'CN', desc: 'Freedom above all',      moral: 'neutral' },
    { value: 'Lawful Evil',     abbr: 'LE', desc: 'Power through order',    moral: 'evil'    },
    { value: 'Neutral Evil',    abbr: 'NE', desc: 'Self-serving',           moral: 'evil'    },
    { value: 'Chaotic Evil',    abbr: 'CE', desc: 'Destruction & chaos',    moral: 'evil'    },
  ];

  constructor(private modalCtrl: ModalController) {}

  select(value: string) {
    this.modalCtrl.dismiss({ alignment: value });
  }

  dismiss() {
    this.modalCtrl.dismiss();
  }
}
