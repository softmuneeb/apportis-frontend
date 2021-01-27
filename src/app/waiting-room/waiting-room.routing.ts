import { ModuleWithProviders } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { PatientWaitingListComponent } from "./patient-waiting-list/patient-waiting-list.component";


export const waitingRoomroutes: Routes = [
    {path: '', component: PatientWaitingListComponent},
];


