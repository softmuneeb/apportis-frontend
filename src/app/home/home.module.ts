import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home.component';
import { TopMenuComponent } from './top-menu';
import { FooterComponent } from './footer';
import { RouterModule } from '@angular/router';
import { homeRouting } from './home.routing';

@NgModule({
    declarations: [
        HomeComponent
        , TopMenuComponent
        , FooterComponent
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
