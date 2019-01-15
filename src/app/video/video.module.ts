import { NgModule } from '@angular/core';
import { TwilioComponent } from './twilio/twilio.component'
import { TwilioService } from './twilio/services/twilio.service';
import { VideoLoaderService } from './video.loader.service';
import { VideoPopupComponent } from './video-popup';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@NgModule({
    declarations: [
        VideoPopupComponent
    ],
    imports: [
        CommonModule
    ],
    entryComponents: [VideoPopupComponent],
    exports: [
        // TwilioComponent
    ],
    providers: [TwilioService, VideoLoaderService],
})
export class VideoModule { }
