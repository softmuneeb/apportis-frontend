import { Component, OnInit, ViewChild } from '@angular/core';
import { RichTextEditorComponent, ToolbarService, LinkService, ImageService, HtmlEditorService } from '@syncfusion/ej2-angular-richtexteditor';
import { AdminService } from 'src/app/user/admin.service';
import { Router, ActivatedRoute } from '@angular/router';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { AnnouncementService } from '../announcement.service';
import { AnnouncementInfo } from '../announcementInfo';
import { NotifierService } from 'angular-notifier';
import { NgbDateStruct, NgbCalendar, NgbDatepicker, NgbDate } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-edit-annoucement',
  templateUrl: './edit-annoucement.component.html',
  styleUrls: ['./edit-annoucement.component.css'],
  providers: [ToolbarService, LinkService, ImageService, HtmlEditorService]
})
export class EditAnnoucementComponent implements OnInit {

  @ViewChild('toolsRTE') public rteObj: RichTextEditorComponent;
  startDate: NgbDate | null;
  endDate: NgbDate | null;
  sdate: Date;
  edate: Date;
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
    { 'name': ("Clinician"), 'targetId': "1" },
    { 'name': ("Patient"), 'targetId': "2" },
    { 'name': ("Both"), 'targetId': "3" },
  ];
  constructor(private announcementService: AnnouncementService,
    private calendar: NgbCalendar,
    private adminService: AdminService, private router: Router, private route: ActivatedRoute, private notifier: NotifierService) { }

  ngOnInit() {

    this.startDate = this.calendar.getToday() ; // intilisation
    this.endDate = this.calendar.getNext(this.startDate, 'd', 1);
    this.header = this.route.snapshot.queryParams[''] == null ? "New Announcement" : "Edit Announcement";
    if (this.route.snapshot.queryParams[''] != null) {
      this.getAnnouncement(this.route.snapshot.queryParams['']);
    }

    this.getClinicList();
  }

  saveAnnoucement() {
    let startdate: Date;
    let endDate: Date;
    startdate = new Date(this.startDate.year, this.startDate.month - 1, this.startDate.day + 1);
    endDate = new Date(this.endDate.year, this.endDate.month - 1, this.endDate.day + 1);

    this.announcementInfo.startDate = startdate;
    this.announcementInfo.endDate = endDate;
    debugger;
    if (this.announcementInfo.startDate > this.announcementInfo.endDate) {
      this.notifier.getConfig().behaviour.autoHide = false;
      this.notifier.notify('error', 'End Date should be greater than start date');
    }
    else {
      this.announcementService.createAnnouncement(this.announcementInfo).subscribe(
        (data: any) => {
          this.router.navigate(["/app/announcement"]);
          this.notifier.getConfig().behaviour.autoHide = 5000;
          this.notifier.notify('success', 'Announcement has been created')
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
        this.sdate = new Date(data.startDate);
        this.startDate = new NgbDate(this.sdate.getFullYear(), this.sdate.getMonth() + 1, this.sdate.getDate());
        this.edate = new Date(data.endDate);
        this.endDate = new NgbDate(this.edate.getFullYear(), this.edate.getMonth() + 1, this.edate.getDate());
        this.announcementInfo.clinics = data.clinics;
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
