import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddTuffBagComponent } from './add-tuff-bag/add-tuff-bag.component';
import { TuffBagListComponent } from './tuff-bag-list/tuff-bag-list.component';
import { ViewTuffBagComponent } from './view-tuff-bag/view-tuff-bag.component';
import { RouterModule } from '@angular/router';
import { tuffbagRoutes } from './tuffbag-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';



@NgModule({
  declarations: [    AddTuffBagComponent,
    TuffBagListComponent,
    ViewTuffBagComponent,],
  imports: [
    CommonModule,
    RouterModule.forChild(tuffbagRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
    NgxPaginationModule,  ]
})
export class TuffbagModule { }
