import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddHigh1ReferralFormComponent } from './add-high1-referral-form/add-high1-referral-form.component';
import { High1ReferralFormListComponent } from './high1-list-referral-form/high1-referral-form-list.component';
import { ViewHigh1ReferralFormComponent } from './view-high1-referral-form/view-high1-referral-form.component';
import { high1ReferralFormRoutes } from './high1-referral-form-routing.module';


@NgModule({
  declarations: [AddHigh1ReferralFormComponent, High1ReferralFormListComponent, ViewHigh1ReferralFormComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(high1ReferralFormRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
    NgxPaginationModule,
  ]
})
export class High1ReferralFormModule { }










