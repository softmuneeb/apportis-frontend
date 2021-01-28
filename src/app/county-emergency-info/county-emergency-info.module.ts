import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddCountyEmergencyInfoComponent } from './add-county-emergency-info/add-county-emergency-info.component';
import { CountyEmergencyInfoListComponent } from './county-emergency-info-list/county-emergency-info-list.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApportisCommonModule } from '../common';
import { countyEmergencyRoutes } from './county-emergency-info.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [
    CommonModule,
    NgbModule,
    ApportisCommonModule,
    RouterModule.forChild(countyEmergencyRoutes),
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule
  ],
  declarations: [AddCountyEmergencyInfoComponent, CountyEmergencyInfoListComponent],
  entryComponents: [ AddCountyEmergencyInfoComponent,]

})
export class CountyEmergencyInfoModule { }
