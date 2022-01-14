import { Routes } from '@angular/router';
import { High2ReferralFormListComponent } from './high2-referral-form-list/high2-referral-form-list.component';
import { ViewHigh2ReferralFormComponent } from './view-high2-referral-form/view-high2-referral-form.component';

export const high2ReferralFormRoutes: Routes = [
  { path: 'list', component: High2ReferralFormListComponent },
  { path: 'view/:referralId', component:ViewHigh2ReferralFormComponent  },
  { path: 'view/:referralId/:iscommon', component:ViewHigh2ReferralFormComponent  },

];


                             