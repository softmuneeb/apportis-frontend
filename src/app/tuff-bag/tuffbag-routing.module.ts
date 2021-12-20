import { Routes } from '@angular/router';
import { TuffBagListComponent } from './tuff-bag-list/tuff-bag-list.component';
import { ViewTuffBagComponent } from './view-tuff-bag/view-tuff-bag.component';

export const tuffbagRoutes: Routes = [
  { path: 'list', component: TuffBagListComponent },
   { path: 'view/:referralId', component: ViewTuffBagComponent },
   { path: 'view/:referralId/:iscommon', component: ViewTuffBagComponent },

];

