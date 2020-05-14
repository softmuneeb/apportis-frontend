import { Component, OnInit, ViewChild, ElementRef, EventEmitter, Input, Output, AfterViewInit } from '@angular/core';
import { TokboxService } from 'src/app/video/tokbox/tokbox-viewer/tokbox.service';

declare var jQuery: any;

const publish = () => {

};

@Component({
  selector: 'app-video-publisher',
  templateUrl: './video-publisher.component.html',
  styleUrls: ['./video-publisher.component.css']
})
export class VideoPublisherComponent implements AfterViewInit {
  @ViewChild('publisherDiv') publisherDiv: ElementRef;
  @Input() session: OT.Session;
  @Output() videoClosed = new EventEmitter();
  publisher: OT.Publisher;
  publishing: Boolean;
  isAudioOnly: boolean = false;
  constructor(private opentokService: TokboxService) {
    this.publishing = false;
  }

  ngAfterViewInit() {
    const OT = this.opentokService.getOT();
    this.publisher = OT.initPublisher(this.publisherDiv.nativeElement, { insertMode: 'append' });
  }
  public closeVideo() {
    debugger;
    this.videoClosed.emit();
  }

  publish() {
    this.session.publish(this.publisher, (err) => {
      if (err) {
        alert(err.message);
      } else {
        this.publishing = true;
      }
    })
    this.session.on("streamCreated", function(event) {
      console.log("Publisher started streaming.");
    });
    this.session.on("streamDestroyed", function(event) {
      event.preventDefault();
      console.log("Publisher stopped streaming.");
    });
    this.session.on("streamDestroyed", function(event) {
      event.preventDefault();
      console.log("Publisher stopped streaming.");
    });
  }

  disconnect() {
    if (this.session) {
      this.session.unpublish(this.publisher);
      this.session.disconnect();
      this.session = null;
    }
  }
  unPublish(){
    debugger;
    this.session.unpublish(this.publisher);
  }

  moveRightCorner() {
    let element = jQuery(this.publisherDiv.nativeElement);
    element.find('div').css('height', '150px');
    element.find('div').css('width', '150px');

    element.parent().css('position', 'fixed');
    element.parent().css('width', '150px');
    element.parent().css('height', '150px');
    element.parent().css('bottom', '0px');
    element.parent().css('right', '0px');

    //jQuery('#lnkClose').css('display', 'none');
  }
  public audio() {
    this.publisher.publishVideo(false);
    this.isAudioOnly = true;
  }
  public video() {
    this.publisher.publishVideo(true);
    this.isAudioOnly = false;
  }
}
