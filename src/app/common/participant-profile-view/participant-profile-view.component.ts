import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { NgbModalOptions, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from 'src/app/user/user.service';
import { CaseActionComponent } from 'src/app/user/profile/case-action/case-action.component';
import { ResourcesService } from 'src/app/resources/resources.service';
import { TranslateOrgSpecificPipe } from '../pipes/translate-org-specific.pipe';
import { NotifierService } from 'angular-notifier';

@Component({
  selector: 'app-participant-profile-view',
  templateUrl: './participant-profile-view.component.html',
  styleUrls: ['./participant-profile-view.component.css']
})

export class ParticipantProfileViewComponent implements OnInit {
  @Input() participantId: number;
  modalOption: NgbModalOptions = {};
  selectedIndex: number = 0;
  patientId: number = 0;
  patientDetails: any;
  fullName: string;
  age: number;
  gender: string;
  caseDetailsList: any[] = [];
  caseDetails: any;
  caseName: string;
  caseCode: string;
  caseNotes: any[] = [];
  caseId: number = 0;
  countyId: number;
  assistanceHistory: any[] = [];
  userDoclist:any[]=[];
  deleteConfirm: boolean = false;
  itemTobeDeleted: any;
  constructor(private router: Router
    , private route: ActivatedRoute
    , private userService: UserService,
    private resourceService:ResourcesService
    , private notifier: NotifierService
    , private translateOrgSpecific: TranslateOrgSpecificPipe,
  ) { }


  ngOnInit() {

    if (this.patientId == 0 || this.patientId == null || this.patientId == undefined) {
      this.patientId = this.participantId;
    }

    this.getParicipantDetails();
    this.getParicipantCaseDetails();
    this.getLibraryDocsList();
  }
  getLibraryDocsList() {
    this.resourceService.getLibraryDocsList(this.patientId).subscribe((list: any) => {
      if (list) {
        this.userDoclist = list;
      }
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
  }

  delete() {
    this.resourceService.deleteLibraryResources(this.itemTobeDeleted.clientDocumentId, this.itemTobeDeleted.docUrl).subscribe(
      (data: any) => {
        this.getLibraryDocsList();


        this.notifier.notify('success', this.translateOrgSpecific.transform("LibraryDocsDeleteed"))
        this.getLibraryDocsList();

      });
    this.deleteConfirm = false;

  }
  confirmDelete(deleteData) {
    this.deleteConfirm = true;
    this.itemTobeDeleted = deleteData;
  }
  cancelDelete() {
    this.deleteConfirm = false;
  }



}
