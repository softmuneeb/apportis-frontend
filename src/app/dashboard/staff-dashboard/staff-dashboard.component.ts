import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AnnouncementService } from 'src/app/announcement/announcement.service';
import { AnnouncementInfo } from 'src/app/announcement/announcementInfo';

@Component({
  selector: 'app-staff-dashboard',
  templateUrl: './staff-dashboard.component.html',
  styleUrls: ['./staff-dashboard.component.css']
})
export class StaffDashboardComponent implements OnInit {

  constructor(private announcementService: AnnouncementService, private router: Router) {}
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
