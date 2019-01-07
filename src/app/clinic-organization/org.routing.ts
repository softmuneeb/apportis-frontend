import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { OrgListComponent } from './org-list/org.list.component';

const routes: Routes = [
    { path: 'list', component: OrgListComponent }
]

export const OrgRouting: ModuleWithProviders = RouterModule.forChild(routes);
