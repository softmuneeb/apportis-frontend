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

  // public username: string;
  // public password: string;
  // public receiver: string;
  // public launchURL: any;

  announcementList: AnnouncementInfo[];

  constructor(private announcementService: AnnouncementService, private router: Router, private route: ActivatedRoute) {
    route.params.subscribe(val => this.ngOnInit())
    console.log('Constructor');
  }

  ngOnInit() {
    console.log('ngOnInit...');
  //  this.getAnnouncementList();
   // this.testMethod();
  }

  // initCall() {
  //   this.service.initCall(this.username, this.password, this.receiver).subscribe(res => {window.open(res.data[0])});

  // }
  getAnnouncementList() {
    // this.announcementService.getAnnouncementList().subscribe(
    //   (data: any) => {
    //     this.announcementList = data;
    //   }
    // )
    console.log("here");
  }
  
  testMethod() {
    console.log("here2")
  }
}
