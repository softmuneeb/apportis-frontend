import { Injectable } from '@angular/core';
import { Appointment } from './appointment';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable()
export class AppointmentService {

  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }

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

  public getAppointmentSlots(date, minutes) {
    return this.http.get(this.baseUrl + '/appointment/slots?dt=' + date + '&minutes=' + minutes);
  }

  public getPatients() {
    return this.http.get(this.baseUrl + '/clinician/patients');
  }

  public createAppointment(appt) {
    return this.http.post(this.baseUrl + '/appointment', appt);
  }

  public getAppointments() {
    return this.http.get(this.baseUrl + '/appointment/list');
  }

  // public getPatientAppointments(id?: number) {
  //   if (id == null || id == undefined) {
  //     id = 0
  //     return this.http.get(this.baseUrl + '/appointment/patient/' + id);
  //   }
  // }
}