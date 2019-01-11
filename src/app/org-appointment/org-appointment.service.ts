
import { Injectable, EventEmitter } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams, HttpHeaders, HttpRequest } from '@angular/common/http';
import { AppointmentInfo } from './appointment.info';

@Injectable({
  providedIn: 'root'
})
export class OrgAppointmentService {
  public orgAppApiUrl = environment.apibaseUrl + "/orgappointmenttype";
  orgApptLoad: boolean = false;

  constructor(private http: HttpClient) {
  }

  getOrgAppointmentList() {
    return this.http.get(this.orgAppApiUrl + "/appointmenttypelist");
  }

  getOrgAppointmentDetails(apptId) {
    return this.http.get(this.orgAppApiUrl + "/appointmenttypeinfo/?orgAppointmentTypeId=" + apptId);
  }
  saveOrgAppointment(apptInfo:AppointmentInfo){
    return this.http.post(this.orgAppApiUrl + "/saveappointmenttypeinfo",apptInfo)
  }
}