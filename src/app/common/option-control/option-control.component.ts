import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { ControlOption } from '../control-option';

@Component({
  selector: 'app-option-control',
  templateUrl: './option-control.component.html',
  styleUrls: ['./option-control.component.css']
})
export class OptionControlComponent implements OnInit {
  @Output() public RadioChange=new EventEmitter<any>();
  @Input() type: string;
  @Input() options: ControlOption[] = Array<ControlOption>();
  @Input() anstext: string;
  @Input() answeroptionid: number;
  @Input() public nme:string;
  constructor() { }

  ngOnInit() {
    debugger;
    this.answeroptionid
    console.log("answer",this.answeroptionid);
  }


  public onChange(event:any,type:string)
  {
    debugger;
    // this.answeroptionid=event.answerChoiceId;
    var values={
      event,type
    }
    this.RadioChange.emit(values);
  }


}
