import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { ClinicianComponent } from './clinician/clinician.component';
import { CaseManagementVideoComponent } from './case-management-video/case-management-video.component';
import { CaseManagementVideoCollapseComponent } from './case-management-video-collapse/case-management-video-collapse.component';

 
// const routes: Routes = [
//     { path: 'show/:sessionId/:uniqueId/:s_id/:secretCode/:patientId/:zipcode/:county/:name', component: ClinicianComponent},
//     { path: 'show/:sessionId/:patientId/:waiting_room_id/:name', component: ClinicianComponent},
// ]

const routes: Routes = [
    { path: 'show/:sessionId/:uniqueId/:s_id/:secretCode/:patientId/:zipcode/:county/:name', component: ClinicianComponent},
    { path: 'show/:sessionId/:patientId/:waiting_room_id/:name', component: ClinicianComponent},
    { path: 'casemanagement/show/:sessionId/:uniqueId/:s_id/:secretCode/:patientId/:zipcode/:county/:name', component: CaseManagementVideoCollapseComponent},
    { path: 'casemanagement/show/:sessionId/:patientId/:waiting_room_id/:name', component: CaseManagementVideoCollapseComponent},
]
export const routing: ModuleWithProviders = RouterModule.forChild(routes);

