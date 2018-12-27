import { Component, OnInit } from '@angular/core';
import { SchedulePopupComponent } from '../schedule-popup';
import { MatDialog } from '@angular/material';
import { CalendarEvent } from 'angular-calendar';
import { Subject } from 'rxjs';

@Component({
    selector: 'app-special-day',
    templateUrl: './special.day.component.html',
    styleUrls: ['./special.day.component.css', '../schedule.component.css']
})
export class SpecialDayComponent implements OnInit {

    public viewDate = new Date();
    public isHourly: boolean = false;
    public specialDays = [];
    public isHoliday: boolean = false;
    public name: string;
    public specialDt;
    public events: CalendarEvent[];
    private color: any = 'blue'
    public refresh: Subject<any> = new Subject();

    constructor(public dialog: MatDialog) { }

    ngOnInit(): void {
        this.events = [];

        this.specialDays.push({ 'name': 'Christmas', 'specialDt': '12/25/2019' });
        this.specialDays.push({ 'name': 'Thanks Giving', 'specialDt': '05/31/2019' });
    }

    public onHourClick(e) {
        const dialogRef = this.dialog.open(SchedulePopupComponent, {
            height: '300px',
            width: '600px',
            disableClose: true,
            data: { 'date': e.date, hideWeekDays: true },
        });

        this.editEvent(dialogRef, e);
    }

    private editEvent(dialogRef, e) {
        dialogRef.afterClosed().subscribe(data => {
            if (data) {
                for (let i = 0; i < data.weekdays.length; i++) {
                    this.events.push({
                        title: '',
                        start: this.getDate(data.fromTime),
                        end: this.getDate(data.toTime),
                        color: this.color,
                        actions: [
                            {
                                label: '<i class="fa fa-fw fa-pencil"></i>',
                                onClick: ({ event }: { event: CalendarEvent }): void => {
                                    this.dialog.open(SchedulePopupComponent, {
                                        height: '300px',
                                        width: '600px',
                                        disableClose: true,
                                        data: { 'date': e.date, hideWeekDays: true, 'event': event }
                                    });

                                }
                            },
                            {
                                label: '<i class="fa fa-fw fa-times"></i>',
                                onClick: ({ event }: { event: CalendarEvent }): void => {
                                    this.events = this.events.filter(iEvent => iEvent !== event);
                                    console.log('Event deleted', event);
                                }
                            }
                        ]
                    });
                }
            }
            this.refresh.next();
        });
    }

    public hourlyChange(){
        setTimeout(() => {
            this.refresh.next();   
        });
    }
    private getDate(time: string): Date {
        let date = new Date(this.viewDate);
        date = new Date(date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate() + ' ' + time);
        return date;
    }
}


