import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApportisCommonModule } from '../common';
import { emailConfigRouting } from './email-config.routing';
import { EmailConfigComponent } from './email-config.component';
import { EmailConfigPopupComponent } from './email-config-popup/email-config-popup.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  imports: [
    CommonModule,
    ApportisCommonModule,
    emailConfigRouting,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule
  ],
  declarations: [EmailConfigComponent, EmailConfigPopupComponent],
  entryComponents: [EmailConfigPopupComponent]
})
export class EmailConfigModule { }
