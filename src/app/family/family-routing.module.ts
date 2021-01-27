import { Routes, RouterModule } from '@angular/router';
import { FamilyListComponent } from './family-list/family-list.component';
import { FamilyComponent } from './family/family.component';

export const familyRoutes: Routes = [
  { path: 'list', component: FamilyListComponent},
  { path: 'family', component: FamilyComponent },
  { path: 'editFamily/:userid', component: FamilyComponent},
]

