import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrgRouting } from './org.routing';
import { OrgListComponent } from './org-list';
import { MatTableModule } from '@angular/material/table';
import { OrganizationComponent } from './organization/organization.component';
import { FormGroup, FormBuilder, Validators, FormControl,ReactiveFormsModule, FormsModule  } from '@angular/forms';
import { NotifierModule, NotifierOptions } from 'angular-notifier';

const customNotifierOptions: NotifierOptions = {
    position: {
          horizontal: {
              position: 'left',
              distance: 450
          },
          vertical: {
              position: 'top',
              distance: 12,
              gap: 10
          }
      },
    theme: 'material',
    behaviour: {
      autoHide: 5000,
      onClick: 'hide',
      onMouseover: 'pauseAutoHide',
      showDismissButton: true,
      stacking: 4
    },
    animations: {
      enabled: true,
      show: {
        preset: 'slide',
        speed: 300,
        easing: 'ease'
      },
      hide: {
        preset: 'fade',
        speed: 300,
        easing: 'ease',
        offset: 50
      },
      shift: {
        speed: 300,
        easing: 'ease'
      },
      overlap: 150
    }
  };
  
@NgModule({
    declarations: [
        OrgListComponent,
        OrganizationComponent
    ],
    imports: [
        CommonModule,
        OrgRouting,
        MatTableModule,
        FormsModule,
        ReactiveFormsModule,
        NotifierModule.withConfig(customNotifierOptions)]
    ,
    exports: [],
    providers: [],
})
export class OrganizationModule { }
