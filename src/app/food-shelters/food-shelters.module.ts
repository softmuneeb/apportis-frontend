import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddFoodSheltersComponent } from './add-food-shelters/add-food-shelters.component';
import { FoodSheltersListComponent } from './food-shelters-list/food-shelters-list.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ApportisCommonModule } from '../common';
import { routing } from './food-shelters.routing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    NgbModule,
    ApportisCommonModule,
    routing,
    FormsModule,
    ReactiveFormsModule,
  ],
  declarations: [AddFoodSheltersComponent, FoodSheltersListComponent],
  entryComponents: [ AddFoodSheltersComponent,]

})
export class FoodSheltersModule { }
