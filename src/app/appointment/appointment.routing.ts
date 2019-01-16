import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { AppointmentListComponent } from "./appointment-list/appointment-list.component";
import { AppointmentComponent } from "./appointment/appointment.component";
import { AppointmentConfirmationComponent } from "./appointment-confirmation/appointment.confirmation.component";
import { PatientAppointmentListComponent } from "./patient-appointment-list/patient-appointment-list.component";
import { AppointmentCompletionComponent } from "./appointment-completion/appointment.comple.component";

const routes: Routes = [
    { path: 'list', component: AppointmentListComponent },
    { path: 'patientlist', component: PatientAppointmentListComponent},
    { path: '', component: AppointmentComponent },
    { path: 'info/:id', component: AppointmentComponent },
    { path: 'confirm', component: AppointmentConfirmationComponent },
    { path: 'complete/:id', component: AppointmentCompletionComponent }
]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);

