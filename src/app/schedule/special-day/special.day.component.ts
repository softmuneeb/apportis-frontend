import { Component, OnInit, ViewChild } from '@angular/core';
import { SchedulePopupComponent } from '../schedule-popup';
import { MatDialog } from '@angular/material';
import { CalendarEvent } from 'angular-calendar';
import { Subject } from 'rxjs';
import { ScheduleService } from '../ScheduleService';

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
    public specialDay: any;
    private specialDayId;

    @ViewChild('ctlMsgBox') ctlMsgBox;

    constructor(public dialog: MatDialog, private scheduleService: ScheduleService) { }

    ngOnInit(): void {
        this.events = [];

        this.loadSpecialDays();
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

    private loadSpecialDays() {
        this.scheduleService.getSpecialDays().subscribe((data: any) => {
            this.specialDays = data;
        });
    }

    private clearSpecialDay() {
        this.name = null;
        this.specialDt = null;
        this.isHoliday = false;
        this.events = [];
        this.specialDayId = null;
    }

    public saveSpecialDay() {
        this.specialDay = {};
        this.specialDay.specialDt = this.specialDt;
        this.specialDay.name = this.name;
        this.specialDay.isHoliday = this.isHoliday;
        this.specialDay.specialDayId = this.specialDayId;
        let schedules = [];
        let schedule;
        for (let i = 0; i < this.events.length; i++) {
            schedule = {};
            schedule.dayofWeek = this.events[i].start.getDay();
            schedule.startTime = this.events[i].start.getHours() + ':' + this.events[i].start.getMinutes();
            schedule.endTime = this.events[i].end.getHours() + ':' + this.events[i].end.getMinutes();
            schedules.push(schedule);
        }
        this.specialDay.events = schedules;
        this.scheduleService.saveSpecialDay(this.specialDay).subscribe(() => {
            this.clearSpecialDay();
            this.loadSpecialDays();
        });
    }

    public deleteSpecialDay(specialDay, e) {
        e.stopPropagation();

        this.ctlMsgBox.confirm('Are you sure you want to delete this special day( ' + specialDay.name + ' )?', 'Delete Schedule',
            () => {
                this.scheduleService.deleteSpecialDay(specialDay.specialDayId).subscribe(() => {
                    this.loadSpecialDays();
                    this.clearSpecialDay();
                });
            });
    }

    public editSpecialDay(specialday) {
        this.specialDayId = specialday.specialDayId;
        this.scheduleService.getSpecialDay(specialday.specialDayId).subscribe((info: any) => {
            this.name = info.name;
            this.specialDt = new Date(info.specialDt);
            this.isHoliday = info.isHoliday;
            this.events = [];
            for (let i = 0; i < info.events.length; i++) {
                this.addEvent(info.events[i], this.viewDate);
            }
            this.refresh.next();
        });
    }

    private addEvent(data, date) {
        this.events.push({
            title: '',
            start: this.getDate(data.startTime),
            end: this.getDate(data.endTime),
            color: this.color,
            actions: [
                {
                    label: '<i class="fa fa-fw fa-pencil"></i>',
                    onClick: ({ event }: { event: CalendarEvent }): void => {
                        this.dialog.open(SchedulePopupComponent, {
                            height: '300px',
                            width: '600px',
                            disableClose: true,
                            data: { 'date': date, hideWeekDays: true, 'event': event }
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

    private editEvent(dialogRef, e) {
        dialogRef.afterClosed().subscribe(data => {
            if (data) {
                for (let i = 0; i < data.weekdays.length; i++) {
                    this.addEvent(data, e.date);
                }
            }
            this.refresh.next();
        });
    }

    public hourlyChange() {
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


