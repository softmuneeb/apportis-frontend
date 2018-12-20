import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard.component';
import { ClinicianDashboardComponent } from './clinician-dashboard';
import { PatientDashboardComponent } from './patient-dashboard';
import { routing } from './dashboard.routing';
import { VideoCallService } from '../common/video-call.service';
import { ApportisCommonModule } from '../common';

@NgModule({
    declarations: [
        DashboardComponent
        , ClinicianDashboardComponent
        , PatientDashboardComponent
    ],
    imports: [
        CommonModule,
        routing,
        ApportisCommonModule
    ],
    exports: [],
    providers: [
    ],
})
export class DashboardModule { }
