import { Injectable } from '@angular/core';
import { Appointment } from './appointment';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { DatePipe } from '@angular/common';

@Injectable()
export class AppointmentService {

  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient,
    public datepipe: DatePipe,
  ) { }
  private _appointment: Appointment;
  get AppointmentInfo(): Appointment {
    return this._appointment;
  }
  set AppointmentInfo(appointment: Appointment) {
    this._appointment = appointment;
  }

  public getAppointmentTypes() {
    return this.http.get(this.baseUrl + '/appointment/types');
  }
  public getAppointmentSlots(date, minutes, clinicianId) {

    return this.http.get(this.baseUrl + '/appointment/slots?dt=' + date + '&minutes=' + minutes + '&clinicianId=' + clinicianId);
  }
  public getPatients() {
    return this.http.get(this.baseUrl + '/patient/list');
  }

  public getPatientslookup() {
    return this.http.get(this.baseUrl + '/patient/lookuplist');
  }

  public createAppointment(appt) {
    return this.http.post(this.baseUrl + '/appointment', appt);
  }

  public getAppointments() {
    var nowTime = this.datepipe.transform(new Date(), 'yyyy-MM-ddTHH:mm')

    return this.http.get(this.baseUrl + '/appointment/list?nowTime=' + nowTime);
  }

  public getCancelledAppointments() {
    return this.http.get(this.baseUrl + '/appointment/cancelledlist');
  }

  public getPastAppointmentList() {
    var nowTime = this.datepipe.transform(new Date(), 'yyyy-MM-ddTHH:mm')

    return this.http.get(this.baseUrl + '/appointment/pastAppointmentlist?nowTime=' + nowTime);
  }

  public getAppointment(appointmentId: number) {
    return this.http.get(this.baseUrl + '/appointment/info?appointmentId=' + appointmentId)
  }

  public cancelAppointment(info) {

    return this.http.put(this.baseUrl + '/appointment/cancel', info)
  }

  public completeAppointment(info) {
    return this.http.put(this.baseUrl + '/appointment/complete', info);
  }

  public getClinicAppointmentType(clinicId: number) {
    return this.http.get(this.baseUrl + '/appointment/clinic/types?clinicId=' + clinicId)
  }

  public checkIn(appointmentId, latitude, longitude, ip, browserType) {
    return this.http.post(this.baseUrl + '/patient/Checkin?appointmentId=' + appointmentId, {
      Latitude: latitude,
      Longitude: longitude,
      Ip: ip,
      BrowserType: browserType
    });
  }

  public getClinicianList(clinicId, patientId) {
    return this.http.get(this.baseUrl + '/appointment/clinician/list?clinicId=' + clinicId + '&patientId=' + patientId)
    // 
    // return this.http.get(this.baseUrl + '/appointment/clinician/list?clinicId=' + clinicId)

  }

  getCaseListForPatient() {
    return this.http.get(this.baseUrl + '/appointment/Partcipant/caselist');
  }

  public getCasemgmtAppointments() {
    return this.http.get(this.baseUrl + '/appointment/casemgmtappointment/list');
  }

  getCaseListWithParticipant(appointmentId: number) {
    return this.http.get(this.baseUrl + '/appointment/case/participant/list?id=' + appointmentId);
  }

  public getissueCategoryList() {
    return this.http.get(this.baseUrl + '/appointment/issuecategory/list');
  }

  public getCaseCountyList() {
    return this.http.get(this.baseUrl + '/appointment/caseCountyList');
  }

  public saveNewCase(data: any) {
    return this.http.post(this.baseUrl + '/appointment/saveNewCase', data);
  }

  public GetNewCaseQuestions(data: any) {
    return this.http.post(this.baseUrl + '/appointment/newCaseQuestions', data);
  }

  getSelectedCaseDetails(caseIdList) {
    return this.http.get(this.baseUrl + '/appointment/selectedCases?caseIdList=' + caseIdList);
  }
  GetAppoinmentCanceledOrNot(appoinmentId) {
    return this.http.get(this.baseUrl + "/appointment/appoinmentcanceledornot/" + appoinmentId);


  }

}