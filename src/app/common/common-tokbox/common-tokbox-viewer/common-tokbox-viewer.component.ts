import { Component, OnInit, ChangeDetectorRef, ViewChild, OnDestroy, NgZone, ViewChildren, ElementRef, Input } from '@angular/core';
import * as OT from '@opentok/client';
import { UserService } from 'src/app/user/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Role } from 'src/app/common';
import { NotifierService } from "angular-notifier";
import { CommonPublisherComponent } from '../common-publisher/common-publisher.component';
import { CommonTokboxService } from './common-tokbox.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { PatientService } from 'src/app/patient/patient.service';
import { count } from 'rxjs/operators';
import { WaitingRoomService } from 'src/app/waiting-room/waiting-room.service';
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
declare var $: any;
@Component({
  selector: 'app-common-tokbox',
  templateUrl: './common-tokbox-viewer.component.html',
  styleUrls: ['./common-tokbox-viewer.component.css'],
  providers: [CommonTokboxService]
})
export class CommonTokboxViewerComponent implements OnInit, OnDestroy {
  public session: OT.Session;
  public streams: Array<OT.Stream> = [];
  public videoStream: OT.Stream;
  public audioStream: OT.Stream;
  is_Patient: boolean = true;
  @ViewChild('publisher') publisher: CommonPublisherComponent;
  @Input("sessionId") sessionId: string;
  @Input("s_id") s_id: number;
  @Input("patientId") patientId: number;
  @Input("waitingRoomId") waitingRoomId: number;
  @Input("name") name: string;


  public height = 100;
  subscriber: OT.Subscriber;
  layout;
  clTimeout;
  VideoCallCloseConfirm: boolean = false;
  constructor(private changeDetectorRef: ChangeDetectorRef
    , private tokboxService: CommonTokboxService
    , private userService: UserService
    , private router: Router
    , private notifier: NotifierService
    , private ngZone: NgZone
    , private route: ActivatedRoute
    , private apportisService: ApportisHubService
    , private patientservice: PatientService,
    private waitingRoomService: WaitingRoomService,
    private apportisHubservice: ApportisHubService) {
  }


  ngOnInit() {

    var _this = this;
    if (this.sessionId) {
      this.tokboxService.getToken(this.sessionId).subscribe((info: any) => {
        this.tokboxService.initSession(info.token).then((session: OT.Session) => {
          this.session = session;
          this.session.on('streamCreated', (event) => {
            this.streams.push(event.stream);
            //set the layout
            var layoutContainer = document.getElementById("layoutContainer");
            // Initialize the layout container and get a reference to the layout method
            this.layout = initLayoutContainer(layoutContainer, options).layout;
            this.subscriber = this.session.subscribe(event.stream, layoutContainer,
              {
                insertMode: "append"
              }, (err) => {
                if (err) {
                  alert(err.message);
                }
              });

            ////notification for subscriber
            // this.subscriber.on({
            //   disconnected: function(event) {
            //     _this.notifier.notify('error', 'Stream has been disconnected unexpectedly. Attempting to automatically reconnect...');
            //   },
            //   connected: function(event) {
            //     //_this.notifier.notify('error', 'Stream has been connected');
            //   }
            // });
            ///
            this.layout();
            this.changeDetectorRef.detectChanges();
            this.is_Patient = false;
          });
          // this.session.on("sessionDisconnected", function (event) {
          //   _this.session.unpublish(this.publisher);
          // });
          this.session.on({
            sessionReconnecting: function (event) {
              _this.notifier.notify('error', 'Disconnected from the session. Attempting to reconnect...');
            },
            sessionReconnected: function (event) {
              _this.notifier.notify('success', 'Reconnected to the session.');
            },
            // signal: function(event) {
            //   if (event.from == session.connection) {
            //     var fromStr = 'from you'
            //   } else {
            //     fromStr = 'from another client'
            //   }
            //   var msg="";
            //   var timeStamp = new Date().toLocaleString()
            //   timeStamp = timeStamp.substring(timeStamp.indexOf(',') + 2);
            //   msg = timeStamp
            //     + ' - Signal received ' + fromStr + '.<br>' 
            //     + msg;
            //     _this.notifier.notify('warning', msg);
            //     console.log(msg);
            // }
            // sessionDisconnected: function(event) {
            //     _this.notifier.notify('warning', 'Disconnected from the session.');
            // },
          });
          this.session.on('streamDestroyed', (event) => {
            this.ngZone.run(() => {
              // if (event.reason === 'networkDisconnected') {
              //   event.preventDefault();
              //   var subscribers = session.getSubscribersForStream(event.stream);
              //   if (subscribers.length > 0) {
              //     var subscriber = document.getElementById(subscribers[0].id);
              //     // Display error message inside the Subscriber
              //     subscriber.innerHTML = 'Other party lost their connection.';
              //     event.preventDefault();   // Prevent the Subscriber from being removed
              //   }
              // }
              _this.flexlayout();
            });
          });
        })
          .then(() => this.tokboxService.connect().then(() => {
            this.publisher.publish();
          }))
          .catch((err) => {

            this.notifier.notify('error', 'Unable to connect. Please contact administrator.');
          });
      })
      ///
      //get session Id
      let connected = this.apportisHubservice.connected.subscribe((status) => {
        if (status && this.apportisHubservice.connection) {
          this.apportisHubservice.connection.on('patientConfirm', (zipcode: any, county: any, sessionId: any) => {

            if (this.s_id == 0 || this.s_id == undefined)
              this.s_id = sessionId;
          });
        }
      });

      ///////
      //window resize
      var resizeTimeout;
      window.onresize = function () {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function () {
          if (_this.layout != undefined) {
            _this.layout();
            _this.changeDetectorRef.detectChanges();
          }
        }, 20);
      };
    }
    else {
      this.router.navigate(['/app/dashboard']);
    }
  }

  ngOnDestroy(): void {
    //  this.session = null;
  }
  flexlayout() {
    var _this = this;
    ///window.dispatchEvent(new Event('resize'));
    clearTimeout(_this.clTimeout);
    _this.clTimeout = setTimeout(function () {
      if (_this.layout != undefined) {
        _this.layout();
        _this.changeDetectorRef.detectChanges();
      }
    }, 1000);
  }
  public closeVideo() {
    this.VideoCallCloseConfirm = true;
  }

  private redirect() {
    if (this.userService.CurrentUser) {
      if ((this.userService.CurrentUser.roles.indexOf(Role.Clinician) > -1) || (this.userService.CurrentUser.roles.indexOf(Role.CaseManager) > -1)) {
        if (this.userService.appointmentId && this.s_id > 0) {
          this.router.navigate(['/app/appointment/complete', this.userService.appointmentId, this.s_id]);
        }
        else {
          //this.router.navigate(['/app/dashboard']);
          window.location.replace('/app/dashboard');
          //this.router.navigate(['/app']);
        }
      }
      else
        //this.router.navigate(['/app/dashboard']);
        window.location.replace('/app/dashboard');
      //this.router.navigate(['/app']);
    }
    else
      this.router.navigate(['/signin']);
  }


  cancelCloseVideo() {
    this.VideoCallCloseConfirm = false;
  }

  ConfirmClose() {
    this.VideoCallCloseConfirm = false;
    var _this = this;
    if (this.s_id > 0) {
      // Update invite user table for  (UserSessiontoExpired) 
      this.patientservice.updateUserSessiontoExpired(this.s_id).subscribe((info: any) => {
      });

      // Update session table for  (session end bool) 
      this.patientservice.updateSessiontoCompleted(this.s_id).subscribe((info: any) => {
      });
      this.patientservice.updateEndtime(this.s_id).subscribe((info: any) => {
      })

      this.patientservice.meetingDisconnected(this.s_id,this.patientId).subscribe((info: any) => {
      })
    }
    else {
      if (this.patientId > 0) {

        this.patientservice.clinicianDisconnected(this.patientId,this.userService.appointmentId!=undefined&&this.userService.appointmentId>0?true:false).subscribe((info: any) => {
        })
      }
    }
    if (this.waitingRoomId > 0 && this.s_id > 0) {
      this.waitingRoomService.UpdateEndTime(this.waitingRoomId).subscribe((info: any) => {
      })
    }
    //this.ngZone.run(() => {
    //_this.publisher.disconnect();
    _this.session.disconnect();
    _this.session = null;
    setTimeout(() => {
      _this.redirect();
    }, 3000);
    //});


  }
}
