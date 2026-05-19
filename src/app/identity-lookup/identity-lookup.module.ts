import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { IdentityLookupPage } from './identity-lookup.page';
import { IdentityLookupPageRoutingModule } from './identity-lookup-routing.module';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, IdentityLookupPageRoutingModule],
  declarations: [IdentityLookupPage],
})
export class IdentityLookupPageModule {}
