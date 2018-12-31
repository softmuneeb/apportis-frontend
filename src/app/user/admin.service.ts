import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams, HttpHeaders, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClinicInfo } from './ClinicInfo';
import { AddressInfo } from './AddressInfo';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private userApiUrl = environment.apibaseUrl + "/clinic";

  constructor(private http: HttpClient) {

  }

  getClinicList(id: number) {
    return this.http.get(this.userApiUrl + "/" + id );
  }

  createClinic(clinicInfo: ClinicInfo, addressInfo: AddressInfo) {
    return this.http.post(this.userApiUrl, {clinicInfo, addressInfo});
  }
}
