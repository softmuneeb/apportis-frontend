import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClinicComponent } from './clinic.component';
import { routing } from './clinic.routing';
import { VideoCallService } from '../common/video-call.service';
import { ApportisCommonModule } from '../common';
import { NewClinicComponent } from './new-clinic/new-clinic.component';
import { FormsModule } from '@angular/forms';

@NgModule({
    declarations: [
        ClinicComponent,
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

export class ClinicModule { }
