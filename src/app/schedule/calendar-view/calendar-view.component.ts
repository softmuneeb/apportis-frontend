import { Component, OnInit, ChangeDetectionStrategy, ViewChild, TemplateRef, AfterViewInit, Output, EventEmitter } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CalendarEvent, CalendarEventAction, CalendarEventTimesChangedEvent, CalendarView } from 'angular-calendar';
import { Colors } from 'src/utils/Colors';
import { Subject } from 'rxjs';
import { Title } from '@angular/platform-browser';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { UserInfo } from 'src/app/user/UserInfo';
import { AppointmentInfo } from 'src/app/schedule/AppointmentInfo';
import { UserService } from 'src/app/user/user.service';
import { MatDialog } from '@angular/material';
import { SchedulePopupComponent } from './schedule-popup';
import { setHours, setMinutes, setDate } from 'date-fns';

declare var jQuery;

@Component({
  selector: 'app-calendar-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.css']
})
export class ApportisCalendarViewComponent implements OnInit, AfterViewInit {

  public startDt;
  public endDt;
  public isHourly: boolean = false;
  public refresh: Subject<any> = new Subject();
  public viewDate: Date = new Date('2018-12-24');
  private color: any = 'blue'
  public events: CalendarEvent[];
  private schedule: any = {};

  @Output('hourlyChanged') hourlyChanged = new EventEmitter();

  constructor(private userService: UserService
    , public dialog: MatDialog) {
  }

  ngOnInit() {
    this.events = [];
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      jQuery('.cal-day-headers').find('span').remove();
      jQuery('.cal-header').css('background', 'none');
    });
  }

  public saveSchedule() {
    this.schedule = {};
    this.schedule.startDt = this.startDt;
    this.schedule.endDt = this.endDt;
    alert(this.endDt);
  }

  public makeHourly() {
    this.hourlyChanged.emit(this.isHourly);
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