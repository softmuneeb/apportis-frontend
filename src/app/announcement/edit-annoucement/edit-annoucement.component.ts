import { Component, OnInit, ViewChild } from '@angular/core';
import { RichTextEditorComponent, ToolbarService, LinkService, ImageService, HtmlEditorService } from '@syncfusion/ej2-angular-richtexteditor';
import { AdminService } from 'src/app/user/admin.service';
import { Router } from '@angular/router';
import { ClinicInfo } from 'src/app/clinic/ClinicInfo';
import { AnnouncementService } from '../announcement.service';
import { AnnoucementInfo } from '../announcementInfo';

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

  showClinicField: boolean = false;
  clinicList: ClinicInfo[] = [];

  startDt: Date = new Date('2018-12-24');
  endDt: any;

  announcementInfo: AnnoucementInfo = new AnnoucementInfo();

  constructor(private announcementService: AnnouncementService, private adminService: AdminService, private router: Router) { }

  ngOnInit() {
  }

  saveAnnoucement() {
    console.log(this.startDt);
    console.log(this.endDt);
    this.announcementService.createAnnouncement(this.announcementInfo).subscribe(
      (data: any) => {

      }
    )
  }

  getClinicList() {
    this.adminService.getClinicList().subscribe(
      (data: any) => {
        this.clinicList = data;
        this.showClinicField = true;
      }
    )
  }

  showClinicList() {
    if (this.announcementInfo.targetType == 1) {
      this.getClinicList();
    }
    else {
      this.showClinicField = false;
    }
  }
}
