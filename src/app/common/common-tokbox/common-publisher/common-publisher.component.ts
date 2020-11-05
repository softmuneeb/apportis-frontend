import { Component, ElementRef, AfterViewInit, ViewChild, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonTokboxService } from '../common-tokbox-viewer/common-tokbox.service';



declare var jQuery: any;

const publish = () => {

};

@Component({
  selector: 'app-common-publisher',
  templateUrl: './common-publisher.component.html',
  styleUrls: ['./common-publisher.component.css']
})
export class CommonPublisherComponent implements OnInit {
  @ViewChild('publisherDiv') publisherDiv: ElementRef;
  @Input() session: OT.Session;
  @Input("name") name: string;
  @Output() videoClosed = new EventEmitter();
  publisher: OT.Publisher;
  publishing: Boolean;
  isAudioOnly: boolean = false;
  constructor(private opentokService: CommonTokboxService) {
    this.publishing = false;
  }

  ngOnInit() {


    const OT = this.opentokService.getOT();

    this.publisher = OT.initPublisher(this.publisherDiv.nativeElement, {
      insertMode: 'append'
      , name: this.name, disableAudioProcessing: true
    });

  }
  public closeVideo() {
    this.videoClosed.emit();
  }

  publish() {
    this.session.publish(this.publisher, (err) => {
      if (err) {
        alert(err.message);
      } else {
        this.publishing = true;
      }
    });
  }

  disconnect() {
    if (this.session) {
      ///this.session.unpublish(this.publisher);
      this.session.disconnect();
      this.session = null;
    }
  }
  unPublish() {
    if (this.publisher) {
      this.publisher.publishVideo(false);
      this.publisher.publishAudio(false);
      this.session.unpublish(this.publisher);
      this.publisher.destroy();
      this.publisher = null;
    }
  }
  sessionDisconnect(){
    if (this.publisher) {
      this.publisher.publishVideo(false);
      this.publisher.publishAudio(false);
      this.session.unpublish(this.publisher);

    }
    if (this.session) {
      this.session.unpublish(this.publisher);
      this.publisher.destroy();
      this.publisher=null;
      this.session.disconnect();
      this.session = null;
    }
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
