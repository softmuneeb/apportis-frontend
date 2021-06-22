import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable()
export class ScheduleService {

    private baseUrl = environment.apibaseUrl;

    constructor(private http: HttpClient) { }

    public saveSchedule(objSchedule) {
        return this.http.post(this.baseUrl + '/schedule', objSchedule);
    }

    public getSchedules() {
        return this.http.get(this.baseUrl + '/schedule/list');
    }

    public getSchedule(scheduleId, timezoneoffset) {
        return this.http.get(this.baseUrl + '/schedule?scheduleId=' + scheduleId + '&timezoneoffset=' + timezoneoffset);
    }

    public deleteSchedule(scheduleId) {
        return this.http.delete(this.baseUrl + '/schedule?scheduleId=' + scheduleId);
    }

    public saveSpecialDay(objSpecialDay) {
        return this.http.post(this.baseUrl + '/schedule/specialday', objSpecialDay);
    }

    public getSpecialDays() {
        return this.http.get(this.baseUrl + '/schedule/specialdays');
    }

    public getSpecialDay(specialDayId, timezoneoffset) {
        return this.http.get(this.baseUrl + '/schedule/specialday?specialDayId=' + specialDayId + '&timezoneoffset=' + timezoneoffset);
    }

    public deleteSpecialDay(specialDayId) {
        return this.http.delete(this.baseUrl + '/schedule/specialday?specialDayId=' + specialDayId);
    }

    public deleteScheduleCheckAnyAppointmentOnDay(schId, weekofday, timezoneoffset) {
        return this.http.get(this.baseUrl + '/schedule/deleteScheduleCheckAnyAppointmentOnDay?schId=' + schId + '&weekofday=' + weekofday + '&timezoneoffset=' + timezoneoffset);
    }

}
