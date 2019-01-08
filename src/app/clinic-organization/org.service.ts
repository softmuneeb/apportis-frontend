
import { Injectable, EventEmitter } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, HttpParams, HttpHeaders, HttpRequest } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';


@Injectable({
  providedIn: 'root'
})
export class OrgService {
  public orgApiUrl = environment.apibaseUrl + "/organization";
  orgId: any=0;

  constructor(private http: HttpClient) {
  }
  getOrganizationList() {
    return this.http.get(this.orgApiUrl + "/organizationlist");
  }
  getOrganizationDetails(id: any) {
    this.orgId = id;
    return this.http.get(this.orgApiUrl + "/organizationdetails" + id);
  }
  saveOrganization(orgName: string) {
    const details = { ClinicalOrgId: this.orgId, ClinicalOrgName: orgName };
    return this.http.post(this.orgApiUrl + "/SaveClinicalOrganisation", details);
  }
}
