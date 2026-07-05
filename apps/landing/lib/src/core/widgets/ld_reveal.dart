import 'package:flutter/material.dart';
import 'package:visibility_detector/visibility_detector.dart';

import '../constants.dart';

/// Fade-slide-scale reveal that fires when the widget scrolls into view.
/// The animation plays once; subsequent scroll-out/in does not repeat it.
class LdReveal extends StatefulWidget {
  /// Creates an on-scroll reveal animation wrapper.
  const LdReveal({
    required this.child,
    this.delay = Duration.zero,
    this.dur = LdDurations.reveal,
    this.dx = 0,
    this.dy = 0.06,
    this.scale = 0.98,
    this.threshold = 0.08,
    super.key,
  });

  /// Child widget to animate when it becomes visible.
  final Widget child;

  /// Delay before animation starts after visibility threshold is reached.
  final Duration delay;

  /// Duration for opacity, slide, and scale animations.
  final Duration dur;

  /// Horizontal slide offset while hidden.
  final double dx;

  /// Vertical slide offset while hidden.
  final double dy;

  /// Initial scale while hidden.
  final double scale;

  /// Fraction of the widget that must be visible before the animation fires.
  final double threshold;

  @override
  State<LdReveal> createState() => _LdRevealState();
}

class _LdRevealState extends State<LdReveal> {
  final _detectorKey = UniqueKey();
  var _triggered = false;
  var _on = false;

  void _onVisibility(VisibilityInfo info) {
    if (_triggered || info.visibleFraction < widget.threshold) return;
    _triggered = true;
    Future.delayed(widget.delay, () {
      if (mounted) setState(() => _on = true);
    });
  }

  @override
  Widget build(BuildContext context) {
    return VisibilityDetector(
      key: _detectorKey,
      onVisibilityChanged: _onVisibility,
      child: AnimatedOpacity(
        opacity: _on ? 1 : 0,
        duration: widget.dur,
        curve: Curves.easeOutQuart,
        child: AnimatedSlide(
          duration: widget.dur,
          curve: Curves.easeOutQuart,
          offset: _on ? Offset.zero : Offset(widget.dx, widget.dy),
          child: AnimatedScale(
            duration: widget.dur,
            curve: Curves.easeOutQuart,
            scale: _on ? 1 : widget.scale,
            child: widget.child,
          ),
        ),
      ),
    );
  }
}
