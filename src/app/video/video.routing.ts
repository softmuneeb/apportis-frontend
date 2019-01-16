import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { VideoPopupComponent } from "./video-popup";


const routes: Routes = [
    { path: 'show', component: VideoPopupComponent }
]

export const videorouting: ModuleWithProviders = RouterModule.forChild(routes);

