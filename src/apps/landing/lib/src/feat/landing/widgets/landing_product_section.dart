import 'package:flutter/material.dart';

import '../../../core/constants.dart';
import '../../../core/theme/ld_theme.dart';
import '../../../core/widgets/ld_btn.dart';
import '../../../core/widgets/ld_reveal.dart';
import '../../../core/widgets/ld_wrap.dart';
import '../landing_content.dart';
import 'landing_asset.dart';

class LandingProductSection extends StatelessWidget {
  const LandingProductSection({
    required this.anchorKey,
    required this.data,
    required this.onContact,
    this.alternate = false,
    super.key,
  });

  final Key anchorKey;
  final ProdData data;
  final VoidCallback onContact;
  final bool alternate;

  @override
  Widget build(BuildContext context) {
    return KeyedSubtree(
      key: anchorKey,
      child: Container(
        color: alternate ? Colors.white : const Color(0xFFF8F5EF),
        padding: const EdgeInsets.symmetric(vertical: 88),
        child: LdWrap(
          max: 1260,
          child: LayoutBuilder(
            builder: (context, constraints) {
              final stacked = constraints.maxWidth < LdBreakpoints.mobile;
              final text = _ProductCopy(data: data, onContact: onContact);
              final visual = _ProductVisual(data: data, alternate: alternate);
              if (stacked) {
                return Column(
                  children: [
                    if (alternate) visual else text,
                    const SizedBox(height: 24),
                    if (alternate) text else visual,
                  ],
                );
              }
              return Row(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: alternate
                    ? [
                        Expanded(flex: 11, child: visual),
                        const SizedBox(width: 34),
                        Expanded(flex: 12, child: text),
                      ]
                    : [
                        Expanded(flex: 12, child: text),
                        const SizedBox(width: 34),
                        Expanded(flex: 11, child: visual),
                      ],
              );
            },
          ),
        ),
      ),
    );
  }
}

class _ProductCopy extends StatelessWidget {
  const _ProductCopy({required this.data, required this.onContact});

  final ProdData data;
  final VoidCallback onContact;

  @override
  Widget build(BuildContext context) {
    return LdReveal(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
            decoration: const BoxDecoration(
              color: Color(0xFFFFF4E3),
              borderRadius: BorderRadius.all(Radius.circular(999)),
            ),
            child: Text(
              data.eyebrow,
              style: const TextStyle(
                color: LdColor.accentDeep,
                fontSize: 12,
                fontWeight: FontWeight.w800,
              ),
            ),
          ),
          const SizedBox(height: 18),
          Text(
            data.tagline,
            style: const TextStyle(
              color: LdColor.ink,
              fontSize: 44,
              height: 1.04,
              fontWeight: FontWeight.w800,
              letterSpacing: -1.3,
            ),
          ),
          const SizedBox(height: 14),
          Text(
            data.desc,
            style: const TextStyle(
              color: LdColor.inkSoft,
              fontSize: 17,
              height: 1.7,
            ),
          ),
          const SizedBox(height: 22),
          Text(
            data.summaryTitle,
            style: const TextStyle(
              color: LdColor.ink,
              fontSize: 18,
              fontWeight: FontWeight.w800,
            ),
          ),
          const SizedBox(height: 14),
          Wrap(
            spacing: 14,
            runSpacing: 14,
            children: [
              for (final item in data.helpItems) _FeatureBullet(text: item),
            ],
          ),
          const SizedBox(height: 28),
          LayoutBuilder(
            builder: (context, constraints) {
              final narrow = constraints.maxWidth < 460;
              final primary = LdBtn(
                big: true,
                full: true,
                onTap: onContact,
                child: Text(data.ctaMain),
              );
              final alt = LdBtn(
                big: true,
                full: true,
                kind: LdBtnKind.out,
                onTap: onContact,
                child: Text(data.ctaAlt),
              );
              if (narrow) {
                return Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [primary, const SizedBox(height: 12), alt],
                );
              }
              return Row(
                children: [
                  Expanded(child: primary),
                  const SizedBox(width: 12),
                  Expanded(child: alt),
                ],
              );
            },
          ),
        ],
      ),
    );
  }
}

class _ProductVisual extends StatelessWidget {
  const _ProductVisual({required this.data, required this.alternate});

  final ProdData data;
  final bool alternate;

  @override
  Widget build(BuildContext context) {
    return LdReveal(
      delay: const Duration(milliseconds: 120),
      dx: 0.04,
      child: Column(
        children: [
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(20),
            decoration: BoxDecoration(
              color: alternate ? const Color(0xFFF7FAFA) : Colors.white,
              borderRadius: const BorderRadius.all(Radius.circular(32)),
              border: Border.all(color: LdColor.lineStrong),
              boxShadow: const [
                BoxShadow(
                  color: Color(0x120F172A),
                  blurRadius: 30,
                  offset: Offset(0, 18),
                ),
              ],
            ),
            child: Column(
              children: [
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(18),
                  decoration: BoxDecoration(
                    gradient: LinearGradient(
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                      colors: data.imageGlow,
                    ),
                    borderRadius: const BorderRadius.all(Radius.circular(28)),
                  ),
                  child: ClipRRect(
                    borderRadius: const BorderRadius.all(Radius.circular(22)),
                    child: AspectRatio(
                      aspectRatio: alternate ? 1 : 1.08,
                      child: safeAssetImage(
                        data.imgPath,
                        fit: BoxFit.cover,
                        fallbackIcon: alternate
                            ? Icons.pets_outlined
                            : Icons.shield_outlined,
                        fallbackSize: 52,
                      ),
                    ),
                  ),
                ),
                const SizedBox(height: 18),
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(18),
                  decoration: const BoxDecoration(
                    color: Color(0xFF111827),
                    borderRadius: BorderRadius.all(Radius.circular(24)),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        data.availability,
                        style: const TextStyle(
                          color: Color(0xFFF3C98B),
                          fontSize: 13,
                          fontWeight: FontWeight.w800,
                          letterSpacing: 0.4,
                        ),
                      ),
                      const SizedBox(height: 10),
                      Text(
                        data.trustLabel,
                        style: const TextStyle(
                          color: Colors.white,
                          fontSize: 17,
                          fontWeight: FontWeight.w700,
                          height: 1.5,
                        ),
                      ),
                      const SizedBox(height: 10),
                      Text(
                        data.privacy,
                        style: const TextStyle(
                          color: Color(0xFFCBD5E1),
                          fontSize: 14,
                          height: 1.6,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _FeatureBullet extends StatelessWidget {
  const _FeatureBullet({required this.text});

  final String text;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 240,
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 8,
            height: 8,
            margin: const EdgeInsets.only(top: 7),
            decoration: const BoxDecoration(
              color: LdColor.accent,
              borderRadius: BorderRadius.all(Radius.circular(999)),
            ),
          ),
          const SizedBox(width: 10),
          Expanded(
            child: Text(
              text,
              style: const TextStyle(
                color: LdColor.ink,
                fontSize: 15,
                height: 1.55,
                fontWeight: FontWeight.w700,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
