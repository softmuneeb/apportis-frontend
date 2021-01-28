import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddFoodSheltersComponent } from './add-food-shelters/add-food-shelters.component';
import { FoodSheltersListComponent } from './food-shelters-list/food-shelters-list.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApportisCommonModule } from '../common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { foodShelterRoutes } from './food-shelters.routing';

@NgModule({
  imports: [
    CommonModule,
    NgbModule,
    ApportisCommonModule,
    RouterModule.forChild(foodShelterRoutes),
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule
  ],
  declarations: [AddFoodSheltersComponent, FoodSheltersListComponent],
  entryComponents: [ AddFoodSheltersComponent,]

})
export class FoodSheltersModule { }
