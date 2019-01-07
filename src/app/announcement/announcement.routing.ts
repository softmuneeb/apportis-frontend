import { Routes, RouterModule } from "@angular/router";
import { AnnouncementListComponent } from "./announcement-list/announcement-list.component";
import { ModuleWithProviders } from "@angular/core";

const routes: Routes = [
    {path: '', component: AnnouncementListComponent}
]

export const routing: ModuleWithProviders = RouterModule.forChild(routes);