import { NgModule } from '@angular/core';
import { TwilioComponent } from './twilio/twilio.component'
import { TwilioService } from './twilio/services/twilio.service';
import { VideoLoaderService } from './video.loader.service';
import { VideoPopupComponent } from './video-popup';

@NgModule({
    declarations: [
        VideoPopupComponent
    ],
    imports: [

    ],
    entryComponents: [VideoPopupComponent],
    exports: [
        // TwilioComponent
    ],
    providers: [TwilioService, VideoLoaderService],
})
export class VideoModule { }
