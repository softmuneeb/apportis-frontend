import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { videorouting } from './video.routing';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TokboxComponent } from './tokbox/tokbox-viewer/tokbox.viewer.component';
import { PublisherComponent } from './tokbox/publisher/publisher.component';
import { SubscriberComponent } from './tokbox/subscriber/subscriber.component';
import { ApportisCommonModule } from '../common';
import { BackButtonDisableModule } from 'angular-disable-browser-back-button';


@NgModule({
    declarations: [
        TokboxComponent,
        PublisherComponent,
        SubscriberComponent
    ],
    imports: [
        CommonModule,
        videorouting,
        MatProgressSpinnerModule,
        ApportisCommonModule,
        BackButtonDisableModule.forRoot({
            preserveScrollPosition: true
          })

    ],
    exports: [
    ],
    providers: [],
})
export class VideoModule { }
