import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { FormGroup, FormBuilder, Validators, FormControl,ReactiveFormsModule, FormsModule  } from '@angular/forms';
import { OrgAppointmentRouting } from './org-appointment.routing';
import { OrgAppointmentListComponent } from './org-appointment-list/org-appointment-list.component';
import { OrgAppointmentComponent } from './org-appointment/org-appointment.component';
  
@NgModule({
    declarations: [
        OrgAppointmentListComponent,
        OrgAppointmentComponent
    ],
    imports: [
        CommonModule,
        MatTableModule,
        FormsModule,
        ReactiveFormsModule,
        OrgAppointmentRouting
      ]
    ,
    exports: [],
    providers: [],
})
export class OrgAppointmentModule { }
