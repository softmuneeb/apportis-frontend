import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientComponent } from './patient/patient.component';
import { PatientListComponent } from './patient-list';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PatientService } from './patient.service';
import { MatTableModule } from '@angular/material/table';
import { ApportisCommonModule } from '../common';
import { PatientNoteComponent } from './patient-note/patient-note.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { patientRoutes } from './patient.routing';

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
        BsDatepickerModule.forRoot()
    ],
    exports: [],
    providers: [
        PatientService
    ],
})
export class PatientModule { }
