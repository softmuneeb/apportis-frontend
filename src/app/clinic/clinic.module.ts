import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClinicListComponent } from './cliniclist/cliniclist.component';
import { routing } from './clinic.routing';
import { VideoCallService } from '../common/video-call.service';
import { ApportisCommonModule } from '../common';
import { EditClinicComponent } from './edit-clinic/edit-clinic.component';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';

@NgModule({
    declarations: [
        ClinicListComponent,
        EditClinicComponent,
    ],
    imports: [
        CommonModule,
        routing,
        ApportisCommonModule,
        FormsModule,
        MatTableModule
    ],
    exports: [],
    providers: [
    ],
})

export class ClinicModule { }
