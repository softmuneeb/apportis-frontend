import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { UserInfo } from '../models/UserInfo';
import { signinInfo } from '../models/signinInfo';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private userApiUrl = environment.apibaseUrl + "/users";

  public CurrentUser:UserInfo = null;

  constructor(private http: HttpClient) { 

  }

  signIn(signinInfo: signinInfo) {
    return this.http.post(this.userApiUrl + "/authenticate", signinInfo);
  }

  signUp(userInfo: UserInfo) {
    
    return this.http.post(this.userApiUrl + "/create", userInfo);
  }

  updateUser(userInfo: UserInfo) {
    return this.http.post(this.userApiUrl + "/update", userInfo);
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
