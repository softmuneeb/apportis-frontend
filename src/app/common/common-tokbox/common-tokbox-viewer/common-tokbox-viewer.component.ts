import { Component, OnInit, ChangeDetectorRef, ViewChild, OnDestroy, NgZone, ViewChildren, ElementRef, Input, Output, EventEmitter } from '@angular/core';
import * as OT from '@opentok/client';
import { UserService } from 'src/app/user/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Role } from 'src/app/common';
import { NotifierService } from 'angular-notifier';
import { CommonPublisherComponent } from '../common-publisher/common-publisher.component';
import { CommonTokboxService } from './common-tokbox.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { PatientService } from 'src/app/patient/patient.service';
import { count } from 'rxjs/operators';
import { WaitingRoomService } from 'src/app/waiting-room/waiting-room.service';
import { AppointmentCompletionComponent } from 'src/app/appointment/appointment-completion/appointment.comple.component';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import { TranslateOrgSpecificPipe } from '../../pipes/translate-org-specific.pipe';
import { MsgBoxComponent } from '../../msg-box';
import { timer } from 'rxjs';
const initLayoutContainer = require('opentok-layout-js');

const options = {
  maxRatio: 3 / 2,             // The narrowest ratio that will be used (default 2x3)
  minRatio: 9 / 16,            // The widest ratio that will be used (default 16x9)
  fixedRatio: false,         // If this is true then the aspect ratio of the video is maintained and minRatio and maxRatio are ignored (default false)
  alignItems: 'center',      // Can be 'start', 'center' or 'end'. Determines where to place items when on a row or column that is not full
  bigClass: 'OT_big',        // The class to add to elements that should be sized bigger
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
  bigFirst: true,          // Whether to place the big one in the top left (true) or bottom right (false).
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
  is_Patient = true;
  @ViewChild('publisher') publisher: CommonPublisherComponent;
  @Input() sessionId: string;
  @Input() s_id: number;
  @Input() patientId: number;
  @Input() waitingRoomId: number = 0;
  @Input() name: string;
  @Output() callConnect: EventEmitter<any> = new EventEmitter();

  public height = 100;
  subscriber: OT.Subscriber;
  layout;
  clTimeout;
  VideoCallCloseConfirm = false;
  modalOption: NgbModalOptions = {};
  isAudioOnly = false;
  @ViewChild('msgbox') msgbox: MsgBoxComponent;
  enableWaitingSign = true;
  clientDisconnect = false;
  isTimer: any;
  counterDate: any;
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
    private apportisHubservice: ApportisHubService,
    private modalService: NgbModal,
    private orgSpecific: TranslateOrgSpecificPipe
  ) {
  }


  ngOnInit() {

    const _this = this;
    if (this.sessionId) {
      // timeout for unable to connect the user
      this.isTimer = timer(75000);
      this.isTimer.subscribe(x => {
        if (this.enableWaitingSign) {
          _this.notifier.notify('error', 'Your call has dropped, please make sure you have an internet connection and try again!');
          if (this.publisher) {
            this.publisher.sessionDisconnect();
          }
          setTimeout(() => {
            window.location.replace('/app/dashboard/clinician');
          }, 3000);
        }
      });
      this.tokboxService.getToken(this.sessionId).subscribe((info: any) => {
        this.tokboxService.initSession(info.token).then((session: OT.Session) => {
          this.session = session;
          this.session.on('streamCreated', (event) => {
            this.streams.push(event.stream);
            // disable the message
            this.enableWaitingSign = false;
            this.callConnect.emit(true);
            // set the layout
            const layoutContainer = document.getElementById('layoutContainer');
            // Initialize the layout container and get a reference to the layout method
            this.layout = initLayoutContainer(layoutContainer, options).layout;
            this.subscriber = this.session.subscribe(event.stream, layoutContainer,
              {
                insertMode: 'append'
              }, (err) => {
                if (err) {
                  console.log(err);
                  console.log(err.message);
                  // alert(err.message);
                }
              });
            this.layout();
            if (!this.changeDetectorRef['destroyed']) {
              this.changeDetectorRef.detectChanges();
            }
          });
          this.session.on({
            sessionReconnecting: function (event) {
              _this.notifier.notify('error', 'Your internet connection is too slow! Attempting to reconnect automatically');
            },
            sessionReconnected: function (event) {
              _this.notifier.notify('success', 'Reconnected to the session.');
            },
          });
          this.session.on('streamDestroyed', (event) => {
            if (event.reason === 'networkDisconnected') {
              _this.notifier.notify('error', 'User lost their internet connection,please stay on the same window until they rejoin, or disconnect the call');
            }
            _this.flexlayout();
          });
        })
          .then(() => this.tokboxService.connect().then(() => {
            if (this.session['isConnected']()) {
              this.publisher.publish();
            }
            // this.enableWaitingSign=true;
          }))
          .catch((err) => {
            this.notifier.notify('error', 'Oops! something wrong with your internet connection, please close the browser and try again later.');
          });
      });
      ///
      // get session Id
      let connected: any;

      connected = this.apportisHubservice.connected.subscribe((status) => {
        if (status && this.apportisHubservice.connection) {
          this.apportisHubservice.connection.on('patientConfirm', (zipcode: any, county: any, sessionId: any) => {

            if (this.s_id == 0 || this.s_id == undefined) {
              this.s_id = sessionId;
              // set db sessionId into
              this.userService.setSessionStorageItem(this.s_id.toString(), 'SessionId');
            }
          });
          // client declined the call

          this.apportisHubservice.connection.on('patientDeclinedAppointment', (obj: any) => {
            this.apportisHubservice.connection.off('patientDeclinedAppointment');
            if (obj) {
              this.notifier.notify('error', this.orgSpecific.transform('ClientDeclinedTheCall'));
              if (this.publisher) {
                this.publisher.sessionDisconnect();
              }
              setTimeout(() => {
                window.location.replace('/app/dashboard/clinician');
              }, 3000);
            }

          });
          // ClientDisconnect call
          this.apportisHubservice.connection.on('ClientDisconnect', (objResult: any) => {
            if (objResult) {
              this.clientDisconnect = true;
              if (this.waitingRoomId > 0) {
                this.notifier.notify('error', this.orgSpecific.transform('Client') + ' disconnected the call, the session has completed.');
                if (this.publisher) {
                  this.publisher.sessionDisconnect();
                }
                setTimeout(() => {
                  window.location.replace('/app/dashboard/clinician');
                }, 3000);
              } else if (this.userService.appointmentId && this.userService.appointmentId > 0) {
                this.notifier.notify('error', this.orgSpecific.transform('Client') + ' disconnected the call, please disconnect the call and complete the appointment.');
              } else {
                this.notifier.notify('error', this.orgSpecific.transform('Client') + ' disconnected the call, the session has completed');
                if (this.publisher) {
                  this.publisher.sessionDisconnect();
                }
                setTimeout(() => {
                  window.location.replace('/app/dashboard/clinician');
                }, 3000);
              }
            }
          });

          // browser close
          this.apportisHubservice.connection.on('BrowserClose', (objResult: any, isClient: any) => {
            this.apportisHubservice.connection.off('BrowserClose');
            if (objResult && !this.clientDisconnect) {
              if (isClient) {
                this.notifier.notify('error', this.orgSpecific.transform('ClientBrowserCloseMessage'));
              } else {
                this.notifier.notify('error', this.orgSpecific.transform('AnonymousUserBrowserCloseMessage'));
              }
            }
          });
          /// client did not responding
          this.apportisHubservice.connection.on('NoResponse', (objResult: any, isAppointment: any) => {
            this.apportisHubservice.connection.off('NoResponse');
            if (objResult) {
              this.notifier.notify('error', this.orgSpecific.transform('ClientNotResponseMsg'));
              if (this.publisher) {
                this.publisher.sessionDisconnect();
              }
              setTimeout(() => {
                window.location.replace('/app/dashboard/clinician');
              }, 3000);
            }
          });
        }
      });

      ///////
      // window resize
      let resizeTimeout;
      window.onresize = function () {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(function () {
          if (_this.layout != undefined) {
            _this.layout();
            if (!_this.changeDetectorRef['destroyed']) {
              _this.changeDetectorRef.detectChanges();
            }
          }
        }, 20);
      };
    } else {
      window.location.replace('/app/dashboard/clinician');
    }
  }

  ngOnDestroy(): void {
    // this.session = null;
    this.changeDetectorRef.detach();
  }
  flexlayout() {
    const _this = this;
    /// window.dispatchEvent(new Event('resize'));
    clearTimeout(_this.clTimeout);
    _this.clTimeout = setTimeout(function () {
      if (_this.layout != undefined) {
        _this.layout();
        if (!_this.changeDetectorRef['destroyed']) {
          _this.changeDetectorRef.detectChanges();
        }
      }
    }, 1000);
  }
  public closeVideo() {
    this.VideoCallCloseConfirm = true;
  }

  private redirect() {
    if (this.userService.CurrentUser) {
      if ((this.userService.CurrentUser.roles.indexOf(Role.Clinician) > -1) || (this.userService.CurrentUser.roles.indexOf(Role.CaseManager) > -1) || (this.userService.CurrentUser.roles.indexOf(Role.SocialWorker) > -1)) {
        if (this.userService.appointmentId && this.userService.appointmentId > 0 && this.s_id > 0) {
          this.appointmentCompletionPopup();
        } else {
          window.location.replace('/app/dashboard/clinician');
        }
      } else {
        window.location.replace('/app/dashboard/clinician');
      }

    } else {
      this.router.navigate(['/signin']);
    }

  }


  cancelCloseVideo() {
    this.VideoCallCloseConfirm = false;
  }

  // CompletionPopup

  appointmentCompletionPopup() {

    this.modalOption.backdrop = 'static';
    this.modalOption.keyboard = false;
    this.modalOption.size = 'lg';
    const dialogRef = this.modalService.open(AppointmentCompletionComponent, this.modalOption);

    dialogRef.componentInstance.appointmentId = this.userService.appointmentId;
    dialogRef.componentInstance.s_id = this.s_id;

    dialogRef.result.then((result) => {
      if (result) {
      }
    });
  }


  ConfirmClose() {
    this.VideoCallCloseConfirm = false;
    const _this = this;
    if (this.s_id > 0) {
      // updatedetails
      this.updateDetails();
    } else {
      this.waitingRoomService.getDbSessionId(this.waitingRoomId, this.userService.appointmentId > 0 ? this.userService.appointmentId : 0).then((info: any) => {
        if (info > 0) {
          this.s_id = info;
          // set db sessionId into 
          this.userService.setSessionStorageItem(this.s_id.toString(), 'SessionId');
          this.updateDetails();
        } else {
          if (this.patientId > 0) {
            this.patientservice.clinicianDisconnected(this.patientId, this.s_id, this.userService.appointmentId != undefined && this.userService.appointmentId > 0 ? true : false).subscribe((info: any) => {
            });
          }
          this.Disconnect();
        }
      });
    }
  }
  Disconnect() {
    this.publisher.sessionDisconnect();
    setTimeout(() => {
      this.redirect();
    }, 3000);
  }
  updateDetails() {
    if (this.s_id > 0) {
      // Update invite user table for  (UserSessiontoExpired)
      this.patientservice.updateUserSessiontoExpired(this.s_id).subscribe((info: any) => {
      });

      // Update session table for  (session end bool)
      this.patientservice.updateSessiontoCompleted(this.s_id).subscribe((info: any) => {
      });
      this.patientservice.updateEndtime(this.s_id).subscribe((info: any) => {
      });

      this.patientservice.meetingDisconnected(this.s_id, this.patientId).subscribe((info: any) => {
      });

      if (this.waitingRoomId > 0 && this.s_id > 0) {
        this.waitingRoomService.UpdateEndTime(this.waitingRoomId).subscribe((info: any) => {
        });
      }
    }
    this.Disconnect();
  }
  public audio() {
    this.publisher.audio();
    // this.subscriber.subscribeToVideo(false);
    this.isAudioOnly = true;
  }
  public video() {
    this.publisher.video();
    // this.subscriber.subscribeToVideo(true);
    this.isAudioOnly = false;
  }

}
