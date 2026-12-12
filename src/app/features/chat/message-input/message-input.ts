import { Component } from '@angular/core';
import { MessageItem } from '../message-item/message-item';

@Component({
  imports: [MessageItem],
  selector: 'app-message-input',
  styleUrl: './message-input.css',
  templateUrl: './message-input.html',
})
export class MessageInput {
}
