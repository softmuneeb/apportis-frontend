import { Component, OnInit, ViewChild } from '@angular/core';
import { SchedulePopupComponent } from '../schedule-popup';
import { MatDialog } from '@angular/material/dialog';
import { CalendarEvent } from 'angular-calendar';
import { Subject } from 'rxjs';
import { ScheduleService } from '../ScheduleService';
import { areRangesOverlapping } from 'date-fns';
import { NotifierService } from 'angular-notifier';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DatePipe } from '@angular/common';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from 'src/app/user/user.service';

@Component({
    selector: 'app-special-day',
    templateUrl: './special.day.component.html',
    styleUrls: ['./special.day.component.css', '../schedule.component.css']
})
export class SpecialDayComponent implements OnInit {

    public viewDate = new Date();
    public isHourly = false;
    public specialDays = [];
    public isHoliday = false;
    public name: string;
    public specialDt: Date;
    delete_content_name: string;
    public sdate: Date;
    public events: CalendarEvent[];
    private color: any = 'blue';
    public refresh: Subject<any> = new Subject();
    public specialDay: any;
    private specialDayId;
    private dialogRef;
    private eventId = 0;
    public validDate = true;
    public validName = true;
    public scheduleDates: any = [];
    public oldName: string;
    public oldSpecialDayId = 0;
    public isExist = false;
    public deleteConfirm = false;
    public is_schoolorUniversity = false;
    public itemTobeDeleted: any;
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

    ngOnInit(): void {
        this.timezoneoffset = new Date().getTimezoneOffset().toString();
        this.events = [];
        this.userService.getUserInfo().subscribe(
            (info: any) => {
                if (info.orgType == Constants.University ||info.orgType == Constants.SchoolDistrict || info.orgType == Constants.School) {
                    this.is_schoolorUniversity = true;
                }
            });
        this.loadSpecialDays();

    }

    public onHourClick(e) {
        this.dialogRef = this.modalService.open(SchedulePopupComponent, { size: 'lg', windowClass: 'modalstyle' });
        this.dialogRef.componentInstance.data = {
            date: e.date, hideWeekDays: true,
            isHourly: this.isHourly, isSchoolUniversity: this.is_schoolorUniversity
        };
        this.editEvent(e.date);
    }

    private loadSpecialDays() {
        this.scheduleService.getSpecialDays().subscribe((data: any) => {
            this.specialDays = data;
        });
    }

    public clearSpecialDay() {
        this.name = null;
        this.specialDt = null;
        this.isHoliday = false;
        this.events = [];
        this.specialDayId = null;
        this.eventId = 0;
        this.isHourly = false;
        this.isExist = false;
    }

    public saveSpecialDay() {
        const startdate = new Date(this.specialDt).toLocaleDateString();
        this.isInValid(startdate);
        if (this.validDate && this.validName) {
            this.specialDay = {};
            this.specialDay.specialDt = this.specialDt;
            this.specialDay.name = this.name;
            this.specialDay.specialDt = this.datepipe.transform(new Date(this.specialDt), 'yyyy-MM-dd');
            this.specialDay.isHoliday = this.isHoliday;
            this.specialDay.specialDayId = this.specialDayId;
            const schedules = [];
            let schedule;
            for (let i = 0; i < this.events.length; i++) {
                schedule = {};
                schedule.dayofWeek = this.events[i].start.getDay();
                // schedule.startTime = this.events[i].start.getHours() + ':' + this.events[i].start.getMinutes();
                // schedule.endTime = this.events[i].end.getHours() + ':' + this.events[i].end.getMinutes();
                schedule.startTime = this.datepipe.transform(this.events[i].start, 'HH:mm:ss');
                schedule.endTime = this.datepipe.transform(this.events[i].end, 'HH:mm:ss');
                schedules.push(schedule);
            }
            this.specialDay.events = schedules;
            this.specialDay.offset = this.timezoneoffset;
            this.scheduleService.saveSpecialDay(this.specialDay).subscribe((data: any) => {
                if (data.holidayError && data.holidayError != '') {
                    if (data.specialDayId > 0) {
                        this.notifier.notify('error', this.orgSpecificPipe.transform('Youcannotcreateaholidayon') + '  '
                            + this.datepipe.transform(new Date(data.holidayError), 'MM/dd/yyyy') + ', '
                            + this.orgSpecificPipe.transform('SinceThereAreAppointmentsAlreadyScheduled'));
                    } else {
                        this.notifier.notify('error', this.orgSpecificPipe.transform('Youcannotcreateaholidayon') + '  '
                            + this.datepipe.transform(new Date(data.holidayError), 'MM/dd/yyyy') + ', '
                            + this.orgSpecificPipe.transform('SinceThereAreAppointmentsAlreadyScheduled'));
                    }
                } else if (data.specialDayError && data.specialDayError != '') {
                    if (data.specialDayId > 0) {
                        this.notifier.notify('error', this.orgSpecificPipe.transform('Youcannoteditthespecialdayon') + ' '
                            + this.datepipe.transform(new Date(data.specialDayError), 'MM/dd/yyyy') + ','
                            + this.orgSpecificPipe.transform('Sincethereisanappointmentscheduledat') + ' '
                            + data.timeError);
                    } else {
                        this.notifier.notify('error', this.orgSpecificPipe.transform('Youcannotcreateaspecialdayon') + '  '
                            + this.datepipe.transform(new Date(data.specialDayError), 'MM/dd/yyyy') + ' ,'
                            + this.orgSpecificPipe.transform('SinceThereAreAppointmentsAlreadyScheduled'));
                    }
                } else {
                    this.clearSpecialDay();
                    this.loadSpecialDays();
                }
            });
        }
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
            this.notifier.notify('error', this.orgSpecificPipe.transform('UniqueNameErrorMessage'));
        } else if (!this.validDate) {
            this.notifier.notify('error', this.orgSpecificPipe.transform('UniqueDateErrorMessage'));
        }
    }

    overlappedDates(scheduleDate, spDate) {
        const schDate = new Date(scheduleDate);
        const sDate = new Date(spDate);
        if (sDate.getTime() == schDate.getTime()) {
            this.validDate = false;
        }
    }

    isInvalidName(schName: string) {
        if (this.name.toLowerCase() == schName.toLowerCase()) {
            this.validName = false;
        }
    }

    delete() {
        this.scheduleService.deleteSpecialDay(this.itemTobeDeleted).subscribe((data: any) => {
            if (data.status != Constants.Exists) {
                this.notifier.notify('success', this.orgSpecificPipe.transform('SpecialDayDeletedSuccessmessage'));
                this.loadSpecialDays();
                this.clearSpecialDay();
            } else {
                this.notifier.notify('error', this.orgSpecificPipe.transform('DeleteSpecialdayErrorMessageRelatedAppoinment'));
            }
            this.deleteConfirm = false;
        });
    }

    public deleteSpecialDay(specialDay, e) {
        e.stopPropagation();
        this.delete_content_name = '(' + specialDay.name + ') ?';
        this.deleteConfirm = true;
        this.itemTobeDeleted = specialDay.specialDayId;
    }

    public editSpecialDay(specialday) {
        this.specialDayId = specialday.specialDayId;
        this.scheduleService.getSpecialDay(specialday.specialDayId, this.timezoneoffset).subscribe((info: any) => {
            this.name = info.name;
            this.isExist = info.isexist;
            this.oldName = info.name;
            this.oldSpecialDayId = specialday.specialDayId;
            this.sdate = new Date(info.specialDt);
            this.specialDt = new Date(info.specialDt);
            this.isHoliday = info.isHoliday;
            this.events = [];
            if (info.timeZoneChangeError == true) {
                this.notifier.notify('warning', this.orgSpecificPipe.transform('TimezoneChangedError'));
            } else {
                for (let i = 0; i < info.events.length; i++) {
                    this.addEvent(info.events[i], this.viewDate);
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
                            this.dialogRef = this.modalService.open(SchedulePopupComponent, { size: 'lg', windowClass: 'modalstyle' });
                            this.dialogRef.componentInstance.data = {
                                date: date, hideWeekDays: true,
                                event: event, isHourly: this.isHourly,
                                isExist: this.isExist
                            };
                            this.editEvent(date);
                        }
                    },
                    {
                        label: '<i class="fas fa-fw fa-times"></i>',
                        onClick: ({ event }: { event: CalendarEvent }): void => {
                            if (this.isExist) {
                                this.notifier.notify('error',
                                    this.orgSpecificPipe.transform('DeleteSpecialdayErrorMessageRelatedAppoinment'));
                            } else {
                                this.events = this.events.filter(iEvent => iEvent !== event);
                            }
                        }
                    }
                ]
            });
        }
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

    public hourlyChange() {
        setTimeout(() => {
            this.refresh.next();
        });
    }

    private getDate(time: string): Date {
        let date = new Date(this.viewDate);
        date = new Date(date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate() + ' ' + time);
        return date;
    }

    cancelDelete() {
        this.deleteConfirm = false;
    }
}
