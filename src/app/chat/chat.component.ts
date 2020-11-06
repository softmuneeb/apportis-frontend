import { Component, OnInit, } from '@angular/core';
import { ApportisHubService } from '../apportis.hub.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit {
  message: any;
  messageHistory: any[] = [];
  constructor(private chatService: ApportisHubService) {

  }

  ngOnInit() {
    this.chatService.onMessageReceived.subscribe((message) => {
      this.messageHistory.push(message);
    });

  }
  send() {
    this.chatService.chatMessage(this.message);
    this.message = '';
  }

}
