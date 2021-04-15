import { Routes } from '@angular/router';
import { AddReferralComponent } from './add-referral/add-referral.component';
import { ReferralListComponent } from './referral-list/referral-list.component';
import { ViewReferralComponent } from './view-referral/view-referral.component';

export const referralsRoutes: Routes = [
    { path: '', component: ReferralListComponent },
    { path: 'form', component: AddReferralComponent },

    { path: 'list', component: ReferralListComponent },
    { path: 'view/:referralId', component: ViewReferralComponent },


];


