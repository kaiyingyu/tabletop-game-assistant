import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CharacterListPage } from './character-list.page';
import { CharacterSheetPage } from './character-sheet.page';
import { CharacterSheetPageRoutingModule } from './character-sheet-routing.module';
import { RaceSelectModalComponent } from './race-select-modal.component';
import { OptionSelectModalComponent } from './option-select-modal.component';
import { AlignmentModalComponent } from './alignment-modal.component';
import { OrdinalPipe } from '../pipes/ordinal.pipe';
import { InfoPopoverComponent } from './info-popover.component';
import { CantripSelectModalComponent } from './cantrip-select-modal.component';
import { SpellSelectModalComponent } from './spell-select-modal.component';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, CharacterSheetPageRoutingModule],
  declarations: [CharacterListPage, CharacterSheetPage, RaceSelectModalComponent, OptionSelectModalComponent, AlignmentModalComponent, OrdinalPipe, InfoPopoverComponent, CantripSelectModalComponent, SpellSelectModalComponent],
})
export class CharacterSheetPageModule {}
