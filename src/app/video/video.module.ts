import { NgModule } from '@angular/core';
// import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { videorouting } from './video.routing';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { VideoPopupComponent } from './twilio/twilio-viewer/video.popup.component';
import { TokboxComponent } from './tokbox/tokbox-viewer/tokbox.viewer.component';
import { PublisherComponent } from './tokbox/publisher/publisher.component';
import { SubscriberComponent } from './tokbox/subscriber/subscriber.component';
import { ApportisCommonModule } from '../common';
import { BackButtonDisableModule } from 'angular-disable-browser-back-button';
import { CountdownTimerModule } from 'angular-countdown-timer';


@NgModule({
    declarations: [
        VideoPopupComponent,
        TokboxComponent,
        PublisherComponent,
        SubscriberComponent
    ],
    imports: [
        CommonModule,
        videorouting,
        MatProgressSpinnerModule,
        ApportisCommonModule,
        CountdownTimerModule.forRoot(),
        BackButtonDisableModule.forRoot({
            preserveScrollPosition: true
          })

    ],
    exports: [
    ],
    providers: [],
})
export class VideoModule { }
