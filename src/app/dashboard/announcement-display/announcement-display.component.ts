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

  announcementBodyId: string;

  constructor () { }

  ngOnInit() {
    this.announcementBodyId = this.announcementTitle.replace(/\s/g, "") + this.announcementId;
  }

  ngAfterViewInit() {
    this.createElementFromHTML(this.announcementText);
  }

  createElementFromHTML(htmlString) {
    var template = document.createElement('template');
    htmlString = htmlString.trim();
    template.innerHTML = htmlString;
    return document.getElementById(this.announcementBodyId).appendChild(template.content.firstChild); 
  }
}
