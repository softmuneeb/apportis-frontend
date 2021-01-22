import { ModuleWithProviders, NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { MoveResourceComponent } from './move-resource/move-resource.component';

const routes: Routes = [
  {path: '', component: MoveResourceComponent}
];


export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);
