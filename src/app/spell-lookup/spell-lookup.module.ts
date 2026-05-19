import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { SpellLookupPage } from './spell-lookup.page';
import { SpellLookupPageRoutingModule } from './spell-lookup-routing.module';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, SpellLookupPageRoutingModule],
  declarations: [SpellLookupPage],
})
export class SpellLookupPageModule {}
