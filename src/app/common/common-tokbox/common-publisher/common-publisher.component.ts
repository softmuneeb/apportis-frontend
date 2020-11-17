import { Component, ElementRef, AfterViewInit, ViewChild, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { MsgBoxComponent } from '../../msg-box';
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
  @ViewChild('msgbox') msgbox: MsgBoxComponent;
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
      , name: this.name
      , disableAudioProcessing: true
    //  ,resolution: '320x240', frameRate: 7
    });

  }
  public closeVideo() {
    this.videoClosed.emit();
  }

  publish() {
    this.session.publish(this.publisher, (err) => {
      if (err) {
        switch (err.name) {
          case "OT_NOT_CONNECTED":
            this.msgbox.alert("Publishing your video failed. You are not connected to the internet.Please close the browser and try again later.");
            break;
          case "OT_CREATE_PEER_CONNECTION_FAILED":
            this.msgbox.alert("Publishing your video failed. This could be due to a restrictive firewall.Please close the browser and try again later.");
            break;
            case "OT_TIMEOUT":
            this.msgbox.alert("Request timed out, publishing your video failed. Please close the browser and try again later.");
            break;
          // default:
          //   this.msgbox.alert("An unknown error occurred while trying to publish your video. Please close the browser and try again later.");
        }
        // this.publisher.destroy();
        //this.publisher = null;
      } else {
        this.publishing = true;
      }
    });
  }

  sessionDisconnect(){
    if (this.session) {
      if (this.publisher) {
        this.session.unpublish(this.publisher);
        this.publisher.destroy();
        this.publisher = null;
      }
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
