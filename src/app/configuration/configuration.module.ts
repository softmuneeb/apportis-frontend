import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrganizationConfigListComponent } from './organization-config-list/organization-config-list.component';
import { AddOrganizationConfigComponent } from './add-organization-config/add-organization-config.component';
import { configurationRoutes } from './configuration.routing';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApportisCommonModule } from '../common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgxPaginationModule } from 'ngx-pagination';



@NgModule({
  declarations: [OrganizationConfigListComponent, AddOrganizationConfigComponent],
  imports: [
    CommonModule,
    NgbModule,
    ApportisCommonModule,
    RouterModule.forChild(configurationRoutes),
    FormsModule,
    ReactiveFormsModule,
    BsDatepickerModule.forRoot(),
    NgxPaginationModule
  ],
  entryComponents: [AddOrganizationConfigComponent]
})
export class ConfigurationModule { }
