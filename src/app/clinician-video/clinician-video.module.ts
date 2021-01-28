import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatDividerModule } from '@angular/material/divider'
import { MatDialogModule } from '@angular/material/dialog'
import { MatIconModule } from '@angular/material/icon'
import { MatTableModule } from '@angular/material/table'
import { MatCheckboxModule } from '@angular/material/checkbox'
import { MatSidenavModule } from '@angular/material/sidenav'
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { ClinicianComponent } from './clinician/clinician.component';
import { PatientService } from '../patient/patient.service';
import { ApportisCommonModule } from '../common/apportis.common.module';
import { AvatarModule } from 'ngx-avatar';
import { NgxTimerModule } from 'ngx-timer';
// import { TooltipModule } from "ngx-tooltip";
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { PatientRegistrationComponent } from './patient-registration/patient-registration.component';
import { BookAppointmentComponent } from './book-appointment/book-appointment.component';
import { AppointmentService } from '../appointment/appointment.service';
import { MultipartyVideoModule } from '../multiparty-video/multiparty-video.module';
import { InvitePopupComponent } from './invite-popup/invite-popup.component';
import { CaseManagementVideoComponent } from './case-management-video/case-management-video.component';
import { UserModule } from '../user/user.module';
import { BackButtonDisableModule } from 'angular-disable-browser-back-button';
import { CommonTokboxViewerComponent } from '../common/common-tokbox';
import { CommonPublisherComponent } from '../common/common-tokbox/common-publisher/common-publisher.component';
import { ParticipantProfileComponent } from './participant-profile/participant-profile.component';
import { EditParticipantProfileComponent } from './edit-participant-profile/edit-participant-profile.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { MyLibraryModule } from '../my-library/my-library.module';
import { NgxPaginationModule } from 'ngx-pagination';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { videoRoutes } from './clinician-video.routing';
import { RouterModule } from '@angular/router';
@NgModule({
  declarations: [ClinicianComponent, PatientRegistrationComponent,
    BookAppointmentComponent, InvitePopupComponent,
    CaseManagementVideoComponent
    , CommonTokboxViewerComponent, CommonPublisherComponent, ParticipantProfileComponent, EditParticipantProfileComponent
  ],
  imports: [
    CommonModule,
    MatExpansionModule,
    MatSidenavModule,
    FormsModule,
    ReactiveFormsModule,
    MatRadioModule,
    RouterModule.forChild(videoRoutes),
    ApportisCommonModule,
    UserModule,
    MatFormFieldModule,
    AvatarModule,
    MatDividerModule,
    NgxTimerModule,
    // TooltipModule,
    TooltipModule.forRoot(),
    NgbModule,
    MatDialogModule,
    MatIconModule,
    MultipartyVideoModule,
    BsDatepickerModule.forRoot(),
    MyLibraryModule,
    MatTableModule,
    MatCheckboxModule,
    BsDatepickerModule.forRoot(),
    MyLibraryModule,
    NgxPaginationModule,
    BackButtonDisableModule.forRoot({
      preserveScrollPosition: true
    }),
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
