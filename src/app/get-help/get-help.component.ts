import { Component, OnInit } from '@angular/core';
import { VideoCallService } from '../services/video-call.service';
import { debug } from 'util';


@Component({
  selector: 'app-get-help',
  templateUrl: './get-help.component.html',
  styleUrls: ['./get-help.component.css']
})
export class GetHelpComponent implements OnInit {

  public username: string;
  public password: string;

  public receiver: string;

  constructor(private service: VideoCallService) { }

  ngOnInit() {
  }

  initCall() {  
    this.service.initCall(this.username, this.password, this.receiver).subscribe(res => (window.open(res.data[0])));
  }

}
