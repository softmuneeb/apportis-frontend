import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';
import { routing } from './appointment.routing';
import { ApportisCommonModule } from '../common';
import { FormsModule } from '@angular/forms';
import { AppointmentListComponent } from './appointment-list/appointment-list.component';
import { MatTableModule } from '@angular/material/table';
import { AppointmentComponent } from './appointment/appointment.component';
import { ApportisCalendarComponent } from "../common/calendar/apportis.calendar.component";
import { MatSelectModule } from "@angular/material";
import { AppointmentService } from "./appointment.service";
import { PatientAppointmentListComponent } from './patient-appointment-list/patient-appointment-list.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { VideoModule } from "../video/video.module";
import { AppointmentCompletionComponent } from "./appointment-completion/appointment.comple.component";
import { AppointmentConfirmationPopupComponent } from './appointment-confirmation-popup/app-confirmation-popup.component';
import { ClinicAdminAppointmentComponent } from './clinic-admin-appointment/clinic-admin-appointment.component';
import { TooltipModule } from "ngx-tooltip";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";


@NgModule({
    declarations: [
        AppointmentListComponent,
        AppointmentComponent,
      //  ApportisCalendarComponent,

        PatientAppointmentListComponent,
        AppointmentCompletionComponent,
        AppointmentConfirmationPopupComponent,
        ClinicAdminAppointmentComponent
    ],
    entryComponents: [AppointmentConfirmationPopupComponent],
    imports: [
        CommonModule,
        routing,
        ApportisCommonModule,
        FormsModule,
        MatTableModule,
        MatSelectModule,
        MatTooltipModule,
        VideoModule,
        TooltipModule,
        NgbModule
    ],
    exports: [],
    providers: [
        AppointmentService
    ]
})

export class AppointmentModule { }