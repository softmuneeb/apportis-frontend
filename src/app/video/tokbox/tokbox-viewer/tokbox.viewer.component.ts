import { Component, OnInit, ChangeDetectorRef, ViewChild, OnDestroy, NgZone, ViewChildren, ElementRef } from '@angular/core';
import { TokboxService } from './tokbox.service';
import * as OT from '@opentok/client';
import { UserService } from 'src/app/user/user.service';
import { Router, ActivatedRoute } from '@angular/router';
import { PublisherComponent } from '../publisher/publisher.component';
import { Role } from 'src/app/common';
import { NotifierService } from "angular-notifier";
import { PatientService } from 'src/app/patient/patient.service';
import { ApportisHubService } from 'src/app/apportis.hub.service';

@Component({
    selector: 'app-tokbox',
    templateUrl: './tokbox.component.html',
    providers: [TokboxService, PatientService]
})
export class TokboxComponent implements OnInit, OnDestroy {
    public session: OT.Session;
    public streams: Array<OT.Stream> = [];
    public videoStream: OT.Stream;
    public audioStream: OT.Stream;
    public subscribers: Array<any> = [];
    public subscriber: OT.Subscriber;
    secretCode:any;
    @ViewChild('publisher') publisher: PublisherComponent;
    @ViewChild('subscriberDiv') subscriberDiv: ElementRef;

    constructor(private changeDetectorRef: ChangeDetectorRef
        , private tokboxService: TokboxService
        , private userService: UserService
        , private router: Router
        , private notifier: NotifierService
        , private ngZone: NgZone
        , private route: ActivatedRoute
        , private patientService: PatientService
        , private apportisHubService: ApportisHubService) {
    }

    ngOnInit() {
debugger
        this.route.params.subscribe(params => {
            if (params['sessionId']) {
                ///get secretcode
                if (this.apportisHubService.isConnected) {
                    this.apportisHubService.connection.on('helpNowSecretCode', (code: any) => {
                       debugger;
                       this.apportisHubService.closeConenction();
                         console.log("secretcode",code);
                        this.secretCode=code;
                    });
                }
                if (params['invitation'] != undefined && params['invitation']) {

                    this.patientService.connectToClinician(params['clinicianId'], params['uniqueId'], params['sessionId']).subscribe(data => {
                        console.log(data);
                    })
                    this.tokboxService.getToken(params['sessionId']).subscribe((info: any) => {
                        this.tokboxService.initSession(info.token).then((session: OT.Session) => {
                            this.session = session;
                            this.session.on('streamCreated', (event) => {
                                // let subscriber;
                                if (event.stream.hasVideo) {
                                    this.videoStream = event.stream;
                                    this.subscriber = this.session.subscribe(event.stream, this.subscriberDiv.nativeElement, {}, (err) => {
                                        if (err) {
                                            alert(err.message);
                                        }
                                    });
                                    this.publisher.audio();
                                }
                                else {
                                    this.audioStream = event.stream;
                                    this.subscriber = this.session.subscribe(event.stream);
                                }
                                // this.subscriber.element.style.width="100% !important";
                                // this.subscriber.element.style.height="100% !important";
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
                    this.tokboxService.getToken(params['sessionId']).subscribe((info: any) => {
                        this.tokboxService.initSession(info.token).then((session: OT.Session) => {
                            this.session = session;
                            this.session.on('streamCreated', (event) => {
                                // let subscriber;
                                if (event.stream.hasVideo) {
                                    this.videoStream = event.stream;
                                    this.subscriber = this.session.subscribe(event.stream, this.subscriberDiv.nativeElement, {}, (err) => {
                                        if (err) {
                                            alert(err.message);
                                        }
                                    });
                                    this.publisher.audio();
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

