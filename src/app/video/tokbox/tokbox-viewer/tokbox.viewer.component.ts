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
    secretCode: any;
    invitation: boolean = false;
    publisher: OT.Publisher;
    //@ViewChild('publisherDiv') publisher: PublisherComponent;
    // @ViewChild('subscriberDiv') subscriberDiv: ElementRef;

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

        //set the layout
        var layoutContainer = document.getElementById("layoutContainer");
        // Initialize the layout container and get a reference to the layout method
        var layout = initLayoutContainer(layoutContainer, options).layout;
        //set the layout
        var publishertContainer = document.getElementById("publisherDiv");
        const OT = this.tokboxService.getOT();
        this.publisher = OT.initPublisher(publishertContainer, { insertMode: 'append' });


        this.route.params.subscribe(params => {
            if (params['sessionId']) {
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
                    this.tokboxService.initSession(info.token).then((session: OT.Session) => {
                        this.session = session;
                        this.session.on('streamCreated', (event) => {
                            // let subscriber;
                            // if (event.stream.hasVideo) {
                            //     this.videoStream = event.stream;
                            //     this.subscriber = this.session.subscribe(event.stream, layoutContainer, {insertMode: "append"}, (err) => {
                            //         if (err) {
                            //             alert(err.message);
                            //         }
                            //     });
                            //     this.publisher.audio();
                            // }
                            // else {
                            //     this.audioStream = event.stream;
                            //     this.subscriber = this.session.subscribe(event.stream,layoutContainer);
                            // }
                            this.subscriber = this.session.subscribe(event.stream, layoutContainer, { insertMode: "append" }, (err) => {
                                if (err) {
                                    alert(err.message);
                                }
                            });
                            this.subscribers.push(this.subscriber);
                            this.streams.push(event.stream);
                            //this.publisher.moveRightCorner();
                            this.changeDetectorRef.detectChanges();
                        });

                        this.session.on('streamDestroyed', (event) => {
                            this.ngZone.run(() => {
                                this.session.off('streamDestroyed');
                                this.session.off('streamCreated');
                                //this.publisher.unpublish();
                                this.redirect();
                            });
                        });
                    })
                        .then(() => this.tokboxService.connect().then(() => {
                            this.session.publish(this.publisher, (err) => {
                                if (err) {
                                    alert(err.message);
                                }else{
                                    layout();
                                }
                            });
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
        layout();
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
            _this.session.unpublish(this.publisher);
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

