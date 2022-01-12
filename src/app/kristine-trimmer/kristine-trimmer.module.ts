import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxPaginationModule } from 'ngx-pagination';
import { kristintrimmerRoutes } from './kristinetrimmer.routing';
import { KristineTrimmerListComponent } from './kristine-trimmer-list/kristine-trimmer-list.component';
import { AddKristineTrimmerComponent } from './add-kristine-trimmer/add-kristine-trimmer.component';
import { ViewKristineTrimmerComponent } from './view-kristine-trimmer/view-kristine-trimmer.component';

@NgModule({
  declarations: [KristineTrimmerListComponent, AddKristineTrimmerComponent, ViewKristineTrimmerComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(kristintrimmerRoutes),
    FormsModule,
    ApportisCommonModule,
    NgbModule,
    ApportisCommonModule,
    ReactiveFormsModule,
    NgxPaginationModule,
  ]
})
export class KristineTrimmerModule { }
