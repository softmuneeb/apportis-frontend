import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientCheckinComponent } from './patient-checkin/patient-checkin.component';
import { ApportisCommonModule } from '../common';
import { routing } from './checkin.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppointmentService } from '../appointment/appointment.service';
@NgModule({
  imports: [
    CommonModule,
    ApportisCommonModule,
    routing,
    FormsModule,
    ReactiveFormsModule,  
  ],
  declarations: [
    PatientCheckinComponent,
  ],
  providers: [
    
    AppointmentService
  ],
})
export class CheckinModule { }
