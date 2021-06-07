import { Routes } from '@angular/router';
import { AnnouncementListComponent } from './announcement-list/announcement-list.component';
import { EditAnnoucementComponent } from './edit-annoucement/edit-annoucement.component';

export const familyRoutes: Routes = [
    { path: '', component: AnnouncementListComponent },
    { path: 'editannouncement', component: EditAnnoucementComponent },
    { path: 'editannouncement/:id', component: EditAnnoucementComponent }
];

