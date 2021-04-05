import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReferralListComponent } from './referral-list/referral-list.component';
import { referralsRoutes } from './referral-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { RouterModule } from '@angular/router';
import { AddReferralComponent } from './add-referral/add-referral.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';



@NgModule({
  declarations: [ReferralListComponent, AddReferralComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(referralsRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
  ]
})
export class ReferralsModule { }
