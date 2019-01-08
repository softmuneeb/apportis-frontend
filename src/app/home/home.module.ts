import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home.component';
import { TopMenuComponent } from './top-menu';
import { FooterComponent } from './footer';
import { RouterModule } from '@angular/router';
import { homeRouting } from './home.routing';
import { SideNavComponent } from './side-nav/side-nav.component';

@NgModule({
    declarations: [
        HomeComponent
        , TopMenuComponent
        , FooterComponent, 
        SideNavComponent,
    ],
    imports: [
        CommonModule
        , RouterModule
        , homeRouting
    ],
    exports: [],
    providers: [],
})
export class HomeModule { }
