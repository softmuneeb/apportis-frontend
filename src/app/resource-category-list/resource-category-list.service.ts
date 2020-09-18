import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { ResourceCategoryDto } from './resource-categoryDto';

@Injectable({
    providedIn: 'root'
})
export class ResourceCategoryListService {
    private baseUrl = environment.apibaseUrl;

    constructor(private http: HttpClient) { }

    getResourcecategoryList() {
        return this.http.get(this.baseUrl + "/resources/category");
    }

    checkCategoryNameExist(categoryname) {
        return this.http.post(this.baseUrl + "/resources/checknameexist",categoryname);
    }

    checkCategorylinked(categoryname) {
        return this.http.post(this.baseUrl + "/resources/checkcategorylinked",categoryname);
    }

    saveResourceCategory(categoryInfo) {
        return this.http.post(this.baseUrl + "/resources/savecategory", categoryInfo);
    }

    deleteresourcesCategory(categoryId) {
        return this.http.delete(this.baseUrl + "/resources/deletecategory?categoryId=" + categoryId);
    }

    editResourceCategory(r_id) {
        return this.http.get(this.baseUrl + "/resources/categorydetails/" + r_id);
    }

    getResourceCategoryTypeList() {
        return this.http.get(this.baseUrl + "/resources/category/type");
    }
    

}
