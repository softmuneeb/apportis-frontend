import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { CovidTrackingDetailsListComponent } from "./covid-tracking-details-list/covid-tracking-details-list.component";
import { CovidTrackingOrgInfoComponent } from "./covid-tracking-org-info/covid-tracking-org-info.component";


const routes: Routes = [
    {path: 'info', component: CovidTrackingDetailsListComponent},
    {path: 'orglist', component: CovidTrackingOrgInfoComponent},
];


export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);
