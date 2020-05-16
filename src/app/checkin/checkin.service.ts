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

    return this.http.post(this.baseUrl + '/waitingroom/checkin',checkinData);

  }
}
