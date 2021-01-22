import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { ClinicianComponent } from './clinician/clinician.component';
import { CaseManagementVideoComponent } from './case-management-video/case-management-video.component';
import { ParticipantProfileComponent } from './participant-profile/participant-profile.component';
import { EditParticipantProfileComponent } from './edit-participant-profile/edit-participant-profile.component';


// const routes: Routes = [
//     { path: 'show/:sessionId/:uniqueId/:s_id/:secretCode/:patientId/:zipcode/:county/:name', component: ClinicianComponent},
//     { path: 'show/:sessionId/:patientId/:waiting_room_id/:name', component: ClinicianComponent},
// ]

const routes: Routes = [
    { path: 'show/:sessionId/:uniqueId/:s_id/:secretCode/:patientId/:zipcode/:county/:name', component: ClinicianComponent },
    { path: 'show/:sessionId/:uniqueId/:s_id/:secretCode/:patientId/:zipcode/:county/:name/:appointmentId', component: ClinicianComponent },
    { path: 'show/:sessionId/:patientId/:waiting_room_id/:name/:s_id/:zipcode/:county', component: ClinicianComponent },
    { path: 'show/:sessionId/:patientId/:waiting_room_id/:name/:s_id', component: ClinicianComponent },
    { path: 'casemanagement/show/:sessionId/:uniqueId/:s_id/:secretCode/:patientId/:zipcode/:county/:name', component: CaseManagementVideoComponent },
    { path: 'casemanagement/show/:sessionId/:uniqueId/:s_id/:secretCode/:patientId/:zipcode/:county/:name/:appointmentId', component: CaseManagementVideoComponent },
    { path: 'casemanagement/show/:sessionId/:patientId/:waiting_room_id/:name/:s_id', component: CaseManagementVideoComponent },
    { path: 'casemanagement/show/:sessionId/:patientId/:waiting_room_id/:name/:s_id/:zipcode/:county', component: CaseManagementVideoComponent },
    { path: 'participantprofile/:id', component: ParticipantProfileComponent },
    { path: 'editparticipantprofile/:id/:type', component: EditParticipantProfileComponent }

]
export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);

