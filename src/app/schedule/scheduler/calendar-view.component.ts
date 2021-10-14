import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { CalendarEvent } from 'angular-calendar';
import { Subject } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ScheduleService } from '../ScheduleService';
import { SchedulePopupComponent } from '../schedule-popup';
import { areRangesOverlapping } from 'date-fns';
import { NotifierService } from 'angular-notifier';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe } from '@angular/common';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from 'src/app/user/user.service';
declare var jQuery;

@Component({
  selector: 'app-calendar-view',
  templateUrl: './calendar-view.component.html',
  styleUrls: ['./calendar-view.component.css', '../schedule.component.css']
})
export class ApportisCalendarViewComponent implements OnInit, AfterViewInit {
  public startDt: Date = new Date();
  public endDt: Date = new Date();
  sdate: Date;
  edate: Date;
  delete_content_name: string;
  public schedules: any = [];
  public name: string;
  public isHourly = false;
  public refresh: Subject<any> = new Subject();
  public viewDate = new Date('2019/02/04'); // it should be monday
  private color: any = 'blue';
  public events: CalendarEvent[];
  private schedule: any = {};
  private scheduleId;
  private eventId = 0;
  private dialogRef;
  public validDate = true;
  public validName = true;
  public scheduleDates: any = [];
  public oldName;
  public oldScheduleId = 0;
  public scheduleInfo: any = [];
  public isExist = false;
  public deleteConfirm = false;
  public itemTobeDeleted: any;
  public is_schoolorUniversity = false;
  public timezoneoffset: string;
  @ViewChild('ctlMsgBox') ctlMsgBox;

  constructor(public dialog: MatDialog,
    private scheduleService: ScheduleService,
    private notifier: NotifierService,
    private modalService: NgbModal,
    public datepipe: DatePipe,
    private orgSpecificPipe: TranslateOrgSpecificPipe,
    private userService: UserService,

  ) { }

  ngOnInit() {
    this.timezoneoffset = new Date().getTimezoneOffset().toString();
    this.endDt.setDate(this.endDt.getDate() + 1);
    this.loadSchedules();
    this.events = [];
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        if (info.orgType == Constants.University || info.orgType == Constants.School || info.orgType == Constants.SchoolDistrict) {
          this.is_schoolorUniversity = true;
        }
      });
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

  delete() {
    this.scheduleService.deleteSchedule(this.itemTobeDeleted).subscribe((data: any) => {
      if (data.status != Constants.Exists) {
        this.notifier.notify('success', this.orgSpecificPipe.transform('ScheduleDeleteSuccessMessage'));
        this.loadSchedules();
      } else {
        this.notifier.notify('error', this.orgSpecificPipe.transform('ErrorMessageScheduleDeleteRelatedAppoinment'));
      }
      this.deleteConfirm = false;
      this.clearSchedule();
    });
  }

  public deleteSchedule(schedule, e) {
    e.stopPropagation();
    this.delete_content_name = '(' + schedule.name + ') ?';
    this.deleteConfirm = true;
    this.itemTobeDeleted = schedule.scheduleId;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  public clearSchedule() {
    this.isExist = false;
    this.events = [];
    this.startDt = new Date();
    this.endDt = new Date();
    this.name = null;
    this.scheduleId = null;
    this.eventId = 0;
    this.scheduleInfo = [];
    this.isHourly = false;
    this.endDt.setDate(this.startDt.getDate() + 1);
  }

  public saveSchedule() {
    const startdate = new Date(this.startDt).toLocaleDateString('en-US');
    const endDate = new Date(this.endDt).toLocaleDateString('en-US');
    this.schedule = {};
    this.schedule.startDt = this.startDt;
    this.schedule.endDt = this.endDt;
    this.isInValid(this.startDt, this.endDt);
    if (this.validDate && this.validName) {
      this.schedule.name = this.name;
      this.schedule.startDt = this.datepipe.transform(new Date(this.startDt), 'yyyy-MM-dd');
      this.schedule.endDt = this.datepipe.transform(new Date(this.endDt), 'yyyy-MM-dd');
      this.schedule.scheduleId = this.scheduleId;
      const schedules = [];
      let schedule;
      for (let i = 0; i < this.events.length; i++) {
        schedule = {};
        schedule.scheduleId = this.scheduleId;
        schedule.dayofWeek = this.events[i].start.getDay();
        // schedule.startTime = this.events[i].start.getHours() + ':' + this.events[i].start.getMinutes();
        // schedule.endTime = this.events[i].end.getHours() + ':' + this.events[i].end.getMinutes();
        schedule.startTime = this.datepipe.transform(this.events[i].start, 'HH:mm:ss');
        schedule.endTime = this.datepipe.transform(this.events[i].end, 'HH:mm:ss');
        schedules.push(schedule);
      }
      this.schedule.scheduleHours = schedules;
      this.schedule.offset = this.timezoneoffset;
      this.scheduleService.saveSchedule(this.schedule).subscribe((data: any) => {
        if (data.startEndDateError && data.startEndDateError != '') {
          this.notifier.notify('error', this.orgSpecificPipe.transform('ErrorMessageForEditScheduleRelatedAppoinment') + ' '
            + this.datepipe.transform(new Date(data.startEndDateError), 'MM/dd/yyyy'));
        } else if (data.scheduleTimeError && data.scheduleTimeError != '') {
          this.notifier.notify('error', this.orgSpecificPipe.transform('ErrorMessageForEditScheduleRelatedAppoinment') + ' '
            + data.scheduleTimeError);
        } else {
          this.clearSchedule();
          this.loadSchedules();
          this.oldScheduleId = 0; // for reset sheduleId
        }
      });
    }
  }

  public isInValid(startdate, endDate) {
    this.validDate = true;
    this.validName = true;
    this.scheduleDates = [];
    for (let i = 0; i < this.schedules.length; i++) {
      this.scheduleDates.push(this.schedules[i].startDt.split(' - '));
      if (this.oldScheduleId != this.schedules[i].scheduleId) {
        this.overlappedDates(this.scheduleDates[i], startdate, endDate);
        this.isInvalidName(this.schedules[i].name);
      }
    }
    if (!this.validName) {
      this.notifier.notify('error', this.orgSpecificPipe.transform('UniqueNameErrorMessage'));
    } else if ((new Date(startdate.getFullYear(), startdate.getMonth(), startdate.getDate()))
      > (new Date(endDate.getFullYear(), endDate.getMonth(), endDate.getDate()))) {
      this.validDate = false;
      this.notifier.notify('error', this.orgSpecificPipe.transform('EndDateValidationMessage'));
    } else if (!this.validDate) {
      this.notifier.notify('error', this.orgSpecificPipe.transform('DateOverlappedError'));
    }
  }

  overlappedDates(scheduleDates: any[], start, end) {
    start = new Date(start);
    end = new Date(end);
    const schStart = new Date(scheduleDates[0]);
    const schEnd = new Date(scheduleDates[1]);
    if ((start.getTime() >= schStart.getTime() && start.getTime() <= schEnd.getTime()) ||
      (end.getTime() >= schStart.getTime() && end.getTime() <= schEnd.getTime())) {
      this.validDate = false;
    }
    if ((start.getTime() <= schStart.getTime()) && (end.getTime() >= schStart.getTime())) {
      this.validDate = false;
    }
  }

  isInvalidName(schName: string) {
    if (this.name == schName) {
      this.validName = false;
    }
  }

  public editSchedule(schedule) {
    this.scheduleId = schedule.scheduleId;
    this.scheduleService.getSchedule(schedule.scheduleId, this.timezoneoffset).subscribe((info: any) => {
      this.isExist = info.isexist;
      this.scheduleInfo = info;
      this.startDt = new Date(info.startDt);
      this.endDt = new Date(info.endDt);
      this.name = info.name;
      this.oldName = info.name;
      this.oldScheduleId = schedule.scheduleId;
      this.events = [];
      if (info.timeZoneChangeError == true) {
        this.notifier.notify('warning', this.orgSpecificPipe.transform('TimezoneChangedError'));
      }
      else {
        for (let i = 0; i < info.scheduleHours.length; i++) {
          this.addEvent(info.scheduleHours[i].dayofWeek, info.scheduleHours[i].startTime,
            info.scheduleHours[i].endTime, this.getDate(info.scheduleHours[i].dayofWeek, '00:00'), null);
        }
      }
      this.refresh.next();
      if (this.isExist) {
        this.notifier.notify('warning', this.orgSpecificPipe.transform('WarningMessageForEditScheduleRelatedAppoinment'));
      }
    });
  }

  onDayClick(e) {
    if (this.scheduleInfo) {
      this.dialogRef = this.modalService.open(SchedulePopupComponent, { size: 'lg', windowClass: 'modalstyle' });
      this.dialogRef.componentInstance.data = {
        date: e.date, scheduleHours: this.scheduleInfo.scheduleHours,
        isHourly: this.isHourly, isExist: this.isExist,
        isSchoolUniversity: this.is_schoolorUniversity
      };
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
  }

  private isTimeExists(start: Date, end: Date) {
    let isOverlapped = false;
    for (let i = 0; i < this.events.length; i++) {
      isOverlapped = areRangesOverlapping(this.events[i].start, this.events[i].end, start, end);
      if (isOverlapped) {
        return true;
      }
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
              this.dialogRef = this.modalService.open(SchedulePopupComponent, { size: 'lg', windowClass: 'modalstyle' });
              this.dialogRef.componentInstance.data = {
                date: date, event: event, isHourly: this.isHourly,
                isExist: this.isExist,
                isSchoolUniversity: this.is_schoolorUniversity
              };
              this.editEvent(date);
            }
          },
          {
            label: '<i class="fas fa-fw fa-times"></i>',
            onClick: ({ event }: { event: CalendarEvent }): void => {
              const scheduleId = this.scheduleId;
              const dayofWeek = event.start.getDay();
              if (scheduleId > 0) {
                this.scheduleService.deleteScheduleCheckAnyAppointmentOnDay(scheduleId, dayofWeek, this.timezoneoffset).subscribe((data: any) => {
                  if (data.status && data.status != '') {
                    this.notifier.notify('error', this.orgSpecificPipe.transform('ErrorMessageScheduleDeleteRelatedAppoinment'));
                  } else {
                    this.events = this.events.filter(iEvent => iEvent !== event);
                  }
                });
              }
              else {
                this.events = this.events.filter(iEvent => iEvent !== event);
              }
            }
          }
        ]
      });
    }
  }

  private getDate(weekday, time: string): Date {
    let date = this.viewDate;
    weekday = weekday === undefined ? 0 : weekday;
    date = new Date(date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate() + ' ' + time);
    date.setDate((date.getDate() - 1) + weekday);
    return date;
  }
}
