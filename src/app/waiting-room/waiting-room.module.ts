import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientWaitingListComponent } from './patient-waiting-list/patient-waiting-list.component';
import { ApportisCommonModule } from '../common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { waitingRoomroutes } from './waiting-room.routing';
@NgModule({
  imports: [
    CommonModule,
    ApportisCommonModule,
    RouterModule.forChild(waitingRoomroutes),
    FormsModule,
    ReactiveFormsModule,   
    NgbModule,
    NgxPaginationModule
  ],
  declarations: [
    PatientWaitingListComponent]
})
export class WaitingRoomModule { }
