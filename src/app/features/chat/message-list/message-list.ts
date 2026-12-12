import { Component } from '@angular/core';
import { MessageItem } from '../message-item/message-item';

@Component({
  imports: [MessageItem],
  selector: 'app-message-list',
  styleUrl: './message-list.css',
  templateUrl: './message-list.html',
})
export class MessageList {
}
