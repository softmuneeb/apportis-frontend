import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { ResourcesListComponent } from "./resources-list/resources-list.component";
import { AddResourcesComponent } from "./add-resources/add-resources.component";
import { MoveResourceComponent } from "./move-resource/move-resource.component";


const routes: Routes = [
  {path: '', component: ResourcesListComponent},
  {path: 'addResources', component: AddResourcesComponent},
  {path: 'moveResources', component: MoveResourceComponent},
];


export const routing: ModuleWithProviders = RouterModule.forChild(routes);
