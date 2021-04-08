import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReferralListComponent } from './referral-list/referral-list.component';
import { referralsRoutes } from './referral-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { RouterModule } from '@angular/router';
import { AddReferralComponent } from './add-referral/add-referral.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { ViewReferralComponent } from './view-referral/view-referral.component';
import { AssignReferralComponent } from './assign-referral/assign-referral.component';



@NgModule({
  declarations: [ReferralListComponent, AddReferralComponent, AssignReferralComponent, ViewReferralComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(referralsRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
    NgxPaginationModule,
  ],
  entryComponents: [AddReferralComponent],

})
export class ReferralsModule { }
