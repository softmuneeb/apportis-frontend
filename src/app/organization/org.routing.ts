import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { OrgListComponent } from './org-list/org.list.component';
import { OrganizationComponent } from './organization/organization.component';

const routes: Routes = [
    { path: 'list', component: OrgListComponent},
    { path: '', component: OrganizationComponent },
    { path: 'info', component: OrganizationComponent },
    { path: 'info/:org-id', component: OrganizationComponent }
]

export const OrgRouting: ModuleWithProviders<any> = RouterModule.forChild(routes);
