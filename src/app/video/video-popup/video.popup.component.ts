import { Component, OnInit, Inject, ViewChild, ElementRef, OnDestroy, AfterViewInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material';
import { TwilioService } from '../twilio/services/twilio.service';

declare var jQuery;

@Component({
    selector: 'app-video-popup',
    templateUrl: './video.popup.component.html',
    styleUrls: ['./video.popup.component.css']
})
export class VideoPopupComponent implements OnInit, OnDestroy, AfterViewInit {

    @ViewChild('localVideo') localVideo: ElementRef;
    @ViewChild('remoteVideo') remoteVideo: ElementRef;
    public isRemoteLoaded: boolean = false;

    constructor(
        @Inject(MAT_DIALOG_DATA) public data: any
        , public dialogRef: MatDialogRef<VideoPopupComponent>
        , private twilioService: TwilioService) { }

    ngOnInit(): void {
        this.twilioService.localVideo = this.localVideo;
        this.twilioService.remoteVideo = this.remoteVideo;
        if (this.data.user) {
            this.connect(this.data.user, this.data.room);
        }
        this.twilioService.participantConnected.subscribe(participant => {
            if (participant) {
                this.isRemoteLoaded = true;
            }
        })
    }

    ngAfterViewInit(): void {
        if (jQuery('#remote').find('video').length > 0) {
            setTimeout(() => {
                this.isRemoteLoaded = true;
            }, 1000);
        }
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
        this.dialogRef.close();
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
                   video: { controls: true, height: 300, width: 300 },
                    audioConstraints: {
                        optional: [{ googAutoGainControl: false }]
                    }
                })
        },
            error => console.log(JSON.stringify(error))
        );
    }
}

