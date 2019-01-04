import { Injectable, EventEmitter } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams, HttpHeaders, HttpRequest } from '@angular/common/http';
import { AppointmentInfo } from '../schedule/AppointmentInfo';
import { AddressInfo } from './AddressInfo';
import { UserInfo } from './UserInfo';
import { SignInInfo } from '../login/signin/signinInfo';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private userApiUrl = environment.apibaseUrl + "/user";
  //for testing purposes
  private testUrl = environment.apibaseUrl;

  public CurrentUserAddress: AddressInfo = null;

  private userInfoLoader = new BehaviorSubject<any>(null);
  public userInfoLoaded = this.userInfoLoader.asObservable();

  private _currentUser: any;
  get CurrentUser(): any {
    return this._currentUser;
  }
  set CurrentUser(user: any) {
    this._currentUser = user;
    this.userInfoLoader.next(user);
  }

  constructor(private http: HttpClient) {
  }

  signIn(signinInfo: SignInInfo) {
    return this.http.post(this.userApiUrl + "/authenticate", signinInfo);
  }

  createUser(userInfo: UserInfo) {
    return this.http.post(this.userApiUrl, userInfo);
  }

  updateUser(userInfo: UserInfo, addressInfo: AddressInfo) {
    return this.http.put(this.userApiUrl, { userInfo, addressInfo });
  }

  updateUserProfile(userInfo: UserInfo, addressInfo: AddressInfo) {
    return this.http.put(this.userApiUrl+"/userprofile", { userInfo, addressInfo });
  }

  getUserProfileInfo() {
    return this.http.get(this.userApiUrl + "/profileInfo");
  }

  //this is for getting the appUser info
  getUserInfo() {
    return this.http.get(this.userApiUrl + "/Info");
  }

  //this is for getting any user info
  getAnyUserInfo(id: number){
    return this.http.get(this.userApiUrl + "/Info/" + id);
  }
  getAddressInfo(id: number): any {
    return this.http.get(this.userApiUrl + "/address/" + id);
  }

  scheduleAppoinment(appointmentInfo: AppointmentInfo) {
    return this.http.post(this.testUrl + "/appointment", appointmentInfo);
  }

  getAppointment() {
    return this.http.get(this.userApiUrl + "/appointment");
  }

  setProfileImg(image) {
    let formdata = new FormData();
    formdata.append('image', image);
    formdata.append('name', this.CurrentUser.firstName + "-" + this.CurrentUser.lastName + "-" + this.CurrentUser.apportisUserId);
    formdata.append('userId', this.CurrentUser.apportisUserId.toString());
    return this.http.post(this.userApiUrl + "/image", formdata);
  }

  getProfileImage(id: number) {
    return this.http.get(this.userApiUrl + "/image/" + id);
  }

  setAuthToken(token: string) {
    localStorage.setItem("AuthToken", token);
  }

  getAuthToken() {
    return localStorage.getItem("AuthToken");
  }

  setUserName(username: string) {
    localStorage.setItem("username", username);
  }

  setUserId(id: string) {
    localStorage.setItem("user_id", id);
  }

}
