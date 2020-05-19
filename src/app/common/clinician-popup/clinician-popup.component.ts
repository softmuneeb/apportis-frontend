import { Component, OnInit, Input } from '@angular/core';
import { NgbModal, NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material";

@Component({
  selector: 'app-clinician-popup',
  templateUrl: './clinician-popup.component.html',
  styleUrls: ['./clinician-popup.component.css']
})
export class ClinicianPopupComponent implements OnInit {

  @Input() public patientNote;
  //patientNote: any = [];

  constructor(public activeModal: NgbActiveModal) {
   // this.patientNote = patientNotes;
   }

  ngOnInit() {
  }

  close() {
    this.activeModal.close();
}
}
