import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';
import { appointmentRoutes } from './appointment.routing';
import { ApportisCommonModule } from '../common';
import { FormsModule } from '@angular/forms';
import { AppointmentListComponent } from './appointment-list/appointment-list.component';
import { MatTableModule } from '@angular/material/table';
import { AppointmentComponent } from './appointment/appointment.component';
import { MatSelectModule } from "@angular/material/select";
import { AppointmentService } from "./appointment.service";
import { PatientAppointmentListComponent } from './patient-appointment-list/patient-appointment-list.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { VideoModule } from "../video/video.module";
import { AppointmentConfirmationPopupComponent } from './appointment-confirmation-popup/app-confirmation-popup.component';
import { ClinicAdminAppointmentComponent } from './clinic-admin-appointment/clinic-admin-appointment.component';
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgxPaginationModule } from "ngx-pagination";
import { TooltipModule } from "ngx-bootstrap/tooltip";
import { RouterModule } from "@angular/router";
import { SocialWorkerAppointmentComponent } from './social-worker-appointment/social-worker-appointment.component';


@NgModule({
    declarations: [
        AppointmentListComponent,
        AppointmentComponent,
        PatientAppointmentListComponent,
        AppointmentConfirmationPopupComponent,
        ClinicAdminAppointmentComponent,
        SocialWorkerAppointmentComponent
    ],
    entryComponents: [AppointmentConfirmationPopupComponent],
    imports: [
        CommonModule,
        RouterModule.forChild(appointmentRoutes),
        ApportisCommonModule,
        FormsModule,
        MatTableModule,
        MatSelectModule,
        MatTooltipModule,
        VideoModule,
        TooltipModule.forRoot(),
        NgbModule,
        NgxPaginationModule
    ],
    exports: [],
    providers: [
        AppointmentService
    ]
})

export class AppointmentModule { }