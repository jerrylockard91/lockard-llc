import 'package:flutter/material.dart';

import '../../../../core/constants.dart';
import '../../../../core/model/sec_id.dart';
import '../../../../core/theme/ld_theme.dart';
import '../../../../core/widgets/ld_btn.dart';
import '../../../../core/widgets/ld_wrap.dart';
import '../../widgets/landing_asset.dart';

class LandingHeader extends StatelessWidget {
  const LandingHeader({
    required this.mobile,
    required this.scrolled,
    required this.menuOpen,
    required this.onMenu,
    required this.onGo,
    required this.onOpen,
    super.key,
  });

  final bool mobile;
  final bool scrolled;
  final bool menuOpen;
  final VoidCallback onMenu;
  final void Function(SecId id) onGo;
  final Future<void> Function(String url, {bool inSameTab}) onOpen;

  @override
  Widget build(BuildContext context) {
    return Positioned(
      top: 0,
      left: 0,
      right: 0,
      child: Material(
        color: Colors.transparent,
        child: AnimatedContainer(
          duration: LdDurations.headerTransition,
          decoration: BoxDecoration(
            boxShadow: scrolled
                ? const [
                    BoxShadow(
                      color: Color(0x120F172A),
                      blurRadius: 24,
                      offset: Offset(0, 10),
                    ),
                  ]
                : null,
          ),
          child: SafeArea(
            bottom: false,
            child: LdWrap(
              max: 1260,
              pad: const EdgeInsets.symmetric(horizontal: 20, vertical: 10),
              child: Column(
                children: [
                  Row(
                    children: [
                      InkWell(
                        onTap: () => onGo(SecId.about),
                        borderRadius: const BorderRadius.all(
                          Radius.circular(18),
                        ),
                        child: Row(
                          children: [
                            Container(
                              width: 44,
                              height: 44,
                              padding: const EdgeInsets.all(6),
                              decoration: const BoxDecoration(
                                color: Color(0xFFFFF4E3),
                                borderRadius: BorderRadius.all(
                                  Radius.circular(14),
                                ),
                              ),
                              child: safeAssetImage(
                                'assets/img/logo.png',
                                fallbackIcon: Icons.shield_outlined,
                                fallbackSize: 24,
                              ),
                            ),
                            const SizedBox(width: 12),
                            const Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  'Lockard LLC',
                                  style: TextStyle(
                                    color: LdColor.ink,
                                    fontSize: 19,
                                    fontWeight: FontWeight.w800,
                                    letterSpacing: -0.4,
                                  ),
                                ),
                                Text(
                                  'Building safety-first technology',
                                  style: TextStyle(
                                    color: LdColor.inkMute,
                                    fontSize: 12,
                                    fontWeight: FontWeight.w600,
                                  ),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                      const Spacer(),
                      if (!mobile) ...[
                        for (final item in landingPrimaryNavItems)
                          Padding(
                            padding: const EdgeInsets.only(left: 6),
                            child: TextButton(
                              onPressed: () => onGo(item),
                              child: Text(
                                item.navLabel,
                                style: const TextStyle(
                                  color: LdColor.ink,
                                  fontWeight: FontWeight.w700,
                                ),
                              ),
                            ),
                          ),
                        const SizedBox(width: 12),
                        SizedBox(
                          width: 148,
                          child: LdBtn(
                            big: true,
                            onTap: () => onGo(SecId.contact),
                            child: const Text('Contact Us'),
                          ),
                        ),
                      ] else
                        IconButton(
                          onPressed: onMenu,
                          icon: Icon(
                            menuOpen ? Icons.close_rounded : Icons.menu_rounded,
                            color: LdColor.ink,
                          ),
                        ),
                    ],
                  ),
                  if (mobile && menuOpen) ...[
                    const SizedBox(height: 12),
                    Container(
                      width: double.infinity,
                      padding: const EdgeInsets.all(18),
                      decoration: const BoxDecoration(
                        color: Color(0xFFF8F5EF),
                        borderRadius: BorderRadius.all(Radius.circular(22)),
                        border: Border.fromBorderSide(
                          BorderSide(color: LdColor.lineStrong),
                        ),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          for (final item in landingPrimaryNavItems)
                            ListTile(
                              contentPadding: EdgeInsets.zero,
                              title: Text(
                                item.navLabel,
                                style: const TextStyle(
                                  color: LdColor.ink,
                                  fontWeight: FontWeight.w700,
                                ),
                              ),
                              onTap: () => onGo(item),
                            ),
                          const SizedBox(height: 8),
                          LdBtn(
                            full: true,
                            big: true,
                            onTap: () => onGo(SecId.contact),
                            child: const Text('Contact Us'),
                          ),
                          const SizedBox(height: 10),
                          LdBtn(
                            full: true,
                            kind: LdBtnKind.out,
                            onTap: () => onOpen(
                              'https://www.thehotline.org/',
                            ),
                            child: const Text('Immediate support resources'),
                          ),
                        ],
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
