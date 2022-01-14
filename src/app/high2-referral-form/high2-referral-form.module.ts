import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddHigh2ReferralFormComponent } from './add-high2-referral-form/add-high2-referral-form.component';
import { High2ReferralFormListComponent } from './high2-referral-form-list/high2-referral-form-list.component';
import { ViewHigh2ReferralFormComponent } from './view-high2-referral-form/view-high2-referral-form.component';
import { high2ReferralFormRoutes } from './high2-referral-form-routing.module';

@NgModule({
  declarations: [AddHigh2ReferralFormComponent, High2ReferralFormListComponent, ViewHigh2ReferralFormComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(high2ReferralFormRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
    NgxPaginationModule,
  ]
})
export class High2ReferralFormModule { }
