import { NgModule } from '@angular/core';
import { TwilioComponent } from './twilio/twilio.component'
import { TwilioService } from './twilio/services/twilio.service';
import { VideoLoaderService } from './video.loader.service';
import { VideoPopupComponent } from './video-popup';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { videorouting } from './video.routing';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@NgModule({
    declarations: [
        VideoPopupComponent
    ],
    imports: [
        CommonModule,
        videorouting,
        MatProgressSpinnerModule
    ],
    entryComponents: [VideoPopupComponent],
    exports: [
    ],
    providers: [TwilioService, VideoLoaderService],
})
export class VideoModule { }
