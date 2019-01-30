import { Component, OnInit, ChangeDetectorRef, ViewChild, OnDestroy } from '@angular/core';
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

    @ViewChild('publisher') publisher: PublisherComponent;

    constructor(private changeDetectorRef: ChangeDetectorRef
        , private tokboxService: TokboxService
        , private userService: UserService
        , private router: Router
        , private notifier: NotifierService) {
    }

    ngOnInit() {
        this.tokboxService.getToken().subscribe((info: any) => {
            this.tokboxService.initSession(info.token).then((session: OT.Session) => {
                this.session = session;
                this.session.on('streamCreated', (event) => {
                    this.streams.push(event.stream);
                    this.publisher.moveRightCorner();
                    this.changeDetectorRef.detectChanges();
                });
                this.session.on('streamDestroyed', (event) => {
                    this.closeVideo();
                });
            })
                .then(() => this.tokboxService.connect())
                .catch((err) => {
                    console.error(err);
                    this.notifier.getConfig().behaviour.autoHide = false;
                    this.notifier.notify('error', 'Unable to connect. Make sure you have updated the config.ts file with your OpenTok details.');
                    // alert('Unable to connect. Make sure you have updated the config.ts file with your OpenTok details.');
                });
        })
    }

    ngOnDestroy(): void {
        this.publisher.publisher.destroy();
    }

    public closeVideo() {
        this.publisher.publisher.destroy();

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

}

