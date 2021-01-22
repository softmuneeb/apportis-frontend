import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { PatientListComponent } from './patient-list';
import { PatientComponent } from './patient/patient.component';
import { PatientNoteComponent } from './patient-note/patient-note.component';

const routes: Routes = [
    { path: 'list', component: PatientListComponent },
    { path: '', component: PatientComponent },
    { path: 'info/:id', component: PatientComponent },
    { path: 'note/:id', component: PatientNoteComponent}
]

export const patientRouting: ModuleWithProviders<any> = RouterModule.forChild(routes);
