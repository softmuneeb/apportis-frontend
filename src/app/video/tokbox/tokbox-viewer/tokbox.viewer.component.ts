import { Component, OnInit, ChangeDetectorRef, ViewChild, OnDestroy, NgZone, ViewChildren, ElementRef } from '@angular/core';
import { TokboxService } from './tokbox.service';
import * as OT from '@opentok/client';
import { UserService } from 'src/app/user/user.service';
import { Router } from '@angular/router';
import { PublisherComponent } from '../publisher/publisher.component';
import { Role } from 'src/app/common';
import { NotifierService } from "angular-notifier";

@Component({
    selector: 'app-tokbox',
    templateUrl: './tokbox.component.html',
    providers: [TokboxService]
})
export class TokboxComponent implements OnInit, OnDestroy {
    public session: OT.Session;
    public streams: Array<OT.Stream> = [];
    public videoStream: OT.Stream;
    public audioStream: OT.Stream;
    public subscribers: Array<any> = [];

    @ViewChild('publisher') publisher: PublisherComponent;
    @ViewChild('subscriberDiv') subscriberDiv: ElementRef;

    constructor(private changeDetectorRef: ChangeDetectorRef
        , private tokboxService: TokboxService
        , private userService: UserService
        , private router: Router
        , private notifier: NotifierService
        , private ngZone: NgZone) {
    }

    ngOnInit() {
        this.tokboxService.getToken().subscribe((info: any) => {
            this.tokboxService.initSession(info.token).then((session: OT.Session) => {
                this.session = session;
                this.session.on('streamCreated', (event) => {
                    let subscriber;
                    if (event.stream.hasVideo) {
                        this.videoStream = event.stream;
                        subscriber = this.session.subscribe(event.stream, this.subscriberDiv.nativeElement, {}, (err) => {
                            if (err) {
                                alert(err.message);
                            }
                        });
                    }
                    else {
                        this.audioStream = event.stream;
                        subscriber = this.session.subscribe(event.stream);
                    }
                    this.subscribers.push(subscriber);
                    this.streams.push(event.stream);
                    this.publisher.moveRightCorner();
                    this.changeDetectorRef.detectChanges();
                });

                this.session.on('streamDestroyed', (event) => {
                    this.ngZone.run(() => {
                        console.log('streamDestroyed');
                        this.session.off('streamDestroyed');
                        this.session.off('streamCreated');
                        this.publisher.unpublish();
                        //setTimeout(() => {

                        //}, 1000);

                        this.redirect();
                        //this.closeVideo();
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
            // this.session.disconnect();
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

