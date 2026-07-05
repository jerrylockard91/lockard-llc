import 'package:flutter/material.dart';

/// Centers content and constrains it to a consistent max width.
///
/// Used by top-level sections to keep horizontal rhythm consistent across
/// responsive breakpoints.
class LdWrap extends StatelessWidget {
  /// Creates a centered content wrapper.
  const LdWrap({
    required this.child,
    this.max = 1180,
    this.pad = const EdgeInsets.symmetric(horizontal: 20),
    super.key,
  });

  /// Wrapped child content.
  final Widget child;

  /// Maximum content width.
  final double max;

  /// Outer padding applied around [child].
  final EdgeInsets pad;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: ConstrainedBox(
        constraints: BoxConstraints(maxWidth: max),
        child: Padding(padding: pad, child: child),
      ),
    );
  }
}
