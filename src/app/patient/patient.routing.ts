import { Routes } from '@angular/router';
import { PatientListComponent } from './patient-list';
import { PatientComponent } from './patient/patient.component';
import { PatientNoteComponent } from './patient-note/patient-note.component';

export const patientRoutes: Routes = [
    { path: 'list', component: PatientListComponent },
    { path: '', component: PatientComponent },
    { path: 'info/:id', component: PatientComponent },
    { path: 'note/:id', component: PatientNoteComponent}
];

