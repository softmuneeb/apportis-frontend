import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { patientRouting } from './patient.routing';
import { PatientComponent } from './patient/patient.component';
import { PatientListComponent } from './patient-list';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PatientService } from './patient.service';

@NgModule({
    declarations: [
        PatientComponent,
        PatientListComponent
    ],
    imports: [
        CommonModule,
        patientRouting,
        FormsModule,
        ReactiveFormsModule
    ],
    exports: [],
    providers: [
        PatientService
    ],
})
export class PatientModule { }