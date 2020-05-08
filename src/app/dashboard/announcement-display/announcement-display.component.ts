import { Component, OnInit, Input, AfterViewInit } from '@angular/core';
import { AnnouncementInfo } from 'src/app/announcement/announcementInfo';

@Component({
  selector: 'app-announcement-display',
  templateUrl: './announcement-display.component.html',
  styleUrls: ['./announcement-display.component.css']
})
export class AnnouncementDisplayComponent implements OnInit, AfterViewInit {

  @Input()
  announcementText: string;
  @Input()
  announcementTitle: string;
  @Input()
  announcementId: string;
  @Input()
  startdate: any;

  announcementBodyId: string;

  constructor () { }

  ngOnInit() {
    this.announcementBodyId = 'A' + this.announcementId;
  }

  ngAfterViewInit() {
    this.createElementFromHTML(this.announcementText);
  }

  createElementFromHTML(htmlString) {
    var template = document.createElement('template');
    htmlString = htmlString.trim();
    template.innerHTML = htmlString;
    var childNodes = Array.from(template.content.childNodes);
    for (let node of childNodes) {
      document.getElementById(this.announcementBodyId).appendChild(node);
    } 
  }
}
