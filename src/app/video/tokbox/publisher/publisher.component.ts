import { Component, ElementRef, AfterViewInit, ViewChild, Input } from '@angular/core';
import { TokboxService } from '../tokbox-viewer/tokbox.service';

declare var jQuery: any;

const publish = () => {

};

@Component({
  selector: 'app-publisher',
  templateUrl: './publisher.component.html',
  styleUrls: ['./publisher.component.css']
})

export class PublisherComponent implements AfterViewInit {
  @ViewChild('publisherDiv') publisherDiv: ElementRef;
  @Input() session: OT.Session;
  publisher: OT.Publisher;
  publishing: Boolean;

  constructor(private opentokService: TokboxService) {
    this.publishing = false;
  }

  ngAfterViewInit() {
    const OT = this.opentokService.getOT();
    this.publisher = OT.initPublisher(this.publisherDiv.nativeElement, { insertMode: 'append' });

    if (this.session) {
      if (this.session['isConnected']()) {
        this.publish();
      }
      this.session.on('sessionConnected', () => this.publish());
    }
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

  moveRightCorner() {
    let element = jQuery(this.publisherDiv.nativeElement);
    element.find('div').css('height', '150px');
    element.find('div').css('width', '150px');
    // element.find('div').css('bottom', '0px');
    // element.find('div').css('right', '0px');

    element.parent().css('position', 'fixed');
    element.parent().css('width', '150px');
    element.parent().css('height', '150px');
    element.parent().css('bottom', '0px');
    element.parent().css('right', '0px');
  }
}
