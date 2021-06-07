import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { OrgListComponent } from './org-list/org.list.component';
import { OrganizationComponent } from './organization/organization.component';
import { SystemAdminGuard } from '../common/guard/system-admin.guard';

export const OrgRouting: Routes = [
    { path: 'list', component: OrgListComponent, canActivate: [SystemAdminGuard] },
    { path: '', component: OrganizationComponent },
    { path: 'info', component: OrganizationComponent },
    { path: 'info/:org-id', component: OrganizationComponent }
];

