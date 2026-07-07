import 'package:flutter/material.dart';

import '../../../core/theme/ld_theme.dart';
import '../../../core/widgets/ld_reveal.dart';
import '../../../core/widgets/ld_wrap.dart';

class LandingStorySection extends StatelessWidget {
  const LandingStorySection({super.key});

  @override
  Widget build(BuildContext context) {
    const cards = [
      (
        Icons.health_and_safety_outlined,
        'Safety First',
        'Every decision starts with the same question: does this reduce harm? If an interaction is stressful, confusing, or leaves someone more exposed — we rebuild it.',
      ),
      (
        Icons.privacy_tip_outlined,
        'User Privacy',
        "Privacy isn't a feature we add at the end. We design for discretion from the start — no dark patterns, no silent data inference, and no selling what people share with us in hard moments.",
      ),
      (
        Icons.verified_outlined,
        'Reliability',
        "People using our tools can't afford to hit a bug at the wrong moment. We move deliberately, test carefully, and communicate honestly about what we are and aren't yet.",
      ),
    ];

    const missionBody =
        "Lockard started with a simple belief: the tools people need most in their hardest moments are often the least cared-for. We're building the infrastructure that safety should have always had — private, calm, and honest about what it can and can't do.";

    return Container(
      color: Colors.white,
      padding: const EdgeInsets.symmetric(vertical: 84),
      child: LdWrap(
        max: 1260,
        child: Column(
          children: [
            const LdReveal(
              child: Text(
                'Mission & Vision',
                textAlign: TextAlign.center,
                style: TextStyle(
                  color: LdColor.ink,
                  fontSize: 44,
                  fontWeight: FontWeight.w800,
                  letterSpacing: -1.2,
                ),
              ),
            ),
            const SizedBox(height: 14),
            LdReveal(
              delay: const Duration(milliseconds: 90),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 760),
                child: Text(
                  missionBody,
                  textAlign: TextAlign.center,
                  style: const TextStyle(
                    color: LdColor.inkSoft,
                    fontSize: 18,
                    height: 1.7,
                  ),
                ),
              ),
            ),
            const SizedBox(height: 36),
            LayoutBuilder(
              builder: (context, constraints) {
                final stacked = constraints.maxWidth < 920;
                if (stacked) {
                  return Column(
                    children: [
                      for (int i = 0; i < cards.length; i++) ...[
                        LdReveal(
                          delay: Duration(milliseconds: 120 + (i * 60)),
                          child: _MissionCard(
                            icon: cards[i].$1,
                            title: cards[i].$2,
                            body: cards[i].$3,
                          ),
                        ),
                        if (i < cards.length - 1) const SizedBox(height: 16),
                      ],
                    ],
                  );
                }
                return IntrinsicHeight(
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      for (int i = 0; i < cards.length; i++) ...[
                        Expanded(
                          child: LdReveal(
                            delay: Duration(milliseconds: 120 + (i * 60)),
                            child: _MissionCard(
                              icon: cards[i].$1,
                              title: cards[i].$2,
                              body: cards[i].$3,
                            ),
                          ),
                        ),
                        if (i < cards.length - 1) const SizedBox(width: 18),
                      ],
                    ],
                  ),
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}

class _MissionCard extends StatelessWidget {
  const _MissionCard({
    required this.icon,
    required this.title,
    required this.body,
  });

  final IconData icon;
  final String title;
  final String body;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(26),
      decoration: const BoxDecoration(
        color: Color(0xFFFCFAF6),
        borderRadius: BorderRadius.all(Radius.circular(28)),
        border: Border.fromBorderSide(BorderSide(color: LdColor.lineStrong)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 48,
            height: 48,
            decoration: const BoxDecoration(
              color: Color(0xFFFFF4E3),
              borderRadius: BorderRadius.all(Radius.circular(16)),
            ),
            child: Icon(icon, color: LdColor.accentDeep),
          ),
          const SizedBox(height: 20),
          Text(
            title,
            style: const TextStyle(
              color: LdColor.ink,
              fontSize: 22,
              fontWeight: FontWeight.w800,
              letterSpacing: -0.3,
            ),
          ),
          const SizedBox(height: 10),
          Text(
            body,
            style: const TextStyle(
              color: LdColor.inkSoft,
              fontSize: 15,
              height: 1.68,
            ),
          ),
        ],
      ),
    );
  }
}
