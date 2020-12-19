import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MoveResourceService {

  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }

  pushResource(pushResourceList, orgId){
    return this.http.post(this.baseUrl + '/resources/push?orgId=' + orgId, pushResourceList);
  }
  
}
