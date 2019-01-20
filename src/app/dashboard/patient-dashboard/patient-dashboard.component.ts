import { Component, OnInit } from '@angular/core';
//import { DomSanitizer } from '@angular/platform-browser';
//import { VideoCallService } from '../../common/video-call.service';
import { AnnouncementService } from 'src/app/announcement/announcement.service';
import { AnnouncementInfo } from 'src/app/announcement/announcementInfo';
import { Router, ActivatedRoute } from '@angular/router';
//import { Router } from '@angular/router';

@Component({
  selector: 'app-patient-dashboard',
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.css']
})


export class PatientDashboardComponent implements OnInit {

  announcementList: AnnouncementInfo[];

  constructor(private announcementService: AnnouncementService, private router: Router) {
    console.log('Constructor');
  }

  ngOnInit() {
    this.getAnnouncementList();
  }

  getAnnouncementList() {
    this.announcementService.getAnnouncementList().subscribe(
      (data: any) => {
        this.announcementList = data;
      }
    )
  }
}
