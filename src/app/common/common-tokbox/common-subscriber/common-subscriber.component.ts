import { Component, ElementRef, AfterViewInit, ViewChild, Input, Output, EventEmitter, OnInit } from '@angular/core';
import * as OT from '@opentok/client';

@Component({
  selector: 'app-common-subscriber',
  templateUrl: './common-subscriber.component.html',
  styleUrls: ['./common-subscriber.component.css']
})
export class CommonSubscriberComponent implements OnInit {

  @ViewChild('subscriberDiv') subscriberDiv: ElementRef;
  @Output() videoClosed = new EventEmitter();
  @Input() session: OT.Session;
  @Input() stream: OT.Stream;

  constructor() { }

  ngOnInit() {
    const subscriber = this.session.subscribe(this.stream, this.subscriberDiv.nativeElement,
      {
        style: { videoDisabledDisplayMode: 'off' }
      }, (err) => {
        if (err) {
          alert(err.message);
        }
      });
  }

  public closeVideo() {
    this.videoClosed.emit();
  }

}
