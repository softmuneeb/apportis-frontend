import { Routes } from '@angular/router';
import { AddPrimaryElementaryReferralFormComponent } from './add-primary-elementary-referral-form/add-primary-elementary-referral-form.component';
import { PrimaryElementaryReferralFormListComponent } from './primary-elementary-referral-form-list/primary-elementary-referral-form-list.component';
import { ViewPrimaryElementaryReferralFormComponent } from './view-primary-elementary-referral-form/view-primary-elementary-referral-form.component';

export const primaryElementaryRoutes: Routes = [
   { path: 'form', component: AddPrimaryElementaryReferralFormComponent },
  { path: 'list', component: PrimaryElementaryReferralFormListComponent },
  { path: 'view/:referralId', component: ViewPrimaryElementaryReferralFormComponent },
  { path: 'view/:referralId/:iscommon', component: ViewPrimaryElementaryReferralFormComponent },

];

