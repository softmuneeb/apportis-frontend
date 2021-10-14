import { DatePipe } from '@angular/common';
import { AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CalendarEvent } from 'angular-calendar';
import { NotifierService } from 'angular-notifier';
import { Subject } from 'rxjs';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { ClinicSchedulePopupComponent } from '../clinic-schedule-popup/clinic-schedule-popup.component';
import { areRangesOverlapping } from 'date-fns';
import { ActivatedRoute, Router } from '@angular/router';
import { Constants } from 'src/app/app.constants';
import { ClinicHoursService } from '../clinic-hours.service';
import { UserService } from 'src/app/user/user.service';
declare var jQuery;

@Component({
  selector: 'app-clinic-availability',
  templateUrl: './clinic-availability.component.html',
  styleUrls: ['./clinic-availability.component.css']
})
export class ClinicAvailabilityComponent implements OnInit, AfterViewInit {

  @Input('clinic')
  set clinic(clinic: any) {
    if (clinic > 0) {
      this.clinicId = clinic;
      this.oldScheduleId = 0;
      this.clearSchedule();
      this.loadSchedules(this.clinicId);
    }
  }

  clinicId: number;
  public viewDate: Date = new Date('2019/02/04'); // it should be monday
  public events: CalendarEvent[];
  public refresh: Subject<any> = new Subject();
  public schedules: any = [];
  public isExist = false;
  public startDt: Date = new Date();
  public endDt: Date = new Date();
  public name: string;
  private scheduleId;
  private eventId = 0;
  public scheduleInfo: any = [];
  public deleteConfirm = false;
  public itemTobeDeleted: any;
  private dialogRef;
  delete_content_name: string;
  private color: any = 'blue';
  private schedule: any = {};
  delItem: any = {};
  public validDate = true;
  public validName = true;
  public oldScheduleId = 0;
  public scheduleDates: any = [];
  public oldName;
  public is_schoolorUniversity = false;
  constructor(private modalService: NgbModal
    , public datepipe: DatePipe
    , private notifier: NotifierService
    , private clinicHourService: ClinicHoursService
    , private orgSpecificPipe: TranslateOrgSpecificPipe
    , private userService: UserService) { }

  ngOnInit() {

    this.userService.getUserInfo().subscribe(
      (info: any) => {
        if (info.orgType == Constants.University || info.orgType == Constants.School || info.orgType == Constants.SchoolDistrict) {
          this.is_schoolorUniversity = true;
        }

      });
    this.endDt.setDate(this.endDt.getDate() + 1);
    this.events = [];
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      jQuery('.cal-day-headers').find('span').remove();
      jQuery('.cal-header').css('background', 'none');
    });
  }

  private loadSchedules(clinicId) {
    this.clinicHourService.getSchedules(clinicId).subscribe((scheduleData: any[]) => {
      this.schedules = scheduleData;
    });
  }

  public clearSchedule() {
    this.events = [];
    this.startDt = new Date();
    this.endDt = new Date();
    this.name = null;
    this.scheduleId = null;
    this.eventId = 0;
    this.scheduleInfo = [];
    this.endDt.setDate(this.endDt.getDate() + 1);

  }

  public editSchedule(schedule) {
    this.scheduleId = schedule.scheduleId;
    this.clinicHourService.getSchedule(schedule.scheduleId).subscribe((info: any) => {
      this.scheduleInfo = info;
      this.startDt = new Date(info.startDt);
      this.endDt = new Date(info.endDt);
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

  public deleteSchedule(schedule, e) {
    e.stopPropagation();
    this.delete_content_name = '(' + schedule.name + ') ?';
    this.deleteConfirm = true;
    this.deleteConfirm = true;
    this.itemTobeDeleted = schedule.scheduleId;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  delete() {
    this.clinicHourService.deleteSchedule(this.itemTobeDeleted, this.clinicId).subscribe((data: any) => {
      if (data.status != Constants.Exists) {
        this.notifier.notify('success', this.orgSpecificPipe.transform('ClinicScheduleDeleteSuccessMessage'));
        this.loadSchedules(this.clinicId);
      } else {
        this.notifier.notify('error', this.orgSpecificPipe.transform('Youcannotdeletethisclinicschedules'));
      }
      this.deleteConfirm = false;
      this.clearSchedule();
    });
  }

  public saveSchedule() {
    const startdate = new Date(this.startDt).toLocaleDateString('en-US');
    const endDate = new Date(this.endDt).toLocaleDateString('en-US');
    this.schedule = {};
    this.schedule.clinicId = this.clinicId;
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
        schedule.startTime = this.events[i].start.getHours() + ':' + this.events[i].start.getMinutes();
        schedule.endTime = this.events[i].end.getHours() + ':' + this.events[i].end.getMinutes();
        schedules.push(schedule);
      }
      this.schedule.scheduleHours = schedules;

      this.clinicHourService.saveSchedule(this.schedule).subscribe((data: any) => {
        if (data.startEndDateError && data.startEndDateError != '') {
          this.notifier.notify('error', this.orgSpecificPipe.transform('Youcannoteditthisschedule') + '  ' + this.datepipe.transform(new Date(data.startEndDateError), 'MM/dd/yyyy') + ' ' + this.orgSpecificPipe.transform('SinceParticpiantsarealreadycheckedintothewaitingroom'));
        } else {
          this.clearSchedule();
          this.loadSchedules(this.clinicId);
          this.oldScheduleId = 0; //  for reset sheduleId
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
    } else if ((new Date(startdate)) > (new Date(endDate))) {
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
    if ((start.getTime() >= schStart.getTime() && start.getTime() <= schEnd.getTime()) || (end.getTime() >= schStart.getTime() && end.getTime() <= schEnd.getTime())) {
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

  onDayClick(e) {
    if (this.scheduleInfo) {
      this.dialogRef = this.modalService.open(ClinicSchedulePopupComponent, { size: 'lg', windowClass: 'modalstyle' });
      this.dialogRef.componentInstance.data = { date: e.date, scheduleHours: this.scheduleInfo.scheduleHours, isSchoolUniversity: this.is_schoolorUniversity };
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
              this.dialogRef = this.modalService.open(ClinicSchedulePopupComponent, { size: 'lg', windowClass: 'modalstyle' });
              this.dialogRef.componentInstance.data = { date: date, event: event, isSchoolUniversity: this.is_schoolorUniversity };
              this.editEvent(date);
            }
          },
          {
            label: '<i class="fas fa-fw fa-times"></i>',
            onClick: ({ event }: { event: CalendarEvent }): void => {
              // if (this.isExist) {
              // }
              // else {
              this.events = this.events.filter(iEvent => iEvent !== event);
              // }
            }
          }
        ]
      });
    }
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

  private getDate(weekday, time: string): Date {
    let date = this.viewDate;
    weekday = weekday === undefined ? 0 : weekday;
    date = new Date(date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate() + ' ' + time);
    date.setDate((date.getDate() - 1) + weekday);
    return date;
  }

}
