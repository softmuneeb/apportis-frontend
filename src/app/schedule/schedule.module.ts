import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDatepickerModule } from '@angular/material/datepicker';

import { ApportisCalendarViewComponent } from './calendar-view';
import { ScheduleComponent } from './schedule.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { scheduleRouting } from './schedule.routing';
import { MatFormFieldModule, MatInputModule } from '@angular/material';
import { MatDialogModule } from '@angular/material/dialog';
import { SchedulePopupComponent } from './calendar-view/schedule-popup';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';


@NgModule({
    declarations: [
        ScheduleComponent,
        ApportisCalendarViewComponent,
        SchedulePopupComponent
    ],
    entryComponents: [SchedulePopupComponent],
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
        MatFormFieldModule,
        MatDialogModule,
        MatCheckboxModule,
        MatButtonModule,
        MatSelectModule,
        MatSlideToggleModule
    ],
    exports: [],
    providers: [],
})
export class ScheduleModule { }
