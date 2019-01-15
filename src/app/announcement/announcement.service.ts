import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { AnnoucementInfo } from './announcementInfo';

@Injectable({
  providedIn: 'root'
})
export class AnnouncementService {

  private apiUrl = environment.apibaseUrl + "/announcement"

  constructor(private http: HttpClient) { }

  createAnnouncement(announcement: AnnoucementInfo) {
    return this.http.post(this.apiUrl, announcement);
  }
}
