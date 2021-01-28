import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { ClinicHoursComponent } from './clinic-hours/clinic-hours.component';
import { ClinicAvailabilityComponent } from './clinic-availability/clinic-availability.component';
import { ClinicSchedulePopupComponent } from './clinic-schedule-popup/clinic-schedule-popup.component';
import { ClinicSpecialDayComponent } from './clinic-special-day/clinic-special-day.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApportisCommonModule } from '../common';
import { FormsModule,ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { clinichoursRoutes } from './clinic-hours-routing.module';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(clinichoursRoutes),
    FormsModule,
    ReactiveFormsModule,
    ApportisCommonModule,
    NgbModule,
    MatTableModule,
    MatTabsModule,
    BsDatepickerModule.forRoot(),
    CalendarModule.forRoot({
        provide: DateAdapter,
        useFactory: adapterFactory
    }),
  ],
  entryComponents: [ClinicSchedulePopupComponent],

  declarations: [ClinicHoursComponent, ClinicAvailabilityComponent, ClinicSchedulePopupComponent, ClinicSpecialDayComponent]
})
export class ClinicHoursModule { }
