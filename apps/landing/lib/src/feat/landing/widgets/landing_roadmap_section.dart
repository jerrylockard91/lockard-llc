import 'package:flutter/material.dart';

import '../../../core/theme/ld_theme.dart';
import '../../../core/widgets/ld_reveal.dart';
import '../../../core/widgets/ld_wrap.dart';
import '../landing_content.dart';

class LandingRoadmapSection extends StatelessWidget {
  const LandingRoadmapSection({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFFF0ECE5),
      padding: const EdgeInsets.symmetric(vertical: 76),
      child: LdWrap(
        max: 1260,
        child: Column(
          children: [
            const LdReveal(
              child: Text(
                'Where We Are',
                textAlign: TextAlign.center,
                style: TextStyle(
                  color: LdColor.ink,
                  fontSize: 42,
                  fontWeight: FontWeight.w800,
                  letterSpacing: -1.1,
                ),
              ),
            ),
            const SizedBox(height: 12),
            LdReveal(
              delay: const Duration(milliseconds: 90),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 760),
                child: const Text(
                  'Lockard LLC is live. dvoGPT is in active development and is the near-term product focus. PetPass follows once the core survivor workflows are proven.',
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    color: LdColor.inkSoft,
                    fontSize: 18,
                    height: 1.65,
                  ),
                ),
              ),
            ),
            const SizedBox(height: 30),
            const LdReveal(
              delay: Duration(milliseconds: 140),
              child: _RoadmapBoard(),
            ),
          ],
        ),
      ),
    );
  }
}

class _RoadmapBoard extends StatelessWidget {
  const _RoadmapBoard();

  @override
  Widget build(BuildContext context) {
    final cols = [
      (
        landingLivePhase.title,
        landingLivePhase.status,
        landingLivePhase.statusColor,
        landingLivePhase.detail,
        landingLivePhase.items,
      ),
      (
        landingBuildPhase.title,
        landingBuildPhase.status,
        landingBuildPhase.statusColor,
        landingBuildPhase.detail,
        landingBuildPhase.items,
      ),
      (
        'Phase 3 — PetPass',
        'Planned',
        const Color(0xFFC97928),
        'PetPass follows dvoGPT once the core survivor workflow foundation is in place. Secure pet records, foster coordination, and transport planning for families forced to move fast.',
        const <PhaseItemData>[
          PhaseItemData(
              label: 'Emergency-ready pet records', status: 'Planned'),
          PhaseItemData(
              label: 'Foster and temporary care coordination',
              status: 'Planned'),
        ],
      ),
    ];

    return LayoutBuilder(
      builder: (context, constraints) {
        final stacked = constraints.maxWidth < 920;
        if (stacked) {
          return Column(
            children: [
              for (int i = 0; i < cols.length; i++) ...[
                _RoadmapColumn(
                  title: cols[i].$1,
                  status: cols[i].$2,
                  statusColor: cols[i].$3,
                  detail: cols[i].$4,
                  items: cols[i].$5,
                ),
                if (i < cols.length - 1) const SizedBox(height: 16),
              ],
            ],
          );
        }
        // Desktop: equal-height separate cards
        return IntrinsicHeight(
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              for (int i = 0; i < cols.length; i++) ...[
                Expanded(
                  child: _RoadmapColumn(
                    title: cols[i].$1,
                    status: cols[i].$2,
                    statusColor: cols[i].$3,
                    detail: cols[i].$4,
                    items: cols[i].$5,
                  ),
                ),
                if (i < cols.length - 1) const SizedBox(width: 20),
              ],
            ],
          ),
        );
      },
    );
  }
}

class _RoadmapColumn extends StatelessWidget {
  const _RoadmapColumn({
    required this.title,
    required this.status,
    required this.statusColor,
    required this.detail,
    required this.items,
  });

  final String title;
  final String status;
  final Color statusColor;
  final String detail;
  final List<PhaseItemData> items;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: const BorderRadius.all(Radius.circular(28)),
        border: Border.all(color: LdColor.lineStrong.withValues(alpha: 0.6)),
        boxShadow: const [
          BoxShadow(
            color: Color(0x0A0F172A),
            blurRadius: 20,
            offset: Offset(0, 8),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: const TextStyle(
              color: LdColor.ink,
              fontSize: 20,
              fontWeight: FontWeight.w800,
              letterSpacing: -0.5,
            ),
          ),
          const SizedBox(height: 12),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
            decoration: BoxDecoration(
              color: statusColor.withValues(alpha: 0.14),
              borderRadius: const BorderRadius.all(Radius.circular(999)),
            ),
            child: Text(
              status,
              style: TextStyle(
                color: statusColor,
                fontSize: 12,
                fontWeight: FontWeight.w800,
              ),
            ),
          ),
          const SizedBox(height: 14),
          Text(
            detail,
            style: const TextStyle(
              color: LdColor.inkSoft,
              fontSize: 15,
              height: 1.6,
            ),
          ),
          const SizedBox(height: 16),
          for (final item in items) ...[
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  width: 8,
                  height: 8,
                  margin: const EdgeInsets.only(top: 7),
                  decoration: BoxDecoration(
                    color: statusColor,
                    borderRadius: const BorderRadius.all(Radius.circular(999)),
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    '${item.label} • ${item.status}',
                    style: const TextStyle(
                      color: LdColor.ink,
                      fontSize: 14,
                      height: 1.5,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 10),
          ],
        ],
      ),
    );
  }
}
