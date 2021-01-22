import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { CountyEmergencyInfoListComponent } from "./county-emergency-info-list/county-emergency-info-list.component";


const routes: Routes = [
    {path: '', component: CountyEmergencyInfoListComponent},

];


export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);
