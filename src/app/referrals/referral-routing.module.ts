import { Routes } from '@angular/router';
import { AddMiddleReferralFormComponent } from './add-middle-referral-form/add-middle-referral-form.component';
import { CommonViewComponent } from './common-view/common-view.component';
import { MiddleReferralFormListComponent } from './middle-referral-form-list/middle-referral-form-list.component';
import { ViewMiddleReferralFormComponent } from './view-middle-referral-form/view-middle-referral-form.component';

export const referralsRoutes: Routes = [
    { path: '', component: MiddleReferralFormListComponent },
    { path: 'form', component: AddMiddleReferralFormComponent },
    { path: 'list', component: MiddleReferralFormListComponent },
    { path: 'view/:referralId', component: ViewMiddleReferralFormComponent },
    { path: 'view-all', component: CommonViewComponent },
    { path: 'view/:referralId/:iscommon', component: ViewMiddleReferralFormComponent },


    

];


