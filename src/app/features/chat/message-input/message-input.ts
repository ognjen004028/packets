import { Component, inject } from '@angular/core';
import { MessageItem } from '../message-item/message-item';
import { ChatService } from '../../../../core/services/chat.service';
import { Message } from '../../../../core/models/message.model';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-message-input',
  styleUrl: './message-input.css',
  templateUrl: './message-input.html',
})
export class MessageInput {

  private chatService = inject(ChatService);

  draftMessage: string = "";
  payload: Message = {
      id: "",
      senderId: "",
      content: "",
      timestamp: 0,
    }

  buildMessage(content: string): Message{
    return this.payload = {
      id: crypto.randomUUID(),
      senderId: "2",
      content: content,
      timestamp: Date.now(),
    }
  }

  onSendMessage(content: string) {
    this.buildMessage(content)

    console.log("Draft message is: ", this.payload);
    
    this.chatService.sendMessage(this.payload)
  }
}
