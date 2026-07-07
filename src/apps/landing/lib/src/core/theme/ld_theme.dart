import 'package:flutter/material.dart';

abstract final class LdColor {
  static const bg = Color(0xFFF7F2EA);
  static const bgAlt = Color(0xFFF2ECE3);
  static const surface = Color(0xFFFCFAF6);
  static const surfaceSoft = Color(0xFFF2ECE3);
  static const surfaceWarm = Color(0xFFFFF3DE);
  static const white = Color(0xFFFFFFFF);
  static const ink = Color(0xFF0F172A);
  static const inkSoft = Color(0xFF334155);
  static const inkMute = Color(0xFF5B6475);
  static const deep = Color(0xFF111827);
  static const deepSoft = Color(0xFF1C2434);
  static const line = Color(0xFFE2E8F0);
  static const lineStrong = Color(0xFFD8D0C3);
  static const accent = Color(0xFFC97928);
  static const accentSoft = Color(0xFFEAA14F);
  static const accentDeep = Color(0xFF8B4A16);
  static const mint = Color(0xFF0F766E);
  static const mintSoft = Color(0xFFCCFBF1);
  static const nav = Color(0xFF151A24);
  static const ok = Color(0xFF047857);
  static const bad = Color(0xFFB91C1C);
}

ThemeData buildLdTheme({ColorScheme? colorScheme}) {
  final scheme = colorScheme ??
      ColorScheme.fromSeed(
        seedColor: LdColor.accent,
        brightness: Brightness.light,
        surface: LdColor.white,
      );
  final base = ThemeData(
    colorScheme: scheme,
    useMaterial3: true,
    scaffoldBackgroundColor: LdColor.bg,
  );

  final textTheme = base.textTheme.copyWith(
    displayLarge: base.textTheme.displayLarge?.copyWith(
      color: LdColor.ink,
      fontWeight: FontWeight.w700,
      letterSpacing: -1.6,
    ),
    displayMedium: base.textTheme.displayMedium?.copyWith(
      color: LdColor.ink,
      fontWeight: FontWeight.w700,
      letterSpacing: -1.2,
    ),
    displaySmall: base.textTheme.displaySmall?.copyWith(
      color: LdColor.ink,
      fontWeight: FontWeight.w700,
      letterSpacing: -0.8,
    ),
  );

  return base.copyWith(
    textTheme: textTheme,
    colorScheme: scheme.copyWith(
      primary: scheme.primary,
      secondary: scheme.secondary,
      tertiary: scheme.tertiary,
      surface: LdColor.surface,
      outline: LdColor.lineStrong,
    ),
    canvasColor: LdColor.surface,
    dividerColor: LdColor.lineStrong,
    appBarTheme: const AppBarTheme(
      backgroundColor: Colors.transparent,
      elevation: 0,
      surfaceTintColor: Colors.transparent,
    ),
    chipTheme: base.chipTheme.copyWith(
      backgroundColor: LdColor.surface,
      side: const BorderSide(color: LdColor.lineStrong),
      labelStyle: const TextStyle(
        color: LdColor.ink,
        fontWeight: FontWeight.w700,
      ),
      shape: const StadiumBorder(),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        backgroundColor: scheme.primary,
        foregroundColor: Colors.white,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
      ),
    ),
    textButtonTheme: TextButtonThemeData(
      style: TextButton.styleFrom(
        foregroundColor: scheme.primary,
        textStyle: const TextStyle(fontWeight: FontWeight.w700),
      ),
    ),
    cardTheme: CardThemeData(
      color: LdColor.white,
      elevation: 0,
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(28)),
    ),
    cardColor: LdColor.white,
  );
}
