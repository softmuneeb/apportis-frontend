import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ParticipantLibraryComponent } from './participant-library/participant-library.component';
import { myLibraryRoutes } from './my-library.routing';
import { ParticipantLibraryAddDocsComponent } from './participant-library-add-docs/participant-library-add-docs.component';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [
    CommonModule,    
    RouterModule.forChild(myLibraryRoutes),
    CommonModule,
    NgbModule,
    ApportisCommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule
  ],
  declarations: [ParticipantLibraryComponent, ParticipantLibraryAddDocsComponent],
  // bootstrap: [ResourcesListComponent,],

  entryComponents: [ ParticipantLibraryAddDocsComponent]


})
export class MyLibraryModule { }




