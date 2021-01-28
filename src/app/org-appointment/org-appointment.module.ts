import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule  } from '@angular/forms';
import { OrgAppointmentListComponent } from './org-appointment-list/org-appointment-list.component';
import { OrgAppointmentComponent } from './org-appointment/org-appointment.component';
import { ApportisCommonModule } from "../common";
import { MatIconModule } from '@angular/material/icon';
  import { MatButtonModule} from '@angular/material/button';
  import { MatInputModule} from '@angular/material/input';
  import { MatTableModule } from '@angular/material/table';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { orgAppointmentRoutes } from './org-appointment.routing';
  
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
        RouterModule.forChild(orgAppointmentRoutes),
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
