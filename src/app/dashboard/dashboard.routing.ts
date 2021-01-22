import { Routes, RouterModule, } from '@angular/router';
import { ModuleWithProviders } from '@angular/core';
import { DashboardComponent } from './dashboard.component';
import { PatientDashboardComponent } from './patient-dashboard/patient-dashboard.component';
import { ClinicianDashboardComponent } from './clinician-dashboard';
import { ClinicAdminDashboardComponent } from './clinic-admin-dashboard/clinic-admin-dashboard.component';
import { OrganizationAdminDashboardComponent } from './organization-admin-dashboard/organization-admin-dashboard.component';
import { FamilyDashboardComponent } from './family-dashboard/family-dashboard.component';
import { StaffDashboardComponent } from './staff-dashboard/staff-dashboard.component';

const routes: Routes = [
    {
        path: 'dashboard', component: DashboardComponent, 
        children: [
            { path: 'patient', component: PatientDashboardComponent },
            { path: 'clinician', component: ClinicianDashboardComponent},
            { path: 'clinicadmin', component: ClinicAdminDashboardComponent},
            { path: 'orgadmin', component: OrganizationAdminDashboardComponent},
            { path: 'family', component: FamilyDashboardComponent },
            { path: 'staff', component: StaffDashboardComponent },

        ]
    }
]

export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);

