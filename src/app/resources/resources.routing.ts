import { Routes, RouterModule } from "@angular/router";
import { ResourcesListComponent } from "./resources-list/resources-list.component";
import { AddResourcesComponent } from "./add-resources/add-resources.component";


export const resourceRoutes: Routes = [
  {path: '', component: ResourcesListComponent},
  {path: 'addResources', component: AddResourcesComponent},
];


