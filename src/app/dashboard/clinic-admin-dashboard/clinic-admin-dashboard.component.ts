import { Component, OnInit } from '@angular/core';
import { AnnouncementInfo } from '../../announcement/announcementInfo';
import { AnnouncementService } from '../../announcement/announcement.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-clinic-admin-dashboard',
  templateUrl: './clinic-admin-dashboard.component.html',
  styleUrls: ['./clinic-admin-dashboard.component.css']
})
export class ClinicAdminDashboardComponent implements OnInit {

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
