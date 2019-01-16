import { Component, OnInit, Inject, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material';
import { TwilioService } from '../twilio/services/twilio.service';
import { UserService } from 'src/app/user/user.service';
import { Role } from 'src/app/common';
import { Router } from '@angular/router';
import { VideoLoaderService } from '../video.loader.service';

declare var jQuery;

@Component({
    selector: 'app-video-popup',
    templateUrl: './video.popup.component.html',
    styleUrls: ['./video.popup.component.css'],
    providers: [TwilioService]
})
export class VideoPopupComponent implements OnInit, OnDestroy, AfterViewInit {

    @ViewChild('localVideo') localVideo: ElementRef;
    @ViewChild('remoteVideo') remoteVideo: ElementRef;
    public isVideoLoaded: boolean = false;
    public isRemoteLoaded: boolean = false;
    public appointmentId: number = 0;

    constructor(
        private twilioService: TwilioService
        , private userService: UserService
        , private router: Router
    ) { }

    ngOnInit(): void {
        this.twilioService.localVideo = this.localVideo;
        this.twilioService.remoteVideo = this.remoteVideo;

        this.userService.getUserInfo().subscribe((info: any) => {
            this.connect(info.firstName, '');
        });
        this.twilioService.participantConnected.subscribe(participant => {
            if (participant) {
                this.isRemoteLoaded = true;
            }
        });
        // this.twilioService.participantDisconnected.subscribe(participant => {
        //     if (participant) {
        //         this.closeVideo();
        //         if (this.userService.CurrentUser.roles.indexOf(Role.Clinician) > -1) {
        //             if (this.appointmentId) {
        //                 this.router.navigate(['/app/appointment/complete', this.appointmentId]);
        //             }
        //         }
        //     }
        // });
        let localVideo = this.twilioService.localVideoStarted.subscribe((status: boolean) => {
            if (status) {
                this.isVideoLoaded = true;
                //  localVideo.unsubscribe();
            }
        })
    }

    ngAfterViewInit(): void {
        // if (jQuery('#remote').find('video').length > 0) {
        //     setTimeout(() => {
        //         this.isRemoteLoaded = true;
        //     }, 1000);
        // }
    }

    ngOnDestroy(): void {
        this.disconnect();
    }

    disconnect() {
        if (this.twilioService.roomObj && this.twilioService.roomObj !== null) {
            this.twilioService.roomObj.disconnect();
            this.twilioService.roomObj = null;
        }
    }

    public closeVideo() {
        this.disconnect();
        this.router.navigate(['/app/dashboard'])
        // this.dialogRef.close();
    }

    public connect(username: string, room: string): void {
        room = 'DailyStandup';
        this.twilioService.getToken(username, room).subscribe(d => {
            let accessToken = d['token'];
            //70% of total screen
            this.twilioService.connectToRoom(accessToken,
                {
                    name: room,
                    audio: true,
                    //video: { controls: true, height: (screen.height - 300), width: Math.floor(screen.width * .5) },
                    video: { controls: true, height: 200, width: 300 },
                    audioConstraints: {
                        optional: [{ googAutoGainControl: false }]
                    }
                })
        },
            error => console.log(JSON.stringify(error))
        );
    }
}

