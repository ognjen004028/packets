# packets

A small desktop app for messaging people on the same local network, built with [Angular](https://angular.dev) and
[Tauri](https://tauri.app).

**Early days:** the window opens and you can type a message, but nothing is sent yet.

- [How packets works](docs/how-packets-works.md): the code, explained from startup to pressing Send
- [Contributing](CONTRIBUTING.md): the checks, and how a release is made
- [Changelog](CHANGELOG.md)

## Run it

You need [Node.js](https://nodejs.org) 24, [Rust](https://rustup.rs) 1.85 or later, and the
[Tauri prerequisites](https://tauri.app/start/prerequisites/) for your system.

```powershell
npm install
npm run tauri dev
```

In VS Code, accept the recommended extensions: Tauri, rust-analyzer and Angular Language Service.

## License

[AGPL-3.0](LICENSE)
