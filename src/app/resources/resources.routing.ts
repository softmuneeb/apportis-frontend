import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { ResourcesListComponent } from "./resources-list/resources-list.component";
import { AddResourcesComponent } from "./add-resources/add-resources.component";


const routes: Routes = [
  {path: '', component: ResourcesListComponent},
  {path: 'addResources', component: AddResourcesComponent},
];


export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);
