# Development Guide

This guide covers the local development environment setup and common workflows for the Landing project.

## Prerequisites

- **Flutter SDK**: ^3.5.0
- **Dart SDK**: Corresponding to Flutter version
- **Firebase CLI**: For Hosting deploys and Firebase project checks

## Local Setup

1. **Install Dependencies**:
   ```bash
   flutter pub get
   ```

2. **Firebase Configuration**:
    The checked-in `lib/firebase_options.dart` is the primary runtime config for the app.
    If you need to regenerate Firebase bindings for this project, run:
    ```bash
    flutterfire configure --project=main-lockard
    ```
    The repo-level template at `firebase/config/apps/landing/.env.example` is optional reference material and is not required to run the Flutter app locally.

3. **Running the App**:
   - **Web**:
     ```bash
     flutter run -d chrome
     ```
   - **Windows**:
     ```bash
     flutter run -d windows
     ```
   - **Linux**:
     ```bash
     flutter run -d linux
     ```

## Code Quality

Maintain high standards by running analysis and tests frequently:

- **Static Analysis**:
  ```bash
  flutter analyze
  ```
- **Unit & Widget Tests**:
  ```bash
  flutter test
  ```
- **Formatting**:
  ```bash
  dart format lib test
  ```

## Project Structure

- `lib/src/core`: Core utilities, themes, and service configuration.
- `lib/src/feat`: Feature-based organization (landing, contact, voice).
- `assets/img`: Static image assets.
- `test`: Comprehensive test suite.

## Common Workflows

### Adding New Assets
1. Place the asset in `assets/img/`.
2. Ensure it's declared in `pubspec.yaml`.
3. Use the relative path `assets/img/your-asset.png` in the code.

### Updating Themes
Theme configuration is located in `lib/src/core/theme/ld_theme.dart`. We use `dynamic_color` for Material 3 support.

### Updating Breakpoints and Shared Timing
Shared responsive breakpoints, durations, and URL constants are defined in:

- `lib/src/core/constants.dart`

## Troubleshooting

- **Build Errors (Linux)**: Ensure `libgtk-3-dev`, `libssl-dev`, and `pkg-config` are installed.
- **Build Errors (Windows)**: Ensure Visual Studio with "Desktop development with C++" is installed.
- **Missing Assets**: Run `flutter clean` and `flutter pub get` if assets are not showing up.
- **Windows File Locks During `flutter clean`**: Close running Flutter, browser, and debugger processes, then rerun `flutter clean` and `flutter pub get`.
