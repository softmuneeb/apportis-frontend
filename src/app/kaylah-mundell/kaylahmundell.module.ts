import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { kaylahmundellRoutes } from './kaylahmundell-routing.module';
import { KaylahMundellListComponent } from './kaylah-mundell-list/kaylah-mundell-list.component';
import { AddKaylahMundellComponent } from './add-kaylah-mundell/add-kaylah-mundell.component';
import { ViewKaylahMundellComponent } from './view-kaylah-mundell/view-kaylah-mundell.component';

@NgModule({
  declarations: [KaylahMundellListComponent, AddKaylahMundellComponent, ViewKaylahMundellComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(kaylahmundellRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
    NgxPaginationModule,
    
  ],
})
export class KaylahmundellModule { }



