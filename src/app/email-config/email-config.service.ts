import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class EmailConfigService {

  public orgApiUrl = environment.apibaseUrl + "/organization";
  
  constructor(private http: HttpClient) {

   }

  getEmailList() {
    return this.http.get(this.orgApiUrl + "/emailConfigurationlist");
  }

  updateEmailConfig(id, emailInfo) {
    return this.http.put(this.orgApiUrl + "/updateemailconfig/" + id, emailInfo);
  }

  deleteEmailConfig(id) {
    return this.http.delete(this.orgApiUrl + '/deleteemailconfig?id=' + id );
  }

  getEmailConfig(id){
    return this.http.get(this.orgApiUrl + '/emailConfigurationId?id=' + id );
  }
  
  getemailOrganizationList() {
    return this.http.get(this.orgApiUrl + "/emailorganizationlist");
  }

}
