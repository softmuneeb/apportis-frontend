import { Component, OnInit, ViewChild, ElementRef, EventEmitter, Input, Output, AfterViewInit } from '@angular/core';
import { TokboxService } from 'src/app/video/tokbox/tokbox-viewer/tokbox.service';

declare var jQuery: any;

const publish = () => {

};
const initLayoutContainer = require('opentok-layout-js');
const options = {
  maxRatio: 3 / 2,             // The narrowest ratio that will be used (default 2x3)
  minRatio: 9 / 16,            // The widest ratio that will be used (default 16x9)
  fixedRatio: false,         // If this is true then the aspect ratio of the video is maintained and minRatio and maxRatio are ignored (default false)
  alignItems: 'center',      // Can be 'start', 'center' or 'end'. Determines where to place items when on a row or column that is not full
  bigClass: "OT_big",        // The class to add to elements that should be sized bigger
  bigPercentage: 0.8,       // The maximum percentage of space the big ones should take up
  bigFixedRatio: false,      // fixedRatio for the big ones
  bigAlignItems: 'center',   // How to align the big items
  smallAlignItems: 'center', // How to align the small row or column of items if there is a big one
  maxWidth: Infinity,        // The maximum width of the elements 
  maxHeight: Infinity,       // The maximum height of the elements
  smallMaxWidth: Infinity,   // The maximum width of the small elements 
  smallMaxHeight: Infinity,  // The maximum height of the small elements
  bigMaxWidth: Infinity,     // The maximum width of the big elements
  bigMaxHeight: Infinity,    // The maximum height of the big elements
  bigMaxRatio: 3 / 2,          // The narrowest ratio to use for the big elements (default 2x3)
  bigMinRatio: 9 / 16,         // The widest ratio to use for the big elements (default 16x9)
  bigFirst: true,            // Whether to place the big one in the top left (true) or bottom right (false). 
  // You can also pass 'column' or 'row' to change whether big is first when you are in a row (bottom) or a column (right) layout
  animate: true,              // Whether you want to animate the transitions
  window: window,            // Lets you pass in your own window object which should be the same window that the element is in
  ignoreClass: 'OT_ignore',  // Elements with this class will be ignored and not positioned. This lets you do things like picture-in-picture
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
  // layout;
  constructor(private opentokService: TokboxService) {
    this.publishing = false;
  }

  ngAfterViewInit() {
    //set the layout
    //var layoutContainer = document.getElementById("layoutContainer");
    // Initialize the layout container and get a reference to the layout method
    //var layout = initLayoutContainer(layoutContainer, options).layout;
   // const OT = this.opentokService.getOT();
    this.publisher = OT.initPublisher(this.publisherDiv.nativeElement, { insertMode: 'append' });
    //layout();
  }
  public closeVideo() {
    debugger;
    this.videoClosed.emit();
  }
// layOut(){
//   this.layout
// }
  publish() {
    this.session.publish(this.publisher, (err) => {
      if (err) {
        alert(err.message);
      } else {
        this.publishing = true;
      }
    })
    this.publisher.on("streamCreated", function (event) {
      console.log("Publisher started streaming.");
    });
    this.publisher.on("streamDestroyed", function (event) {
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
  unPublish() {
    debugger;
    if (this.publisher) {
      this.session.unpublish(this.publisher);
      this.publisher.destroy();
      this.publisher = null;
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
