import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddIntermediateReferralFormComponent } from './add-intermediate-referral-form/add-intermediate-referral-form.component';
import { IntermediateReferralFormListComponent } from './intermediate-referral-form-list/intermediate-referral-form-list.component';
import { ViewIntermediateReferralFormComponent } from './view-intermediate-referral-form/view-intermediate-referral-form.component';
import { intermediateReferralFormRoutes } from './intermediate-referral-form-routing.module';

@NgModule({
  declarations: [AddIntermediateReferralFormComponent, IntermediateReferralFormListComponent, ViewIntermediateReferralFormComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(intermediateReferralFormRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
    NgxPaginationModule,
    
  ],
})
export class IntermediateReferralFormModule { }



