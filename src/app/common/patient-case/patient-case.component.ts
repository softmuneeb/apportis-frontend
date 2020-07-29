import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AppointmentService } from 'src/app/appointment/appointment.service';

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
    , private appointmentService: AppointmentService) { }

  ngOnInit() {
    this.getCaseListForPatient();
  }

  getCaseListForPatient(){
    this.appointmentService.getCaseListForPatient().subscribe(
      (data: any) => {
        this.patientCaseList = data;
        this.array.push(this.patientCaseList[0].case_id);
        this.patientCaseList[0].isHighlight = true;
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
    console.log('add reason');
  }

}
