import { Injectable } from '@angular/core';
import { Message } from '../models/message.model';

@Injectable({
    providedIn: 'root'
})
export class ChatService {
    
    public pendingMessages: Message[] = [];

    sendMessage(message: Message):void {
        
    }

    receiveMessage(message: Message): void{

    }
}
