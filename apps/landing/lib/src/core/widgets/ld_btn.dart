import 'package:flutter/material.dart';

import '../theme/ld_theme.dart';

/// Visual variants for [LdBtn].
enum LdBtnKind { pri, sec, out, outLight, ghost }

/// Design-system button with Lockard styling and interaction behavior.
///
/// Use [kind] to choose a visual variant and [big]/[full] for sizing.
class LdBtn extends StatelessWidget {
  /// Creates a styled button for calls to action and utility actions.
  const LdBtn({
    required this.child,
    this.onTap,
    this.kind = LdBtnKind.pri,
    this.big = false,
    this.full = false,
    super.key,
  });

  /// Child widget displayed inside the button.
  final Widget child;

  /// Callback fired when the button is pressed.
  final VoidCallback? onTap;

  /// Visual style variant.
  final LdBtnKind kind;

  /// Increases height and horizontal padding for primary CTAs.
  final bool big;

  /// Expands the button to the available width.
  final bool full;

  @override
  Widget build(BuildContext context) {
    final h = big ? 54.0 : 42.0;
    final px = big ? 24.0 : 18.0;
    final radius = big ? 18.0 : 15.0;

    Color bg;
    Color fg;
    Color bd;
    List<BoxShadow>? shadow;
    switch (kind) {
      case LdBtnKind.pri:
        bg = LdColor.accent;
        fg = Colors.white;
        bd = LdColor.accent;
        shadow = const [
          BoxShadow(
            color: Color(0x2AC97928),
            blurRadius: 20,
            offset: Offset(0, 10),
          ),
        ];
      case LdBtnKind.sec:
        bg = LdColor.surface;
        fg = LdColor.ink;
        bd = LdColor.lineStrong;
      case LdBtnKind.out:
        bg = Colors.transparent;
        fg = LdColor.ink;
        bd = LdColor.inkMute;
      case LdBtnKind.outLight:
        bg = Colors.transparent;
        fg = Colors.white;
        bd = Colors.white.withValues(alpha: 0.72);
      case LdBtnKind.ghost:
        bg = Colors.transparent;
        fg = LdColor.ink;
        bd = Colors.transparent;
    }

    final style = ButtonStyle(
      minimumSize: WidgetStatePropertyAll(Size(full ? double.infinity : 0, h)),
      padding: WidgetStatePropertyAll(EdgeInsets.symmetric(horizontal: px)),
      shape: WidgetStatePropertyAll(
        RoundedRectangleBorder(
          borderRadius: BorderRadius.all(Radius.circular(radius)),
        ),
      ),
      side: WidgetStatePropertyAll(
        BorderSide(color: bd, width: kind == LdBtnKind.pri ? 0 : 1.1),
      ),
      elevation: const WidgetStatePropertyAll(0),
      shadowColor: const WidgetStatePropertyAll(Colors.transparent),
      backgroundColor: WidgetStateProperty.resolveWith((states) {
        if (states.contains(WidgetState.hovered) && kind == LdBtnKind.pri) {
          return LdColor.accentDeep;
        }
        if (states.contains(WidgetState.hovered) && kind == LdBtnKind.sec) {
          return LdColor.white;
        }
        if (states.contains(WidgetState.hovered) &&
            kind == LdBtnKind.outLight) {
          return Colors.white.withValues(alpha: 0.12);
        }
        return bg;
      }),
      foregroundColor: WidgetStatePropertyAll(fg),
      textStyle: const WidgetStatePropertyAll(
        TextStyle(
          fontSize: 15,
          fontWeight: FontWeight.w700,
          letterSpacing: 0.2,
        ),
      ),
    );

    return DecoratedBox(
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(radius),
        boxShadow: shadow,
      ),
      child: FilledButton(onPressed: onTap, style: style, child: child),
    );
  }
}
