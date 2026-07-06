import 'package:flutter/material.dart';

/// Pill-style badge used for status labels and compact metadata.
///
/// Supports optional leading icon and optional border styling.
class LdBadge extends StatelessWidget {
  /// Creates a lightweight badge with configurable colors and spacing.
  const LdBadge({
    required this.label,
    required this.foregroundColor,
    required this.backgroundColor,
    this.borderColor,
    this.icon,
    this.padding = const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
    super.key,
  });

  /// The badge text label.
  final String label;

  /// Text and icon color.
  final Color foregroundColor;

  /// Badge fill color.
  final Color backgroundColor;

  /// Optional border color. If omitted, no border is rendered.
  final Color? borderColor;

  /// Optional leading icon shown before [label].
  final IconData? icon;

  /// Internal content padding for the badge.
  final EdgeInsets padding;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: padding,
      decoration: BoxDecoration(
        color: backgroundColor,
        borderRadius: const BorderRadius.all(Radius.circular(999)),
        border: borderColor == null
            ? null
            : Border.fromBorderSide(BorderSide(color: borderColor!)),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (icon != null) ...[
            Icon(icon, size: 16, color: foregroundColor),
            const SizedBox(width: 8),
          ],
          Text(
            label,
            style: TextStyle(
              color: foregroundColor,
              fontSize: 12,
              fontWeight: FontWeight.w800,
              letterSpacing: 0.4,
            ),
          ),
        ],
      ),
    );
  }
}
