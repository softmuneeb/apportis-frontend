import { Routes } from '@angular/router';
import { IntermediateReferralFormListComponent } from './intermediate-referral-form-list/intermediate-referral-form-list.component';
import { ViewIntermediateReferralFormComponent } from './view-intermediate-referral-form/view-intermediate-referral-form.component';

export const intermediateReferralFormRoutes: Routes = [
  { path: 'list', component: IntermediateReferralFormListComponent },
  { path: 'view/:referralId', component: ViewIntermediateReferralFormComponent },
  { path: 'view/:referralId/:iscommon', component: ViewIntermediateReferralFormComponent },

];

