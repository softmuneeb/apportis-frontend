import { ModuleWithProviders } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { PatientWaitingListComponent } from "./patient-waiting-list/patient-waiting-list.component";


const routes: Routes = [
    {path: '', component: PatientWaitingListComponent},
];


export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);
