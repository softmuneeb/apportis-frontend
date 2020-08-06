import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientWaitingListComponent } from './patient-waiting-list/patient-waiting-list.component';
import { ApportisCommonModule } from '../common';
import { routing } from './waiting-room.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
@NgModule({
  imports: [
    CommonModule,
    ApportisCommonModule,
    routing,
    FormsModule,
    ReactiveFormsModule,   
    NgbModule 
  ],
  declarations: [
    PatientWaitingListComponent]
})
export class WaitingRoomModule { }
