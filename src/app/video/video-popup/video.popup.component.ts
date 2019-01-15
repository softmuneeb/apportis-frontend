import { Component, OnInit, Inject, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material';
import { TwilioService } from '../twilio/services/twilio.service';

@Component({
    selector: 'app-video-popup',
    templateUrl: './video.popup.component.html',
    styleUrls: ['./video.popup.component.css']
})
export class VideoPopupComponent implements OnInit, OnDestroy {

    @ViewChild('localVideo') localVideo: ElementRef;
    @ViewChild('remoteVideo') remoteVideo: ElementRef;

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

    public closeSchedule() {
        this.disconnect();
        this.dialogRef.close();
    }

    public connect(username: string, room: string): void {
        room = 'DailyStandup';
        this.twilioService.getToken(username, room).subscribe(d => {
            let accessToken = d['token'];
            //70% of total screen
            this.twilioService.connectToRoom(accessToken,
                { name: room, audio: true, video: { controls: true, height: (screen.height - 300), width: Math.floor(screen.width * .7) } })
        },
            error => console.log(JSON.stringify(error))
        );
    }
}

