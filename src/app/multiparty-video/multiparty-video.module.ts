import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VideoSubscriberComponent } from './video-subscriber/video-subscriber.component';
import { VideoPublisherComponent } from './video-publisher/video-publisher.component';
import { VideoViewerComponent } from './video-viewer/video-viewer.component';
import { ApportisCommonModule } from '../common';
import { RouterModule } from '@angular/router';
import { multiPartyVideoRoutes } from './multiparty-video.routing';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(multiPartyVideoRoutes)
    ,
    ApportisCommonModule
  ],
  declarations: [
    VideoViewerComponent,
    VideoSubscriberComponent,
    VideoPublisherComponent
  ],
  exports: [
    VideoViewerComponent,
    VideoSubscriberComponent,
    VideoPublisherComponent
  ]
})
export class MultipartyVideoModule { }
