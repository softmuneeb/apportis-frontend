import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CovidTrackingDetailsListComponent } from './covid-tracking-details-list/covid-tracking-details-list.component';
import { AddCovidTrackingDetailsComponent } from './add-covid-tracking-details/add-covid-tracking-details.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { covidTrackingRoutes } from './covid-tracking.routing';
import { ApportisCommonModule } from '../common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { CovidTrackingOrgInfoComponent } from './covid-tracking-org-info/covid-tracking-org-info.component';
import { AddCovidTrackingOrgInfoComponent } from './add-covid-tracking-org-info/add-covid-tracking-org-info.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [
    CommonModule,
      NgbModule,
      ApportisCommonModule,
      RouterModule.forChild(covidTrackingRoutes),
      FormsModule,
      ReactiveFormsModule,
      BsDatepickerModule.forRoot(),
      NgxPaginationModule
                                        
  ],
  declarations: [CovidTrackingDetailsListComponent, AddCovidTrackingDetailsComponent, CovidTrackingOrgInfoComponent, AddCovidTrackingOrgInfoComponent],
  entryComponents: [ AddCovidTrackingDetailsComponent,AddCovidTrackingOrgInfoComponent]

})
export class CovidTrackingModule { }
