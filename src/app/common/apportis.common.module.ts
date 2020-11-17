import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GetHelpComponent } from './get-help';
import { FormsModule } from '@angular/forms';
import { MsgBoxComponent, MsgBoxPopupComponent } from './msg-box';
import { MatDialogModule } from '@angular/material/dialog';
import { ComboboxComponent } from './combo-box';
import { CheckBoxModule, ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { MultiSelectAllModule } from '@syncfusion/ej2-angular-dropdowns';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { MultiSelectDropdownComponent } from './multi-select-dropdown/multi-select-dropdown.component'
import { MultiSelectValidator } from './multi-select-validator';
import { CommonTokboxViewerComponent } from './common-tokbox/common-tokbox-viewer/common-tokbox-viewer.component';
import { CommonPublisherComponent } from './common-tokbox/common-publisher/common-publisher.component';
import { CommonSubscriberComponent } from './common-tokbox/common-subscriber/common-subscriber.component';
import { ApportisCalendarComponent } from './calendar/apportis.calendar.component';
import { ClinicianPopupComponent } from './clinician-popup/clinician-popup.component';
import { TelPipe } from './pipes/tel.pipe';
import { TranslateOrgSpecificPipe } from './pipes/translate-org-specific.pipe';
import { TranslateSignInPipe } from './pipes/translate-sign-in.pipe';
import { OptionControlComponent } from './option-control/option-control.component';
import { ResourceSearchfilterPipe } from './pipes/resource-searchfilter.pipe';
import { FoodShelterSearchfilterPipe } from './pipes/foodshelterfilter.pipe';
import { Routes, RouterModule } from '@angular/router';

import { PatientCaseComponent } from './patient-case/patient-case.component';
import { AppointmentService } from '../appointment/appointment.service';
import { NewCaseComponent } from './new-case/new-case.component';
import { CasemanagerCasePopupComponent } from './casemanager-case-popup/casemanager-case-popup.component';
import { CaseSearchfilterPipe } from './pipes/case-searchfilter.pipe';
import { ClientListPopupComponent } from './client-list-popup/client-list-popup.component';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { AddNotePopupComponent } from './add-note-popup/add-note-popup.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ParticipantProfileViewComponent } from './participant-profile-view/participant-profile-view.component';
import { AppointmentCompletionComponent } from '../appointment/appointment-completion/appointment.comple.component';
import { CountdownTimerModule } from 'angular-countdown-timer';

@NgModule({
    declarations: [
        GetHelpComponent,
        MsgBoxComponent,
        MsgBoxPopupComponent,
        ComboboxComponent,
        MultiSelectDropdownComponent,
        MultiSelectValidator,
        CommonTokboxViewerComponent,
        CommonPublisherComponent,
        CommonSubscriberComponent,
        ApportisCalendarComponent,
        ClinicianPopupComponent,
        TelPipe,
        TranslateOrgSpecificPipe,
        TranslateSignInPipe,
        OptionControlComponent,
        ResourceSearchfilterPipe,
        FoodShelterSearchfilterPipe,

        PatientCaseComponent,
        NewCaseComponent,
        CasemanagerCasePopupComponent,
        CaseSearchfilterPipe,
        ClientListPopupComponent,
        AddNotePopupComponent,
        ParticipantProfileViewComponent,
        AppointmentCompletionComponent
    ],
    imports: [
        CommonModule,
        FormsModule,
        MatDialogModule,
        MultiSelectAllModule,
        ButtonModule,
        CheckBoxModule,
        NumericTextBoxModule,
        DropDownListModule,
        Ng2SearchPipeModule,
        NgbModule,
        RouterModule,
        CountdownTimerModule.forRoot()

    ],
    entryComponents: [AppointmentCompletionComponent, MsgBoxPopupComponent, ClinicianPopupComponent, PatientCaseComponent, NewCaseComponent, CasemanagerCasePopupComponent, ClientListPopupComponent, AddNotePopupComponent],
    exports: [
        GetHelpComponent,
        MsgBoxComponent,
        ComboboxComponent,
        MultiSelectDropdownComponent,
        MultiSelectValidator,
        DropDownListModule,
        CommonTokboxViewerComponent,
        CommonPublisherComponent,
        CommonSubscriberComponent,
        ApportisCalendarComponent,
        TelPipe,
        TranslateOrgSpecificPipe,
        TranslateSignInPipe,
        OptionControlComponent,
        ResourceSearchfilterPipe,
        CaseSearchfilterPipe,
        FoodShelterSearchfilterPipe,
        ParticipantProfileViewComponent
    ],
    providers: [TelPipe,
        TranslateOrgSpecificPipe,
        AppointmentService],
})
export class ApportisCommonModule { }
