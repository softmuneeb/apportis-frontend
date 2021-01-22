import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
// import { VideoPopupComponent } from "./twilio/twilio-viewer/video.popup.component";
import { TokboxComponent } from "./tokbox/tokbox-viewer/tokbox.viewer.component";


const routes: Routes = [
    { path: 'show/:sessionId/:name', component: TokboxComponent },
    // { path: 'show/:sessionId/:name/:s_id/:waitingroomId', component: TokboxComponent },
    { path: 'show/:sessionId/:name/:s_id/:waitingroomId/:clinicianId', component: TokboxComponent },
    { path: 'show/:sessionId/:uniqueId/:clinicianId/:invitation/:name', component: TokboxComponent },
    { path: 'show/:sessionId/:uniqueId/:clinicianId/:invitation/:name/:token/:s_id', component: TokboxComponent },
    { path: 'show/:sessionId/:name/:clinicianId', component: TokboxComponent },
    { path: 'show/:sessionId/:name/:s_id/:clinicianId', component: TokboxComponent },
    // { path: 'twilio', component: VideoPopupComponent }
]

export const videorouting: ModuleWithProviders<any> = RouterModule.forChild(routes);

