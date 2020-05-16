import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class WaitingRoomService {
  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }


  
  getpatientList() {
    return this.http.get(this.baseUrl + "/waitingRoom/list");
  }
}
