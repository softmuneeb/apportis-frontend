import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable()
export class ABCDService {

  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }

  public getAppointmentTypes() {
    return this.http.get(this.baseUrl + '/appointment/types');
  }
}