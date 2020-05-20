import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  public reportApiUrl = environment.apibaseUrl + "/report";

  constructor(private http: HttpClient) { }

  getReportTypeList() {
    return this.http.get(this.reportApiUrl + "/reportType");
  }

}
