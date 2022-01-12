import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarySmithListComponent } from './cary-smith-list/cary-smith-list.component';
import { RouterModule } from '@angular/router';
import { carysmithRoutes } from './carysmith.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddCarySmithComponent } from './add-cary-smith/add-cary-smith.component';
import { ViewCarySmithComponent } from './view-cary-smith/view-cary-smith.component';



@NgModule({
  declarations: [
    CarySmithListComponent,
    AddCarySmithComponent,
    ViewCarySmithComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(carysmithRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
    NgxPaginationModule,
  ]
})
export class CarysmithModule { }
