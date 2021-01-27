import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { ResourceCategoryListComponent } from "./resource-category-list.component";


export const resourceCategoryRoutes: Routes = [
  {path: '', component: ResourceCategoryListComponent}
];


