import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddFoxReferalComponent } from './add-fox-referal/add-fox-referal.component';
import { foxReferralsRoutes } from './foxreferral-routing.module';
import { FoxReferalListComponent } from './fox-referal-list/fox-referal-list.component';
import { ViewFoxreferralComponent } from './view-foxreferral/view-foxreferral.component';
@NgModule({
  declarations: [AddFoxReferalComponent, FoxReferalListComponent, ViewFoxreferralComponent,],
  imports: [
    CommonModule,
    RouterModule.forChild(foxReferralsRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
    NgxPaginationModule,
  ],
})
export class FoxreferalModule { }



