import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FamilyComponent } from './family/family.component';
import { FamilyListComponent } from './family-list/family-list.component';
import { FormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApportisCommonModule } from '../common';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { familyRoutes } from './family-routing.module';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(familyRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    NgxPaginationModule
  ],
  declarations: [FamilyComponent, FamilyListComponent]
})
export class FamilyModule { }
