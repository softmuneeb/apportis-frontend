import { ModuleWithProviders } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { PatientCheckinCasemanagementComponent } from "./patient-checkin-casemanagement/patient-checkin-casemanagement.component";
import { PatientCheckinComponent } from "./patient-checkin/patient-checkin.component";


const routes: Routes = [
    {path: '', component: PatientCheckinComponent},
    {path: 'checkin-casemangmnt', component: PatientCheckinCasemanagementComponent}
];


export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);
