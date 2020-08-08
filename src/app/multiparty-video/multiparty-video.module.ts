import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VideoSubscriberComponent } from './video-subscriber/video-subscriber.component';
import { VideoPublisherComponent } from './video-publisher/video-publisher.component';
import { VideoViewerComponent } from './video-viewer/video-viewer.component';
import { multivideorouting } from './multiparty-video.routing';
import { ApportisCommonModule } from '../common';

@NgModule({
  imports: [
    CommonModule,
    multivideorouting,
    ApportisCommonModule
  ],
  declarations: [
    VideoViewerComponent,
    VideoSubscriberComponent,
    VideoPublisherComponent
  ],
  exports:[
    VideoViewerComponent,
    VideoSubscriberComponent,
    VideoPublisherComponent
  ]
})
export class MultipartyVideoModule { }
