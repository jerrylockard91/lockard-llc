// Shared constants for the landing page application.
//
// Centralizes magic numbers and strings to ensure consistency across
// the codebase and make future updates easier.

/// Responsive breakpoint values for layout switching.
///
/// Use these constants instead of hardcoding pixel values to ensure
/// consistent responsive behavior throughout the app.
///
/// Example:
/// ```dart
/// final isMobile = constraints.maxWidth < LdBreakpoints.mobile;
/// ```
class LdBreakpoints {
  const LdBreakpoints._(); // Prevent instantiation

  /// Primary breakpoint between mobile and desktop layouts.
  ///
  /// Below this width: mobile layout with stacked elements, hamburger menu.
  /// Above this width: desktop layout with side-by-side content, full nav.
  static const double mobile = 980.0;

  /// Compact layout threshold for very small screens.
  ///
  /// Used for additional layout adjustments on phones and small tablets.
  static const double compact = 640.0;
}

/// Animation duration constants for consistent timing.
///
/// Provides named durations for different types of animations to maintain
/// a cohesive feel across the UI.
///
/// Example:
/// ```dart
/// Scrollable.ensureVisible(context, duration: LdDurations.scroll);
/// ```
class LdDurations {
  const LdDurations._(); // Prevent instantiation

  /// Duration for smooth scroll animations when navigating between sections.
  static const scroll = Duration(milliseconds: 520);

  /// Default duration for reveal animations (fade-in, slide-in effects).
  static const reveal = Duration(milliseconds: 580);

  /// Quick transition for hover effects and button state changes.
  static const quick = Duration(milliseconds: 220);

  /// Very fast micro-interactions (subtle feedback).
  static const fast = Duration(milliseconds: 120);

  /// Base delay for staggered reveal animations.
  static const staggerBase = Duration(milliseconds: 80);

  /// Short delay for header menu animations.
  static const headerTransition = Duration(milliseconds: 220);
}

/// External URLs used by the landing page.
///
/// Centralizes all external links for easy updates and consistency.
class LdUrls {
  const LdUrls._(); // Prevent instantiation

  /// Shared admin server API base URL.
  static const String adminBase = 'http://localhost:3001/api';

  /// Decoy redirect sites for the ESC key easter egg.
  ///
  /// After three consecutive ESC presses, the app redirects to one of these
  /// sites. This is an intentional UX feature, not a bug.
  static const List<String> decoySites = [
    'https://www.weather.com/',
    'https://www.facebook.com/',
  ];
}

/// ESC key easter egg configuration.
///
/// Controls the behavior of the triple-ESC redirect feature.
class LdEasterEgg {
  const LdEasterEgg._(); // Prevent instantiation

  /// Number of ESC key presses required to trigger the decoy redirect.
  static const int escapeThreshold = 3;

  /// Time window in which ESC presses must occur to count as consecutive.
  ///
  /// If more than this duration passes between presses, the counter resets.
  static const Duration escapeWindow = Duration(seconds: 2);
}
