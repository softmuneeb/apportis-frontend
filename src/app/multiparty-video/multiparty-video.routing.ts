import { Routes, RouterModule } from "@angular/router";
import { VideoViewerComponent } from "./video-viewer/video-viewer.component";
import { ModuleWithProviders } from "@angular/core";

const routes: Routes = [
    { path: 'show/:sessionId', component: VideoViewerComponent },
    { path: 'show/:sessionId/:uniqueId/:clinicianId/:invitation', component: VideoViewerComponent }
]

export const multivideorouting: ModuleWithProviders = RouterModule.forChild(routes);