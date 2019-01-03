import { NgModule } from "@angular/core";
import { CommonModule } from '@angular/common';
import { routing } from './appointment.routing';
import { ApportisCommonModule } from '../common';
import { FormsModule } from '@angular/forms';
import { AppointmentListComponent } from './appointment-list/appointment-list.component';
import { MatTableModule } from '@angular/material/table';
import { EditAppointmentComponent } from './edit-appointment/edit-appointment.component';


@NgModule({
    declarations: [
        AppointmentListComponent,
        EditAppointmentComponent
    ],
    imports: [
        CommonModule,
        routing,
        ApportisCommonModule,
        FormsModule,
        MatTableModule
    ],
    exports: [],
    providers: []    
})

export class AppointmentModule {}