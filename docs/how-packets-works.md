# How packets works

packets is meant to be a small desktop app for messaging people on the same local network (LAN).
This guide explains the code as it is today, for someone who wants to understand it and not only change it.

**Where it stands:** you can type a message and press Send, and the app builds a message object.
Nothing is shown in the chat or sent over the network yet.

Last checked against the code: 1 January 2027, commit `163bf02`.

## The two halves

packets is two programs in one window.

| Half | Language | Folder | Its job |
| --- | --- | --- | --- |
| Interface | TypeScript, with Angular | `src/` | Everything you see and click |
| Desktop shell | Rust, with Tauri | `src-tauri/` | Opens the window and can reach the operating system |

Tauri opens a native window and shows the Angular app in it, using the system's own web view.
Code in a web view can't open raw network sockets. Rust can, so the Rust half is the natural home for LAN messaging.

The halves talk through **commands**: Rust functions marked `#[tauri::command]`, which the interface calls by name with `invoke()` from `@tauri-apps/api`.
Today the only command is `greet`, left over from the Tauri template, and nothing calls it. **The two halves don't talk to each other yet.**

## What happens when the app starts

1. `src-tauri/src/main.rs` calls `run()` in `src-tauri/src/lib.rs`.
2. `run()` starts Tauri, which reads `src-tauri/tauri.conf.json` and opens a 300 × 500 window.
3. The window loads the interface. In development it comes from `http://localhost:1420`. In a release it comes from the built files in `dist/packets/browser`.
4. `src/index.html` loads, and `src/main.ts` starts Angular with `AppComponent`.
5. `AppComponent` draws the title and the chat window.

## What is on screen

Each part of the screen is an Angular **component**: a class (`.ts`), its HTML, and its CSS. Components nest like this:

```text
AppComponent              title bar
└── ChatWindow            groups the three parts below
    ├── ChatHeader        who you are talking to
    ├── MessageList       the conversation
    │   └── MessageItem   one message
    └── MessageInput      text box and Send button
```

`FriendList` also exists, in `src/app/features/friends/`, but no component uses it, so it never appears.

The component CSS files are all empty. The styling is in `src/styles.css`, which applies to the whole app.

## What happens when you press Send

This is the only real behaviour in the app, so it is worth following in the code.

1. **You type.** In `message-input.html`, `[(ngModel)]="draftMessage"` keeps the text box and the `draftMessage` field equal, in both directions.
2. **You press Send.** The button calls `onSendMessage(draftMessage)` in `message-input.ts`.
3. **A message is built.** `buildMessage()` fills in a `Message` and stores it in `payload`.
4. **It is logged** to the browser console.
5. **It goes to `ChatService.sendMessage()`**, in `src/core/services/chat.service.ts`. That method is empty, so the trail ends here.

The text stays in the box afterwards, because nothing clears `draftMessage`.

A `Message` (`src/core/models/message.model.ts`) has four fields:

| Field | Meaning | Value today |
| --- | --- | --- |
| `id` | Unique name for this message | A random UUID |
| `senderId` | Who wrote it | Always `"2"`, a placeholder |
| `content` | The text | What you typed |
| `timestamp` | When it was made | Milliseconds since 1970 |

There is no field for who the message is *to*.

### Why there is a ChatService

A **service** is a class that components share. `providedIn: 'root'` means Angular makes one copy for the whole app, and `inject(ChatService)` hands that copy to whoever asks.

`MessageInput` and `MessageList` sit side by side and can't see each other's data. One shared service gives them a place to meet: the input can put messages in, and the list can read them out. Only the input uses it so far.

## Real or placeholder

| Part | State |
| --- | --- |
| Window, layout, text box, building a `Message` | Works |
| `ChatService.sendMessage()` and `receiveMessage()` | Empty |
| `ChatService.pendingMessages` | An empty list that nothing reads or fills |
| `MessageList` and `MessageItem` | Always show one line, "message-item works!" |
| `ChatHeader` | Fixed text "Name Surname" and "* online"; the `...` button does nothing |
| `FriendList` | Placeholder, not on screen |
| Page routes (`src/app/app.routes.ts`) | Empty list; the app has one screen |
| Rust side | Template code only; no networking |
| Saving messages | None |
| Tests | Seven `.spec.ts` files, with no way to run them |

## Things that can surprise you

- **Changing a plain field may not update the screen.** This Angular version redraws a component only when something tells it to, such as a click inside it, a new input or a changed **signal**. If `ChatService` adds to a plain array, `MessageList` can stay unchanged. Keeping the messages in a signal avoids this.
- **Two places for code.** Screens are in `src/app/features/`, but shared models and services are in `src/core/`, outside `src/app/`. That is why the imports start with `../../../../core/`.
- **The tests don't run.** `angular.json` has no test target and no test runner is installed. `@types/jest` only supplies type names. The build skips the spec files, so it won't report mistakes in them.

## Running it

You need Node.js (22.22.3 or later in version 22, 24.15 or later in version 24, or 26 and up), Rust 1.85 or later, and the [Tauri prerequisites](https://tauri.app/start/prerequisites/) for your system.

| Command | What it does |
| --- | --- |
| `npm install` | Installs the interface's packages |
| `npm run tauri dev` | Runs the whole desktop app and reloads as you edit |
| `npm start` | Runs only the interface, at `http://localhost:1420` |
| `npm run build` | Builds only the interface, into `dist/` |
| `npm run tauri build` | Builds the installable app |

## Not decided in the code

The repository doesn't answer these yet. Each one shapes how messaging gets built:

- How do two computers find each other on the network?
- What carries the messages between them?
- Who is a user, and where does `senderId` come from?
- Are messages saved when the app closes?
- Are messages encrypted?
