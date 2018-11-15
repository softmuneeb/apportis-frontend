import { Component, OnInit } from '@angular/core';
import { VideoCallService} from '../services/video-call.service'
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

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
