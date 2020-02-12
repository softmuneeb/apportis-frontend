import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClinicianVideoComponent } from './clinician-video.component';
import {MatExpansionModule} from '@angular/material/expansion'; 
import {MatSidenavModule} from '@angular/material'
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatRadioModule} from '@angular/material/radio'; 

@NgModule({
  imports: [
    CommonModule,
    MatExpansionModule,
    MatSidenavModule,
    FormsModule,
    ReactiveFormsModule,
    MatRadioModule
  ],
  exports: [ 
  ],
  declarations: [ClinicianVideoComponent]
})
export class ClinicianVideoModule { }
