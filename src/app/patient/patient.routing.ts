import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { PatientListComponent } from './patient-list';
import { PatientComponent } from './patient/patient.component';

const routes: Routes = [
    { path: 'list', component: PatientListComponent },
    { path: '', component: PatientComponent },
    { path: 'info/:id', component: PatientComponent }
]

export const patientRouting: ModuleWithProviders = RouterModule.forChild(routes);
