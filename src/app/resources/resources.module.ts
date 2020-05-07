import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApportisCommonModule } from "../common";
import { AddResourcesComponent } from './add-resources/add-resources.component';
import { ResourcesListComponent } from './resources-list/resources-list.component';
import { routing } from '../resources/resources.routing';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({

  imports: [
    CommonModule,
    NgbModule,
    ApportisCommonModule,
    routing,
    FormsModule,
    ReactiveFormsModule,
    
  ],
  declarations: [
    AddResourcesComponent,
    ResourcesListComponent,
  ],
  bootstrap: [ResourcesListComponent,],

  entryComponents: [ AddResourcesComponent,]

})
export class ResourcesModule { };
