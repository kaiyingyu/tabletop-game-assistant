import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { Character } from '../models/character.model';
import { CharacterService } from '../services/character.service';
import { PdfExportService } from '../services/pdf-export.service';

@Component({
  selector: 'app-character-list',
  templateUrl: './character-list.page.html',
  styleUrls: ['./character-list.page.scss'],
  standalone: false,
})
export class CharacterListPage {
  characters: Character[] = [];

  constructor(
    private characterService: CharacterService,
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
    private pdfExport: PdfExportService,
  ) {}

  ionViewWillEnter() {
    this.characters = this.characterService.getAll();
  }

  openCharacter(character: Character) {
    this.router.navigate(['/tabs/character-sheet', character.id]);
  }

  editCharacter(character: Character, event: Event) {
    event.stopPropagation();
    this.router.navigate(['/tabs/character-sheet', character.id, 'edit']);
  }

  createCharacter() {
    const c = this.characterService.create();
    this.router.navigate(['/tabs/character-sheet', c.id]);
  }

  async confirmDelete(character: Character, event: Event) {
    event.stopPropagation();
    const alert = await this.alertCtrl.create({
      header: 'Delete Character',
      message: `Delete "${character.name}"? This cannot be undone.`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            this.characterService.delete(character.id);
            this.characters = this.characterService.getAll();
          },
        },
      ],
    });
    await alert.present();
  }

  async exportCharacter(character: Character, event: Event) {
    event.stopPropagation();
    const loading = await this.toastCtrl.create({
      message: 'Generating PDF…',
      position: 'bottom',
      duration: 0,
    });
    await loading.present();
    try {
      await this.pdfExport.exportCharacterSheet(character);
    } catch (err: any) {
      await loading.dismiss();
      const errToast = await this.toastCtrl.create({
        message: err?.message ?? 'Failed to export PDF',
        duration: 4000,
        color: 'danger',
        position: 'bottom',
      });
      await errToast.present();
      return;
    }
    await loading.dismiss();
  }

  triggerImport() {
    (document.getElementById('csv-import-input') as HTMLInputElement)?.click();
  }

  async onImportFile(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target?.result as string;
      const character = this.characterService.importFromCsv(text);
      if (character) {
        this.characterService.save(character);
        this.characters = this.characterService.getAll();
        const toast = await this.toastCtrl.create({
          message: `Imported "${character.name}"`,
          duration: 1500,
          color: 'success',
          position: 'bottom',
        });
        await toast.present();
      } else {
        const toast = await this.toastCtrl.create({
          message: 'Could not read CSV file',
          duration: 2000,
          color: 'danger',
          position: 'bottom',
        });
        await toast.present();
      }
      input.value = '';
    };
    reader.readAsText(file);
  }

  displayRace(value: string): string {
    if (!value) return '';
    if (!value.includes(' – ')) return value;
    const [base, qualifier] = value.split(' – ');
    return `${qualifier} ${base}`;
  }
}
