import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientComponent } from './patient/patient.component';
import { PatientListComponent } from './patient-list';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PatientService } from './patient.service';
import { MatTableModule } from '@angular/material/table';
import { ApportisCommonModule } from "../common";
import { PatientNoteComponent } from './patient-note/patient-note.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { patientRoutes } from './patient.routing';
//import { ClinicianVideoModule } from '../clinician-video/clinician-video.module';

@NgModule({
    declarations: [
        PatientComponent,
        PatientListComponent,
        PatientNoteComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild(patientRoutes),
        FormsModule,
        ReactiveFormsModule,
        MatTableModule,
        ApportisCommonModule,
        NgxPaginationModule,
     //   ClinicianVideoModule
        BsDatepickerModule.forRoot()
    ],
    exports: [],
    providers: [
        PatientService
    ],
})
export class PatientModule { }