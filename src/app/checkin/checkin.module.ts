import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientCheckinComponent } from './patient-checkin/patient-checkin.component';
import { ApportisCommonModule } from '../common';
import { checkinRoutes } from './checkin.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppointmentService } from '../appointment/appointment.service';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { EmptyClinicsMsgPopoupComponent } from './empty-clinics-msg-popoup/empty-clinics-msg-popoup.component';
import { PatientCheckinCasemanagementComponent } from './patient-checkin-casemanagement/patient-checkin-casemanagement.component';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [
    CommonModule,
    ApportisCommonModule,
    RouterModule.forChild(checkinRoutes),,
    FormsModule,
    ReactiveFormsModule,  
    TooltipModule.forRoot(),
    NgbModule
  ],
  declarations: [
    PatientCheckinComponent,
    EmptyClinicsMsgPopoupComponent,
    PatientCheckinCasemanagementComponent,
  ],
  providers: [
    
    AppointmentService
  ],
  entryComponents: [EmptyClinicsMsgPopoupComponent],

})
export class CheckinModule { }
