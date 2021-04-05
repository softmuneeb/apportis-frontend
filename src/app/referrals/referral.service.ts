import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReferralService {


  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }

  public getreferralList() {
      return this.http.get(this.baseUrl + '/referral/list');
  }

  
}
