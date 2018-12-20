import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalendarDayViewComponent } from 'angular-calendar';
import { CalendarHeaderComponent } from './calendar-view';
import { ScheduleComponent } from './schedule.component';

@NgModule({
    declarations: [
        CalendarDayViewComponent,
        CalendarHeaderComponent,
        ScheduleComponent
    ],
    imports: [
        CommonModule
    ],
    exports: [],
    providers: [],
})
export class ScheduleModule { }
