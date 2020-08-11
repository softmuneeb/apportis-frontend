import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AddNotesPopupComponent } from '../add-notes-popup/add-notes-popup.component';
import { NgbModalOptions, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from '../../user.service';
import { NewCaseComponent } from 'src/app/common/new-case/new-case.component';

@Component({
  selector: 'app-participant-profile',
  templateUrl: './participant-profile.component.html',
  styleUrls: ['./participant-profile.component.css']
})
export class ParticipantProfileComponent implements OnInit {

  modalOption: NgbModalOptions = {};
  selectedIndex: number = 0;
  patientId: number;
  patientDetails: any;
  fullName: string;
  age: number;
  gender: string;
  caseDetailsList: any[] = [];
  caseDetails: any;
  caseName: string;
  caseCode: string;
  caseNotes: any[] = [];
  caseId: number;


  // caseData: any[]=[{caseName:'Physical health needs',caseNo:'#1221',regBy:'Participant',status:'Open',date:'08 August 2020 10:49 PM',id:1},
  // {caseName:'Mental health needs',caseNo:'#1221',regBy:'Participant',status:'Open',date:'08 August 2020 10:49 PM',id:11},
  // {caseName:'Housing needs',caseNo:'#1221',regBy:'John Marshal',status:'Open',date:'08 August 2020 10:49 PM',id:111},
  // {caseName:'Behavioral health needs',caseNo:'#1221',regBy:'Participant',status:'Closed',date:'08 August 2020 10:49 PM',id:1111},];

  // caseDetails:any[]=[{q1:'What is your housing status?', ans:'Sleeping in a structure not suited for human habitation'},
  // {q1:'County Location', ans:'Holmes county'},
  // {q1:'Gender Identity', ans:'Non-Binary/Gender non-conforming'},
  // {q1:'Are you pregnent or parenting?', ans:'Not answered'},
  // {q1:'If you are homeless, you are:', ans:'Own my own'},
  // {q1:'Are you a victim of domestic violence?', ans:'No'},
  // ];

  constructor(private router: Router
    , private modalService: NgbModal
    , private route: ActivatedRoute
    , private userService: UserService) { }

  ngOnInit() {
   // this.selectedIndex = 0;
    this.route.params.subscribe(params => {
      this.patientId = params['id'];
    })
    this.getParicipantDetails();
    this.getParicipantCaseDetails();
  }

  getParicipantDetails() {
    this.userService.getParicipantDetails(this.patientId).subscribe((result: any) => {
      if (result) {
        this.patientDetails = result;
        this.fullName = result.firstName + ' ' + result.lastName;
        this.age = result.age;
        this.gender = result.gender;
      }
    })
  }

  getParicipantCaseDetails() {
    this.userService.getParicipantCaseDetails(this.patientId).subscribe((result: any) => {
      if (result) {
        this.caseDetailsList = result;
        this.initialTabData(this.selectedIndex)
      }
    })
  }

  initialTabData(i) {
    this.caseDetails = this.caseDetailsList[i].questionAndAnswer;
    this.caseCode = this.caseDetailsList[i].case_number;
    this.caseName = this.caseDetailsList[i].issueCategoryName;
    this.caseNotes = this.caseDetailsList[i].notesArray;
    this.caseId = this.caseDetailsList[i].case_id;
  }

  onClick(index, data) {
    this.selectedIndex = index;
    if (data.questionAndAnswer) {
      this.caseDetails = data.questionAndAnswer;
      this.caseCode = data.case_number;
      this.caseName = data.issueCategoryName;
      this.caseNotes = data.notesArray;
      this.caseId = data.case_id;
    }

  }

  onClose() {
    this.router.navigate(['app/appointment/list']);
  }

  addNotes() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass = 'invitestyle';
    const dialogRef = this.modalService.open(AddNotesPopupComponent, this.modalOption);
    dialogRef.componentInstance.casedata = { caseName: this.caseName, caseCode: this.caseCode, participantname: this.fullName, age: this.age, gender: this.gender, caseId: this.caseId};
    dialogRef.result.then((result) => {
      this.getParicipantCaseDetails();
    });
  }

  openCase(){
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    this.modalOption.windowClass='invitestyle';
    const dialogRef = this.modalService.open(NewCaseComponent, this.modalOption);
    dialogRef.componentInstance.data = { participantId: this.patientId };
    dialogRef.result.then((result) => {
      this.getParicipantCaseDetails();    
    });
  }
  EditCase(code){
    debugger;
  this.caseId ;
    ;

  }

}
