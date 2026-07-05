import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

abstract final class PpColor {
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
  
  // Brand Colors
  static const primary = Color(0xFF0F766E); // Mint Green
  static const secondary = Color(0xFFC97928); // Earthy Orange
  static const accent = Color(0xFF8B4A16); // Deep Brown
  
  static const ok = Color(0xFF047857);
  static const bad = Color(0xFFB91C1C);
  
  // Safety specific
  static const safetyAlert = Color(0xFFB91C1C);
  static const safetySafe = Color(0xFF047857);
}

ThemeData buildPpTheme({ColorScheme? colorScheme}) {
  final scheme = colorScheme ??
      ColorScheme.fromSeed(
        seedColor: PpColor.primary,
        brightness: Brightness.light,
        surface: PpColor.white,
      );
      
  final base = ThemeData(
    colorScheme: scheme,
    useMaterial3: true,
    scaffoldBackgroundColor: PpColor.bg,
    textTheme: GoogleFonts.plusJakartaSansTextTheme(),
  );

  final textTheme = base.textTheme.copyWith(
    displayLarge: base.textTheme.displayLarge?.copyWith(
      color: PpColor.ink,
      fontWeight: FontWeight.w800,
      letterSpacing: -1.6,
    ),
    displayMedium: base.textTheme.displayMedium?.copyWith(
      color: PpColor.ink,
      fontWeight: FontWeight.w800,
      letterSpacing: -1.2,
    ),
    displaySmall: base.textTheme.displaySmall?.copyWith(
      color: PpColor.ink,
      fontWeight: FontWeight.w800,
      letterSpacing: -0.8,
    ),
    titleLarge: base.textTheme.titleLarge?.copyWith(
      color: PpColor.ink,
      fontWeight: FontWeight.w700,
    ),
  );

  return base.copyWith(
    textTheme: textTheme,
    colorScheme: scheme.copyWith(
      primary: PpColor.primary,
      secondary: PpColor.secondary,
      surface: PpColor.surface,
      outline: PpColor.lineStrong,
    ),
    canvasColor: PpColor.surface,
    dividerColor: PpColor.lineStrong,
    appBarTheme: const AppBarTheme(
      backgroundColor: Colors.transparent,
      elevation: 0,
      surfaceTintColor: Colors.transparent,
      centerTitle: true,
      titleTextStyle: TextStyle(
        color: PpColor.ink,
        fontSize: 18,
        fontWeight: FontWeight.w700,
      ),
    ),
    cardTheme: CardThemeData(
      color: PpColor.white,
      elevation: 0,
      margin: EdgeInsets.zero,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(24),
        side: const BorderSide(color: PpColor.lineStrong, width: 1),
      ),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        backgroundColor: PpColor.primary,
        foregroundColor: Colors.white,
        padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        textStyle: const TextStyle(fontWeight: FontWeight.w700, fontSize: 16),
      ),
    ),
    textButtonTheme: TextButtonThemeData(
      style: TextButton.styleFrom(
        foregroundColor: PpColor.primary,
        textStyle: const TextStyle(fontWeight: FontWeight.w700),
      ),
    ),
  );
}
