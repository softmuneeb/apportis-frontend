import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResourceCategoryListComponent } from './resource-category-list.component';
import { routing } from './resource-category-list.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
  imports: [
    CommonModule,
    ApportisCommonModule,
    FormsModule,
    ReactiveFormsModule,
    routing,
    NgbModule,
  ],
  declarations: [
    ResourceCategoryListComponent
  ],
  bootstrap: [ResourceCategoryListComponent,],

  entryComponents: [ ]

})
export class ResourceCategoryListModule { }
