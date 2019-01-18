import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { DashboardComponent } from './dashboard.component';
import { PatientDashboardComponent } from './patient-dashboard/patient-dashboard.component';
import { ClinicianDashboardComponent } from './clinician-dashboard';

const routes: Routes = [
    {
        path: 'dashboard', component: DashboardComponent,
        children: [
            { path: 'patient', component: PatientDashboardComponent },
            { path: 'clinician', component: ClinicianDashboardComponent}
        ]
    }
]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);

