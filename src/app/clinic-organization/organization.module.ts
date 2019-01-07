import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrgRouting } from './org.routing';
import { OrgListComponent } from './org-list';

@NgModule({
    declarations: [
        OrgListComponent
    ],
    imports: [
        CommonModule
        , OrgRouting
    ],
    exports: [],
    providers: [],
})
export class OrganizationModule { }
