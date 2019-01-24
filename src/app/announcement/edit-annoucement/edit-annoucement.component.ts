import { Component, OnInit, ViewChild } from '@angular/core';
import { RichTextEditorComponent, ToolbarService, LinkService, ImageService, HtmlEditorService } from '@syncfusion/ej2-angular-richtexteditor';
import { AdminService } from 'src/app/user/admin.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { AnnouncementService } from '../announcement.service';
import { AnnouncementInfo } from '../announcementInfo';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-edit-annoucement',
  templateUrl: './edit-annoucement.component.html',
  styleUrls: ['./edit-annoucement.component.css'],
  providers: [ToolbarService, LinkService, ImageService, HtmlEditorService]
})
export class EditAnnoucementComponent implements OnInit {

  @ViewChild('toolsRTE') public rteObj: RichTextEditorComponent;
  public tools: object = {
    items: ['Bold', 'Italic', 'Underline',
      'FontName', 'FontSize', 'FontColor', 'BackgroundColor',
      'LowerCase', 'UpperCase', '|',
      'Formats', 'Alignments', 'OrderedList', 'UnorderedList',
      'Outdent', 'Indent', '|',
      'CreateTable', 'CreateLink', '|', 'Undo', 'Redo']
  };
  // public maxLength: number = 1000;
  // public textArea: HTMLElement;
  // public myCodeMirror: any;

  // ngAfterViewInit(): void {
  //   let rteObj: RichTextEditorComponent = this.rteObj;
  //   setTimeout(() => { this.textArea = rteObj.contentModule.getEditPanel() as HTMLElement; }, 600);
  // }

  clinicList: ClinicInfo[] = [];

  announcementInfo: AnnouncementInfo = new AnnouncementInfo();

  constructor(private announcementService: AnnouncementService, private adminService: AdminService, private router: Router, private route: ActivatedRoute, private notifier: NotifierService) { }

  ngOnInit() {
    if (this.route.snapshot.queryParams[''] != null) {
      this.getAnnouncement(this.route.snapshot.queryParams['']);
    }
    this.getClinicList();
  }

  saveAnnoucement() {
      this.announcementService.createAnnouncement(this.announcementInfo).subscribe(
      (data: any) => {
        this.router.navigate(["/app/announcement"]);
        this.notifier.notify('success', 'Announcement has been created')
      }
    )
  }

  getAnnouncement(id: number) {
    this.announcementService.getAnnouncement(id).subscribe(
      (data: any) => {
        this.announcementInfo.announcementId = data.announcementId;
        this.announcementInfo.announcementText = data.announcementText;
        this.announcementInfo.title = data.title;
        this.announcementInfo.targetType = data.targetType;
        this.announcementInfo.startDate = data.startDate;
        this.announcementInfo.endDate = data.endDate;
      }
    )
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
      }
    )
  }

  // showClinicList() {
  //   if (this.announcementInfo.targetType == 1) {
  //     this.getClinicList();
  //   }
  //   else {
  //     this.showClinicField = false;
  //   }
  // }
}
