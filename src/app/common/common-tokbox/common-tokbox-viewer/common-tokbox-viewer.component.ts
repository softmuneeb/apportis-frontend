import { Component, OnInit, ChangeDetectorRef, ViewChild, OnDestroy, NgZone, ViewChildren, ElementRef, Input } from '@angular/core';
import * as OT from '@opentok/client';
import { UserService } from 'src/app/user/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Role } from 'src/app/common';
import { NotifierService } from "angular-notifier";
import { CommonPublisherComponent } from '../common-publisher/common-publisher.component';
import { CommonTokboxService } from './common-tokbox.service';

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
  @ViewChild('publisher') publisher: CommonPublisherComponent;
  @ViewChild('subscriberDiv') subscriberDiv: ElementRef;
  @Input("sessionId") sessionId: string;
  isAudioOnly:boolean=false;
  constructor(private changeDetectorRef: ChangeDetectorRef
    , private tokboxService: CommonTokboxService
    , private userService: UserService
    , private router: Router
    , private notifier: NotifierService
    , private ngZone: NgZone
    , private route: ActivatedRoute) {
  }


  ngOnInit() {
    if (this.sessionId) {
      this.tokboxService.getToken(this.sessionId).subscribe((info: any) => {
        this.tokboxService.initSession(info.token).then((session: OT.Session) => {
          this.session = session;
          this.session.on('streamCreated', (event) => {
            
            if (event.stream.hasVideo) {
              this.videoStream = event.stream;
              this.subscriber = this.session.subscribe(event.stream, this.subscriberDiv.nativeElement, {}, (err) => {
                if (err) {
                  alert(err.message);
                }
              });
            }
            else {
              this.audioStream = event.stream;
              this.subscriber = this.session.subscribe(event.stream);
            }
            this.subscribers.push(this.subscriber);
            this.streams.push(event.stream);
            this.publisher.moveRightCorner();
            this.changeDetectorRef.detectChanges();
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
  }


  ngOnDestroy(): void {
    this.session = null;
  }
  public closeVideo() {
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
  public audio(){
    this.subscriber.subscribeToVideo(false);
    this.isAudioOnly=true;
  }
  public video(){
    this.subscriber.subscribeToVideo(true);
    this.isAudioOnly=false;
  }
}
