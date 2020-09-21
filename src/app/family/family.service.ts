import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { UserInfo } from '../user/UserInfo';

@Injectable({
  providedIn: 'root'
})
export class FamilyService {

  private familyApiUrl = environment.apibaseUrl + "/family";
  private userApiUrl = environment.apibaseUrl + "/user";

  constructor(private http: HttpClient) { }

  getFamilyList(firstname: string, lastname: string) {
    let formdata = new FormData();
    formdata.append('firstname', firstname);
    formdata.append('lastname', lastname);
    console.log(this.familyApiUrl,'url')
    return this.http.post(this.familyApiUrl + "/familylist", formdata);
  }


  createFamily(familyInfo: UserInfo) {
    console.log(familyInfo,'familyInfo')
    return this.http.post(this.familyApiUrl + "/savefamily", familyInfo);
  }

  deleteFamilyUser(id: number) {
    return this.http.delete(this.familyApiUrl + "/?userid=" + id);
  }

  getFamilyUserInfo(id: number) {
    return this.http.get(this.familyApiUrl + "/familyInfo/" + id);
  }
}
