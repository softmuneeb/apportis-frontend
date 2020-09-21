import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AnnouncementService } from 'src/app/announcement/announcement.service';
import { AnnouncementInfo } from 'src/app/announcement/announcementInfo';

@Component({
  selector: 'app-family-dashboard',
  templateUrl: './family-dashboard.component.html',
  styleUrls: ['./family-dashboard.component.css']
})
export class FamilyDashboardComponent implements OnInit {

  announcementList: AnnouncementInfo[];
  noAvailAnnouncement: boolean;

  constructor(private announcementService: AnnouncementService, private router: Router) {
  }

  ngOnInit() {
 //   this.getAnnouncementList();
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
