import { Component, OnInit } from '@angular/core';
import { AnnouncementService } from '../../announcement/announcement.service';
import { Router } from '@angular/router';
import { AnnouncementInfo } from '../../announcement/announcementInfo';

@Component({
  selector: 'app-organization-admin-dashboard',
  templateUrl: './organization-admin-dashboard.component.html',
  styleUrls: ['./organization-admin-dashboard.component.css']
})
export class OrganizationAdminDashboardComponent implements OnInit {

  announcementList: AnnouncementInfo[];

  constructor(private announcementService: AnnouncementService, private router: Router) { }

  ngOnInit() {
    this.getAnnouncementList();
  }

  getAnnouncementList() {
    this.announcementService.getAnnouncementList().subscribe(
      (data: any) => {
        this.announcementList = data;
      }
    );
  }
}
