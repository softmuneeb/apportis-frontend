import { Routes } from "@angular/router";
import { SystemAdminGuard } from "../common/guard/system-admin.guard";
import { OrganizationConfigListComponent } from "./organization-config-list/organization-config-list.component";

export const configurationRoutes: Routes = [
    { path: 'list', component: OrganizationConfigListComponent,canActivate: [SystemAdminGuard] },
];
