import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { ClinicianDashboardComponent } from './clinician-dashboard';
import { PatientDashboardComponent } from './patient-dashboard';
import { routing } from './dashboard.routing';
import { VideoCallService } from '../common/video-call.service';
import { ApportisCommonModule } from '../common';
import { OrganizationAdminDashboardComponent } from './organization-admin-dashboard/organization-admin-dashboard.component';
import { ClinicListComponent } from '../clinic-list/clinic-list.component';
import { NewClinicComponent } from '../new-clinic/new-clinic.component';
import { FormsModule } from '@angular/forms';

@NgModule({
    declarations: [
        DashboardComponent
        , ClinicianDashboardComponent
        , PatientDashboardComponent, OrganizationAdminDashboardComponent,
        ClinicListComponent,
        NewClinicComponent,
    ],
    imports: [
        CommonModule,
        routing,
        ApportisCommonModule,
        FormsModule
    ],
    exports: [],
    providers: [
    ],
})
export class DashboardModule { }
