import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IdentityLookupPage } from './identity-lookup.page';

const routes: Routes = [{ path: '', component: IdentityLookupPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IdentityLookupPageRoutingModule {}
