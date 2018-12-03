import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { UserInfo } from '../models/UserInfo';
import { signinInfo } from '../models/signinInfo';
import { AppointmentInfo } from '../models/AppointmentInfo';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private userApiUrl = environment.apibaseUrl + "/users";
  //for testing purposes
  private testUrl = environment.apibaseUrl;

  public CurrentUser: UserInfo = null;

  constructor(private http: HttpClient) { 

  }

  signIn(signinInfo: signinInfo) {
    debugger;
    var user = this.http.post(this.userApiUrl + "/authenticate", signinInfo);
    return user
  }

  signUp(userInfo: UserInfo) {
    
    return this.http.post(this.userApiUrl + "/create", userInfo);
  }

  updateUser(userInfo: UserInfo) {
    return this.http.post(this.userApiUrl + "/update", userInfo);
  }

  scheduleAppoinment(appointmentInfo: AppointmentInfo) {
    debugger;
    return this.http.post(this.testUrl + "/appointment/create", appointmentInfo);
  }

  setAuthToken(token: string){
    localStorage.setItem("AuthToken", token);
  }

  getAuthToken(){
    return localStorage.getItem("AuthToken");
  }

  setUserName(username: string){
    localStorage.setItem("username", username);
  }

}
