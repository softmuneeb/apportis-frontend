import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FoxreferalService {
  private baseUrl = environment.apibaseUrl;

  constructor(private http: HttpClient) { }

 
}
