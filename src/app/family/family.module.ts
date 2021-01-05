import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FamilyComponent } from './family/family.component';
import { FamilyListComponent } from './family-list/family-list.component';
import { FamilyRouting } from './family-routing.module';
import { FormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApportisCommonModule } from '../common';
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  imports: [
    CommonModule,
    FamilyRouting,
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    NgxPaginationModule
  ],
  declarations: [FamilyComponent, FamilyListComponent]
})
export class FamilyModule { }
