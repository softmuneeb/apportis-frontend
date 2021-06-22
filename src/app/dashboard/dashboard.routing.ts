import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { PatientDashboardComponent } from './patient-dashboard/patient-dashboard.component';
import { ClinicianDashboardComponent } from './clinician-dashboard';
import { ClinicAdminDashboardComponent } from './clinic-admin-dashboard/clinic-admin-dashboard.component';
import { OrganizationAdminDashboardComponent } from './organization-admin-dashboard/organization-admin-dashboard.component';
import { FamilyDashboardComponent } from './family-dashboard/family-dashboard.component';
import { StaffDashboardComponent } from './staff-dashboard/staff-dashboard.component';
import { SocialworkerdashboardComponent } from './socialworkerdashboard/socialworkerdashboard.component';

export const dashboardRoutes: Routes = [
    {
        path: 'dashboard', component: DashboardComponent,
        children: [
            { path: 'patient', component: PatientDashboardComponent },
            { path: 'clinician', component: ClinicianDashboardComponent },
            { path: 'clinicadmin', component: ClinicAdminDashboardComponent },
            { path: 'orgadmin', component: OrganizationAdminDashboardComponent },
            { path: 'family', component: FamilyDashboardComponent },
            { path: 'staff', component: StaffDashboardComponent },
            { path: 'socialworker', component: SocialworkerdashboardComponent },

        ]
    }
];


