import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApportisCommonModule } from "../common";
import { AddResourcesComponent } from './add-resources/add-resources.component';
import { ResourcesListComponent } from './resources-list/resources-list.component';
import { routing } from '../resources/resources.routing';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import {NgxPaginationModule} from 'ngx-pagination';
import { AppModule } from '../app.module';
import { ResourceSearchfilterPipe } from '../common/pipes/resource-searchfilter.pipe';

@NgModule({
  imports: [
    // AppModule,
    CommonModule,
    NgbModule,
    ApportisCommonModule,
    routing,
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
