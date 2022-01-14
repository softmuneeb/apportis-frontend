import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { referralsRoutes } from './referral-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { AssignReferralComponent } from './assign-referral/assign-referral.component';
import { CommonViewComponent } from './common-view/common-view.component';
import { AddMiddleReferralFormComponent } from './add-middle-referral-form/add-middle-referral-form.component';
import { MiddleReferralFormListComponent } from './middle-referral-form-list/middle-referral-form-list.component';
import { ViewMiddleReferralFormComponent } from './view-middle-referral-form/view-middle-referral-form.component';



@NgModule({
  declarations: [MiddleReferralFormListComponent, AddMiddleReferralFormComponent, ViewMiddleReferralFormComponent, CommonViewComponent],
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

})
export class ReferralsModule { }
