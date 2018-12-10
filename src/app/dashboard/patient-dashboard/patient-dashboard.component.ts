import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { VideoCallService } from 'src/app/services/video-call.service';

@Component({
  selector: 'app-patient-dashboard',
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.css']
})
export class PatientDashboardComponent implements OnInit {

  public username: string;
  public password: string;
  public receiver: string;
  public launchURL: any;

  constructor(private service: VideoCallService, private sanitizer: DomSanitizer) { }

  ngOnInit() {
  }

  initCall() {
    this.service.initCall(this.username, this.password, this.receiver).subscribe(res => {window.open(res.data[0])});

  }

}
