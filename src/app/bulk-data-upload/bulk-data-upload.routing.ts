import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { BulkDataUploadListComponent } from "./bulk-data-upload-list/bulk-data-upload-list.component";


const routes: Routes = [
    {path: '', component: BulkDataUploadListComponent},

];


export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);
