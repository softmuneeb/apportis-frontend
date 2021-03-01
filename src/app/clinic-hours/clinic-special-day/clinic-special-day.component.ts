import { DatePipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CalendarEvent } from 'angular-calendar';
import { NotifierService } from 'angular-notifier';
import { areRangesOverlapping } from 'date-fns';
import { Subject } from 'rxjs';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from 'src/app/user/user.service';
import { ClinicHoursService } from '../clinic-hours.service';
import { ClinicSchedulePopupComponent } from '../clinic-schedule-popup/clinic-schedule-popup.component';

@Component({
  selector: 'app-clinic-special-day',
  templateUrl: './clinic-special-day.component.html',
  styleUrls: ['./clinic-special-day.component.css']
})
export class ClinicSpecialDayComponent implements OnInit {
  delete_content_name: string;
  @Input('clinic')
  set clinic(clinic: any) {
    if (clinic > 0) {
      this.clinicId = clinic;
      this.oldSpecialDayId = 0;
      this.clearSpecialDay();
      this.loadSpecialDays(this.clinicId);
    }

  }

  public viewDate = new Date();
  public specialDays = [];
  public isHoliday: boolean = false;
  public name: string;
  public specialDt: Date;

  public sdate: Date;
  public events: CalendarEvent[];
  private color: any = 'blue'
  public refresh: Subject<any> = new Subject();
  public specialDay: any;
  private specialDayId;
  private dialogRef;
  private eventId: number = 0;
  public validDate: boolean = true;
  public validName: boolean = true;
  public scheduleDates: any = [];
  public clinicId: number;
  public oldName: string;
  public oldSpecialDayId: number = 0;
  public isExist: boolean = false;
  public deleteConfirm: boolean = false;
  public itemTobeDeleted: any;
  public is_schoolorUniversity: boolean = false;

  constructor(private clinicHourService: ClinicHoursService,
    private notifier: NotifierService,
    private modalService: NgbModal,
    public datepipe: DatePipe,
    private router: Router,
    private userService: UserService,
    private orgSpecificPipe: TranslateOrgSpecificPipe,) { }

  ngOnInit() {
    this.events = [];
    this.userService.getUserInfo().subscribe(
      (info: any) => {
        if (info.orgType == Constants.University || info.orgType == Constants.School){
          this.is_schoolorUniversity=true;
        }

      });
  }

  private loadSpecialDays(clinicId) {
    this.clinicHourService.getSpecialDays(clinicId).subscribe((data: any) => {
      this.specialDays = data;
    });
  }

  public onHourClick(e) {
    this.dialogRef = this.modalService.open(ClinicSchedulePopupComponent, { size: 'lg', windowClass: 'modalstyle' });
    this.dialogRef.componentInstance.data = { date: e.date, hideWeekDays: true,isSchoolUniversity:this.is_schoolorUniversity };
    this.editEvent(e.date);
  }

  public clearSpecialDay() {
    this.name = null;
    this.specialDt = null;
    this.isHoliday = false;
    this.events = [];
    this.specialDayId = null;
    this.eventId = 0;
  }

  private editEvent(date) {
    this.dialogRef.result.then((data) => {
      if (data) {
        for (let i = 0; i < data.weekdays.length; i++) {
          this.addEvent(data, date);
        }
      }
      this.refresh.next();
    });
  }

  private addEvent(data: any, date: Date) {
    if (data.id) {
      let eventIndex = -1;
      this.events.map(function (item, index) {
        if (item.id == data.id) {
          eventIndex = index;
        }
      });
      if (eventIndex > -1) {
        this.events.splice(eventIndex, 1);
      }
    }
    if (!this.isTimeExists(this.getDate(data.startTime), this.getDate(data.endTime))) {
      this.events.push({
        title: '',
        start: this.getDate(data.startTime),
        end: this.getDate(data.endTime),
        color: this.color,
        id: ++this.eventId,
        actions: [
          {
            label: '<i class="fas fa-fw fa-edit"></i>',
            onClick: ({ event }: { event: CalendarEvent }): void => {
              this.dialogRef = this.modalService.open(ClinicSchedulePopupComponent, { size: 'lg', windowClass: 'modalstyle' });
              this.dialogRef.componentInstance.data = { date: date, hideWeekDays: true, event: event };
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

  private isTimeExists(start: Date, end: Date) {
    let isOverlapped: boolean = false;
    for (let i = 0; i < this.events.length; i++) {
      isOverlapped = areRangesOverlapping(this.events[i].start, this.events[i].end, start, end);
      if (isOverlapped)
        return true;
    }
    return false;
  }

  private getDate(time: string): Date {
    let date = new Date(this.viewDate);
    date = new Date(date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate() + ' ' + time);
    return date;
  }

  public isInValid(startdate) {
    this.validDate = true;
    this.validName = true;

    for (let i = 0; i < this.specialDays.length; i++) {
      if (this.specialDays[i].specialDayId != this.oldSpecialDayId) {
        this.overlappedDates(this.specialDays[i].specialDt, startdate);
        this.isInvalidName(this.specialDays[i].name);
      }
    }
    if (!this.validName) {
      this.notifier.notify('error', this.orgSpecificPipe.transform("UniqueNameErrorMessage"));
    }
    else if (!this.validDate) {
      this.notifier.notify('error', this.orgSpecificPipe.transform("UniqueDateErrorMessage"));
    }
  }

  overlappedDates(scheduleDate, spDate) {

    let schDate = new Date(scheduleDate);
    let sDate = new Date(spDate);

    if (sDate.getTime() == schDate.getTime())
      this.validDate = false;
  }
  isInvalidName(schName: string) {
    if (this.name.toLowerCase() == schName.toLowerCase())
      this.validName = false;
  }

  public saveSpecialDay() {

    let startdate = new Date(this.specialDt).toLocaleDateString();

    this.isInValid(startdate);
    if (this.validDate && this.validName) {
      this.specialDay = {};
      this.specialDay.clinicId = this.clinicId;
      this.specialDay.specialDt = this.specialDt;
      this.specialDay.name = this.name;
      this.specialDay.specialDt = this.datepipe.transform(new Date(this.specialDt), 'yyyy-MM-dd');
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
      this.clinicHourService.saveSpecialDay(this.specialDay).subscribe((data: any) => {
        if (data.holidayError && data.holidayError != "") {

          if (data.specialDayId > 0) {
            this.notifier.notify('error', this.orgSpecificPipe.transform("Youcannotcreateaholidayon") + "  " + this.datepipe.transform(new Date(data.holidayError), 'MM/dd/yyyy') + " ," + this.orgSpecificPipe.transform("SinceParticpiantsarealreadycheckedintothewaitingroom"));

          }
          else {
            this.notifier.notify('error', this.orgSpecificPipe.transform("Youcannotcreateaholidayon") + "  " + this.datepipe.transform(new Date(data.holidayError), 'MM/dd/yyyy') + " ," + this.orgSpecificPipe.transform("SinceParticpiantsarealreadycheckedintothewaitingroom"));

          }


        }
        else if (data.specialDayError && data.specialDayError != "") {
          if (data.specialDayId > 0) {
            this.notifier.notify('error', this.orgSpecificPipe.transform("Youcannoteditthespecialdayon") + "  " + this.datepipe.transform(new Date(data.specialDayError), 'MM/dd/yyyy') + " ," + this.orgSpecificPipe.transform("SinceParticpiantsarealreadycheckedintothewaitingroom"));

          }
          else {
            this.notifier.notify('error', this.orgSpecificPipe.transform("Youcannotcreateaspecialdayon") + "  " + this.datepipe.transform(new Date(data.specialDayError), 'MM/dd/yyyy') + " ," + this.orgSpecificPipe.transform("SinceParticpiantsarealreadycheckedintothewaitingroom"));

          }
        }
        else {

          this.clearSpecialDay();
          this.loadSpecialDays(this.clinicId);
        }
      });
    }
  }

  public editSpecialDay(specialday) {
    this.specialDayId = specialday.specialDayId;
    this.clinicHourService.getSpecialDay(specialday.specialDayId).subscribe((info: any) => {
      this.name = info.name;
      this.oldName = info.name;
      this.oldSpecialDayId = specialday.specialDayId;
      this.sdate = new Date(info.specialDt);
      this.specialDt = new Date(info.specialDt);
      this.isHoliday = info.isHoliday;
      this.events = [];
      for (let i = 0; i < info.events.length; i++) {
        this.addEvent(info.events[i], this.viewDate);
      }
      this.refresh.next();
    });
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

  delete() {
    this.clinicHourService.deleteSpecialDay(this.itemTobeDeleted, this.clinicId).subscribe((data: any) => {
      if (data.status != Constants.Exists) {
        this.notifier.notify('success', this.orgSpecificPipe.transform("SpecialDayDeletedSuccessmessage"));
        this.loadSpecialDays(this.clinicId);
        this.clearSpecialDay();
      }
      else {
        this.notifier.notify('error', 'you can not delete this special day , since it is already associated with existing  waiting room checkin(s)!.');

      }
      this.deleteConfirm = false;
    });

  }
  public deleteSpecialDay(specialDay, e) {
    e.stopPropagation();
    this.delete_content_name = "(" + specialDay.name + ") ?";
    this.deleteConfirm = true;
    this.itemTobeDeleted = specialDay.specialDayId;
  }

}
