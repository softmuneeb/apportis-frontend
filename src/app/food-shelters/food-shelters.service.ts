import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class FoodSheltersService {

  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }


  deleteFoodShelterAgency(agencyId: number) {
    return this.http.delete(this.baseUrl + "/resources/food-shelters/delete?agencyId=" + agencyId);

  }
  SaveFoodAndShelters(FoodandShelterdata) {

    return this.http.post(this.baseUrl + '/resources/food-shelters/save', FoodandShelterdata);

  }

  getAgencyDetailsByid(agencyId) {

    return this.http.get(this.baseUrl + "/resources/food-shelters/details?agencyId=" + agencyId);

  }


}

