import { Routes } from '@angular/router';
import { KaylahMundellListComponent } from './kaylah-mundell-list/kaylah-mundell-list.component';
import { ViewKaylahMundellComponent } from './view-kaylah-mundell/view-kaylah-mundell.component';

export const kaylahmundellRoutes: Routes = [
  { path: 'list', component: KaylahMundellListComponent },
  { path: 'view/:referralId', component: ViewKaylahMundellComponent },
  { path: 'view/:referralId/:iscommon', component: ViewKaylahMundellComponent },

];

