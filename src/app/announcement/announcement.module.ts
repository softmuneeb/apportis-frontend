import { NgModule } from "@angular/core";
import { AnnouncementListComponent } from './announcement-list/announcement-list.component';
import { CommonModule } from "@angular/common";
import { routing } from "../announcement/announcement.routing";
import { ApportisCommonModule } from "../common";
import { FormsModule } from "@angular/forms";
import { MatTableModule, MatSelectModule } from "@angular/material";

@NgModule({
    declarations: [
        AnnouncementListComponent
    ],
    imports: [
        CommonModule,
        routing,
        ApportisCommonModule,
        FormsModule,
        MatTableModule,
        MatSelectModule
    ],
    exports: [
    ],
    providers: [
    ],
})

export class AnnouncementModule { };