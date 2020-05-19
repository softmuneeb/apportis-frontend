import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { ClinicianComponent } from './clinician/clinician.component';


const routes: Routes = [
    { path: 'show/:sessionId/:uniqueId/:s_id/:secretCode/:patientId/:zipcode/:county', component: ClinicianComponent},
    { path: 'show/:sessionId/:patientId/:waiting_room_id/:waiting_room', component: ClinicianComponent},
    { path: 'show/:sessionId', component: ClinicianComponent},
]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);

