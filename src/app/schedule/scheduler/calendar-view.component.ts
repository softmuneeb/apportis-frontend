import { Component, OnInit, ChangeDetectionStrategy, AfterViewInit, ViewChild } from '@angular/core';
import { CalendarEvent } from 'angular-calendar';
import { Subject } from 'rxjs';
import { MatDialog } from '@angular/material';
import { ScheduleService } from "../ScheduleService";
import { SchedulePopupComponent } from '../schedule-popup';
import { areRangesOverlapping } from 'date-fns';
import { NotifierService } from "angular-notifier";
import { NgbDate, NgbCalendar, NgbModal } from '@ng-bootstrap/ng-bootstrap';


declare var jQuery;

@Component({
  selector: 'app-calendar-view',
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.css', '../schedule.component.css']
})
export class ApportisCalendarViewComponent implements OnInit, AfterViewInit {

  // public startDt;
  // public endDt;
  public startDt: NgbDate | null;
  public endDt: NgbDate | null;
  sdate: Date;
  edate: Date;
  public schedules: any = [];
  public name: string;
  public isHourly: boolean = false;
  public refresh: Subject<any> = new Subject();
  public viewDate: Date = new Date('2019/02/04'); //it should be monday
  private color: any = 'blue'
  public events: CalendarEvent[];
  private schedule: any = {};
  private scheduleId;
  private eventId: number = 0;
  private dialogRef;

  public validDate: boolean = true;
  public validName: boolean = true;
  public scheduleDates: any = [];

  public oldName;
  public oldScheduleId: number = 0;;

  public scheduleInfo: any = [];

  @ViewChild('ctlMsgBox') ctlMsgBox;

  constructor(public dialog: MatDialog
    , private scheduleService: ScheduleService,
    private notifier: NotifierService,
    private calendar: NgbCalendar,
    private modalService: NgbModal,
  ) { }

  ngOnInit() {
    this.startDt = this.calendar.getToday() ; // intilisation
    this.endDt = this.calendar.getNext(this.startDt, 'd', 1);
    this.loadSchedules();
    this.events = [];
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      jQuery('.cal-day-headers').find('span').remove();
      jQuery('.cal-header').css('background', 'none');
    });
  }

  private loadSchedules() {
    this.scheduleService.getSchedules().subscribe((scheduleData: any[]) => {
      this.schedules = scheduleData;

    });
  }

  public deleteSchedule(schedule, e) {
    e.stopPropagation();

    this.ctlMsgBox.confirm('Are you sure you want to delete this schedule( ' + schedule.name + ' )?', 'Delete Schedule',
      () => {
        this.scheduleService.deleteSchedule(schedule.scheduleId).subscribe(() => {
          this.loadSchedules();
          this.clearSchedule();
        });
      });
  }

  public clearSchedule() {
    this.events = [];
    this.startDt = null;
    this.endDt = null;
    this.name = null;
    this.scheduleId = null;
    this.eventId = 0;
    this.scheduleInfo = [];
  }

  public saveSchedule() {

    let startdate: Date;
    let endDate: Date;
    startdate = new Date(this.startDt.year, this.startDt.month - 1, this.startDt.day);
    endDate = new Date(this.endDt.year, this.endDt.month - 1, this.endDt.day);

    this.schedule = {};
    // this.schedule.startDt = this.startDt.toLocaleDateString();;
    // this.schedule.endDt = this.endDt.toLocaleDateString();;

    this.schedule.startDt = startdate;
    this.schedule.endDt = endDate;

    this.isInValid(startdate, endDate);

    if (this.validDate && this.validName) {
      this.schedule.name = this.name;
      this.schedule.scheduleId = this.scheduleId;
      let schedules = [];
      let schedule;
      for (let i = 0; i < this.events.length; i++) {
        schedule = {};
        schedule.scheduleId = this.scheduleId;
        schedule.dayofWeek = this.events[i].start.getDay();
        schedule.startTime = this.events[i].start.getHours() + ':' + this.events[i].start.getMinutes();
        schedule.endTime = this.events[i].end.getHours() + ':' + this.events[i].end.getMinutes();
        schedules.push(schedule);
      }
      this.schedule.scheduleHours = schedules;
      this.scheduleService.saveSchedule(this.schedule).subscribe(() => {
        this.clearSchedule();
        this.loadSchedules();
      });
    }
  }
  public isInValid(startdate, endDate) {
    this.notifier.getConfig().behaviour.autoHide = false;
    this.validDate = true;
    this.validName = true;
    this.scheduleDates = [];
    for (let i = 0; i < this.schedules.length; i++) {
      this.scheduleDates.push(this.schedules[i].startDt.split(" - "));

      if (this.oldScheduleId != this.schedules[i].scheduleId) {
        this.overlappedDates(this.scheduleDates[i], startdate, endDate);
        this.isInvalidName(this.schedules[i].name);
      }
    }
    if (!this.validName) {
      this.notifier.notify('error', 'Please provide a unique name!');
    }
    else if (this.startDt > this.endDt) {
      this.validDate = false;
      this.notifier.notify('error', 'End Date should be greater than Start Date!');
    }
    else if (!this.validDate) {
      this.notifier.notify('error', 'Date Overlapped. Please select another date range!');
    }
  }
  overlappedDates(scheduleDates: any[], start: Date, end: Date) {
    let schStart = new Date(scheduleDates[0]);
    let schEnd = new Date(scheduleDates[1]);
    if ((start.getTime() >= schStart.getTime() && start.getTime() <= schEnd.getTime()) || (end.getTime() >= schStart.getTime() && end.getTime() <= schEnd.getTime()))
      this.validDate = false;
    if ((start.getTime() <= schStart.getTime()) && (end.getTime() >= schStart.getTime()))
      this.validDate = false;

  } 
  isInvalidName(schName: string) {
    if (this.name == schName)
      this.validName = false;
  }

  public editSchedule(schedule) {
    this.scheduleId = schedule.scheduleId;
    this.scheduleService.getSchedule(schedule.scheduleId).subscribe((info: any) => {
      this.scheduleInfo = info;
      this.sdate = new Date(info.startDt);
      this.startDt = new NgbDate(this.sdate.getFullYear(), this.sdate.getMonth() + 1, this.sdate.getDate());
      this.edate = new Date(info.endDt);
      this.endDt = new NgbDate(this.edate.getFullYear(), this.edate.getMonth() + 1, this.edate.getDate());
      // this.startDt = new Date(info.startDt);
      // this.endDt = new Date(info.endDt);
      this.name = info.name;

      this.oldName = info.name;
      this.oldScheduleId = schedule.scheduleId;
      this.events = [];
      for (let i = 0; i < info.scheduleHours.length; i++) {
        this.addEvent(info.scheduleHours[i].dayofWeek, info.scheduleHours[i].startTime,
          info.scheduleHours[i].endTime, this.getDate(info.scheduleHours[i].dayofWeek, '00:00'), null);
      }
      this.refresh.next();
    });
  }

  onDayClick(e) {
    if (this.scheduleInfo) {
      // this.dialogRef = this.dialog.open(SchedulePopupComponent, {
      //   height: '300px',
      //   width: '600px',
      //   disableClose: true,
      //   data: {
      //     'date': e.date,
      //     'scheduleHours': this.scheduleInfo.scheduleHours,
      //     'isHourly': this.isHourly
      //   }
      // });


      this.dialogRef = this.modalService.open(SchedulePopupComponent, {size: 'lg',windowClass : 'modalstyle'});
      this.dialogRef.componentInstance.data={date: e.date,scheduleHours: this.scheduleInfo.scheduleHours,isHourly: this.isHourly};
      


    }
    this.editEvent(e.date);
  }

  private editEvent(date) {

    this.dialogRef.result.then((data) => {
      if (data) {
        for (let i = 0; i < data.weekdays.length; i++) {
          this.addEvent(data.weekdays[i], data.startTime, data.endTime, date, data.id);
        }
      }
      this.refresh.next();
    });

    // this.dialogRef.afterClosed().subscribe(data => {
    //   if (data) {
    //     for (let i = 0; i < data.weekdays.length; i++) {
    //       this.addEvent(data.weekdays[i], data.startTime, data.endTime, date, data.id);
    //     }
    //   }
    //   this.refresh.next();
    // })
  }

  private isTimeExists(start: Date, end: Date) {
    let isOverlapped: boolean = false;
    for (let i = 0; i < this.events.length; i++) {
      isOverlapped = areRangesOverlapping(this.events[i].start, this.events[i].end, start, end);
      if (isOverlapped)
        return true;
    }
    return false;
  }

  private addEvent(weekday: number, startTime: string, endTime: string, date: Date, id) {
    if (id) {
      let eventIndex = -1;
      this.events.map(function (item, index) {
        if (item.id == id) {
          eventIndex = index;
        }
      });
      if (eventIndex > -1) {
        this.events.splice(eventIndex, 1);
      }
    }
    if (!this.isTimeExists(this.getDate(weekday, startTime), this.getDate(weekday, endTime))) {

      this.events.push({
        title: '',
        start: this.getDate(weekday, startTime),
        end: this.getDate(weekday, endTime),
        color: this.color,
        id: ++this.eventId,
        actions: [
          {
            label: '<i class="fas fa-fw fa-edit"></i>',
            onClick: ({ event }: { event: CalendarEvent }): void => {
              // this.dialogRef = this.dialog.open(SchedulePopupComponent, {
              //   height: '300px',
              //   width: '600px',
              //   disableClose: true,
              //   data: { 'date': date, 'event': event, 'isHourly': this.isHourly }
              // });

              this.dialogRef = this.modalService.open(SchedulePopupComponent, {size: 'lg',windowClass : 'modalstyle'});
              this.dialogRef.componentInstance.data={date: date,event: event, isHourly: this.isHourly};
              

              this.editEvent(date);
            }
          },
          {
            label: '<i class="fas fa-fw fa-times"></i>',
            onClick: ({ event }: { event: CalendarEvent }): void => {
              this.events = this.events.filter(iEvent => iEvent !== event);
            }
          }
        ]
      });
    }
  }

  private getDate(weekday, time: string): Date {
    let date = this.viewDate
    weekday = weekday === undefined ? 0 : weekday;
    date = new Date(date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate() + ' ' + time);
    date.setDate((date.getDate() - 1) + weekday);
    return date;
  }
}