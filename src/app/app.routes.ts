import { Routes, } from '@angular/router';
import { LandingScreenComponent } from './landing-screen/landing-screen.component';
import { DocumentViewComponent } from './document-view/document-view.component';
import { InternalErrorPageComponent } from './internal-error-page/internal-error-page.component';
import { UnauthorizedErrorPageComponent } from './unauthorized-error-page/unauthorized-error-page.component';
import { PageNotFoundErrorComponent } from './page-not-found-error/page-not-found-error.component';

export const AppRoutes: Routes = [
    { path: '', redirectTo: '/app/dashboard', pathMatch: 'full' },
    { path: 'index', component: LandingScreenComponent },
    { path: '', loadChildren: './login/login.module#LoginModule' },
    { path: 'clinicianvideo', loadChildren: './clinician-video/clinician-video.module#ClinicianVideoModule' },
    { path: 'docview/:fileUrl', component: DocumentViewComponent },
    { path: 'docview/:fileUrl/:source', component: DocumentViewComponent },
    { path: 'internal-error', component: InternalErrorPageComponent },
    { path: 'unauthorized', component: UnauthorizedErrorPageComponent },
    { path: 'not-found', component: PageNotFoundErrorComponent },
    {
        path: '**',
        redirectTo: '/not-found',
        pathMatch: 'full'
    }
]

