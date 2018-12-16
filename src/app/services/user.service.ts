import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams, HttpHeaders, HttpRequest } from '@angular/common/http';
import { UserInfo } from '../models/UserInfo';
import { signinInfo } from '../models/signinInfo';
import { AppointmentInfo } from '../models/AppointmentInfo';
import { AddressInfo } from '../models/AddressInfo';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private userApiUrl = environment.apibaseUrl + "/user";
  //for testing purposes
  private testUrl = environment.apibaseUrl;

  public CurrentUser: UserInfo = null;
  public CurrentUserAddress: AddressInfo = null;

  constructor(private http: HttpClient) { 

  }

  signIn(signinInfo: signinInfo) {
    return this.http.post(this.userApiUrl + "/authenticate", signinInfo);
  }

  signUp(userInfo: UserInfo) {
    return this.http.post(this.userApiUrl, userInfo);
  }

  updateUser(userInfo: UserInfo, addressInfo: AddressInfo) {
    debugger;
    return this.http.put(this.userApiUrl, {userInfo, addressInfo});
  }

  getUserInfo (id: string) {
    return  this.http.get(this.userApiUrl + "/" + id);
  }

  getAddressInfo(id: number): any {
    return  this.http.get(this.userApiUrl + "/address/" + id);
  }

  scheduleAppoinment(appointmentInfo: AppointmentInfo) {
    return this.http.post(this.testUrl + "/appointment", appointmentInfo);
  }

  getAppointment(userInfo: UserInfo) {
    return this.http.post(this.userApiUrl + "/appointment", userInfo);
  }

  setProfileImg(image) {
    let formdata = new FormData();
    formdata.append('image', image);
    formdata.append('name', this.CurrentUser.first_name + "-" + this.CurrentUser.last_name + "-" + this.CurrentUser.apportis_user_id);
    formdata.append('userId', this.CurrentUser.apportis_user_id.toString());
    return this.http.post(this.userApiUrl + "/image" ,formdata);
  }

  getProfileImage(id: number) {
    return this.http.get(this.userApiUrl + "/image/" + id);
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

  setUserId(id: string){
    localStorage.setItem("user_id", id);
  }


}
