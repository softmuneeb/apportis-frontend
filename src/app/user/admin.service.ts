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
  private userApiUrl = environment.apibaseUrl + "/organization";

  constructor(private http: HttpClient) {

  }

  getClinicList(id: number) {
    return this.http.get(this.userApiUrl + "/" + id );
  }

  createClinic(clinicInfo: ClinicInfo) {
    return this.http.post(this.userApiUrl, clinicInfo);
  }

  getUserList(id: number) {
    return this.http.get(this.userApiUrl + "/" + id + "/user");
  }

  filterUser(id: number, firstname: string, lastname: string, role: string) {
    let formdata = new FormData();
    formdata.append('firstname', firstname);
    formdata.append('lastname', lastname);
    formdata.append('role', role);
    //return this.http.post(this.userApiUrl + "/" + id + "/user/"  )
  }
}
