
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

  getOrgAppointmentListWithSlots(){
    return this.http.get(this.orgAppApiUrl + "/appointmenttypes_withslots");
  }

  getOrgAppointmentDetails(apptId) {
    return this.http.get(this.orgAppApiUrl + "/appointmenttypeinfo/?orgAppointmentTypeId=" + apptId);
  }
  saveOrgAppointment(apptInfo: AppointmentInfo) {
    return this.http.post(this.orgAppApiUrl + "/saveappointmenttypeinfo", apptInfo)
  }
  getTypeAssociateWithAppointment(apptId) {
    return this.http.get(this.orgAppApiUrl + "/map-appointment/?orgAppointmentTypeId=" + apptId);
  }
  getTypeAssociateWithAppointmentslot(apptId) {
    return this.http.get(this.orgAppApiUrl + "/map-appointmentslot/?orgAppointmentTypeId=" + apptId);
  }
  getTypeAssociateWithOrganizationClinic(apptId) {
    return this.http.get(this.orgAppApiUrl + "/map/?orgAppointmentTypeId=" + apptId);
  }
  public deleteAppointmentType(apptId: number) {
    return this.http.delete(this.orgAppApiUrl + '/delete/?orgAppointmentTypeId=' + apptId);
  }

 public  existAnyAppoinmentsRelatedtoAppoinmentType(apptInfo) {
    return this.http.post(this.orgAppApiUrl + "/existAnyAppoinmentsRelatedtoAppoinmentType", apptInfo)
  }
  
  public  appoinmentTypeNameIsExist(apptInfo) {
    return this.http.post(this.orgAppApiUrl + "/appoinmentTypeNameIsExist", apptInfo)
  }

}