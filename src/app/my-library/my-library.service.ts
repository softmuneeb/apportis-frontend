import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';




@Injectable({
  providedIn: 'root'
})
export class MyLibraryService {
  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }


  


  getCategoryList() {
    return this.http.get(this.baseUrl + "/resources/categorylist");
  }






  getUrl(fileurl,type) {
    return this.http.get(this.baseUrl + '/resources/url?docurl=' + fileurl + "&type=" + type);
  }

  getFoodandShelterDetails(c_id,agencyTypeId) {
    return this.http.get(this.baseUrl + "/resources/food/shelters?c_id=" + c_id + "&agency_type_id=" +agencyTypeId);
    
  }

  getCountyEmergencyInfo(c_id) {
    return this.http.get(this.baseUrl + "/resources/countyemergencyinfo?c_id=" + c_id);
  }

  getagencyTypelist() {
    return this.http.get(this.baseUrl + "/resources/agencytype");
  }
  
// Client-Library 

  getResourceType(){
    return this.http.get(this.baseUrl + "/resources/type");


  }

  getInternalResourcecategory() {
    return this.http.get(this.baseUrl + "/resources/category/internal");
}

getExternalResourcecategory() {
  return this.http.get(this.baseUrl + "/resources/category/external");
}

getLibraryDocsList(participantId) {
  return this.http.get(this.baseUrl + "/resources/library/doclist/"+ participantId);
}


saveParticipantDocs(resourceInfo) {

  //convert Formdata format
  const details = new FormData();
  details.append('documentTitle', resourceInfo.documentTitle);
  details.append('description', resourceInfo.description);
  details.append('resourceFile', resourceInfo.resourceFile);
  details.append('categoryCd', resourceInfo.categoryCd);
  return this.http.post(this.baseUrl + "/resources/library/save", details);

}

updateParticipantDocs(rid, resourceInfo) {
    return this.http.put(this.baseUrl + "/resources/library/update/" + rid, resourceInfo);

  }

  editClientDoc(r_id) {

    return this.http.get(this.baseUrl + "/resources/library/details/" + r_id);

  }
  deleteLibraryResources(resourceId, docUrl) {
    return this.http.delete(this.baseUrl + '/resources/library/delete?docId=' + resourceId + "&docUrl=" + docUrl);
  }
  
}
