import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material';
import { VideoPopupComponent } from './video-popup';

@Injectable()
export class VideoLoaderService {

    constructor(private dialog: MatDialog) { }

    public connect(room: string, user: string, appointmentId: number) {
        this.dialog.open(VideoPopupComponent, {
            height: screen.height + 'px',
            width: screen.width + 'px',
            disableClose: true,
            data: { 'room': room, 'user': user, 'appointmentId': appointmentId }
        });
    }
}