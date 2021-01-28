import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrgRouting } from './org.routing';
import { OrgListComponent } from './org-list';
import { MatTableModule } from '@angular/material/table';
import { OrganizationComponent } from './organization/organization.component';
import { ReactiveFormsModule, FormsModule  } from '@angular/forms';
import { ApportisCommonModule } from "../common";
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';

@NgModule({
    declarations: [
        OrgListComponent,
        OrganizationComponent,
    ],
    imports: [
        CommonModule,
        RouterModule.forChild(OrgRouting),
        MatTableModule,
        FormsModule,
        ReactiveFormsModule,
        ApportisCommonModule,
        NgxPaginationModule
      ]
    ,
    exports: [],
    providers: [],
})
export class OrganizationModule { }
