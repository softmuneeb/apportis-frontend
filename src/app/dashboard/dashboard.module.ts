import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { ClinicianDashboardComponent } from './clinician-dashboard';
import { PatientDashboardComponent } from './patient-dashboard/patient-dashboard.component';
import { dashboardRoutes } from './dashboard.routing';
import { ApportisCommonModule } from '../common';
import { OrganizationAdminDashboardComponent } from './organization-admin-dashboard/organization-admin-dashboard.component';
import { FormsModule } from '@angular/forms';
import { AnnouncementDisplayComponent } from './announcement-display/announcement-display.component';
import { ClinicAdminDashboardComponent } from './clinic-admin-dashboard/clinic-admin-dashboard.component';
import { ThemeModule } from '../theme/theme.module';
import { FamilyDashboardComponent } from './family-dashboard/family-dashboard.component';
import { StaffDashboardComponent } from './staff-dashboard/staff-dashboard.component';
import { RouterModule } from '@angular/router';
import { SocialworkerdashboardComponent } from './socialworkerdashboard/socialworkerdashboard.component';



@NgModule({
    declarations: [
        DashboardComponent,
        ClinicianDashboardComponent,
        PatientDashboardComponent, 
        OrganizationAdminDashboardComponent,
        AnnouncementDisplayComponent,
        ClinicAdminDashboardComponent,
        FamilyDashboardComponent,
        StaffDashboardComponent,
        SocialworkerdashboardComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild(dashboardRoutes),
        ApportisCommonModule,
        FormsModule,
        ThemeModule
    ],
    exports: [],
    providers: [
    ],
})
export class DashboardModule { }
