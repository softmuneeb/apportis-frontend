import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { UserInfo } from '../user/UserInfo';

@Injectable({
  providedIn: 'root'
})
export class FamilyService {

  private familyApiUrl = environment.apibaseUrl + '/family';
  private userApiUrl = environment.apibaseUrl + '/user';

  constructor(private http: HttpClient, public datepipe: DatePipe) { }

  getFamilyList(firstname: string, lastname: string, status: string) {
    const formdata = new FormData();
    formdata.append('firstname', firstname);
    formdata.append('lastname', lastname);
    formdata.append('status', status);
    return this.http.post(this.familyApiUrl + '/familylist', formdata);
  }

  createFamily(familyInfo: UserInfo) {
    return this.http.post(this.familyApiUrl + '/savefamily', familyInfo);
  }

  deleteFamilyUser(id: number) {
    const loginTime = this.datepipe.transform(new Date(), 'yyyy-MM-ddTHH:mm');
    return this.http.delete(this.familyApiUrl + '/?userid=' + id + '&loginTime=' + loginTime);
  }

  getFamilyUserInfo(id: number) {
    return this.http.get(this.familyApiUrl + '/familyInfo/' + id);
  }
}
