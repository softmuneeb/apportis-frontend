import { Routes } from '@angular/router';
import { ParticipantLibraryComponent } from './participant-library/participant-library.component';


export const myLibraryRoutes: Routes = [
  {path: 'library', component: ParticipantLibraryComponent},
  {path: 'addLibraryDocs', component: ParticipantLibraryComponent}
];



