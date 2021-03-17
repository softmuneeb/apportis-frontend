import { Component, Input, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModalOptions, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NewCaseComponent } from 'src/app/common/new-case/new-case.component';
import { NotifierService } from 'angular-notifier';
import { Constants } from 'src/app/app.constants';
import { TranslateOrgSpecificPipe } from 'src/app/common/pipes/translate-org-specific.pipe';
import { UserService } from 'src/app/user/user.service';
import { AddNotesPopupComponent } from 'src/app/user/profile/add-notes-popup/add-notes-popup.component';
import { CaseActionComponent } from 'src/app/user/profile/case-action/case-action.component';
import { OrgService } from 'src/app/organization/org.service';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-participant-profile',
  templateUrl: './participant-profile.component.html',
  styleUrls: ['./participant-profile.component.css']
})
export class ParticipantProfileComponent implements OnInit {
  @Input() participantId: number;

  modalOption: NgbModalOptions = {};
  selectedIndex: number = 0;
  patientId: number = 0;
  patientDetails: any;
  fullName: string;
  age: number;
  gender: string;
  caseDetailsList: any[] = [];
  caseDetails: any[] = [];
  caseName: string;
  caseCode: string;
  caseNotes: any[] = [];
  caseId: number = 0;
  countyId: number;
  closeConfirm: boolean = false;
  caseTobeClosed: any;
  isButtonDisabled: boolean = false;
  caseQuestionAndAnswer: any[] = [];
  assistanceHistory: any[] = [];
  profileImageUrl: string;
  username: string;
  isCaseManagement: boolean = false;
  role: string;
  orgLogoImageUrl: string;
  constructor(private router: Router
    , private modalService: NgbModal
    , private route: ActivatedRoute
    , private userService: UserService
    , private notifier: NotifierService
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private orgService: OrgService
    , private titleService: Title) { }

  ngOnInit() {
    //set title
    this.titleService.setTitle(this.translateOrgSpecific.transform("ClientProfile") + " | "+this.translateOrgSpecific.transform("PageTitle"));
    this.route.params.subscribe(params => {
      this.patientId = params['id'];
      if (this.patientId == 0 || this.patientId == undefined || this.patientId == null) {
        if (this.participantId > 0)
          this.patientId = this.participantId;
      }
      this.getParicipantDetails();
      this.getParicipantCaseDetails();
      this.getOrganizationDetails();
      this.GetUserDetails();
    })
  }

  GetUserDetails() {
    this.userService.getUserInfo().subscribe((info: any) => {
      this.username = info.firstName + ' ' + info.lastName;
      if (info.isCaseManagement) {
        this.isCaseManagement = true;
      }
      else {
        this.isCaseManagement = false;
      }
      if (this.username.length > 35) {
        this.username = this.username.substring(0, 35);
      }
      this.role = info.roles[0];
      this.role = this.translateOrgSpecific.transform(this.role);

      this.profileImageUrl = info.profileImageUrl;
      this.userService.CurrentUser = info;
    });
  }

  getParicipantDetails() {
    this.userService.getParicipantDetails(this.patientId).subscribe((result: any) => {
      if (result) {
        if (result.questionAndAnswer.length > 0) {

        }

        this.patientDetails = result;
        this.fullName = result.firstName + ' ' + result.lastName;
        this.age = result.age;
        this.gender = result.gender;
        this.profileImageUrl = result.profileUrl;

      }
    })
  }

  getParicipantCaseDetails() {
    this.userService.getParicipantCaseDetails(this.patientId).subscribe((result: any) => {
      if (result.length != 0) {
        this.caseDetailsList = result;
        this.caseDetailsList.forEach(element => {
          var temp = new Date(element.create_ts).toLocaleString("en-US")
          element.create_ts = new Date(temp + ' UTC');
          if (element.assistanceHistory) {
            element.assistanceHistory.forEach(element => {
              var temp = new Date(element.createTs).toLocaleString("en-US")
              element.createTs = new Date(temp + ' UTC');
            });
          }
          if (element.notesArray) {
            element.notesArray.forEach(element => {
              var temp = new Date(element.noteDate).toLocaleString("en-US")
              element.noteDate = new Date(temp + ' UTC');
            });
          }
        });
        this.initialTabData(this.selectedIndex)
      }
    })
  }

  initialTabData(i) {
    this.caseDetails = this.caseDetailsList[i].questionAndAnswer;
    this.caseCode = this.caseDetailsList[i].case_number;
    this.caseName = this.caseDetailsList[i].issueCategoryName;
    this.caseNotes = this.caseDetailsList[i].notesArray;
    if (this.caseDetailsList[i].assistanceHistory && this.caseDetailsList[i].assistanceHistory.length > 0) {
      this.assistanceHistory = this.caseDetailsList[i].assistanceHistory;
    }
    this.caseId = this.caseDetailsList[i].case_id;
    this.countyId = this.caseDetailsList[i].county_id;
    this.isButtonDisabled = this.caseDetailsList[i].caseStatus == Constants.Closed ? true : false
  }
  getOrganizationDetails() {
    this.orgService.getCurrentOrganizationDetails().subscribe(
      (data: any) => {
        if (data.orgLogoUrl != null && data.orgLogoUrl != undefined && data.orgLogoUrl != '') {
          this.orgLogoImageUrl = data.orgLogoUrl;
        }
        else {
          //setting this as a default image for now. We will need to replace University_Hospital with a generic placeholder image if the organization doesn't have a logo.
          this.orgLogoImageUrl = '../../assets/logo.png';
        }
      }
    )
  }
  onClick(index, data) {
    this.selectedIndex = index;
    if (data.questionAndAnswer) {
      this.caseDetails = data.questionAndAnswer;
      this.caseCode = data.case_number;
      this.caseName = data.issueCategoryName;
      this.caseNotes = data.notesArray;
      this.assistanceHistory = data.assistanceHistory;
      this.caseId = data.case_id;
      this.countyId = data.county_id;
    }
    this.isButtonDisabled = data.caseStatus == Constants.Closed ? true : false;
  }

  onClose() {
    this.router.navigate(['app/patient/list']);
  }

  addNotes() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass = 'invitestyle';
    const dialogRef = this.modalService.open(AddNotesPopupComponent, this.modalOption);
    dialogRef.componentInstance.casedata = { caseName: this.caseName, caseCode: this.caseCode, participantname: this.fullName, age: this.age, gender: this.gender, caseId: this.caseId };
    dialogRef.result.then((result) => {
      this.refreshCaseList(this.caseId);
      this.getParicipantCaseDetails();
    });
  }

  openCase() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass = 'invitestyle';
    const dialogRef = this.modalService.open(NewCaseComponent, this.modalOption);
    dialogRef.componentInstance.data = { participantId: this.patientId, caseId: 0 };
    dialogRef.result.then((result) => {
      this.selectedIndex = 0;
      this.getParicipantCaseDetails();
    });
  }
  EditCase(code) {
    this.caseId;
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass = 'invitestyle';
    const dialogRef = this.modalService.open(NewCaseComponent, this.modalOption);
    dialogRef.componentInstance.data = { participantId: 0, caseId: this.caseId };
    dialogRef.result.then((result) => {
      this.getParicipantCaseDetails();
    });
  }


  close() {
    this.userService.closeCase(this.caseId).subscribe(
      (data: any) => {
        if (data.status == Constants.Closed) {
          this.notifier.notify('success', this.translateOrgSpecific.transform("CaseClosedSuccessfully"));
          this.caseDetailsList[this.selectedIndex].caseStatus = data.status;
          this.isButtonDisabled = true;
          this.closeConfirm = false;
        }
        else if (data.status == Constants.ExistsAppointment) {
          this.notifier.notify('error', this.translateOrgSpecific.transform("CaseCloseErrMsgFromAppt"));
          this.closeConfirm = false;
        }
        else if (data.status == Constants.ExistsWaitingRoom) {
          this.notifier.notify('error', this.translateOrgSpecific.transform("CaseCloseErrMsgFromWaiting"));
          this.closeConfirm = false;
        }
      });
  }
  closeCase() {
    this.closeConfirm = true;
  }
  cancelClose() {
    this.closeConfirm = false;
  }

  refreshCaseList(caseId) {
    this.userService.refreshCaseNoteList(caseId).subscribe((result: any) => {
      if (result) {
        this.caseNotes = result;
        this.caseNotes.forEach(element => {
          var temp = new Date(element.noteDate).toLocaleString("en-US")
          element.noteDate = new Date(temp + ' UTC');
        });
        this.caseDetailsList[this.selectedIndex].notesArray = this.caseNotes;
      }
    })
  }


  addAction() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass = 'invitestyle';
    const dialogRef = this.modalService.open(CaseActionComponent, this.modalOption);
    dialogRef.componentInstance.casedata = { caseName: this.caseName, caseCode: this.caseCode, participantname: this.fullName, age: this.age, gender: this.gender, caseId: this.caseId, countyId: this.countyId };
    dialogRef.result.then((result) => {
      if (result && result.caseActionId) {
        this.notifier.notify('success', this.translateOrgSpecific.transform("AssistanceSavedSuccessfully"));
        this.getParicipantCaseDetails();
      }
    });
  }



  editProfile(tabType) {
    this.router.navigate(["/clinicianvideo/editparticipantprofile/", this.patientId, tabType]);
  }

}
