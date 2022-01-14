import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddPrimaryElementaryReferralFormComponent } from './add-primary-elementary-referral-form/add-primary-elementary-referral-form.component';
import { PrimaryElementaryReferralFormListComponent } from './primary-elementary-referral-form-list/primary-elementary-referral-form-list.component';
import { ViewPrimaryElementaryReferralFormComponent } from './view-primary-elementary-referral-form/view-primary-elementary-referral-form.component';
import { primaryElementaryRoutes } from './primary-elementary-referral-form-routing.module';
@NgModule({
  declarations: [
    AddPrimaryElementaryReferralFormComponent, 
    PrimaryElementaryReferralFormListComponent,
    ViewPrimaryElementaryReferralFormComponent,],
  imports: [
    CommonModule,
    RouterModule.forChild(primaryElementaryRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
    NgxPaginationModule,
  ],
})
export class PrimaryElementaryReferralFormModule { }



