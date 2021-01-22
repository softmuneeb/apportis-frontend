import { Routes, RouterModule } from "@angular/router";
import { AnnouncementListComponent } from "./announcement-list/announcement-list.component";
import { ModuleWithProviders } from "@angular/core";
import { EditAnnoucementComponent } from "./edit-annoucement/edit-annoucement.component";

const routes: Routes = [
    {path: '', component: AnnouncementListComponent},
    {path: 'editannouncement', component: EditAnnoucementComponent},
    {path: 'editannouncement/:id', component: EditAnnoucementComponent}
]

export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);