import { Routes, RouterModule } from "@angular/router";
import { ModuleWithProviders } from "@angular/core";
import { FoodSheltersListComponent } from "./food-shelters-list/food-shelters-list.component";


export const foodShelterRoutes: Routes = [
    {path: '', component: FoodSheltersListComponent},

];


