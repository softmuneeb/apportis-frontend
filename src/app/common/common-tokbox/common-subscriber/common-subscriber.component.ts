import { Component, ElementRef, AfterViewInit, ViewChild, Input, Output, EventEmitter } from '@angular/core';
import * as OT from '@opentok/client';

@Component({
  selector: 'app-common-subscriber',
  templateUrl: './common-subscriber.component.html',
  styleUrls: ['./common-subscriber.component.css']
})
export class CommonSubscriberComponent implements AfterViewInit {

  @ViewChild('subscriberDiv') subscriberDiv: ElementRef;
  @Output() videoClosed = new EventEmitter();
  @Input() session: OT.Session;
  @Input() stream: OT.Stream;
  imageUrl: string = "assets/disconnect.svg"
  constructor() { }
  
  ngAfterViewInit() {
    const subscriber = this.session.subscribe(this.stream, this.subscriberDiv.nativeElement, {}, (err) => {
      if (err) {
        alert(err.message);
      }
    });
  }

  public closeVideo() {
    this.videoClosed.emit();
  }

}
