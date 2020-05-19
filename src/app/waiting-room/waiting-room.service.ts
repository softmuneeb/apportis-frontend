import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class WaitingRoomService {
  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }


  
  getpatientList(WaitingRoomLevelType) {
    return this.http.get(this.baseUrl + "/waitingRoom/waitingroom-info?waitingRoomType="+WaitingRoomLevelType);

  }
  getPatientCount(waitingRoomType){
    return this.http.get(this.baseUrl + "/waitingRoom/queue-size?waitingRoomType="+waitingRoomType);

  }
}
