# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Use Melos and Flutter directly for most tasks:

| Task | Command |
|---|---|
| Install dependencies | `dart run melos run get:landing` or `flutter pub get` |
| Static analysis | `dart run melos run analyze:landing` or `flutter analyze` |
| Run tests | `dart run melos run test:landing` or `flutter test` |
| Run a single test | `flutter test test/<file>_test.dart` |
| Format code | `dart run melos run format:landing` or `dart format lib test` |
| Clean build outputs | `dart run melos run clean:landing` or `flutter clean` |
| Run locally (web) | `dart run melos run landing:web` or `flutter run -d web-server` |
| Production web build | `dart run melos run build:landing:web` |
| Release web build with env file | `dart run melos run release:landing` |
| Firebase Hosting deploy | `dart run melos run deploy:landing` |

Release builds read Firebase config from `../../firebase/config/apps/landing/.env` via `--dart-define-from-file`.

## Architecture

Flutter web landing page for Lockard LLC.

**Entry point**: `lib/main.dart` — bootstraps Firebase when available, applies `DynamicColorBuilder` (Material 3 dynamic colors), and renders `LandingApp`.

**Source layout** under `lib/src/`:

- `core/` — shared infrastructure used across features:
  - `constants.dart` — shared timing, spacing, and motion constants
  - `model/sec_id.dart` — section anchor IDs used for scroll navigation
  - `theme/ld_theme.dart` — Material 3 theme with custom `LdColor` palette
  - `widgets/` — shared UI primitives (`LdBadge`, `LdBtn`, `LdReveal`, `LdWrap`)

- `feat/` — feature modules:
  - `landing/` — main page orchestration; `LandingViewModel` (ChangeNotifier) manages scroll state, mobile detection (`maxWidth < 980`), menu open/close, and ESC key handling; `LandingContent` composes the sections
  - `contact/` — contact form widget + validation logic

**State management**: ChangeNotifier (`LandingViewModel`) — no external state library.

**Firebase config**: Runtime Firebase defaults live in `lib/firebase_options.dart`. Release-specific values come from `firebase/config/apps/landing/.env`.

**Responsive breakpoint**: `constraints.maxWidth < 980` distinguishes mobile from desktop layouts.

**ESC key behavior**: Three consecutive ESC keypresses redirect to a decoy site — intentional UX feature, not a bug.

## Environment Setup

Use the checked-in `lib/firebase_options.dart` for local development. For release builds, populate `firebase/config/apps/landing/.env` and run `dart run melos run release:landing`.
