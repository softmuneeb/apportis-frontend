import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResourceCategoryListComponent } from './resource-category-list.component';
import { routing } from './resource-category-list.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  imports: [
    CommonModule,
    ApportisCommonModule,
    FormsModule,
    ReactiveFormsModule,
    routing,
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
