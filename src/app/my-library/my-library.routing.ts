import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { ModuleWithProviders } from "@angular/core";
import { ResourcesListComponent } from '../resources/resources-list/resources-list.component';
import { ParticipantLibraryComponent } from './participant-library/participant-library.component';
import { ParticipantLibraryAddDocsComponent } from './participant-library-add-docs/participant-library-add-docs.component';


const routes: Routes = [
  {path: 'library', component: ParticipantLibraryComponent},
  {path: 'addLibraryDocs', component: ParticipantLibraryComponent}
];



export const routing: ModuleWithProviders<any> = RouterModule.forChild(routes);
