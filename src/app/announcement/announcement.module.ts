import { NgModule } from "@angular/core";
import { AnnouncementListComponent } from './announcement-list/announcement-list.component';
import { CommonModule } from "@angular/common";
import { routing } from "../announcement/announcement.routing";
import { ApportisCommonModule } from "../common";
import { FormsModule } from "@angular/forms";
import { MatTableModule, MatSelectModule } from "@angular/material";
import { EditAnnoucementComponent } from './edit-annoucement/edit-annoucement.component';
import { ToolbarService, LinkService, ImageService, HtmlEditorService } from '@syncfusion/ej2-angular-richtexteditor';
import { RichTextEditorAllModule} from '@syncfusion/ej2-angular-richtexteditor';
import { MatFormFieldModule, MatInputModule } from '@angular/material';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { TranslateOrgSpecificPipe } from "../common/pipes/translate-org-specific.pipe";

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
        BsDatepickerModule.forRoot()

    ],

    exports: [
    ],
    providers: [
        ToolbarService,
        LinkService,
        ImageService,
        HtmlEditorService,
        TranslateOrgSpecificPipe
    ],
})

export class AnnouncementModule { };