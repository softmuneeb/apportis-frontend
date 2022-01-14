import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { middleReferralFormRoutes } from './middle-referral-form-routing.module';
import { AddMiddleReferralFormComponent } from './add-middle-referral-form/add-middle-referral-form.component';
import { MiddleReferralFormListComponent } from './middle-referral-form-list/middle-referral-form-list.component';
import { ViewMiddleReferralFormComponent } from './view-middle-referral-form/view-middle-referral-form.component';

@NgModule({
  declarations: [
    AddMiddleReferralFormComponent,
    MiddleReferralFormListComponent,
    ViewMiddleReferralFormComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(middleReferralFormRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
    NgxPaginationModule,

  ],
})
export class MiddleReferralFormModule { }



