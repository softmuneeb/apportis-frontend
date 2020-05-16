import { Injectable, EventEmitter } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams, HttpHeaders, HttpRequest } from '@angular/common/http';
import { AppointmentInfo } from '../schedule/AppointmentInfo';
import { AddressInfo } from './AddressInfo';
import { UserInfo } from './UserInfo';
import { SignInInfo } from '../login/signin/signinInfo';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';
import { UserToken } from '../login/UserToken';
import { UserData } from './user.data';


@Injectable({
  providedIn: 'root'
})
export class UserService {

  private _appointmentId: number;
  public get appointmentId(): number {
    return this._appointmentId;
  }
  public set appointmentId(v: number) {
    this._appointmentId = v;
  }


  private userApiUrl = environment.apibaseUrl + "/user";
  //for testing purposes
  private testUrl = environment.apibaseUrl;

  public CurrentUserAddress: AddressInfo = null;

  public userInfoLoaded = new BehaviorSubject<any>(null);
  public isReadyForEmergency: boolean = false;

  public IsOrgSwitched: boolean = false;
  public isHelpFromSignin: boolean = false;

  private _currentUser: UserData;
  get CurrentUser(): UserData {
    return this._currentUser;
  }
  set CurrentUser(user: UserData) {
    this._currentUser = user;
    this.userInfoLoaded.next(user);
  }




  constructor(private http: HttpClient) {
  }

  signIn(signinInfo: SignInInfo) {
    this.isHelpFromSignin = false;
    return this.http.post(this.userApiUrl + "/authenticate", signinInfo);
  }

  createUser(userInfo: UserInfo) {
    return this.http.post(this.userApiUrl, userInfo);
  }

  updateUser(userInfo: UserInfo, addressInfo: AddressInfo) {
    return this.http.put(this.userApiUrl, { userInfo, addressInfo });
  }

  updateUserProfile(userInfo: UserInfo, addressInfo: AddressInfo) {
    return this.http.put(this.userApiUrl + "/userprofile", { userInfo, addressInfo });
  }

  getUserProfileInfo() {
    return this.http.get(this.userApiUrl + "/profileInfo");
  }

  //this is for getting the appUser info
  getUserInfo() {
    return this.http.get(this.userApiUrl + "/Info");
  }

  //this is for getting any user info
  getAnyUserInfo(id: number) {
    return this.http.get(this.userApiUrl + "/Info/" + id);
  }
  getAddressInfo(id: number): any {
    return this.http.get(this.userApiUrl + "/address/" + id);
  }

  //delete user 
  deleteUser(id: number) {
    return this.http.delete(this.userApiUrl + "/?userid=" + id);
  }

  scheduleAppoinment(appointmentInfo: AppointmentInfo) {
    return this.http.post(this.testUrl + "/appointment", appointmentInfo);
  }

  setProfileImg(image) {
    let formdata = new FormData();
    formdata.append('image', image);
    return this.http.post(this.userApiUrl + "/image", formdata);
  }

  getProfileImage(id: number) {
    return this.http.get(this.userApiUrl + "/image/" + id);
  }

  setAuthToken(token: string) {
    //localStorage.setItem("AuthToken", token);
    sessionStorage.setItem("AuthToken", token);
  }

  getAuthToken() {
    //return localStorage.getItem("AuthToken");
    return sessionStorage.getItem("AuthToken");
  }

  setIpaddress(ip: string) {
    sessionStorage.setItem("ipaddress", ip);
  }

  getIpaddress() {
    return sessionStorage.getItem("ipaddress");
  }


  
  getUserToken(token: string) {
    return this.http.get(this.userApiUrl + "/validation/" + token);
  }

  setUserPassword(userToken: UserToken) {
    return this.http.post(this.userApiUrl + "/password", userToken);
  }

  resetUserPassword(userInfo: UserInfo) {
    return this.http.post(this.userApiUrl + "/resetpassword", userInfo);
  }
  switchOrganization(orgId: number) {
    return this.http.get(this.userApiUrl + "/switchorg/" + orgId);
  }
  switchToSysAdmin() {
    return this.http.get(this.userApiUrl + "/swittosysadmin");
  }

  public enableEmergency(enable: boolean) {
    debugger;
    this.isReadyForEmergency = enable;
    return this.http.post(this.userApiUrl + '/TeleMedicineEnable?enable=' + enable, null);
  }
  public teleMedicine(enable: boolean) {
    this.isReadyForEmergency = enable;
    return this.http.post(this.userApiUrl + '/TeleMedicineEnable?enable=' + enable, null);
  }

  

  public getSessionId(): any {
    return this.http.get(this.userApiUrl + "/SessionId");
  }

  public getUserTimezone(): any {
    return this.http.get(this.userApiUrl + "/timezone");
  }

  public getIPAddress()  
  {  
    return this.http.get("http://api.ipify.org/?format=json");  
  } 

}
