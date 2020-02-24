import { Component, OnInit, Inject } from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material";

@Component({
  selector: 'app-clinician-popup',
  templateUrl: './clinician-popup.component.html',
  styleUrls: ['./clinician-popup.component.css']
})
export class ClinicianPopupComponent implements OnInit {

  patientNote: any = [];

  constructor( @Inject(MAT_DIALOG_DATA) data,private dialogRef: MatDialogRef<ClinicianPopupComponent>) {
    this.patientNote = data;
   }

  ngOnInit() {
  }

  close() {
    this.dialogRef.close();
}
}
