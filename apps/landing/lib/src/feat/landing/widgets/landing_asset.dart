import 'package:flutter/material.dart';

import '../../../core/theme/ld_theme.dart';

Widget safeAssetImage(
  String path, {
  BoxFit fit = BoxFit.contain,
  IconData fallbackIcon = Icons.image_outlined,
  double fallbackSize = 36,
}) {
  return Image.asset(
    path,
    fit: fit,
    errorBuilder: (context, error, stackTrace) {
      return DecoratedBox(
        decoration: const BoxDecoration(color: Color(0x14FFFFFF)),
        child: Center(
          child: Icon(
            fallbackIcon,
            color: LdColor.inkMute,
            size: fallbackSize,
          ),
        ),
      );
    },
  );
}
