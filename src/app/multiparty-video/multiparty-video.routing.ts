import { Routes, RouterModule } from "@angular/router";
import { VideoViewerComponent } from "./video-viewer/video-viewer.component";

export const multiPartyVideoRoutes: Routes = [
    { path: 'show/:sessionId', component: VideoViewerComponent },
]

