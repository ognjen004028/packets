import { Component } from '@angular/core';
import { ChatHeader } from '../chat-header/chat-header';
import { MessageList } from '../message-list/message-list';
import { MessageInput } from '../message-input/message-input';

@Component({
  imports: [ChatHeader, MessageList, MessageInput],
  selector: 'app-chat-window',
  styleUrl: './chat-window.css',
  templateUrl: './chat-window.html',
})
export class ChatWindow {
}
