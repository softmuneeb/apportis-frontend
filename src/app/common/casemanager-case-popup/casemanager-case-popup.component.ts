import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { NewCaseComponent } from '../new-case/new-case.component';

@Component({
  selector: 'app-casemanager-case-popup',
  templateUrl: './casemanager-case-popup.component.html',
  styleUrls: ['./casemanager-case-popup.component.css']
})
export class CasemanagerCasePopupComponent implements OnInit {
  participantlist:any=[];
  searchText: any;
selectedCases:any[]=[];
  constructor(public activeModal: NgbActiveModal,
    private appointmentService: AppointmentService
    , private modalService: NgbModal
    ) { }

  ngOnInit() {
this.getPatientlist();

  }
//closePopup
closeModal() {
  this.activeModal.close('Modal Closed');
}

getPatientlist(){
this.appointmentService.getParticipantlist().subscribe(
  (data: any) => {
    this.participantlist =data;
  }
);

}

CardClick(data){

  //Card select or not(color change)
   const index = this.participantlist.indexOf(data)
  this.participantlist[index].isHighlight=!this.participantlist[index].isHighlight;

  // Return Selected array
  const selectedCases_index = this.selectedCases.indexOf(data)

  const found = this.selectedCases.find(ele => ele.case_id == data.case_id);
  if (found) {
    this.selectedCases.splice(selectedCases_index, 1);
  }
  else {
    this.selectedCases.push(data)
  }
}

newcase(){
  const dialogRef = this.modalService.open(NewCaseComponent);
  dialogRef.result.then((result) => {

  });
}

}
