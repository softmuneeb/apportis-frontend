import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import {MatTabsModule} from '@angular/material/tabs';
import {MatDatepickerModule} from '@angular/material/datepicker';

import { CalendarHeaderComponent, ApportisCalendarViewComponent } from './calendar-view';
import { ScheduleComponent } from './schedule.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { scheduleRouting } from './schedule.routing';
import { MatFormFieldModule, MatInputModule } from '@angular/material';


@NgModule({
    declarations: [
        CalendarHeaderComponent,
        ScheduleComponent,
        ApportisCalendarViewComponent
    ],
    imports: [
        CommonModule,
        CalendarModule.forRoot({
            provide: DateAdapter,
            useFactory: adapterFactory
        }),
        FormsModule,
        ReactiveFormsModule,
        scheduleRouting,
        MatTabsModule,
        MatDatepickerModule,
        MatInputModule,
        MatFormFieldModule
    ],
    exports: [],
    providers: [],
})
export class ScheduleModule { }
