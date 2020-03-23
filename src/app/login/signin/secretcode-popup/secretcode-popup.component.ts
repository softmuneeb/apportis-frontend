import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { MatDialogRef } from '@angular/material';

@Component({
  selector: 'app-secretcode-popup',
  templateUrl: './secretcode-popup.component.html',
  styleUrls: ['./secretcode-popup.component.css']
})
export class SecretcodePopupComponent implements OnInit {

  secretcode:string;

  constructor(private dialogRef: MatDialogRef<SecretcodePopupComponent>) { }
  @Output() messageEvent = new EventEmitter<string>();
  @Output() anonymoususerEvent = new EventEmitter<string>();
  
  ngOnInit() {
  }

  close() {
    this.dialogRef.close();
}

 submit(){
      this.messageEvent.emit(this.secretcode);
      this.dialogRef.close();
    }
  

}
