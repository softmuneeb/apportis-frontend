import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { AppointmentListComponent } from "./appointment-list/appointment-list.component";
import { AppointmentComponent } from "./appointment/appointment.component";
import { PatientAppointmentListComponent } from "./patient-appointment-list/patient-appointment-list.component";
import { AppointmentCompletionComponent } from "./appointment-completion/appointment.comple.component";
import { ClinicAdminAppointmentComponent } from "./clinic-admin-appointment/clinic-admin-appointment.component";

const routes: Routes = [
    { path: 'list', component: AppointmentListComponent },
    { path: 'patientlist', component: PatientAppointmentListComponent},
    { path: 'clinicadminlist', component: ClinicAdminAppointmentComponent},
    { path: '', component: AppointmentComponent },
    { path: 'info/:id', component: AppointmentComponent },
    { path: 'complete/:id/:s_id', component: AppointmentCompletionComponent }
]

export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);

