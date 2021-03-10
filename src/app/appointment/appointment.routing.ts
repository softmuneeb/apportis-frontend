import { Routes } from "@angular/router";
import { AppointmentListComponent } from "./appointment-list/appointment-list.component";
import { AppointmentComponent } from "./appointment/appointment.component";
import { PatientAppointmentListComponent } from "./patient-appointment-list/patient-appointment-list.component";
import { AppointmentCompletionComponent } from "./appointment-completion/appointment.comple.component";
import { ClinicAdminAppointmentComponent } from "./clinic-admin-appointment/clinic-admin-appointment.component";
// import { SocialWorkerAppointmentComponent } from "./social-worker-appointment/social-worker-appointment.component";

    export const appointmentRoutes: Routes = [
    { path: 'list', component: AppointmentListComponent },
    { path: 'patientlist', component: PatientAppointmentListComponent},
    { path: 'clinicadminlist', component: ClinicAdminAppointmentComponent},
    // { path: 'socialworkerlist', component: SocialWorkerAppointmentComponent},
    { path: '', component: AppointmentComponent },
    { path: 'info/:id', component: AppointmentComponent },
    { path: 'complete/:id/:s_id', component: AppointmentCompletionComponent }
]


