import { NgModule } from '@angular/core';
import { AnnouncementListComponent } from './announcement-list/announcement-list.component';
import { CommonModule } from '@angular/common';
import { familyRoutes } from '../announcement/announcement.routing';
import { ApportisCommonModule } from '../common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { EditAnnoucementComponent } from './edit-annoucement/edit-annoucement.component';
import { ToolbarService, LinkService, ImageService, HtmlEditorService } from '@syncfusion/ej2-angular-richtexteditor';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

@NgModule({
    declarations: [
        AnnouncementListComponent,
        EditAnnoucementComponent,
    ],
    imports: [
        CommonModule,
        RouterModule.forChild(familyRoutes),
        ApportisCommonModule,
        FormsModule,
        MatTableModule,
        MatSelectModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        BsDatepickerModule.forRoot(),
        NgbModule,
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

export class AnnouncementModule { }
