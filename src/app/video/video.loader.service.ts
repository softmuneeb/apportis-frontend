import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material';
import { VideoPopupComponent } from './video-popup';

@Injectable()
export class VideoLoaderService {

    private _appointmentId: string;
    public get appointmentId(): string {
        return this._appointmentId;
    }
    public set appointmentId(v: string) {
        this._appointmentId = v;
    }

    constructor(private dialog: MatDialog) { }


    public connect(room: string, user: string) {
        this.dialog.open(VideoPopupComponent, {
            height: screen.height + 'px',
            width: screen.width + 'px',
            disableClose: true,
            data: { 'room': room, 'user': user }
        });
    }
}