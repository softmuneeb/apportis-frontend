import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home.component';
import { TopMenuComponent } from './top-menu';
import { FooterComponent } from './footer';
import { RouterModule } from '@angular/router';
import { homeRoutes } from './home.routing';
import { SideNavComponent } from './side-nav/side-nav.component';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FormsModule } from '@angular/forms';
import { VideoModule } from '../video/video.module';
import { ApportisCommonModule } from '../common';
import { ThemeModule } from '../theme/theme.module';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Ng2DeviceDetectorModule } from 'ng2-device-detector';
import { NgImageSliderModule } from 'ng-image-slider';

@NgModule({
    declarations: [
        HomeComponent,
        TopMenuComponent,
        FooterComponent,
        SideNavComponent
    ],
    imports: [
        CommonModule
        , RouterModule
        , RouterModule.forRoot(homeRoutes)
        , MatSlideToggleModule
        , FormsModule
        , VideoModule
        , ApportisCommonModule
        ,ThemeModule
        ,NgbModule,
        Ng2DeviceDetectorModule.forRoot()
        , NgImageSliderModule

    ],
    exports: [],
    providers: [],
})
export class HomeModule { }
