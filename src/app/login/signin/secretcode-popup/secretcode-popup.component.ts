import { Component, OnInit, Output, EventEmitter, ViewChild } from '@angular/core';
import { MatDialogRef } from '@angular/material';
import { MsgBoxComponent } from 'src/app/common/msg-box';

@Component({
  selector: 'app-secretcode-popup',
  templateUrl: './secretcode-popup.component.html',
  styleUrls: ['./secretcode-popup.component.css']
})
export class SecretcodePopupComponent implements OnInit {

  secretcode:string="";
  isEnable:boolean=false;
  constructor(private dialogRef: MatDialogRef<SecretcodePopupComponent>) { }
  @Output() messageEvent = new EventEmitter<string>();
  
  ngOnInit() {
  }

  close() {
    this.dialogRef.close();
}

 submit(){

      if(this.secretcode=="" || this.secretcode==undefined){
        this.isEnable=true;
      }
      else{
        this.isEnable=false;
        this.messageEvent.emit(this.secretcode);
        this.dialogRef.close();
      }
      
    }
  
  anony_click(){

    this.messageEvent.emit("anonymous");
      this.dialogRef.close();
  }

}
