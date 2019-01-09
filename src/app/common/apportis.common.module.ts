import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GetHelpComponent } from './get-help';
import { FormsModule } from '@angular/forms';
import { MsgBoxComponent, MsgBoxPopupComponent } from './msg-box';
import { MatDialogModule } from '@angular/material/dialog';

@NgModule({
    declarations: [
        GetHelpComponent,
        MsgBoxComponent,
        MsgBoxPopupComponent,
    ],
    imports: [
        CommonModule,
        FormsModule,
        MatDialogModule
    ],
    entryComponents: [MsgBoxPopupComponent],
    exports: [
        GetHelpComponent,
        MsgBoxComponent
    ],
    providers: [],
})
export class ApportisCommonModule { }
