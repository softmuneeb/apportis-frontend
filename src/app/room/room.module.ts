import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { roomRouting } from './room.routing';
import { EmergencyComponent } from './emergency';
import { WaitingComponent } from './waiting';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {MatTableModule} from '@angular/material/table';

@NgModule({
    declarations: [
        EmergencyComponent,
        WaitingComponent
    ],
    imports: [
        CommonModule,
        roomRouting,
        MatProgressSpinnerModule,
        MatTableModule
    ],
    exports: [],
    providers: [],
})
export class RoomModule { }
