import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatExpansionModule} from '@angular/material/expansion'; 
import {MatSidenavModule, MatFormFieldModule, MatDividerModule, MatDialog, MatDialogModule, MatIconModule} from '@angular/material'
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatRadioModule} from '@angular/material/radio'; 
import { routing } from './clinician-video.routing';
import { ClinicianComponent } from './clinician/clinician.component';
import { PatientService } from '../patient/patient.service';
import { ApportisCommonModule } from '../common/apportis.common.module';
import { AvatarModule } from 'ngx-avatar';
import { NgxTimerModule } from 'ngx-timer';
import {TooltipModule} from "ngx-tooltip";
import {NgbModule} from '@ng-bootstrap/ng-bootstrap';
import { PatientRegistrationComponent } from './patient-registration/patient-registration.component';
import { BookAppointmentComponent } from './book-appointment/book-appointment.component';
import { AppointmentService } from '../appointment/appointment.service';
import { MultipartyVideoModule } from '../multiparty-video/multiparty-video.module';
import { InvitePopupComponent } from './invite-popup/invite-popup.component';
import { CaseManagementVideoComponent } from './case-management-video/case-management-video.component';
import { CaseManagementVideoCollapseComponent } from './case-management-video-collapse/case-management-video-collapse.component';





@NgModule({
  declarations: [ClinicianComponent, PatientRegistrationComponent, BookAppointmentComponent, InvitePopupComponent, CaseManagementVideoComponent, CaseManagementVideoCollapseComponent
  ],
  imports: [
    CommonModule,
    MatExpansionModule,
    MatSidenavModule,
    FormsModule,
    ReactiveFormsModule,
    MatRadioModule,
    routing,
    ApportisCommonModule,
    MatFormFieldModule,
    AvatarModule,
    MatDividerModule,
    NgxTimerModule,
    TooltipModule,
    NgbModule,
    MatDialogModule,
    MatIconModule,
    MultipartyVideoModule
  ],
  exports: [ 
  ],
  providers: [
    PatientService,
    AppointmentService
  ],
  entryComponents: [
    PatientRegistrationComponent,
    BookAppointmentComponent,
    InvitePopupComponent
  ],
})
export class ClinicianVideoModule { }
