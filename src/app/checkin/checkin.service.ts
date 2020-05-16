import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class CheckinService {

  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }



  addWaitingRoomCheckin(checkinData){
debugger;
    return this.http.post(this.baseUrl +'/waitingroom/test',checkinData);

  }

  public getClinicianList(clinicId){

    return this.http.get(this.baseUrl + '/patient/Available-Clinician?clinicId=' + clinicId)

  }

  getCheckInInfo(patientId){
    return this.http.get(this.baseUrl + '/waitingroom/info?patientId='+patientId);


  }
}
