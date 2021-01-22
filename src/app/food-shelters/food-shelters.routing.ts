import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { FoodSheltersListComponent } from "./food-shelters-list/food-shelters-list.component";


const routes: Routes = [
    {path: '', component: FoodSheltersListComponent},

];


export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);
