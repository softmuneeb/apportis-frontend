import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { AppointmentService } from 'src/app/appointment/appointment.service';
import { NewCaseComponent } from '../new-case/new-case.component';
import { ClientListPopupComponent } from '../client-list-popup/client-list-popup.component';
import { NotifierService } from 'angular-notifier';
import { TranslateOrgSpecificPipe } from '../pipes/translate-org-specific.pipe';
import { NavigationExtras, Router } from '@angular/router';

@Component({
  selector: 'app-casemanager-case-popup',
  templateUrl: './casemanager-case-popup.component.html',
  styleUrls: ['./casemanager-case-popup.component.css']
})
export class CasemanagerCasePopupComponent implements OnInit {
  participantlist: any = [];
  searchText: any;
  selectedCases: any[] = [];
  modalOption: NgbModalOptions = {};

  constructor(public activeModal: NgbActiveModal,
    private appointmentService: AppointmentService
    , private modalService: NgbModal
    , private notifier: NotifierService
    , private translateOrgSpecific: TranslateOrgSpecificPipe
    , private router: Router


  ) { }

  ngOnInit() {
    this.getPatientlist();

  }
  //closePopup
  closeModal() {
    this.activeModal.close('Modal Closed');
  }

  getPatientlist() {
    this.appointmentService.getParticipantlist().subscribe(
      (data: any) => {
        this.participantlist = data;
      }
    );

  }

  CardClick(data) {
    let is_sameuserId = false; //ensure selected  cases  are to the  same patient 

    const index = this.participantlist.indexOf(data)

    if (this.selectedCases.length > 0) {
      const found = this.selectedCases.find(ele => ele.participantId == data.participantId);
      if (found) {
        is_sameuserId = true;

      }
      // else {

      // }

    }
    else {
      this.selectedCases.push(data);
      this.participantlist[index].isHighlight = !this.participantlist[index].isHighlight;

    }


    // Return Selected array
    if (is_sameuserId) {


      const selectedCases_index = this.selectedCases.indexOf(data)

      const found = this.selectedCases.find(ele => ele.case_id == data.case_id);
      if (found) {
        this.selectedCases.splice(selectedCases_index, 1);
      }
      else {
        this.selectedCases.push(data)
      }

      //Card select or not(color change)
      this.participantlist[index].isHighlight = !this.participantlist[index].isHighlight;
    }

  }

  newcase() {
    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    const dialogRef = this.modalService.open(ClientListPopupComponent, this.modalOption);
    dialogRef.result.then((result) => {
      this.getPatientlist();

    });
  }

  CreateAppointment(){
    let caseId:any[]=[];
    this.selectedCases.forEach(ele => {
      caseId.push(ele.case_id)
    })
    let params: NavigationExtras = {
      queryParams: {
        "case-id": caseId.toString()
      }
    }
    this.activeModal.close(caseId.toString());
      this.router.navigate(['/app/appointment'], params);
    
   
  }


}
