import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GetHelpComponent } from './get-help';
import { FormsModule } from '@angular/forms';

@NgModule({
    declarations: [
        GetHelpComponent
    ],
    imports: [
         CommonModule,
         FormsModule
         ],
    exports: [
        GetHelpComponent
    ],
    providers: [],
})
export class ApportisCommonModule {}
