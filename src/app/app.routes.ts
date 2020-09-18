import { Routes, } from '@angular/router';
import { LandingScreenComponent } from './landing-screen/landing-screen.component';
import { DocumentViewComponent } from './document-view/document-view.component';

export const AppRoutes: Routes = [
    { path: '', redirectTo: '/app/dashboard', pathMatch: 'full' },
    { path: 'index', component: LandingScreenComponent },
    { path: '', loadChildren: './login/login.module#LoginModule' },
    { path: 'clinicianvideo', loadChildren: './clinician-video/clinician-video.module#ClinicianVideoModule' },
    { path: 'docview/:fileUrl', component: DocumentViewComponent },
    { path: 'docview/:fileUrl/:source', component: DocumentViewComponent },


]

