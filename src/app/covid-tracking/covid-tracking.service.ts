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


}






