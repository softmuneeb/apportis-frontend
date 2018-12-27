import { Component, OnInit, ChangeDetectionStrategy, AfterViewInit } from '@angular/core';
import { CalendarEvent } from 'angular-calendar';
import { Subject } from 'rxjs';
import { MatDialog } from '@angular/material';
import { ScheduleService } from '../schedule.service';
import { SchedulePopupComponent } from '../schedule-popup';

declare var jQuery;

@Component({
  selector: 'app-calendar-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.css', '../schedule.component.css']
})
export class ApportisCalendarViewComponent implements OnInit, AfterViewInit {

  public startDt;
  public endDt;
  public schedules = [];
  public name: string;
  public isHourly: boolean = false;
  public refresh: Subject<any> = new Subject();
  public viewDate: Date = new Date('2018-12-24');
  private color: any = 'blue'
  public events: CalendarEvent[];
  private schedule: any = {};

  constructor(public dialog: MatDialog
    , private scheduleService: ScheduleService) {
  }

  ngOnInit() {
    this.schedules.push({ 'startDt': '12/01/2018', 'endDt': '02/28/2019' });
    this.schedules.push({ 'startDt': '03/01/2019', 'endDt': '05/31/2019' });
    this.schedules.push({ 'startDt': '06/01/2019', 'endDt': '08/31/2020' });

    this.events = [];
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      jQuery('.cal-day-headers').find('span').remove();
      jQuery('.cal-header').css('background', 'none');
    });
  }

  public deleteSchedule(schedule) {

  }

  public saveSchedule() {
    this.schedule = {};
    this.schedule.startDt = this.startDt;
    this.schedule.endDt = this.endDt;
    this.schedule.name = this.name;
    let schedules = [];
    let schedule;
    for (let i = 0; i < this.events.length; i++) {
      schedule = {};
      schedule.dayofWeek = this.events[i].start.getDay();
      schedule.startTime = this.events[i].start.getHours() + ':' + this.events[i].start.getMinutes();
      schedule.endTime = this.events[i].end.getHours() + ':' + this.events[i].end.getMinutes();
      schedules.push(schedule);
    }
    this.schedule.scheduleHours = schedules;
    this.scheduleService.saveSchedule(this.schedule).subscribe(() => {
      this.events = [];
      this.startDt = null;
      this.endDt = null;
    });
  }

  onDayClick(e) {
    const dialogRef = this.dialog.open(SchedulePopupComponent, {
      height: '300px',
      width: '600px',
      disableClose: true,
      data: { 'date': e.date }
    });

    dialogRef.afterClosed().subscribe(data => {
      if (data) {
        for (let i = 0; i < data.weekdays.length; i++) {
          this.events.push({
            title: '',
            start: this.getDate(data.weekdays[i], data.fromTime),
            end: this.getDate(data.weekdays[i], data.toTime),
            color: this.color,
            actions: [
              {
                label: '<i class="fa fa-fw fa-pencil"></i>',
                onClick: ({ event }: { event: CalendarEvent }): void => {
                  this.dialog.open(SchedulePopupComponent, {
                    height: '300px',
                    width: '600px',
                    disableClose: true,
                    data: { 'date': e.date, 'event': event }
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
    })
  }

  private getDate(weekday, time: string): Date {
    let date = new Date(this.viewDate);
    date = new Date(date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate() + ' ' + time);
    date.setDate((date.getDate() - 1) + weekday);
    return date;
  }
}