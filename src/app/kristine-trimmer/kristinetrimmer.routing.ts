import { Routes } from '@angular/router';
import { KristineTrimmerListComponent } from './kristine-trimmer-list/kristine-trimmer-list.component';
import { ViewKristineTrimmerComponent } from './view-kristine-trimmer/view-kristine-trimmer.component';

export const kristintrimmerRoutes: Routes = [
  { path: 'list', component: KristineTrimmerListComponent },
  { path: 'view/:referralId', component:ViewKristineTrimmerComponent  },
  { path: 'view/:referralId/:iscommon', component:ViewKristineTrimmerComponent  },

];


                             