import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatComponent } from './chat.component';
import { FormsModule }   from '@angular/forms';
import { chatrouting } from './chat.routing';
@NgModule({
  imports: [
    CommonModule
    ,FormsModule
    ,chatrouting
  ],
  declarations: [
    ChatComponent
  ],
  exports: [],
  providers: [
  ],
})
export class ChatModule { }
