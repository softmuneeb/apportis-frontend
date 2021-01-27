import { Routes, RouterModule } from "@angular/router";
import { VideoViewerComponent } from "./video-viewer/video-viewer.component";
import { ModuleWithProviders } from "@angular/core";

export const multiPartyVideoRoutes: Routes = [
    { path: 'show/:sessionId', component: VideoViewerComponent },
]

