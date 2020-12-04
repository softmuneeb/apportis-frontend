import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { CovidTrackingDetailsListComponent } from "./covid-tracking-details-list/covid-tracking-details-list.component";


const routes: Routes = [
    {path: '', component: CovidTrackingDetailsListComponent},

];


export const routing: ModuleWithProviders = RouterModule.forChild(routes);
