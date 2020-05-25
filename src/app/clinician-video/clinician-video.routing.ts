import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { ClinicianComponent } from './clinician/clinician.component';


const routes: Routes = [
    { path: 'show/:sessionId/:uniqueId/:s_id/:secretCode/:patientId/:zipcode/:county/:name/:licencenumber', component: ClinicianComponent},
    { path: 'show/:sessionId/:patientId/:waiting_room_id/:name/:licencenumber', component: ClinicianComponent},
    { path: 'show/:sessionId', component: ClinicianComponent},
]
export const routing: ModuleWithProviders = RouterModule.forChild(routes);

