import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MoveResourceComponent } from './move-resource/move-resource.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApportisCommonModule } from '../common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { moveResourcesRoutes } from './move-resource-routing.module';
import { ResourceSearchfilterPipe } from '../common/pipes/resource-searchfilter.pipe';

@NgModule({
  imports: [
    CommonModule,
    NgbModule,
    ApportisCommonModule,
    RouterModule.forChild(moveResourcesRoutes),
    FormsModule,
    ReactiveFormsModule,
    Ng2SearchPipeModule,
    NgxPaginationModule,
  ],
  declarations: [MoveResourceComponent],
  providers: [ResourceSearchfilterPipe]
})
export class MoveResourceModule { }
