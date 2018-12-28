import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams, HttpHeaders, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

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
}
