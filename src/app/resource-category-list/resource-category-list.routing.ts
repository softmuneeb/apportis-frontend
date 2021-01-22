import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { ResourceCategoryListComponent } from "./resource-category-list.component";


const routes: Routes = [
  {path: '', component: ResourceCategoryListComponent}
];


export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);
