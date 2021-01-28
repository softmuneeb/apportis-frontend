import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResourceCategoryListComponent } from './resource-category-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { resourceCategoryRoutes } from './resource-category-list.routing';

@NgModule({
  imports: [
    CommonModule,
    ApportisCommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(resourceCategoryRoutes),
    NgbModule,
    NgxPaginationModule
  ],
  declarations: [
    ResourceCategoryListComponent
  ],
  bootstrap: [ResourceCategoryListComponent,],

  entryComponents: [ ]

})
export class ResourceCategoryListModule { }
