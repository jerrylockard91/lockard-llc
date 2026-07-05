# Copilot Instructions - Lockard LLC

## Overview

Flutter/Dart monorepo managed by Melos. Current workspace contains one app (`landing`); dvoGPT and PetPass are product directions not tracked as app roots in this checkout.

## Build, Analyze, Test, Format

Run from repo root:

```sh
dart pub get                        # bootstrap workspace
dart run melos run get              # flutter pub get in all apps
dart run melos run analyze          # flutter analyze in all apps
dart run melos run test             # flutter test in all apps
dart run melos run format           # dart format in all apps
```

Core-only shortcuts (landing):

```sh
dart run melos run get:core
dart run melos run analyze:core
dart run melos run test:core
```

Run a single test file (from the app directory):

```sh
cd apps/landing
flutter test test/contact_validator_test.dart
```

Run the app locally on web:

```sh
dart run melos run landing:web
```

## Release + Deploy

```sh
dart run melos run release:core     # flutter build web --dart-define from deploy/.env
dart run melos run deploy:landing   # prints a reminder that hosting is manual after Firebase removal
dart run melos run ship:core        # release:core + deploy:landing notice in one step
```

Build output → `apps/<app>/build/web`; deploy that folder to your chosen host (Firebase Hosting is no longer wired here).

## Quality Checks

Before committing, run:

```sh
dart run melos run analyze
dart run melos run test
dart run melos run check:repo:strict
```

## Domain Map

| App | Domain | Notes |
|-----|--------|-------|
| landing | https://lockard.llc | live Flutter app in this repo |
| dvogpt | https://dvogpt.lockard.llc | product direction; no app root in this checkout |
| petpass | https://petpass.help | roadmap product direction |

## Architecture

### App structure

Each app follows this internal layout:

```
apps/<app>/lib/
├── main.dart
├── firebase_options.dart        # generated — do not edit
└── src/
    ├── core/                    # cross-feature shared code for this app
    │   ├── model/               # enums and data types
    │   ├── theme/               # LdColor, LdTheme, typography
    │   └── widgets/             # reusable base widgets (LdBtn, LdReveal, LdWrap)
    └── feat/                    # one subdirectory per feature
        └── <feature>/           # all widgets, logic, clients for that feature
```

There is no shared `packages/` directory — apps share patterns by convention, not by package dependency.

### State management

No global state manager. Use `StatefulWidget` + `setState` for local state. For non-trivial state, use enum-based state machines with pure transition functions:

```dart
// State and events as enums
enum VoiceUiState { idle, connecting, active, error }
enum VoiceEv { startTap, connected, stopTap, err }

// Pure transition function — unit-testable with no widget harness
VoiceUiState nextVoiceState(VoiceUiState st, VoiceEv ev) { ... }
```

### Firebase initialization

Always wrap Firebase init in a try/catch and pass a `firebaseReady` flag down to the widget tree. Components must check this flag before performing Firebase operations.

```dart
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  var firebaseReady = false;
  try {
    await Firebase.initializeApp(options: DefaultFirebaseOptions.currentPlatform);
    firebaseReady = true;
  } catch (_) {}
  runApp(MyApp(firebaseReady: firebaseReady));
}
```

### Platform-specific code

Use conditional imports (not `kIsWeb` checks) for platform-specific implementations:

```dart
// voice_perm_client.dart — selects implementation at compile time
export 'voice_perm_web.dart'   if (dart.library.io) 'voice_perm_stub.dart';
```

### Design system

- Color tokens: `LdColor` in `src/core/theme/ld_theme.dart` — use these, do not hardcode hex values
- Typography: **Manrope** (body), **Space Grotesk** (display) via `google_fonts`
- Material 3 base theme via `buildLdTheme()`
- Button kinds enum: `LdBtnKind.pri`, `.sec`, `.out`, `.outLight`, `.ghost`

## Conventions

### Naming

- File names: `snake_case.dart`
- Reusable design-system widgets use the `Ld` prefix: `LdBtn`, `LdColor`, `LdReveal`, `LdWrap`
- Extensions are suffixed with `X`: `SecIdX` is the extension on `SecId`
- App-scoped abbreviation prefixes: `Ct` = Contact, `Dv` = DvoGPT
- Private fields use short names: `_st` (state), `_ctl` / `_mailCtl` (controllers), `_tm` (timer)
- Event handlers: `_tap()`, `_send()` — short, verb-only private methods
- Validator functions return `String?` (error message or `null` on success): `validateEmail()`, `validateMsg()`

### Tests

Test files live in `apps/<app>/test/` and are named `<subject>_test.dart`. Use `group` + `test` from `flutter_test`. No external test frameworks (no Mockito, BDD, etc.). State machine logic and validators are unit-tested without widget harness.

### Constraints

- Source code lives in `apps/*` only.
- Staged build artifacts live in `deploy/*` only — never commit built web output.
- Runtime `.env` files live in `deploy/<app>/` — never commit them.
- Firebase platform config templates are in `firebase/config/apps/*`.
- AI memory banks are in `ai/codex/memory/` and `ai/gemini/memory/` — keep Codex and Gemini mirrored.
- Do not add dead code, duplicate generated artifacts, or placeholder paths.
