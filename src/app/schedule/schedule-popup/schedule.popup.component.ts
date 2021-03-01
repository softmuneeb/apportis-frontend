import { DatePipe } from '@angular/common';
import { Component, OnInit, Input } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';

@Component({
    selector: 'app-schedule-popup',
    templateUrl: './schedule-popup.component.html',
    styleUrls: ['./schedule-popup.component.css']
})
export class SchedulePopupComponent implements OnInit {
    @Input() public data;
    public isExist: boolean;
    public sun: boolean = false;
    public mon: boolean = false;
    public tue: boolean = false;
    public wed: boolean = false;
    public thu: boolean = false;
    public fri: boolean = false;
    public sat: boolean = false;
    public times = [];
    public endTimes;
    public startTime;
    public endTime;
    public hideWeekDays: boolean = false;
    private eventId: number;
    public showMessage: boolean = false;
    public showOverlappingMessage: boolean = false;
    public overlappingMessage: string = '';
    public isSubmitted: boolean = false;
    public timepickerFrom: any;
    public timepickerTo: any;
    public isSchoolUniversity: boolean = false;
    public endtimeError: boolean = false;
    public invalidTime: boolean = false;

    constructor(
        public activeModal: NgbActiveModal
        , private orgSpecificPipe: TranslateOrgSpecificPipe,
        private datepipe: DatePipe
    ) { }

    ngOnInit(): void {
        if (this.data && this.data.isSchoolUniversity) {
            this.isSchoolUniversity = true;
        }
        this.isExist = this.data.isExist;
        this.setDay(this.data.date.getDay());
        this.loadTimes();
        this.setEndTime();
        this.hideWeekDays = this.data.hideWeekDays;
    }

    private setEndTime() {
        if (this.data.event) {
            if (this.isSchoolUniversity) {
                this.timepickerFrom = { "hour": this.data.event.start.getHours(), "minute": this.data.event.start.getMinutes(), "second": 0 }
                this.timepickerTo = { "hour": this.data.event.end.getHours(), "minute": this.data.event.end.getMinutes(), "second": 0 }

            }
            else {
                this.endTime = this.formatAMPM(this.data.event.end);
                this.startTime = this.formatAMPM(this.data.event.start);
            }
            this.setDay(new Date(this.data.event.start).getDay());
            this.eventId = this.data.event.id;
        }
    }

    private formatAMPM(date) {
        var hours = date.getHours();
        var minutes = date.getMinutes();
        var ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        minutes = minutes < 10 ? '0' + minutes : minutes;
        var strTime = ("0" + hours).slice(-2) + ':' + minutes + ' ' + ampm;
        return strTime;
    }

    private loadTimes() {
        if (this.data.isHourly == false) {
            this.times.push({ 'name': ("12:00 AM"), 'value': "12:00 AM" });
            this.times.push({ 'name': ("12:30 AM"), 'value': "12:30 AM" });
            for (let i = 1; i < 12; i++) {
                this.times.push({ 'name': ("0" + i).slice(-2) + ':00 AM', 'value': ("0" + i).slice(-2) + ':00 AM' });
                this.times.push({ 'name': ("0" + i).slice(-2) + ':30 AM', 'value': ("0" + i).slice(-2) + ':30 AM' });
            }
            this.times.push({ 'name': ("12:00 PM"), 'value': "12:00 PM" });
            this.times.push({ 'name': ("12:30 PM"), 'value': "12:30 PM" });
            for (let i = 1; i < 12; i++) {
                this.times.push({ 'name': ("0" + i).slice(-2) + ':00 PM', 'value': ("0" + i).slice(-2) + ':00 PM' });
                this.times.push({ 'name': ("0" + i).slice(-2) + ':30 PM', 'value': ("0" + i).slice(-2) + ':30 PM' });
            }
            this.endTimes = JSON.parse(JSON.stringify(this.times));
            //  this.endTimes.push({ 'name': '12:00 AM', 'value': '12:00 AM' })
            if (this.isSchoolUniversity) {
                this.timepickerFrom = { "hour": this.data.date.getHours(), "minute": this.data.date.getMinutes(), "second": 0 }

            }
            else {
                this.startTime = this.formatAMPM(this.data.date);

            }
        }
        else if (this.data.isHourly == true) {
            this.times.push({ 'name': ("12:00 AM"), 'value': "12:00 AM" });
            for (let i = 1; i < 12; i++) {
                this.times.push({ 'name': ("0" + i).slice(-2) + ':00 AM', 'value': ("0" + i).slice(-2) + ':00 AM' });
            }
            this.times.push({ 'name': ("12:00 PM"), 'value': "12:00 PM" });
            for (let i = 1; i < 12; i++) {
                this.times.push({ 'name': ("0" + i).slice(-2) + ':00 PM', 'value': ("0" + i).slice(-2) + ':00 PM' });
            }
            this.endTimes = JSON.parse(JSON.stringify(this.times));
            //  this.endTimes.push({ 'name': '12:00 AM', 'value': '12:00 AM' })
            if (this.isSchoolUniversity) {
                this.timepickerFrom = { "hour": this.data.date.getHours(), "minute": this.data.date.getMinutes(), "second": 0 }

            }
            else {
                this.startTime = this.formatAMPM(this.data.date);

            }
        }
    }

    private isValid() {
        let date: Date = new Date();
        let start: Date = new Date(date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate() + ' ' + this.startTime);
        let end: Date = new Date(date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate() + ' ' + this.endTime);
        if (isNaN(end.getTime())) {
            return false;
        }
        if (start.getTime() > end.getTime()) {
            this.showMessage = true;
            this.showOverlappingMessage = false;
            return false;
        }
        if (this.data.scheduleHours != null && this.data.scheduleHours != undefined) {
            for (let hour of this.data.scheduleHours) {
                let scheduleStartTime = new Date(date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate() + ' ' + hour.startTime);
                let scheduleEndTime = new Date(date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate() + ' ' + hour.endTime);

                if (this.sun && hour.dayofWeek == 0) {
                    if (this.checkHourOverlap(start, end, scheduleStartTime, scheduleEndTime) == false) {
                        return false;
                    }
                }
                if (this.mon && hour.dayofWeek == 1) {
                    if (this.checkHourOverlap(start, end, scheduleStartTime, scheduleEndTime) == false) {
                        return false;
                    }
                }
                if (this.tue && hour.dayofWeek == 2) {
                    if (this.checkHourOverlap(start, end, scheduleStartTime, scheduleEndTime) == false) {
                        return false;
                    }
                }
                if (this.wed && hour.dayofWeek == 3) {
                    if (this.checkHourOverlap(start, end, scheduleStartTime, scheduleEndTime) == false) {
                        return false;
                    }
                }
                if (this.thu && hour.dayofWeek == 4) {
                    if (this.checkHourOverlap(start, end, scheduleStartTime, scheduleEndTime) == false) {
                        return false;
                    }
                }
                if (this.fri && hour.dayofWeek == 5) {
                    if (this.checkHourOverlap(start, end, scheduleStartTime, scheduleEndTime) == false) {
                        return false;
                    }
                }
                if (this.sat && hour.dayofWeek == 6) {
                    if (this.checkHourOverlap(start, end, scheduleStartTime, scheduleEndTime) == false) {
                        return false;
                    }
                }
            }
        }
        return true;
    }

    public addSchedule() {
     let defaultDate=   this.datepipe. transform(new Date(), 'yyyy-MM-dd')
        if (this.isSchoolUniversity) {
            var Fromtime = defaultDate +" ," + this.timepickerFrom.hour.toString() + ":" + this.timepickerFrom.minute.toString();
            this.startTime = this.datepipe.transform(new Date(Fromtime), 'h:mm a');
            if (this.timepickerTo != undefined && this.timepickerFrom.hour != undefined && this.timepickerFrom.minute != undefined) {
                var Totime =  defaultDate +" ," + this.timepickerTo.hour.toString() + ":" + this.timepickerTo.minute.toString();
                this.endTime = this.datepipe.transform(new Date(Totime), 'h:mm a')
            }
            else if (this.timepickerTo && this.timepickerFrom.hour != undefined || this.timepickerTo && this.timepickerFrom.minute != undefined) {
                this.invalidTime = true;
            }
            else {
                this.endtimeError = true;
            }


        }
        else {
            if (this.endTime == undefined || this.endTime == '') {
                this.endtimeError = true;

            }
        }
        this.showMessage = false;
        this.isSubmitted = true;
        if (this.isValid()) {
            let data: any = {};
            data.weekdays = [];
            if (this.sun)
                data.weekdays.push(0);
            if (this.mon)
                data.weekdays.push(1);
            if (this.tue)
                data.weekdays.push(2);
            if (this.wed)
                data.weekdays.push(3);
            if (this.thu)
                data.weekdays.push(4);
            if (this.fri)
                data.weekdays.push(5);
            if (this.sat)
                data.weekdays.push(6);

            data.startTime = this.startTime;
            data.endTime = this.endTime;
            data.id = this.eventId;
            this.activeModal.close(data);
        }
    }

    public closeSchedule() {
        this.eventId = 0;
        this.startTime = null;
        this.endTime = null;
        this.activeModal.close();
    }

    public setDay(day: number) {
        switch (day) {
            case 0:
                this.sun = true;
                break;
            case 1:
                this.mon = true;
                this.sun = false;

                break;
            case 2:
                this.tue = true;
                this.sun = false;

                break;
            case 3:
                this.wed = true;
                this.sun = false;


                break;
            case 4:
                this.thu = true;
                this.sun = false;

                break;
            case 5:
                this.fri = true;
                this.sun = false;

                break;
            case 6:
                this.sat = true;
                this.sun = false;

                break;
        }
    }

    checkHourOverlap(start: Date, end: Date, scheduleStartTime: Date, scheduleEndTime: Date) {
        if ((scheduleStartTime.getTime() < start.getTime()) && (start.getTime() < scheduleEndTime.getTime())) {
            this.showOverlappingMessage = true;
            this.overlappingMessage = this.orgSpecificPipe.transform("StartTimeOverlapError");

            this.showMessage = false;
            return false;
        }
        if (start.getTime() < scheduleStartTime.getTime() && end.getTime() > scheduleStartTime.getTime()) {
            this.showOverlappingMessage = true;
            this.overlappingMessage = this.orgSpecificPipe.transform("EndTimeOverlapError");
            this.showMessage = false;
            return false;
        }
    }

    endTimeChange() {
        this.showMessage = false;
        this.endtimeError = false;
        this.invalidTime = false;

    }
    textAreaEmpty() {
        this.endtimeError = false;
        this.showMessage = false;
        this.invalidTime = false;
    }
}
