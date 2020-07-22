import { Component, OnInit, Input } from '@angular/core';
import { ControlOption } from '../control-option';

@Component({
  selector: 'app-option-control',
  templateUrl: './option-control.component.html',
  styleUrls: ['./option-control.component.css']
})
export class OptionControlComponent implements OnInit {
  @Input() type: string;
  @Input() options: ControlOption[] = Array<ControlOption>();
  @Input() anstext: string;
  @Input() answeroptionid: number;
  constructor() { }

  ngOnInit() {
  }

}
