import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  public reportApiUrl = environment.apibaseUrl + '/report';

  constructor(private http: HttpClient) { }

  getReportTypeList() {
    return this.http.get(this.reportApiUrl + '/reportType');
  }

  getAppoinmentDetailReport(info) {
    return this.http.post(this.reportApiUrl + '/appointmentreport', info);
  }

  getAppoinmentTypeReport(info) {
    return this.http.post(this.reportApiUrl + '/appointmenttypereport', info);
  }

  getClientReport(info) {
    return this.http.post(this.reportApiUrl + '/clientsreport', info);
  }

  getcategoryList(idList) {
    return this.http.get(this.reportApiUrl + '/categorylist?caseIdList=' + idList);
  }

  getAssistanceList(idList) {
    return this.http.get(this.reportApiUrl + '/assistancelist?idList=' + idList);
  }

  getReportList(data) {
    return this.http.post(this.reportApiUrl + '/reportlist', data);
  }

  getPregnentOptions() {
    return this.http.get(this.reportApiUrl + '/pregnentOptionslist');
  }

  getCaseStatusList() {
    return this.http.get(this.reportApiUrl + '/caseStatus');
  }

  getCaseReportList(data) {
    return this.http.post(this.reportApiUrl + '/caseReportlist', data);
  }
  getWaitingRoomReport(data) {
    return this.http.post(this.reportApiUrl + '/sysAdmin/waitingRoomReport', data);
  }
  getActiveUserReport(data) {
    return this.http.post(this.reportApiUrl + '/sysAdmin/getActiveUserReport', data);
  }
  getInActiveLogin(data) {
    return this.http.post(this.reportApiUrl + '/sysAdmin/getInActiveLogin', data);
  }

  getActiveSessionsReport(data) {
    return this.http.post(this.reportApiUrl + '/sysAdmin/getActiveSessionsReport', data);
  }  
  getActiveAppointment(data) {
    return this.http.post(this.reportApiUrl + '/sysAdmin/getActiveAppointment', data);
  }  
  getAppointmentHistory(data) {
    return this.http.post(this.reportApiUrl + '/sysAdmin/getAppointmentHistory', data);
  }  

  getOrganizationList(){
    return this.http.get(this.reportApiUrl + '/orgList');
  }
  
  getVisitReportList(data){
    return this.http.post(this.reportApiUrl + '/visitReportlist', data);
  }

}
