import { Component, OnInit, ViewChild, ElementRef,EventEmitter, Output, Input } from '@angular/core';
import * as OT from '@opentok/client';

@Component({
  selector: 'app-video-subscriber',
  templateUrl: './video-subscriber.component.html',
  styleUrls: ['./video-subscriber.component.css']
})
export class VideoSubscriberComponent implements OnInit {
  @ViewChild('subscriberDiv') subscriberDiv: ElementRef;
  @Output() videoClosed = new EventEmitter();
  @Input() session: OT.Session;
  @Input() stream: OT.Stream;
  subscriber: OT.Subscriber
  constructor() { }

  ngOnInit() {
    this.subscriber = this.session.subscribe(this.stream, this.subscriberDiv.nativeElement, {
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
