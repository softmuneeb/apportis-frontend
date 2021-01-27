import { Routes } from '@angular/router';
import { ResourcesListComponent } from '../resources/resources-list/resources-list.component';
import { ParticipantLibraryComponent } from './participant-library/participant-library.component';
import { ParticipantLibraryAddDocsComponent } from './participant-library-add-docs/participant-library-add-docs.component';


export const myLibraryRoutes: Routes = [
  {path: 'library', component: ParticipantLibraryComponent},
  {path: 'addLibraryDocs', component: ParticipantLibraryComponent}
];



