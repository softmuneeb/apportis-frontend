import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { CountyEmergencyInfoListComponent } from "./county-emergency-info-list/county-emergency-info-list.component";


export const countyEmergencyRoutes: Routes = [
    {path: '', component: CountyEmergencyInfoListComponent},

];


