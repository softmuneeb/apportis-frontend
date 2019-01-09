import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrgRouting } from './org.routing';
import { OrgListComponent } from './org-list';
import { MatTableModule } from '@angular/material/table';
import { OrganizationComponent } from './organization/organization.component';
import { FormGroup, FormBuilder, Validators, FormControl,ReactiveFormsModule, FormsModule  } from '@angular/forms';
  
@NgModule({
    declarations: [
        OrgListComponent,
        OrganizationComponent
    ],
    imports: [
        CommonModule,
        OrgRouting,
        MatTableModule,
        FormsModule,
        ReactiveFormsModule,
      ]
    ,
    exports: [],
    providers: [],
})
export class OrganizationModule { }
