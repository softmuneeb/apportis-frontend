import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AnnouncementService } from 'src/app/announcement/announcement.service';
import { AnnouncementInfo } from 'src/app/announcement/announcementInfo';

@Component({
  selector: 'app-socialworkerdashboard',
  templateUrl: './socialworkerdashboard.component.html',
  styleUrls: ['./socialworkerdashboard.component.css']
})
export class SocialworkerdashboardComponent implements OnInit {

  constructor(private announcementService: AnnouncementService, private router: Router) { }
  announcementList: AnnouncementInfo[];
  noAvailAnnouncement: boolean;
  ngOnInit() {

    this.getAnnouncementList();

  }

  getAnnouncementList() {
    this.announcementService.getAnnouncementList().subscribe(
      (data: any) => {
        this.announcementList = data;
        this.announcementList.length == 0 ? this.noAvailAnnouncement = true : this.noAvailAnnouncement = false;
      }
    )
  }
}
