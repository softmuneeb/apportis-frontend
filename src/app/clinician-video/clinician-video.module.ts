import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatExpansionModule} from '@angular/material/expansion'; 
import {MatSidenavModule} from '@angular/material'
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatRadioModule} from '@angular/material/radio'; 
import { routing } from './clinician-video.routing';
import { ClinicianComponent } from './clinician/clinician.component';
import { PatientService } from '../patient/patient.service';
import { ApportisCommonModule } from '../common/apportis.common.module';

@NgModule({
  declarations: [ClinicianComponent],
  imports: [
    CommonModule,
    MatExpansionModule,
    MatSidenavModule,
    FormsModule,
    ReactiveFormsModule,
    MatRadioModule,
    routing,
    ApportisCommonModule
  ],
  exports: [ 
  ],
  providers: [
    PatientService
  ]
})
export class ClinicianVideoModule { }
