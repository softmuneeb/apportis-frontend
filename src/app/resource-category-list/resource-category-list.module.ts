import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResourceCategoryListComponent } from './resource-category-list.component';
import { routing } from './resource-category-list.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';

@NgModule({
  imports: [
    CommonModule,
    ApportisCommonModule,
    FormsModule,
    ReactiveFormsModule,
    routing
  ],
  declarations: [
    ResourceCategoryListComponent
  ],
  bootstrap: [ResourceCategoryListComponent,],

  entryComponents: [ ]

})
export class ResourceCategoryListModule { }
