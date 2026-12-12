import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { ChatWindow } from "./features/chat/chat-window/chat-window";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, ChatWindow],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.css",
})
export class AppComponent {

}
