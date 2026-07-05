# Project Architecture

This document provides a high-level overview of the Landing project's architecture, technologies, and structural design.

## Technology Stack

- **Flutter**: Cross-platform framework for building the UI and application logic.
- **Dart**: Programming language for Flutter development.
- **Docker**: Containerization for consistent build and runtime environments.
- **Nginx**: High-performance web server for serving the web release.
- **Firebase**: Used for app initialization and backend-connected services.

## Application Structure

```
lib/src/
├── core/               # Shared infrastructure and utilities
│   ├── firebase/       # Backend configuration and API clients
│   ├── model/          # Shared data models
│   ├── theme/          # Theme and styling configuration (Material 3)
│   └── widgets/        # Common, reusable UI components
└── feat/               # Feature-based organization
    ├── contact/        # Contact form functionality
    ├── landing/        # Landing page sections and UI
    └── voice/          # Voice-related feature logic
```

### Core Concepts

#### 0. Global Structure
The project maintains a clean separation between the application code (`/lib`), shared validation suites (`/tests`), automation entrypoints (`/bin` and `firebase/config/apps`), and workspace documentation (`/docs`). For a detailed breakdown of how these interact, see the [Workspace Overview](../WORKSPACE.md).

#### 1. Theme and Styling
The project uses `ld_theme.dart` as a centralized theme configuration, leveraging `DynamicColorBuilder` for Material 3 dynamic color support across platforms.

#### 2. Backend Integration
Firebase is the primary backend integration point. Configuration values are managed via generated FlutterFire options and environment-based deployment settings.

- `contactMessages` table: contact form submissions
- `appConfig` table: non-sensitive copy overrides (public read)

Remote config fetches use public table access only and must never rely on secret keys in client code.

#### 3. Platform Independence
The UI is designed to be fully responsive and platform-independent, supporting Web, Windows, and Linux. Platform-specific logic is abstracted away in `core` modules.

#### 4. State Management
`LandingViewModel` is the central state coordinator for:

- header scroll state
- mobile menu state
- ESC easter-egg key sequence
- remote config load lifecycle

Section-level responsive behavior relies on shared breakpoints from `lib/src/core/constants.dart`.

## Multi-Platform Support

### Web
- Served via Nginx with SPA-friendly routing (`try_files $uri $uri/ /index.html`).
- Optimized for quick loading and caching.

### Desktop (Windows & Linux)
- Standard Flutter runner configuration.
- Native builds use C++17 for improved reliability and features.
- Asset handling is unified across all platforms.

## Build Process

Our build process is designed for reliability and speed:
1. **Source Code Check**: Formatting and analysis are enforced.
2. **Platform Builds**: Native builds or web static file generation.
3. **Containerization**: Packaging the application for production.
