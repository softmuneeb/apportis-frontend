import { DatePipe } from '@angular/common';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class BulkDataUploadService {

  private baseUrl = environment.apibaseUrl;


  constructor(private http: HttpClient, public datepipe: DatePipe) { }

  getuserRolelist() {
    return this.http.get(this.baseUrl + '/bulkUpload/getUserRoleList');

  }
  getUplaodDetails() {
    return this.http.get(this.baseUrl + '/bulkUpload/list');

  }
  RefreshCurrentRow(processRequestId) {
    return this.http.get(this.baseUrl + '/bulkUpload/refresh?processRequestId=' + processRequestId);
  }
  DownloadSample(roleId) {
    return this.http.get(this.baseUrl + '/bulkUpload/download?roleId=' + roleId, {
      reportProgress: true,
      responseType: 'blob'
    });

  }


  uploadBulkData(uploadFor, docUrl, selectedFile) {

    // convert Formdata format
    const details = new FormData();
    details.append('uploadFor', uploadFor);
    details.append('fileUrl', docUrl);
    details.append('selectedFile', selectedFile);

    return this.http.post(this.baseUrl + '/bulkUpload/upload', details);

  }


}



