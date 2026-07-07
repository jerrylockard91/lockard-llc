import 'package:flutter/material.dart';

import '../../../core/widgets/ld_reveal.dart';
import '../../../core/widgets/ld_wrap.dart';
import '../landing_content.dart';

class LandingValuesSection extends StatelessWidget {
  const LandingValuesSection({required this.anchorKey, super.key});

  final Key anchorKey;

  @override
  Widget build(BuildContext context) {
    final cards = landingValues;
    return KeyedSubtree(
      key: anchorKey,
      child: Container(
        color: const Color(0xFF121826),
        padding: const EdgeInsets.symmetric(vertical: 92),
        child: LdWrap(
          max: 1260,
          child: Column(
            children: [
              const LdReveal(
                child: Text(
                  'Core Values',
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
                    'The products are being shaped around privacy, calm decision support, pet-inclusive care, and production-grade reliability.',
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                      color: Color(0xFFCBD5E1),
                      fontSize: 18,
                      height: 1.65,
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 30),
              LayoutBuilder(
                builder: (context, constraints) {
                  final columns = constraints.maxWidth > 1100
                      ? 3
                      : constraints.maxWidth > 740
                          ? 2
                          : 1;
                  return Wrap(
                    spacing: 18,
                    runSpacing: 18,
                    children: [
                      for (int i = 0; i < cards.length; i++)
                        SizedBox(
                          width: (constraints.maxWidth - (18 * (columns - 1))) /
                              columns,
                          child: LdReveal(
                            delay: Duration(milliseconds: 100 + (i * 40)),
                            child: _ValueCard(data: cards[i]),
                          ),
                        ),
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

class _ValueCard extends StatelessWidget {
  const _ValueCard({required this.data});

  final ValueData data;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(22),
      decoration: BoxDecoration(
        color: const Color(0xFF1A2332),
        borderRadius: const BorderRadius.all(Radius.circular(26)),
        border: Border.all(color: const Color(0x253C4962)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 52,
            height: 52,
            decoration: const BoxDecoration(
              color: Color(0xFF253246),
              borderRadius: BorderRadius.all(Radius.circular(16)),
            ),
            child: Icon(data.icon, color: const Color(0xFFF3C98B)),
          ),
          const SizedBox(height: 18),
          Text(
            data.title,
            style: const TextStyle(
              color: Colors.white,
              fontSize: 20,
              fontWeight: FontWeight.w700,
              letterSpacing: -0.4,
            ),
          ),
          const SizedBox(height: 10),
          Text(
            data.desc,
            style: const TextStyle(
              color: Color(0xFFCBD5E1),
              fontSize: 15,
              height: 1.65,
            ),
          ),
        ],
      ),
    );
  }
}
