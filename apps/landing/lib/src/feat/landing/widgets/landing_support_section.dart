import 'package:flutter/material.dart';

import '../../../core/widgets/ld_btn.dart';
import '../../../core/widgets/ld_reveal.dart';
import '../../../core/widgets/ld_wrap.dart';

class LandingSupportSection extends StatelessWidget {
  const LandingSupportSection({
    required this.anchorKey,
    required this.onOpen,
    super.key,
  });

  final Key anchorKey;
  final Future<void> Function(String url, {bool inSameTab}) onOpen;

  @override
  Widget build(BuildContext context) {
    const tiers = [
      (
        'Ko-fi',
        'Quick support',
        'Small contributions that help fund content, design, and product iteration.',
        'Support on Ko-fi',
        'https://ko-fi.com/lockardllc',
      ),
      (
        'GitHub Sponsors',
        'Ongoing backing',
        'Sustain the build over time as Lockard develops its safety-first product infrastructure.',
        'Sponsor the work',
        'https://github.com/sponsors/lockard-llc',
      ),
      (
        'PayPal',
        'Direct contribution',
        'A simple one-time contribution path for operational costs and launch preparation.',
        'Contribute via PayPal',
        'https://paypal.me/lockardllc',
      ),
    ];

    return KeyedSubtree(
      key: anchorKey,
      child: Container(
        color: const Color(0xFF241813),
        padding: const EdgeInsets.symmetric(vertical: 92),
        child: LdWrap(
          max: 1260,
          child: Column(
            children: [
              const LdReveal(
                child: Text(
                  'Fuel Safety-First Technology',
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 44,
                    fontWeight: FontWeight.w800,
                    letterSpacing: -1.1,
                  ),
                ),
              ),
              const SizedBox(height: 14),
              LdReveal(
                delay: const Duration(milliseconds: 80),
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 760),
                  child: Text(
                    'Support helps fund careful product design, launch-readiness work, and the trauma-informed review needed before broader public access.',
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                      color: Color(0xFFE5D7CB),
                      fontSize: 18,
                      height: 1.65,
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 30),
              LayoutBuilder(
                builder: (context, constraints) {
                  final stacked = constraints.maxWidth < 940;
                  if (stacked) {
                    return Column(
                      children: [
                        for (int i = 0; i < tiers.length; i++) ...[
                          LdReveal(
                            delay: Duration(milliseconds: 120 + (i * 60)),
                            child: _SupportTier(
                              title: tiers[i].$1,
                              badge: tiers[i].$2,
                              body: tiers[i].$3,
                              cta: tiers[i].$4,
                              url: tiers[i].$5,
                              onOpen: onOpen,
                              highlighted: i == 1,
                            ),
                          ),
                          if (i < tiers.length - 1) const SizedBox(height: 16),
                        ],
                      ],
                    );
                  }
                  return Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      for (int i = 0; i < tiers.length; i++) ...[
                        Expanded(
                          child: LdReveal(
                            delay: Duration(milliseconds: 120 + (i * 60)),
                            child: _SupportTier(
                              title: tiers[i].$1,
                              badge: tiers[i].$2,
                              body: tiers[i].$3,
                              cta: tiers[i].$4,
                              url: tiers[i].$5,
                              onOpen: onOpen,
                              highlighted: i == 1,
                            ),
                          ),
                        ),
                        if (i < tiers.length - 1) const SizedBox(width: 18),
                      ],
                    ],
                  );
                },
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _SupportTier extends StatelessWidget {
  const _SupportTier({
    required this.title,
    required this.badge,
    required this.body,
    required this.cta,
    required this.url,
    required this.onOpen,
    required this.highlighted,
  });

  final String title;
  final String badge;
  final String body;
  final String cta;
  final String url;
  final Future<void> Function(String url, {bool inSameTab}) onOpen;
  final bool highlighted;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: highlighted ? const Color(0xFF392315) : const Color(0xFF1E1410),
        borderRadius: const BorderRadius.all(Radius.circular(28)),
        border: Border.all(
          color:
              highlighted ? const Color(0xFFC97928) : const Color(0x33FFFFFF),
          width: highlighted ? 1.4 : 1,
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
            decoration: BoxDecoration(
              color: highlighted
                  ? const Color(0x33F3C98B)
                  : const Color(0x14FFFFFF),
              borderRadius: const BorderRadius.all(Radius.circular(999)),
            ),
            child: Text(
              badge,
              style: TextStyle(
                color: highlighted
                    ? const Color(0xFFF3C98B)
                    : const Color(0xFFE5D7CB),
                fontSize: 12,
                fontWeight: FontWeight.w800,
              ),
            ),
          ),
          const SizedBox(height: 18),
          Text(
            title,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 24,
              fontWeight: FontWeight.w800,
            ),
          ),
          const SizedBox(height: 12),
          Text(
            body,
            style: const TextStyle(
              color: Color(0xFFE5D7CB),
              fontSize: 15,
              height: 1.65,
            ),
          ),
          const SizedBox(height: 22),
          LdBtn(
            full: true,
            big: true,
            kind: highlighted ? LdBtnKind.pri : LdBtnKind.outLight,
            onTap: () => onOpen(url),
            child: Text(cta),
          ),
        ],
      ),
    );
  }
}
