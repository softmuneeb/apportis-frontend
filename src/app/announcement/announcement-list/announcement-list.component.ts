import { Component, OnInit } from '@angular/core';
import { AnnouncementInfo } from '../announcementInfo';
import { AnnouncementService } from '../announcement.service';
import { Router, NavigationExtras } from '@angular/router';

@Component({
  selector: 'app-announcement-list',
  templateUrl: './announcement-list.component.html',
  styleUrls: ['./announcement-list.component.css']
})
export class AnnouncementListComponent implements OnInit {

  items: any[] = [];

  displayedColumns: string[] = ['title', 'startDate', 'endDate', 'action'];
  announcementList: AnnouncementInfo[];

  constructor(private announcementService: AnnouncementService, private router: Router) { }

  ngOnInit() {
    // for (let i = 1; i < 10; i++) {
    //   this.items.push({ 'name': 'item' + i, 'id': i })
    // }
    this.getAnnouncementList();
  }

  getAnnouncementList() {
    this.announcementService.getAnnouncementList().subscribe(
      (data: any) => {
        this.announcementList = data;
      }
    )
  }

  edit(announcement: AnnouncementInfo) {
    let params: NavigationExtras = {
      queryParams: {
        "": announcement.announcementId
      }
    }
    this.router.navigate(["/app/announcement/editannouncement"], params);
  }

  delete(announcement: AnnouncementInfo) {
    this.announcementService.deleteAnnouncement(announcement.announcementId).subscribe(
      (data: any) => {
        this.getAnnouncementList();
      }
    )
  }
}
