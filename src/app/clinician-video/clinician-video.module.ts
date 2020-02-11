import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TopMenuComponent } from '../home/top-menu';
import { ClinicianVideoComponent } from './clinician-video.component';
import {MatExpansionModule} from '@angular/material/expansion'; 

@NgModule({
  imports: [
    CommonModule,
    TopMenuComponent,
    MatExpansionModule
  ],
  exports: [ 
  ],
  declarations: [ClinicianVideoComponent]
})
export class ClinicianVideoModule { }
