# Contribution & Quality Guide

This document outlines the standards and audit procedures for the Landing project to ensure production-grade quality.

## Development Workflow

1. **Feature Branch**: Create a new branch for every feature or fix.
2. **Analysis**: Run `flutter analyze` and ensure zero issues.
3. **Tests**: Ensure all existing tests pass and add new tests for your changes.
4. **Formatting**: Apply `dart format` to all files.
5. **PR Review**: All changes should be reviewed through a pull request.

## Quality Standards

### Code Style
- Follow the official [Dart Style Guide](https://dart.dev/guides/language/effective-dart/style).
- Use `flutter_lints` as the baseline.
- Avoid platform-specific code in UI widgets; use abstraction layers in `src/core`.

### Assets
- Assets should be optimized (compressed PNGs/WebP).
- Path consistency: always use `assets/img/`.
- Ensure all assets are declared in `pubspec.yaml`.

### Documentation
- All new features should be documented in the relevant guide.
- Use clear, professional language in all Markdown files.

## Pre-Release Audit Checklist

Before any major release or deployment, perform the following audit:

### 1. Build Verification
- [ ] `flutter build web --release` succeeds.
- [ ] `flutter build windows` and `flutter build linux` succeed when desktop changes are part of the release.
- [ ] `flutter analyze` and `flutter test` pass locally.

### 2. Configuration & Security
- [ ] `apps/landing/firebase.json` still publishes `build/web` to Hosting site `main-lockard`.
- [ ] `apps/landing/.firebaserc` still points at Firebase project `main-lockard`.
- [ ] No secrets or keys are committed to the repository.
- [ ] Generated Firebase config files are current after any Firebase app changes.

### 3. Assets & UI
- [ ] All images load correctly on all platforms.
- [ ] Favicon is present in `web/favicon.png`.
- [ ] Theme colors (Material 3) are consistent.

### 4. Automation
- [ ] `dart run melos run analyze:landing` passes.
- [ ] `dart run melos run test:landing` passes.
- [ ] `dart run melos run check:repo:strict` passes.
