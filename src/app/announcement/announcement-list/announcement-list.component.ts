import { Component, OnInit } from '@angular/core';
import { AnnouncementInfo } from '../announcementInfo';
import { AnnouncementService } from '../announcement.service';
import { Router, NavigationExtras } from '@angular/router';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
@Component({
  selector: 'app-announcement-list',
  templateUrl: './announcement-list.component.html',
  styleUrls: ['./announcement-list.component.css']
})
export class AnnouncementListComponent implements OnInit {

  items: any[] = [];
  announcementList: AnnouncementInfo[]=[];
  currentpage: any;
  deleteConfirm: boolean = false;
  itemTobeDeleted: AnnouncementInfo;
  delete_content_name:String;
  constructor(private announcementService: AnnouncementService, 
    private router: Router, 
    private notifier: NotifierService,
    private translateOrgSpecific: TranslateOrgSpecificPipe,) { }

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

  edit(announcement: AnnouncementInfo) {
    this.router.navigate(["/app/announcement/editannouncement",announcement.announcementId]);
  }

  delete() {
    this.announcementService.deleteAnnouncement(this.itemTobeDeleted.announcementId).subscribe(
      (data: any) => {
        this.getAnnouncementList();
        this.notifier.notify('success', this.translateOrgSpecific.transform("AnnouncementDeletedMessage"))
        this.deleteConfirm = false;
      }
    )
  }

  confirmDelete(announcement: AnnouncementInfo) {
    this.delete_content_name="("+announcement.title+") ?"
    this.deleteConfirm = true;
    this.itemTobeDeleted = announcement;
  }

  cancelDelete() {
    this.deleteConfirm = false;
  }

}
