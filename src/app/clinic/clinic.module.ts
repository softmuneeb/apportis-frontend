import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClinicListComponent } from './cliniclist/cliniclist.component';
import { clinicRoutes } from './clinic.routing';
import { VideoCallService } from '../common/video-call.service';
import { ApportisCommonModule } from '../common';
import { EditClinicComponent } from './edit-clinic/edit-clinic.component';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';

@NgModule({
    declarations: [
        ClinicListComponent,
        EditClinicComponent,
    ],
    imports: [
        CommonModule,
        RouterModule.forChild(clinicRoutes),
        ApportisCommonModule,
        FormsModule,
        MatTableModule,
        NgxPaginationModule
    ],
    exports: [],
    providers: [
    ],
})

export class ClinicModule { }
