import { ModuleWithProviders } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { PatientCheckinComponent } from "./patient-checkin/patient-checkin.component";


const routes: Routes = [
    {path: '', component: PatientCheckinComponent},
];


export const routing: ModuleWithProviders = RouterModule.forChild(routes);
