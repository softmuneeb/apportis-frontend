import { ModuleWithProviders, NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { FamilyListComponent } from './family-list/family-list.component';
import { FamilyComponent } from './family/family.component';

const routes: Routes = [
  { path: 'list', component: FamilyListComponent},
  { path: 'family', component: FamilyComponent },
  { path: 'editFamily/:userid', component: FamilyComponent},
]

export const FamilyRouting: ModuleWithProviders<any> = RouterModule.forChild(routes);
