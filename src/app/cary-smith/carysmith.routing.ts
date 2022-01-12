import { Routes } from '@angular/router';
import { CarySmithListComponent } from './cary-smith-list/cary-smith-list.component';
import { ViewCarySmithComponent } from './view-cary-smith/view-cary-smith.component';

export const carysmithRoutes: Routes = [
  { path: 'list', component: CarySmithListComponent },
  { path: 'view/:referralId', component: ViewCarySmithComponent },
  { path: 'view/:referralId/:iscommon', component: ViewCarySmithComponent },

];


                             