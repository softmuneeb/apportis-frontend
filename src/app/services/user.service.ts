import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private userApiUrl = environment.apibaseUrl + "/users";

  constructor(private http: HttpClient) { 

  }

  signIn(email: string, password: string) {
    return this.http.post(this.userApiUrl + "/authenticate", {
      email: email,
      password: password,
    })
  }

  signUp(firstName: string, lastName: string, email: string, password: string) {
    return this.http.post(this.userApiUrl + "/signup", {
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: password
    })
  }
}
