import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BulkDataUploadListComponent } from './bulk-data-upload-list/bulk-data-upload-list.component';
import { BulkDataUploadComponent } from './bulk-data-upload/bulk-data-upload.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApportisCommonModule } from '../common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from "@angular/router";
import { BulkuploadRoutes } from './bulk-data-upload.routing';
import { UserImportTemplateFilesPopupComponent } from './user-import-template-files-popup/user-import-template-files-popup.component';

@NgModule({
  imports: [
    CommonModule,
      NgbModule,
      ApportisCommonModule,
      RouterModule.forChild(BulkuploadRoutes),
      FormsModule,
      ReactiveFormsModule,
      NgxPaginationModule
  ],
  declarations: [BulkDataUploadListComponent, BulkDataUploadComponent, UserImportTemplateFilesPopupComponent],
  entryComponents: [ BulkDataUploadComponent,UserImportTemplateFilesPopupComponent]
})
export class BulkDataUploadModule { }
