import { ModuleWithProviders } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { PatientCheckinCasemanagementComponent } from "./patient-checkin-casemanagement/patient-checkin-casemanagement.component";
import { PatientCheckinComponent } from "./patient-checkin/patient-checkin.component";


export const checkinRoutes: Routes = [
    {path: '', component: PatientCheckinComponent},
    {path: 'checkin-casemangmnt', component: PatientCheckinCasemanagementComponent}
];


