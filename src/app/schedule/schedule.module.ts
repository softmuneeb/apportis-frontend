import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { CalendarModule, DateAdapter } from 'angular-calendar';

import { CalendarHeaderComponent, ApportisCalendarViewComponent } from './calendar-view';
import { ScheduleComponent } from './schedule.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { scheduleRouting } from './schedule.routing';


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
        scheduleRouting
    ],
    exports: [],
    providers: [],
})
export class ScheduleModule { }
