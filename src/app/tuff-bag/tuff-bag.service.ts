import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TuffBagService {

  private tuffbagbaseUrl = environment.apibaseUrl + '/tuffbag';
  baseUrl = environment.apibaseUrl;
  public orgApiUrl = environment.apibaseUrl + '/organization';

  constructor(private http: HttpClient) { }

  public Save(Data: any) {
    return this.http.post(this.tuffbagbaseUrl, Data);
  }

  public getTuffBagList(tuffBagFilterInfo: any) {

    return this.http.post(this.tuffbagbaseUrl + '/list ', tuffBagFilterInfo);

  }
  public delete(tuffbagId: any) {
    return this.http.delete(this.tuffbagbaseUrl + '?tuffbagId= ' + tuffbagId);

  }
  public getTuffBagDetailsbyid(tuffbagId: any) {
    return this.http.get(this.tuffbagbaseUrl + '?tuffbagId= ' + tuffbagId);

  }
  public view(tuffbagId: any) {
    return this.http.get(this.tuffbagbaseUrl + '/view?tuffbagId= ' + tuffbagId);
  }

  getClinicList() {
    return this.http.get(this.orgApiUrl + '/clinic/all');
  }
  GetAllClinicianListByOrgid() {
    return this.http.get(this.orgApiUrl + '/counselor/SocialWorker/ByOrgId');
  }
  public getStudentgradelist() {
    const All = "All"
    return this.http.get(this.baseUrl + '/referral/studentGrade/list?issueCategoryName=' + All);
  }


}
