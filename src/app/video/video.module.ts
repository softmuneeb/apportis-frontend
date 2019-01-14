import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {TwilioComponent} from './twilio/twilio.component'
import {TwilioService} from './twilio/services/twilio.service';

@NgModule({
    declarations: [
        TwilioComponent
    ],
    imports: [
     
    ],
    exports: [
        TwilioComponent
    ],
    providers: [TwilioService],
})
export class VideoModule { }
