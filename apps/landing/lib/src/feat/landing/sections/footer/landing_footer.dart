import 'package:flutter/material.dart';

import '../../../../core/model/sec_id.dart';
import '../../../../core/theme/ld_theme.dart';
import '../../../../core/widgets/ld_wrap.dart';

class LandingFooter extends StatelessWidget {
  const LandingFooter({
    required this.onGo,
    required this.onOpen,
    super.key,
  });

  final void Function(SecId id) onGo;
  final Future<void> Function(String url, {bool inSameTab}) onOpen;

  @override
  Widget build(BuildContext context) {
    return Container(
      color: const Color(0xFF0E1624),
      padding: const EdgeInsets.only(top: 44, bottom: 24),
      child: LdWrap(
        max: 1260,
        child: Column(
          children: [
            LayoutBuilder(
              builder: (context, constraints) {
                final stacked = constraints.maxWidth < 920;
                final brand = const _FooterBrand();
                final cols = [
                  _FooterList(
                    title: 'Products',
                    items: [
                      (SecId.dvogpt.navLabel, () => onGo(SecId.dvogpt)),
                      (SecId.petpass.navLabel, () => onGo(SecId.petpass)),
                    ],
                  ),
                  _FooterList(
                    title: 'Company',
                    items: [
                      (SecId.about.navLabel, () => onGo(SecId.about)),
                      (SecId.features.navLabel, () => onGo(SecId.features)),
                      (SecId.contact.navLabel, () => onGo(SecId.contact)),
                    ],
                  ),
                  _FooterList(
                    title: 'Support',
                    items: [
                      (SecId.donate.navLabel, () => onGo(SecId.donate)),
                      (
                        'hello@lockard.llc',
                        () => onOpen('mailto:hello@lockard.llc')
                      ),
                      (
                        'Immediate help resources',
                        () => onOpen('https://www.thehotline.org/')
                      ),
                    ],
                  ),
                ];
                if (stacked) {
                  return Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      brand,
                      const SizedBox(height: 24),
                      for (int i = 0; i < cols.length; i++) ...[
                        cols[i],
                        if (i < cols.length - 1) const SizedBox(height: 20),
                      ],
                    ],
                  );
                }
                return Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Expanded(flex: 4, child: _FooterBrand()),
                    const SizedBox(width: 28),
                    for (int i = 0; i < cols.length; i++) ...[
                      Expanded(child: cols[i]),
                      if (i < cols.length - 1) const SizedBox(width: 20),
                    ],
                  ],
                );
              },
            ),
            const SizedBox(height: 26),
            const Divider(color: Color(0x223C4962), height: 1),
            const SizedBox(height: 18),
            LayoutBuilder(
              builder: (context, constraints) {
                final stacked = constraints.maxWidth < 760;
                final supportLine = _FooterBottomLink(
                  label: 'Urgent domestic violence support: thehotline.org',
                  onTap: () => onOpen('https://www.thehotline.org/'),
                );
                if (stacked) {
                  return Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        '© 2026 Lockard LLC. All rights reserved.',
                        style:
                            TextStyle(color: Color(0xFFB8C0CF), fontSize: 13),
                      ),
                      const SizedBox(height: 12),
                      supportLine,
                    ],
                  );
                }
                return Row(
                  children: [
                    const Expanded(
                      child: Text(
                        '© 2026 Lockard LLC. All rights reserved.',
                        style:
                            TextStyle(color: Color(0xFFB8C0CF), fontSize: 13),
                      ),
                    ),
                    supportLine,
                  ],
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}

class _FooterBrand extends StatelessWidget {
  const _FooterBrand();

  @override
  Widget build(BuildContext context) {
    return const Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Lockard LLC',
          style: TextStyle(
            color: Colors.white,
            fontSize: 28,
            fontWeight: FontWeight.w800,
            letterSpacing: -0.8,
          ),
        ),
        SizedBox(height: 12),
        Text(
          'Safety-first technology for survivors, families, and the pets who rely on them.',
          style: TextStyle(
            color: Color(0xFFB8C0CF),
            fontSize: 15,
            height: 1.65,
          ),
        ),
        SizedBox(height: 12),
        Text(
          'Trust-first design. Calm UX. Deliberate launches.',
          style: TextStyle(
            color: LdColor.accentSoft,
            fontSize: 13,
            fontWeight: FontWeight.w700,
          ),
        ),
      ],
    );
  }
}

class _FooterList extends StatelessWidget {
  const _FooterList({required this.title, required this.items});

  final String title;
  final List<(String, VoidCallback)> items;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: const TextStyle(
            color: Colors.white,
            fontSize: 18,
            fontWeight: FontWeight.w800,
          ),
        ),
        const SizedBox(height: 12),
        for (final item in items) ...[
          TextButton(
            onPressed: item.$2,
            style: TextButton.styleFrom(padding: EdgeInsets.zero),
            child: Align(
              alignment: Alignment.centerLeft,
              child: Text(
                item.$1,
                style: const TextStyle(
                  color: Color(0xFFB8C0CF),
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
          ),
          const SizedBox(height: 4),
        ],
      ],
    );
  }
}

class _FooterBottomLink extends StatelessWidget {
  const _FooterBottomLink({required this.label, required this.onTap});

  final String label;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      child: Text(
        label,
        style: const TextStyle(
          color: Color(0xFFB8C0CF),
          fontSize: 13,
          fontWeight: FontWeight.w600,
        ),
      ),
    );
  }
}
