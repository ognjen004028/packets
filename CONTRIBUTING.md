# Contributing to packets

## Workflow

1. Bigger changes start with an issue. Small fixes can go straight to a pull request.
2. Read [docs/how-packets-works.md](docs/how-packets-works.md) first. Every code change updates it in the same pull request.
3. Run the checks below, then open the pull request against `main`.

Keep each pull request to a single change. Commit messages are one line: `feat: …`, `fix: …`, `docs: …` or `chore: …`.

packets is licensed under the [AGPL-3.0](LICENSE), and contributions come in under the same license.

## Checks

GitHub runs these on every pull request (`.github/workflows/ci.yml`). To run them yourself:

```powershell
npm ci
npm run build
npm test -- --watch=false

cd src-tauri
cargo fmt --all --check                          # formatting (rustfmt.toml: 120 columns)
cargo clippy --all-targets --locked -- -D warnings
cargo test --locked
cargo deny check                                 # licenses, sources, advisories; needs `cargo install cargo-deny`
```

## Releasing

A pushed version tag makes `.github/workflows/release.yml` build the Windows, Linux and macOS (Apple silicon) installers
and publish them as a GitHub release.

1. Describe the release at the top of [CHANGELOG.md](CHANGELOG.md) under a heading like `## [0.2.0] - 2027-02-01`,
   grouped into `### Added`, `### Changed` and `### Fixed`. That text becomes the release notes.
2. Set the same `version` in `src-tauri/Cargo.toml`, the only place the version is written, and run `cargo check` in
   `src-tauri` so that `Cargo.lock` follows. New features raise the minor number (0.3.0), fixes the patch number (0.2.1).
3. Merge both into `main` through a pull request.
4. Tag the merge commit and push the tag:

   ```powershell
   git switch main
   git pull
   git tag v0.2.0
   git push origin v0.2.0
   ```

If the tag, the version and the changelog disagree, the release stops before it builds anything. If a build fails, the
release stays a draft that only the owner can see.

The installers are not signed with a paid certificate, so Windows and macOS warn when someone opens one.
