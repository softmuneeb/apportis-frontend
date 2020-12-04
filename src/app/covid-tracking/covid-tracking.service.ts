import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class CovidTrackingService {
  private baseUrl = environment.apibaseUrl;


  constructor(private http: HttpClient) { }

  getvaccinTypeList() {
    return this.http.get(this.baseUrl + "/patient/covid/vaccinType/list");

  }
  getPatientCovidTrackingList() {
    return this.http.get(this.baseUrl + "/patient/covid/tracking/list");

  }
  savePatientCovidTrackingdetails(details) {
    return this.http.post(this.baseUrl + "/patient/covid/tracking/save",details);

  }
  deleteCovidTracking(CovidTrackingId: number) {
    return this.http.delete(this.baseUrl + "/patient/covid/tracking/delete?covidTrackingId=" + CovidTrackingId);
    
  }

getCovidTrackingdetails(CovidTrackingId){

  return this.http.get(this.baseUrl + "/patient/covid/tracking/edit?covidTrackingId=" + CovidTrackingId);
}

getPatientListforCovidTracking(patientId){
  return this.http.get(this.baseUrl + "/patient/covid/tracking/patientList?patientId=" + patientId);

}




}