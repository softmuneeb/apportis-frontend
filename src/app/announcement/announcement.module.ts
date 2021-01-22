import { NgModule } from "@angular/core";
import { AnnouncementListComponent } from './announcement-list/announcement-list.component';
import { CommonModule } from "@angular/common";
import { routing } from "../announcement/announcement.routing";
import { ApportisCommonModule } from "../common";
import { FormsModule } from "@angular/forms";
import { MatTableModule } from "@angular/material/table";
import {  MatSelectModule } from "@angular/material/select";
import { EditAnnoucementComponent } from './edit-annoucement/edit-annoucement.component';
import { ToolbarService, LinkService, ImageService, HtmlEditorService } from '@syncfusion/ej2-angular-richtexteditor';
import { RichTextEditorAllModule} from '@syncfusion/ej2-angular-richtexteditor';
import { MatFormFieldModule } from '@angular/material/form-field';
import {  MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgxPaginationModule } from "ngx-pagination";

@NgModule({
    declarations: [
        AnnouncementListComponent,
        EditAnnoucementComponent,
    ],
    imports: [
        CommonModule,
        routing,
        ApportisCommonModule,
        FormsModule,
        MatTableModule,
        MatSelectModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        RichTextEditorAllModule,
        BsDatepickerModule.forRoot(),
        NgxPaginationModule
    ],

    exports: [
    ],
    providers: [
        ToolbarService,
        LinkService,
        ImageService,
        HtmlEditorService
    ],
})

export class AnnouncementModule { };