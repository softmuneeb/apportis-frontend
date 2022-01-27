import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApportisCommonModule } from '../common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { tuffBagRoutes } from './tuff-bag.routing';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { TuffBagListComponent } from './tuff-bag-list/tuff-bag-list.component';
import { AddTuffBagComponent } from './add-tuff-bag/add-tuff-bag.component';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { ViewTuffBagComponent } from './view-tuff-bag/view-tuff-bag.component';



@NgModule({
  declarations: [TuffBagListComponent, AddTuffBagComponent, ViewTuffBagComponent],
  imports: [
    CommonModule,
    ApportisCommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(tuffBagRoutes),
    NgbModule,
    NgxPaginationModule,
    BsDatepickerModule.forRoot(),

    
  ]
})
export class TuffBagModule { }
