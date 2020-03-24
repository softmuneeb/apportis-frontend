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
  public subscribers: Array<any> = [];
  public subscriber: OT.Subscriber;
  isFirstVisitor: boolean = true;
  is_Patient: boolean = true;
  @ViewChild('publisher') publisher: CommonPublisherComponent;
  @ViewChild('subscriberDiv') subscriberDiv: ElementRef;
  @ViewChild('subscriberDivFirstVisitor') subscriberDivFirstVisitor: ElementRef;
  @Input("sessionId") sessionId: string;
  @Input("s_id") s_id: number;
  public event: any;
  public height = 100;
  constructor(private changeDetectorRef: ChangeDetectorRef
    , private tokboxService: CommonTokboxService
    , private userService: UserService
    , private router: Router
    , private notifier: NotifierService
    , private ngZone: NgZone
    , private route: ActivatedRoute
    , private apportisService: ApportisHubService
    , private patientservice: PatientService) {
  }


  ngOnInit() {
    // if (this.is_Patient) {
    if (this.sessionId) {
      this.tokboxService.getToken(this.sessionId).subscribe((info: any) => {
        this.tokboxService.initSession(info.token).then((session: OT.Session) => {
          this.session = session;
          this.isFirstVisitor = false;
          this.session.on('streamCreated', (event) => {
            this.event = event;
            // let subscriber;
            // if (event.stream.hasVideo && this.is_Patient) {
            if (this.subscribers.length == 0) {
              if (event.stream.hasVideo) {
                this.videoStream = event.stream;
                this.subscriber = this.session.subscribe(event.stream, this.subscriberDiv.nativeElement, {}, (err) => {
                  if (err) {
                    alert(err.message);
                  }
                });
              }
              else {
                // if (this.is_Patient) {
                this.audioStream = event.stream;
                this.subscriber = this.session.subscribe(event.stream, this.subscriberDiv.nativeElement, {}, (err) => {
                  if (err) {
                    alert(err.message);
                  }
                });
                // }
              }
            }
            else if (this.subscribers.length == 1) {
              if (event.stream.hasVideo) {
                this.videoStream = event.stream;
                this.subscriber = this.session.subscribe(event.stream, this.subscriberDivFirstVisitor.nativeElement, {}, (err) => {
                  if (err) {
                    alert(err.message);
                  }
                });
              }
              else {
                // if (this.is_Patient) {
                this.audioStream = event.stream;
                this.subscriber = this.session.subscribe(event.stream, this.subscriberDivFirstVisitor.nativeElement, {}, (err) => {
                  if (err) {
                    alert(err.message);
                  }
                });
                // }
              }
            }
            ////
            // if (this.is_Patient) {
            this.subscribers.push(this.subscriber);
            this.streams.push(event.stream);
            this.publisher.moveRightCorner();
            this.changeDetectorRef.detectChanges();
            this.is_Patient = false;
            // }
          });

          this.session.on('streamDestroyed', (event) => {
            this.ngZone.run(() => {
              this.session.off('streamDestroyed');
              this.session.off('streamCreated');
              this.publisher.unpublish();
              this.redirect();
            });
          });
        })
          .then(() => this.tokboxService.connect().then(() => {
            this.publisher.publish();
          }))
          .catch((err) => {
            this.notifier.getConfig().behaviour.autoHide = false;
            this.notifier.notify('error', 'Unable to connect. Please contact administrator.');
          });
      })
    }
    else {
      this.router.navigate(['/app/dashboard']);
    }
    //}
    /////
    if (this.apportisService.isConnected) {
      this.apportisService.connection.on('helpNowInvitation', (id: any, sessionId: any) => {
        // let subscriber;
        if (this.subscribers.length == 1) {
          this.isFirstVisitor = true;
          this.height = 50;
        }
        this.tokboxService.getToken(this.sessionId).subscribe((info: any) => {
          this.tokboxService.initSession(info.token).then((session: OT.Session) => {
            this.session = session;
            this.session.on('streamCreated', (event) => {
              if (this.subscribers.length == 1) {
                if (event.stream.hasVideo) {
                  this.videoStream = event.stream;
                  this.subscriber = this.session.subscribe(event.stream, this.subscriberDivFirstVisitor.nativeElement, {}, (err) => {
                    if (err) {
                      alert(err.message);
                    }
                  });
                }
                else {
                  // if (this.is_Patient) {
                  this.audioStream = event.stream;
                  this.subscriber = this.session.subscribe(event.stream, this.subscriberDivFirstVisitor.nativeElement, {}, (err) => {
                    if (err) {
                      alert(err.message);
                    }
                  });
                  // }
                }
                this.subscribers.push(this.subscriber);
                this.streams.push(event.stream);
                this.publisher.moveRightCorner();
                this.changeDetectorRef.detectChanges();
              }
            });
            this.session.on('streamDestroyed', (event) => {
              this.ngZone.run(() => {
                this.session.off('streamDestroyed');
                this.session.off('streamCreated');
                this.publisher.unpublish();
                this.fixStyle()
                // this.redirect();
              });
            });
          })
            .then(() => this.tokboxService.connect().then(() => {
              this.publisher.publish();
            }))
            .catch((err) => {
              this.notifier.getConfig().behaviour.autoHide = false;
              this.notifier.notify('error', 'Unable to connect. Please contact administrator.');
            });
        });
        // }
      });
    }
    ////
    ///
    // if (this.apportisService.isConnected) {
    //   this.apportisService.connection.on('helpNowInvitation', (id: any, sessionId: any) => {
    //     if (sessionId) {
    //       this.isFirstVisitor = true;

    //       this.height = 50;
    //       this.tokboxService.getToken(sessionId).subscribe((info: any) => {
    //         this.tokboxService.initSession(info.token).then((session: OT.Session) => {
    //           this.session = session;
    //           if (this.event.stream.hasVideo) {
    //             this.videoStream = this.event.stream;
    //             this.subscriber = this.session.subscribe(this.event.stream, this.subscriberDivFirstVisitor.nativeElement, {}, (err) => {
    //               if (err) {
    //                 alert(err.message);
    //               }
    //             });
    //           }
    //           else {
    //             this.audioStream = this.event.stream;
    //             this.subscriber = this.session.subscribe(this.event.stream, this.subscriberDivFirstVisitor.nativeElement, {}, (err) => {
    //               if (err) {
    //                 alert(err.message);
    //               }
    //             });
    //           }
    //           this.subscribers.push(this.subscriber);
    //           this.streams.push(this.event.stream);
    //           this.publisher.moveRightCorner();
    //           this.changeDetectorRef.detectChanges();
    //         })
    //           .then(() => this.tokboxService.connect().then(() => {
    //             this.publisher.publish();
    //           }))
    //           .catch((err) => {
    //             this.notifier.getConfig().behaviour.autoHide = false;
    //             this.notifier.notify('error', 'Unable to connect. Please contact administrator.');
    //           });
    //       });
    //     }
    //     else {
    //       this.router.navigate(['/app/dashboard']);
    //     }
    //     console.log("helpNowInvitation");
    //   });
    // }
  }

  fixStyle() {
    if (this.subscribers.length == 1) {
      this.height = 100;
      this.isFirstVisitor = false;
    }
  }
  ngOnDestroy(): void {
    this.session = null;
  }
  public closeVideo() {
    this.patientservice.updateEndtime(this.s_id).subscribe((info: any) => {
    })


    this.session.off('streamDestroyed');
    this.session.off('streamCreated');
    this.ngZone.run(() => {
      for (let i = 0; i < this.subscribers.length; i++) {
        this.session.unsubscribe(this.subscribers[i]);
      }
      this.publisher.unpublish();
      this.redirect();
    });
  }

  private redirect() {
    if (this.userService.CurrentUser) {
      if (this.userService.CurrentUser.roles.indexOf(Role.Clinician) > -1) {
        if (this.userService.appointmentId) {
          this.router.navigate(['/app/appointment/complete', this.userService.appointmentId]);
        }
        else {
          this.router.navigate(['/app/dashboard']);
        }
      }
      else
        this.router.navigate(['/app/dashboard']);
    }
    else
      this.router.navigate(['/signin']);
  }
}
