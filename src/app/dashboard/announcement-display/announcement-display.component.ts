import { Component, OnInit, Input } from '@angular/core';
import { AnnouncementInfo } from 'src/app/announcement/announcementInfo';

@Component({
  selector: 'app-announcement-display',
  templateUrl: './announcement-display.component.html',
  styleUrls: ['./announcement-display.component.css']
})
export class AnnouncementDisplayComponent implements OnInit {

  @Input()
  announcementText: string;
  @Input()
  announcementTitle: string;

  constructor () { }

  ngOnInit() {
    this.announcementText = this.announcementText.replace(/<(?:.|\n)*?>/gm, '');
  }

}
