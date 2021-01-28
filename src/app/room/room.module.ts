import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmergencyComponent } from './emergency';
import { WaitingComponent } from './waiting';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {MatTableModule} from '@angular/material/table';
import { ApportisCommonModule } from '../common';
import { RouterModule } from '@angular/router';
import { roomRoutes } from './room.routing';

@NgModule({
    declarations: [
        EmergencyComponent,
        WaitingComponent
    ],
    imports: [
        CommonModule,
        RouterModule.forChild(roomRoutes),
        MatProgressSpinnerModule,
        MatTableModule,
        ApportisCommonModule
    ],
    exports: [],
    providers: [],
})
export class RoomModule { }
