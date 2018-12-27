import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable()
export class ScheduleService {

    private baseUrl = environment.apibaseUrl;

    constructor(private http: HttpClient) {

    }

    public saveSchedule(objSchedule) {
        return this.http.post(this.baseUrl + '/schedule', objSchedule);
    }

    public getSchedules(){
        return this.http.get(this.baseUrl + '/schedule/list');
    }

    public getSchedule(scheduleId){
        return this.http.get(this.baseUrl + '/schedule?scheduleId=' + encodeURIComponent(scheduleId));
    }
}