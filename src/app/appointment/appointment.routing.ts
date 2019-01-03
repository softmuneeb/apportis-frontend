import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { AppointmentListComponent } from "./appointment-list/appointment-list.component";

const routes: Routes =[
    {path: '', component: AppointmentListComponent},
]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);