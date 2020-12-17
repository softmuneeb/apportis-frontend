import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BulkDataUploadListComponent } from './bulk-data-upload-list/bulk-data-upload-list.component';
import { BulkDataUploadComponent } from './bulk-data-upload/bulk-data-upload.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApportisCommonModule } from '../common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { routing } from './bulk-data-upload.routing';

@NgModule({
  imports: [
    CommonModule,
      NgbModule,
      ApportisCommonModule,
      routing,
      FormsModule,
      ReactiveFormsModule,
  ],
  declarations: [BulkDataUploadListComponent, BulkDataUploadComponent],
  entryComponents: [ BulkDataUploadComponent]

})
export class BulkDataUploadModule { }
