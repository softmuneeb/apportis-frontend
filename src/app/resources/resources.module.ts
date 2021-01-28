import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApportisCommonModule } from "../common";
import { AddResourcesComponent } from './add-resources/add-resources.component';
import { ResourcesListComponent } from './resources-list/resources-list.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import {NgxPaginationModule} from 'ngx-pagination';
import { ResourceSearchfilterPipe } from '../common/pipes/resource-searchfilter.pipe';
import { RouterModule } from '@angular/router';
import { resourceRoutes } from './resources.routing';

@NgModule({
  imports: [
    // AppModule,
    CommonModule,
    NgbModule,
    ApportisCommonModule,
    RouterModule.forChild(resourceRoutes),
    FormsModule,
    ReactiveFormsModule,
    Ng2SearchPipeModule,
    NgxPaginationModule,
    
  ],
  declarations: [
    AddResourcesComponent,
    ResourcesListComponent,

  ],
  bootstrap: [ResourcesListComponent,],
  providers:[ResourceSearchfilterPipe],
  entryComponents: [ AddResourcesComponent,]

})
export class ResourcesModule { };
