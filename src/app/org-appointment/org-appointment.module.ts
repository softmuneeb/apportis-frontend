import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
// import { MatTableModule } from '@angular/material/table';
import { FormGroup, FormBuilder, Validators, FormControl,ReactiveFormsModule, FormsModule  } from '@angular/forms';
import { OrgAppointmentRouting } from './org-appointment.routing';
import { OrgAppointmentListComponent } from './org-appointment-list/org-appointment-list.component';
import { OrgAppointmentComponent } from './org-appointment/org-appointment.component';
import { ApportisCommonModule } from "../common";
import { MatIconModule } from '@angular/material/icon';
  import { MatButtonModule} from '@angular/material/button';
  import { MatInputModule} from '@angular/material/input';
  import { MatTableModule } from '@angular/material/table';
import { NgxPaginationModule } from 'ngx-pagination';
  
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
        OrgAppointmentRouting,
        MatIconModule,
        MatButtonModule,
        MatInputModule,
        ApportisCommonModule,
        NgxPaginationModule
      ]
    ,
    exports: [],
    providers: [],
})
export class OrgAppointmentModule { }
