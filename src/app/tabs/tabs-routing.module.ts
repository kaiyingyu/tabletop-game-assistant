import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'character-sheet',
        loadChildren: () => import('../character-sheet/character-sheet.module').then(m => m.CharacterSheetPageModule),
      },
      {
        path: 'identity-lookup',
        loadChildren: () => import('../identity-lookup/identity-lookup.module').then(m => m.IdentityLookupPageModule),
      },
      {
        path: 'spell-lookup',
        loadChildren: () => import('../spell-lookup/spell-lookup.module').then(m => m.SpellLookupPageModule),
      },
      {
        path: '',
        redirectTo: 'character-sheet',
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}
