import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class ResourcesService {
  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }

  getResourceList() {
    return this.http.get(this.baseUrl + "/resources/list");
  }

  getCategoryList() {
    return this.http.get(this.baseUrl + "/resources/categorylist");
  }

  getTargetList() {
    return this.http.get(this.baseUrl + "/resources/target");
  }

  saveResource(resourceInfo) {

    //convert Formdata format
    const details = new FormData();
    details.append('documentTitle', resourceInfo.documentTitle);
    details.append('description', resourceInfo.description);
    details.append('resourceFile', resourceInfo.resourceFile);
    details.append('categoryCd', resourceInfo.categoryCd);
    details.append('targetTypeId', resourceInfo.targetTypeId);
    resourceInfo.clinicId.forEach(element => {
      details.append('clinicId', JSON.stringify(element));
    });

    return this.http.post(this.baseUrl + "/resources/save", details);

  }

  editResource(r_id) {

    return this.http.get(this.baseUrl + "/resources/details/" + r_id);

  }

  deleteresources(resourceId, docUrl) {
    return this.http.delete(this.baseUrl + '/resources/delete?resourceId=' + resourceId + "&docUrl=" + docUrl);
  }
  updateResource(rid, resourceInfo) {
    return this.http.put(this.baseUrl + "/resources/update/" + rid, resourceInfo);

  }
  getUrl(fileurl) {
    return this.http.get(this.baseUrl + '/resources/url?docurl=' + fileurl);
  }

  getFoodandShelterDetails(c_id) {
    return this.http.get(this.baseUrl + "/resources/foodandshelters?c_id=" + c_id);
    
  }

  getCountyEmergencyInfo(c_id) {
    return this.http.get(this.baseUrl + "/resources/countyemergencyinfo?c_id=" + c_id);
  }

  getagencyTypelist() {
    return this.http.get(this.baseUrl + "/resources/agencytype");
  }
  
  getFoodandShelterDetailsAgency(c_id,agencyt_id) {
    return this.http.get(this.baseUrl + "/resources/agencyfoodandshelters?c_id=" + c_id + "&agencyt_id=" +agencyt_id);
    
  }
}
