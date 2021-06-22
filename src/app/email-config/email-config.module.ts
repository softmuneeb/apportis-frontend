import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApportisCommonModule } from '../common';
import { EmailConfigComponent } from './email-config.component';
import { EmailConfigPopupComponent } from './email-config-popup/email-config-popup.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { emailConfigRoutes } from './email-config.routing';

@NgModule({
  imports: [
    CommonModule,
    ApportisCommonModule,
    RouterModule.forChild(emailConfigRoutes),
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule
  ],
  declarations: [EmailConfigComponent, EmailConfigPopupComponent],
  entryComponents: [EmailConfigPopupComponent]
})
export class EmailConfigModule { }
