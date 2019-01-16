import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';
import { routing } from './appointment.routing';
import { ApportisCommonModule } from '../common';
import { FormsModule } from '@angular/forms';
import { AppointmentListComponent } from './appointment-list/appointment-list.component';
import { MatTableModule } from '@angular/material/table';
import { AppointmentComponent } from './appointment/appointment.component';
import { ApportisCalendarComponent } from "./calendar/apportis.calendar.component";
import { MatSelectModule } from "@angular/material";
import { AppointmentService } from "./appointment.service";
import { AppointmentConfirmationComponent } from "./appointment-confirmation/appointment.confirmation.component";
import { PatientApptListComponent } from "./patient-appt-list/patient-appt-list.component";
import { PatientAppointmentListComponent } from './patient-appointment-list/patient-appointment-list.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TwilioService } from "../video/twilio/services/twilio.service";
import { VideoModule } from "../video/video.module";
import { AppointmentCompletionComponent } from "./appointment-completion/appointment.comple.component";

@NgModule({
    declarations: [
        AppointmentListComponent,
        AppointmentComponent,
        ApportisCalendarComponent,
        AppointmentConfirmationComponent,
        PatientApptListComponent,
        PatientAppointmentListComponent,
        AppointmentCompletionComponent
    ],
    imports: [
        CommonModule,
        routing,
        ApportisCommonModule,
        FormsModule,
        MatTableModule,
        MatSelectModule,
        MatTooltipModule,
        VideoModule
    ],
    exports: [],
    providers: [
        AppointmentService
    ]
})

export class AppointmentModule { }