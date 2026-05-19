import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SpellLookupPage } from './spell-lookup.page';

const routes: Routes = [{ path: '', component: SpellLookupPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SpellLookupPageRoutingModule {}
