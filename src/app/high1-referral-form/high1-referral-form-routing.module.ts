import { Routes } from '@angular/router';
import { High1ReferralFormListComponent } from './high1-list-referral-form/high1-referral-form-list.component';
import { ViewHigh1ReferralFormComponent } from './view-high1-referral-form/view-high1-referral-form.component';


export const high1ReferralFormRoutes: Routes = [
  { path: 'list', component: High1ReferralFormListComponent },
  { path: 'view/:referralId', component: ViewHigh1ReferralFormComponent },
  { path: 'view/:referralId/:iscommon', component: ViewHigh1ReferralFormComponent },

];


                             