import { Component, OnInit, ViewChild } from '@angular/core';
import { RichTextEditorComponent, ToolbarService, LinkService, ImageService, HtmlEditorService } from '@syncfusion/ej2-angular-richtexteditor';
import { AdminService } from 'src/app/user/admin.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { AnnouncementService } from '../announcement.service';
import { AnnouncementInfo } from '../announcementInfo';
import { NotifierService } from 'angular-notifier';
import { DatePipe } from '@angular/common';
import { Constants } from 'src/app/app.constants';
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';

@Component({
  selector: 'app-edit-annoucement',
  templateUrl: './edit-annoucement.component.html',
  styleUrls: ['./edit-annoucement.component.css'],
  providers: [ToolbarService, LinkService, ImageService, HtmlEditorService]
})
export class EditAnnoucementComponent implements OnInit {

  @ViewChild('toolsRTE') public rteObj: RichTextEditorComponent;
  startDate: Date = new Date();
  endDate: Date = new Date();
  public tools: object = {
    items: ['Bold', 'Italic', 'Underline',
      'FontName', 'FontSize', 'FontColor', 'BackgroundColor',
      'LowerCase', 'UpperCase', '|',
      'Formats', 'Alignments', 'OrderedList', 'UnorderedList',
      'Outdent', 'Indent', '|',
      'CreateTable', 'CreateLink', '|', 'Undo', 'Redo']
  };

  header: any;
  clinicList: ClinicInfo[] = [];

  announcementInfo: AnnouncementInfo = new AnnouncementInfo();
  announcementTarget = [
    { 'name': (this.translateOrgSpecific.transform("Clinician")), 'targetId': "1" },
    { 'name': (this.translateOrgSpecific.transform("Client")), 'targetId': "2" },
    { 'name': (this.translateOrgSpecific.transform("Both")), 'targetId': "3" },
  ];
  constructor(private announcementService: AnnouncementService,
    private adminService: AdminService, private router: Router,
    private route: ActivatedRoute, private notifier: NotifierService, private userService: UserService,
    public datepipe: DatePipe, private translateOrgSpecific: TranslateOrgSpecificPipe
  ) { }

  ngOnInit() {
    // add a day for end date 
    this.endDate.setDate(this.endDate.getDate() + 1);

    this.header = this.route.snapshot.queryParams[''] == null ? this.translateOrgSpecific.transform("NewAnnouncement") :  this.translateOrgSpecific.transform("EditAnnouncement");
    if (this.route.snapshot.queryParams[''] != null) {
      this.getAnnouncement(this.route.snapshot.queryParams['']);
    }

    this.getClinicList();

  }

   saveAnnoucement() {
    if (this.startDate > this.endDate) {
      this.notifier.notify('error', this.translateOrgSpecific.transform("EndDateValidationMessage"));
    }
    else {
      if (this.announcementInfo.clinicsNotinAppuser != undefined && this.announcementInfo.clinicsNotinAppuser.length > 0) {
        this.announcementInfo.clinicsNotinAppuser.forEach(element => {
          this.announcementInfo.clinics.push(element);
        });
      }
      this.announcementInfo.startDate = this.datepipe.transform(new Date(this.startDate), 'yyyy-MM-dd');
      this.announcementInfo.endDate = this.datepipe.transform(new Date(this.endDate), 'yyyy-MM-dd');
      this.announcementService.createAnnouncement(this.announcementInfo).subscribe(
        (data: any) => {
          this.router.navigate(["/app/announcement"]);
          this.notifier.getConfig().behaviour.autoHide = 5000;
          this.notifier.notify('success', this.translateOrgSpecific.transform("AnnouncementCreatedMessage"))
        }
      )
    }
  }

  getAnnouncement(id: number) {
    this.announcementService.getAnnouncement(id).subscribe(
      (data: any) => {
        this.announcementInfo.announcementId = data.announcementId;
        this.announcementInfo.announcementText = data.announcementText;
        this.announcementInfo.title = data.title;
        this.announcementInfo.targetType = data.targetType.toString();
        this.announcementInfo.startDate = data.startDate;
        this.startDate = new Date(data.startDate);
        this.endDate = new Date(data.endDate);
        this.announcementInfo.clinics = data.clinics;
        this.announcementInfo.clinicsNotinAppuser = data.clinicsNotinAppuser;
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

}
