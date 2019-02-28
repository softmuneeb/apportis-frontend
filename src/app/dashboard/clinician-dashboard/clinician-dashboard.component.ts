import { Component, OnInit } from '@angular/core';
import { AnnouncementService } from '../../announcement/announcement.service';
import { Router, ActivatedRoute } from '@angular/router';
import { AnnouncementInfo } from '../../announcement/announcementInfo';

@Component({
  selector: 'app-clinician-dashboard',
  templateUrl: './clinician-dashboard.component.html',
  styleUrls: ['./clinician-dashboard.component.css']
})
export class ClinicianDashboardComponent implements OnInit {

  announcementList: AnnouncementInfo[];
  noAvailAnnouncement: boolean;
  
  constructor(private announcementService: AnnouncementService, private router: Router) { }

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
