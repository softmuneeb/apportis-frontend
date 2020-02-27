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
        style:{videoDisabledDisplayMode: 'off'}
       }, (err) => {
      if (err) {
        alert(err.message);
      }
    });
    var indicatorBlinker = new IndicatorBlinker(subscriber);

    var IndicatorBlinker = function (subscriber) {
      var timer;
      var indicatorOn = false;
      subscriber.on({
        videoDisabled: function (event) {
          start();
        },
        videoDisableWarning: function (event) {
          start();
        },
        videoDisableWarningLifted: function (event) {
          stop();
        },
        videoEnabled: function (event) {
          stop();
        }
      });
      var start = function () {
        subscriber.setStyle('videoDisabledDisplayMode', 'on');
        if (timer) {
          clearInterval(timer);
        }
        timer = setInterval(function () {
          if (indicatorOn) {
            subscriber.setStyle('videoDisabledDisplayMode', 'off');
          } else {
            subscriber.setStyle('videoDisabledDisplayMode', 'on');
          }
          indicatorOn = !indicatorOn;
        }, 1000);
        indicatorOn = true;
      };
      var stop = function () {
        if (timer) {
          clearInterval(timer);
        }
      };
    };
  }

  public closeVideo() {
    this.videoClosed.emit();
  }

}
