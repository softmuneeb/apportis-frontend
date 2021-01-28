import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { ScheduleComponent } from './schedule.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import {  MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { ScheduleService } from "./ScheduleService";
import { SpecialDayComponent } from './special-day';
import { ApportisCalendarViewComponent } from './scheduler';
import { SchedulePopupComponent } from './schedule-popup';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { RouterModule } from '@angular/router';
import { scheduleRoutes } from './schedule.routing';


@NgModule({
    declarations: [
        ScheduleComponent,
        ApportisCalendarViewComponent,
        SchedulePopupComponent,
        SpecialDayComponent
    ],
    entryComponents: [SchedulePopupComponent],
    imports: [
        CommonModule,
        ApportisCommonModule,
        CalendarModule.forRoot({
            provide: DateAdapter,
            useFactory: adapterFactory
        }),
        FormsModule,
        ReactiveFormsModule,
        RouterModule.forChild(scheduleRoutes),
        MatTabsModule,
        MatDatepickerModule,
        MatInputModule,
        MatFormFieldModule,
        MatDialogModule,
        MatCheckboxModule,
        MatButtonModule,
        MatSelectModule,
        MatSlideToggleModule,
        NgbModule,
        BsDatepickerModule.forRoot(),
    ],
    exports: [],
    providers: [ScheduleService],
})
export class ScheduleModule { }
