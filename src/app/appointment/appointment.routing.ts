import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { AppointmentListComponent } from "./appointment-list/appointment-list.component";
import { AppointmentComponent } from "./appointment/appointment.component";
import { AppointmentConfirmationComponent } from "./appointment-confirmation/appointment.confirmation.component";

const routes: Routes = [
    { path: '', component: AppointmentListComponent },
    { path: 'editappointment', component: AppointmentComponent },
    { path: 'confirm', component: AppointmentConfirmationComponent }
]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);