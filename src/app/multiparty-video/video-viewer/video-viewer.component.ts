import { Component, OnInit, ViewChild, ElementRef, ChangeDetectorRef, NgZone, Input } from '@angular/core';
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
  secretCode: any;
  invitation: boolean = false;
  //sessionId: any;
  isPatient: boolean = false;
  isAnonymous: boolean = false;
  @ViewChild('publisher') publisher: VideoPublisherComponent;
  isClininician: boolean = false;
  @Input("sessionId") sessionId: string;
  isParam: boolean = true;
  localStream: OT.Stream;
  ///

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
    var _this = this;
    this.route.params.subscribe(params => {
      if (params['sessionId'] || this.sessionId) {

        if (this.sessionId) {
          this.isParam = false;
        }
        else {
          this.sessionId = params['sessionId'];
          this.isParam = true;
        }

        if (params['invitation'] != undefined && params['invitation']) {
          this.invitation = true;
          this.isPatient = false;
          this.isAnonymous = false;
          this.patientService.connectToClinician(params['clinicianId'], params['uniqueId'], this.sessionId).subscribe(data => {
            console.log(data);
          })
        }
        else {
          if (this.userService.CurrentUser) {
            if (this.userService.CurrentUser.roles.indexOf(Role.Clinician) > -1) {
              this.isClininician = true;
            }
            else if (this.userService.CurrentUser.roles.indexOf(Role.Patient) > -1) {
              this.isPatient = true;
            }
          }
          else {
            this.isAnonymous = true;
          }
        }
        ///get secretcode
        if (this.apportisHubService.isConnected) {
          this.apportisHubService.connection.on('helpNowSecretCode', (code: any) => {
            _this.apportisHubService.closeConenction();
            _this.secretCode = code;
          });
        }
        this.tokboxService.getToken(this.sessionId).subscribe((info: any) => {
          console.log("token" + info.token);
          this.tokboxService.initSession(info.token).then((session: OT.Session) => {
            this.session = session;
            //   session.on("sessionDisconnected", function(event) {
            //     alert("The session disconnected. " + event.reason);
            // });
            this.session.on('streamCreated', (event) => {
              this.streams.push(event.stream);
              this.localStream = event.stream;
              this.publisher.moveRightCorner();
              this.changeDetectorRef.detectChanges();
            });

            this.session.on('streamDestroyed', (event) => {
              this.ngZone.run(() => {
                this.session.off('streamDestroyed');
                this.session.off('streamCreated');
                //this.publisher.unpublish();
                const idx = this.streams.indexOf(event.stream);
                if (idx > -1) {
                  this.streams.splice(idx, 1);
                  this.changeDetectorRef.detectChanges();
                }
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
    // this.session = null;
  }
  public closeVideo() {
    var _this = this;
    this.session.off('streamDestroyed');
    this.session.off('streamCreated');
    this.ngZone.run(() => {
      // for (let i = 0; i < this.subscribers.length; i++) {
      //   this.session.unsubscribe(this.subscribers[i]);
      // }
      var userType = "Patient";
      debugger;
      if (_this.invitation) {
        userType = "InviteUser";
        const idx = _this.streams.indexOf(_this.localStream);
            if (idx > -1) {
              _this.streams.splice(idx, 1);
              _this.changeDetectorRef.detectChanges();
            }
        // _this.session.on('streamDestroyed', (event) => {
        //     _this.session.off('streamDestroyed');
        //     _this.session.off('streamCreated');
        //     //this.publisher.unpublish();
        //     const idx = this.streams.indexOf(event.stream);
        //     if (idx > -1) {
        //       this.streams.splice(idx, 1);
        //       this.changeDetectorRef.detectChanges();
        //     }
        //     this.redirect();
        // });

      }else{
      _this.publisher.unpublish(userType);
      }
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

}
