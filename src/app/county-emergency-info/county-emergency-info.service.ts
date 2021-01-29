
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class CountyEmergencyInfoService {

  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }


  deleteCountyEmergencyInfo(countyEmId: number) {
    return this.http.delete(this.baseUrl + "/resources/county-emergency/delete?countyEmId=" + countyEmId);

  }
  SaveCountyEmergencyInfo(CountyEmergencyInfo) {

    return this.http.post(this.baseUrl + '/resources/county-emergency/save', CountyEmergencyInfo);

  }

  getcountyEmergencyDetailsByid(countyEmId) {

    return this.http.get(this.baseUrl + "/resources/county-emergency/details?countyEmId=" + countyEmId);

  }


}

