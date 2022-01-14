import { Routes } from '@angular/router';
import { MiddleReferralFormListComponent } from './middle-referral-form-list/middle-referral-form-list.component';
import { ViewMiddleReferralFormComponent } from './view-middle-referral-form/view-middle-referral-form.component';

export const middleReferralFormRoutes: Routes = [
  { path: 'list', component: MiddleReferralFormListComponent },
  { path: 'view/:referralId', component: ViewMiddleReferralFormComponent },
  { path: 'view/:referralId/:iscommon', component: ViewMiddleReferralFormComponent },

];


