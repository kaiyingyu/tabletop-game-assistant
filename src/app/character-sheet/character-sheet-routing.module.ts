import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CharacterListPage } from './character-list.page';
import { CharacterSheetPage } from './character-sheet.page';

const routes: Routes = [
  { path: '', component: CharacterListPage },
  { path: ':id', component: CharacterSheetPage },
  { path: ':id/edit', component: CharacterSheetPage },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CharacterSheetPageRoutingModule {}
