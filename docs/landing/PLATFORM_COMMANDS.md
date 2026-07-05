# Landing Platform Commands

This file is a quick reference for building and running the `landing` app on Linux, Web, Windows, Android, and iOS.

## Paths And Assumptions

- Repo root (Windows): `C:\lockard-llc`
- App directory: `C:\lockard-llc\apps\landing`
- Flutter SDK is installed and on PATH.

## Common Setup

From repo root:

```bash
dart pub get
dart run melos run get:core
```

Or directly from the app directory:

```bash
cd apps/landing
flutter pub get
```

List available targets before running:

```bash
flutter devices
```

## Firebase Setup (Recommended)

Use FlutterFire-generated config files instead of runtime backend dart-defines.

From app directory:

```bash
cd apps/landing
flutterfire configure --project=<your-firebase-project-id>
flutter pub get
```

Generated/required files to verify:

- `apps/landing/lib/firebase_options.dart`
- `apps/landing/android/app/google-services.json`
- `apps/landing/ios/Runner/GoogleService-Info.plist`

## Web

Run for local development:

```bash
cd apps/landing
flutter run -d chrome
```

Or from repo root with Melos:

```bash
dart run melos run landing:web
```

Build release web:

```bash
cd apps/landing
flutter build web --release
```

Or from repo root with Melos:

```bash
dart run melos run build:landing:web
```

View the built output locally:

```bash
cd apps/landing/build/web
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Linux Desktop

Note: run these in Linux or WSL shell.

```bash
cd /mnt/c/lockard-llc/apps/landing
flutter config --enable-linux-desktop
flutter pub get
flutter run -d linux
```

Build release Linux binary:

```bash
cd /mnt/c/lockard-llc/apps/landing
flutter build linux --release
```

Run built Linux binary:

```bash
./build/linux/x64/release/bundle/landing
```

## Windows Desktop

Run for local development (PowerShell or CMD):

```bash
cd C:\lockard-llc\apps\landing
flutter config --enable-windows-desktop
flutter pub get
flutter run -d windows
```

Build release Windows executable:

```bash
cd C:\lockard-llc\apps\landing
flutter build windows --release
```

Run built Windows executable:

```bash
C:\lockard-llc\apps\landing\build\windows\x64\runner\Release\landing.exe
```

## Android

Run on connected device or emulator:

```bash
cd C:\lockard-llc\apps\landing
flutter pub get
flutter run -d android
```

Build release APK:

```bash
cd C:\lockard-llc\apps\landing
flutter build apk --release
```

Install APK to device:

```bash
adb install -r build/app/outputs/flutter-apk/app-release.apk
```

Optional Play Store bundle:

```bash
flutter build appbundle --release
```

## iOS

Important: iOS build and run require macOS with Xcode. You cannot build iOS on Windows or Linux.

On macOS:

```bash
cd /path/to/lockard-llc/apps/landing
flutter config --enable-ios
flutter pub get
flutter run -d ios
```

Build iOS release without signing:

```bash
flutter build ios --release --no-codesign
```

If you need an archive for App Store/TestFlight, open `ios/Runner.xcworkspace` in Xcode and archive from there.

## Firebase: What Else To Connect Next

Current integration already in app:

- `Firebase.initializeApp(...)` in app startup.
- Generated platform config for Android/iOS/Web.

Good next integrations (recommended order):

1. Contact pipeline hardening
   - Add/normalize fields: `name`, `subject`, `phone`, `utmSource`, `utmMedium`, `utmCampaign`, `referrer`, `userAgent`, `submittedAt`.
   - Use Firebase rules to enforce create-only behavior for anonymous submissions where needed.
2. Abuse controls
   - Add rate-limit and spam checks through server-side verification before writes.
3. Notification workflow
   - Trigger email/Slack/Teams notification on new contact writes.
4. Content operations
   - Move dynamic copy to structured Firebase paths for hero text, CTA variants, banners, and feature flags.
5. Lightweight analytics
   - Add non-PII event tracking for CTA clicks and section engagement.
6. Admin access later (if needed)
   - Add Firebase Auth + role-based access for internal admin screens.

Security defaults to keep:

- Keep privileged database/auth tokens server-side only.
- Restrict write access through Firebase rules and server-side checks.
- Keep public config/data paths free of sensitive values.

## Useful Firebase Repo Commands

From app directory:

```bash
cd apps/landing
flutterfire configure --project=<your-firebase-project-id>
flutter pub get
flutter run -d chrome
```