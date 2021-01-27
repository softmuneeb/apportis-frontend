import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { BulkDataUploadListComponent } from "./bulk-data-upload-list/bulk-data-upload-list.component";


export const BulkuploadRoutes: Routes = [
    {path: '', component: BulkDataUploadListComponent},

];


