import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ClinicHoursService {

  private baseUrl = environment.apibaseUrl;
  public clinicApiUrl = environment.apibaseUrl + '/organization';

  constructor(private http: HttpClient) { }

  public getSchedules(clinicId) {
    return this.http.get(this.clinicApiUrl + '/clinic-schedulelist/' + clinicId);
  }

  public saveSchedule(objSchedule) {
    return this.http.post(this.clinicApiUrl + '/save-schedule', objSchedule);
  }

  public getSchedule(scheduleId) {
    return this.http.get(this.clinicApiUrl + '/scheduleInfo?scheduleId=' + scheduleId);
  }

  public deleteSchedule(scheduleId, clinicId) {
    return this.http.delete(this.clinicApiUrl + '/delete-schedule?scheduleId=' + scheduleId + '&clinicId=' + clinicId);
  }

  public getSpecialDays(clinicId) {
    return this.http.get(this.clinicApiUrl + '/specialdayslist/' + clinicId);
  }

  public getSpecialDay(specialDayId) {
    return this.http.get(this.clinicApiUrl + '/specialday?specialDayId=' + specialDayId);
  }

  public deleteSpecialDay(specialDayId, clinicId) {
    return this.http.delete(this.clinicApiUrl + '/specialday?specialDayId=' + specialDayId + '&clinicId=' + clinicId);
  }

  public saveSpecialDay(objSpecialDay) {
    return this.http.post(this.clinicApiUrl + '/save-specialday', objSpecialDay);
  }
}
