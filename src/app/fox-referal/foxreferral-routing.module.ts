import { Routes } from '@angular/router';
import { AddFoxReferalComponent } from './add-fox-referal/add-fox-referal.component';
import { FoxReferalListComponent } from './fox-referal-list/fox-referal-list.component';
import { ViewFoxreferralComponent } from './view-foxreferral/view-foxreferral.component';

export const foxReferralsRoutes: Routes = [
   { path: 'form', component: AddFoxReferalComponent },
  { path: 'list', component: FoxReferalListComponent },
  { path: 'foxview/:referralId', component: ViewFoxreferralComponent },
  { path: 'view/:referralId/:iscommon', component: ViewFoxreferralComponent },

];

