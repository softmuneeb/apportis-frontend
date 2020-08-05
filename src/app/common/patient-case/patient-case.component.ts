import { Component, OnInit, Input } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { NewCaseComponent } from '../new-case/new-case.component';
import { Router, NavigationExtras } from '@angular/router';

@Component({
  selector: 'app-patient-case',
  templateUrl: './patient-case.component.html',
  styleUrls: ['./patient-case.component.css']
})
export class PatientCaseComponent implements OnInit {
  @Input() public appointmentId;
  patientCaseList: any[] = [];
  public currentlyClickedCardIndex: number;
  public array: any[] = [];

  constructor(public activeModal: NgbActiveModal
    , private appointmentService: AppointmentService
    , private modalService: NgbModal
    , private router: Router) { }

  ngOnInit() {
    this.getCaseListForPatient();
  }

  getCaseListForPatient(){
    this.appointmentService.getCaseListForPatient(this.appointmentId?this.appointmentId:0).subscribe(
      (data: any) => {
        this.patientCaseList = data;
        
      }
    )
  }

  public setcurrentlyClickedCardIndex(caseData) {
    // this.currentlyClickedCardIndex = cardIndex;
    // if (this.array.length) {
    //   let a = this.array.filter(x => x == cardIndex)
    //   if (a.length) {
    //     this.patientCaseList.forEach(element => {
    //       if (element.case_id == cardIndex)
    //         element.isHighlight = false;
    //     });
    //     this.array = this.array.filter(x => x != cardIndex)
    //   }
    //   else {
    //     this.patientCaseList.forEach(element => {
    //       if (element.case_id == cardIndex)
    //         element.isHighlight = true;
    //     });
    //     this.array.push(cardIndex);
    //   }
    // }
    // else {
    //   this.patientCaseList.forEach(element => {
    //     if (element.case_id == cardIndex)
    //       element.isHighlight = true;
    //   });
    //   this.array.push(cardIndex);
    // }

    //select or deselect
    const index = this.patientCaseList.indexOf(caseData)
    this.patientCaseList[index].isHighlight=!this.patientCaseList[index].isHighlight;
  

    
    // Return Selected array

    const array_index = this.array.indexOf(caseData)

    const found = this.array.find(ele => ele.case_id == caseData.case_id);
  
    if (found) {
      this.array.splice(array_index, 1);
    }
    else {
      this.array.push(caseData)
    }



  }

   //closePopup
   closeModal() {
    this.activeModal.close();
  }


  makeAppointment(){
    let caseId:any[]=[];
    this.array.forEach(element => {
      caseId.push(element.case_id)
    })
    let params: NavigationExtras = {
      queryParams: {
        "": caseId.toString()
      }
    }
    this.activeModal.close(caseId.toString());
    if(!this.appointmentId){
      this.router.navigate(['/app/appointment'], params);
    }
   
  }

  addReason(){
    const dialogRef = this.modalService.open(NewCaseComponent, { size: 'lg', windowClass: 'invitestyle' });
    dialogRef.result.then((result) => {
      this.getCaseListForPatient();
      
    });
}

}
