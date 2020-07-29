import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { NewCaseComponent } from '../new-case/new-case.component';

@Component({
  selector: 'app-patient-case',
  templateUrl: './patient-case.component.html',
  styleUrls: ['./patient-case.component.css']
})
export class PatientCaseComponent implements OnInit {

  patientCaseList: any[] = [];
  public currentlyClickedCardIndex: number;
  public array: any[] = [];

  constructor(public activeModal: NgbActiveModal
    , private appointmentService: AppointmentService
    , private modalService: NgbModal) { }

  ngOnInit() {
    this.getCaseListForPatient();
  }

  getCaseListForPatient(){
    this.appointmentService.getCaseListForPatient().subscribe(
      (data: any) => {
        this.patientCaseList = data;
        if(this.patientCaseList.length){
        this.array.push(this.patientCaseList[0].case_id);
        this.patientCaseList[0].isHighlight = true;
        }
      }
    )
  }

  public setcurrentlyClickedCardIndex(cardIndex: number): void {
    this.currentlyClickedCardIndex = cardIndex;
    if (this.array.length) {
      let a = this.array.filter(x => x == cardIndex)
      if (a.length) {
        this.patientCaseList.forEach(element => {
          if (element.case_id == cardIndex)
            element.isHighlight = false;
        });
        this.array = this.array.filter(x => x != cardIndex)
      }
      else {
        this.patientCaseList.forEach(element => {
          if (element.case_id == cardIndex)
            element.isHighlight = true;
        });
        this.array.push(cardIndex);
      }
    }
    else {
      this.patientCaseList.forEach(element => {
        if (element.case_id == cardIndex)
          element.isHighlight = true;
      });
      this.array.push(cardIndex);
    }
  }

   //closePopup
   closeModal() {
    this.activeModal.close('Modal Closed');
  }


  makeAppointment(){
    console.log('clicked');
  }

  addReason(){
      const dialogRef = this.modalService.open(NewCaseComponent);
      dialogRef.result.then((result) => {
  
      });
  }

}
