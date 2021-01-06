import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ParticipantLibraryComponent } from './participant-library/participant-library.component';
import { routing } from './my-library.routing';
import { ParticipantLibraryAddDocsComponent } from './participant-library-add-docs/participant-library-add-docs.component';
import { ApportisCommonModule } from '../common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

@NgModule({
  imports: [
    CommonModule,    
    routing,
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




