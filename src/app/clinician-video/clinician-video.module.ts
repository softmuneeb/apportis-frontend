import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatExpansionModule} from '@angular/material/expansion'; 
import {MatSidenavModule, MatFormFieldModule, MatDividerModule} from '@angular/material'
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatRadioModule} from '@angular/material/radio'; 
import { routing } from './clinician-video.routing';
import { ClinicianComponent } from './clinician/clinician.component';
import { PatientService } from '../patient/patient.service';
import { ApportisCommonModule } from '../common/apportis.common.module';
import { AvatarModule } from 'ngx-avatar';
import { NgxTimerModule } from 'ngx-timer';
import { PatientRegistrationComponent } from './patient-registration/patient-registration.component';

@NgModule({
  declarations: [ClinicianComponent, PatientRegistrationComponent],
  imports: [
    CommonModule,
    MatExpansionModule,
    MatSidenavModule,
    FormsModule,
    ReactiveFormsModule,
    MatRadioModule,
    routing,
    ApportisCommonModule,
    MatFormFieldModule,
    AvatarModule,
    MatDividerModule,
    NgxTimerModule
  ],
  exports: [ 
  ],
  providers: [
    PatientService
  ],
  entryComponents: [
    PatientRegistrationComponent
  ]
})
export class ClinicianVideoModule { }
