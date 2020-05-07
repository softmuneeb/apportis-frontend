import { Component, OnInit, ViewChild, ElementRef, ChangeDetectorRef, NgZone } from '@angular/core';
import { VideoPublisherComponent } from '../video-publisher/video-publisher.component';
import { UserService } from 'src/app/user/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { NotifierService } from 'angular-notifier';
import { PatientService } from 'src/app/patient/patient.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';
import { Role } from 'src/app/common';
import { TokboxService } from 'src/app/video/tokbox/tokbox-viewer/tokbox.service';

@Component({
  selector: 'app-video-viewer',
  templateUrl: './video-viewer.component.html',
  styleUrls: ['./video-viewer.component.css']
})
export class VideoViewerComponent implements OnInit {
  public session: OT.Session;
  public streams: Array<OT.Stream> = [];
  public videoStream: OT.Stream;
  public audioStream: OT.Stream;
  public subscribers: Array<any> = [];
  //public subscriber: OT.Subscriber;
  secretCode: any;
  invitation: boolean = false;
  sessionId:any;
  @ViewChild('publisher') publisher: VideoPublisherComponent;
  @ViewChild('subscriberDiv') subscriberDiv: ElementRef;
  isSend:boolean=false;
  constructor(private changeDetectorRef: ChangeDetectorRef
    , private tokboxService: TokboxService
    , private userService: UserService
    , private router: Router
    , private notifier: NotifierService
    , private ngZone: NgZone
    , private route: ActivatedRoute
    , private patientService: PatientService
    , private apportisHubService: ApportisHubService) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['sessionId']) {
        this.sessionId=params['sessionId'];
        if (this.userService.CurrentUser) {
          if (this.userService.CurrentUser.roles.indexOf(Role.Clinician) > -1) {
            this.isSend=true;
          }
        }
        ///get secretcode
        if (this.apportisHubService.isConnected) {
          this.apportisHubService.connection.on('helpNowSecretCode', (code: any) => {
            this.apportisHubService.closeConenction();
            this.secretCode = code;
          });
        }
        if (params['invitation'] != undefined && params['invitation']) {
          this.invitation = true;
          this.patientService.connectToClinician(params['clinicianId'], params['uniqueId'], params['sessionId']).subscribe(data => {
            console.log(data);
          })
        }
        this.tokboxService.getToken(params['sessionId']).subscribe((info: any) => {
          console.log("token"+info.token);
          this.tokboxService.initSession(info.token).then((session: OT.Session) => {
            this.session = session;
            this.session.on('streamCreated', (event) => {
              let subscriber;
              this.streams.push(event.stream);
              this.publisher.moveRightCorner();
              this.changeDetectorRef.detectChanges();
              if (event.stream.hasVideo) {
                this.videoStream = event.stream;
                subscriber = this.session.subscribe(event.stream, this.subscriberDiv.nativeElement, {}, (err) => {
                  if (err) {
                    alert(err.message);
                  }
                });
               // this.publisher.audio();
              }
              else {
                this.audioStream = event.stream;
                subscriber = this.session.subscribe(event.stream);
              }
              this.subscribers.push(subscriber);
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
    })
  }
  ngOnDestroy(): void {
    this.session = null;
  }
  public closeVideo() {
    var _this = this;
    this.session.off('streamDestroyed');
    this.session.off('streamCreated');
    this.ngZone.run(() => {
      for (let i = 0; i < this.subscribers.length; i++) {
        this.session.unsubscribe(this.subscribers[i]);
      }
      _this.publisher.unpublish();
      _this.redirect();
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
  invite() {
    var email = "vinuxlnt@gmail.com";//"vinoop.purakkal@expeedsoftware.com";
    this.patientService.sendInvitation("unique", this.sessionId, email).subscribe(x => {
      console.log(x);
    });
  }
}
