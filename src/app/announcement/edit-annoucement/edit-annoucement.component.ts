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
import { OrgService } from 'src/app/organization/org.service';
import { ResourcesService } from 'src/app/resources/resources.service';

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

  header: any = this.translateOrgSpecific.transform("NewAnnouncement");
  clinicList: ClinicInfo[] = [];

  announcementInfo: AnnouncementInfo = new AnnouncementInfo();
  announcementTarget: any[] = [];
  is_university: boolean = false;
  anouncementId: number = 0;
  constructor(private announcementService: AnnouncementService,
    private adminService: AdminService, private router: Router,
    private route: ActivatedRoute, private notifier: NotifierService, private userService: UserService,
    public datepipe: DatePipe, private translateOrgSpecific: TranslateOrgSpecificPipe,
    private orgService: OrgService, private resourceService: ResourcesService
  ) { }

  ngOnInit() {
    // add a day for end date 
    this.endDate.setDate(this.endDate.getDate() + 1);

    this.route.params.subscribe(param => {

      if (param['id']) {
        this.anouncementId = param['id'];
        this.header = this.translateOrgSpecific.transform("EditAnnouncement");
      }
    });
    this.getOrgType();

  }

  getTargetList() {
    this.resourceService.getTargetList().subscribe((list: any) => {
      if (list) {
        list.forEach(element => {
          element.value = this.translateOrgSpecific.transform(element.value);
          if (this.is_university) {

            if (element.value != Constants.Both) {
              this.announcementTarget.push(element);
            }
          }
          else {
            if (element.value != Constants.All && element.value != Constants.Family) {
              this.announcementTarget.push(element);
            }


          }


        });
      }
      this.getClinicList();



    });
  }

  getOrgType() {
    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        if (data.organizationType == Constants.University) {
          this.is_university = true;
        }
        else {
          this.is_university = false;
        }

        this.getTargetList();

      });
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
        this.announcementInfo.targetType = data.targetType;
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
        if (this.anouncementId > 0) {
          this.getAnnouncement(this.anouncementId);

        }
      }
    );
  }

}
