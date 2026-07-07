import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import '../../../../core/constants.dart';
import '../../../../core/model/sec_id.dart';
import '../../../../core/theme/ld_theme.dart';
import '../../../../core/widgets/ld_badge.dart';
import '../../../../core/widgets/ld_btn.dart';
import '../../../../core/widgets/ld_reveal.dart';
import '../../../../core/widgets/ld_wrap.dart';
import '../../widgets/landing_asset.dart';

class LandingHeroSection extends StatelessWidget {
  const LandingHeroSection({required this.onGo, super.key});

  final void Function(SecId id) onGo;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFFCF8), LdColor.bg],
        ),
      ),
      child: Stack(
        children: [
          const Positioned(
            top: -120,
            left: -90,
            child: _GlowCircle(size: 280, color: Color(0x14C97928)),
          ),
          const Positioned(
            right: -70,
            top: 88,
            child: _GlowCircle(size: 260, color: Color(0x120F766E)),
          ),
          const Positioned(
            left: 0,
            right: 0,
            bottom: 44,
            child: IgnorePointer(child: _BackdropBand()),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(0, 28, 0, 88),
            child: LdWrap(
              max: 1240,
              child: LayoutBuilder(
                builder: (context, constraints) {
                  final width = constraints.maxWidth;
                  final stacked = width < LdBreakpoints.mobile;
                  final compact = width < LdBreakpoints.compact;
                  final headlineSize = compact
                      ? 42.0
                      : width < 1180
                          ? 56.0
                          : 68.0;
                  final bodySize = compact ? 17.0 : 18.0;

                  final lead = _HeroLead(
                    headlineSize: headlineSize,
                    bodySize: bodySize,
                    compact: compact,
                    onGo: onGo,
                  );

                  final visual = const LdReveal(
                    delay: LdDurations.quick,
                    dx: 0.05,
                    child: _HeroVisualPanel(),
                  );

                  return Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      if (stacked)
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            lead,
                            const SizedBox(height: 32),
                            visual,
                          ],
                        )
                      else
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.center,
                          children: [
                            Expanded(flex: 12, child: lead),
                            const SizedBox(width: 40),
                            Expanded(
                              flex: 10,
                              child: Transform.translate(
                                offset: const Offset(0, -18),
                                child: visual,
                              ),
                            ),
                          ],
                        ),
                      SizedBox(height: stacked ? 36 : 52),
                    ],
                  );
                },
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _HeroLead extends StatelessWidget {
  const _HeroLead({
    required this.headlineSize,
    required this.bodySize,
    required this.compact,
    required this.onGo,
  });

  final double headlineSize;
  final double bodySize;
  final bool compact;
  final void Function(SecId id) onGo;

  @override
  Widget build(BuildContext context) {
    const badge = 'Now building: dvoGPT';
    const line1 = 'Lockard is live.';
    const line2 = 'dvoGPT is next.';
    const body =
        'We build safety-first tools for survivors and families navigating crisis. dvoGPT is the first — a private AI companion for exit planning, relocation support, and finding pet-friendly housing.';

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        LdReveal(
          delay: const Duration(milliseconds: 40),
          child: _HeroTag(label: badge),
        ),
        SizedBox(height: compact ? 18 : 22),
        LdReveal(
          delay: const Duration(milliseconds: 90),
          child: _HeroHeadline(
            fontSize: headlineSize,
            line1: line1,
            line2: line2,
          ),
        ),
        SizedBox(height: compact ? 18 : 24),
        LdReveal(
          delay: const Duration(milliseconds: 140),
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 670),
            child: Text(
              body,
              style: TextStyle(
                color: LdColor.inkSoft,
                fontSize: bodySize,
                height: 1.68,
              ),
            ),
          ),
        ),
        SizedBox(height: compact ? 22 : 28),
        LdReveal(
          delay: const Duration(milliseconds: 180),
          child: _HeroSignalRow(compact: compact),
        ),
        SizedBox(height: compact ? 24 : 32),
        LdReveal(
          delay: const Duration(milliseconds: 220),
          child: _HeroCtaRow(compact: compact, onGo: onGo),
        ),
        const SizedBox(height: 18),
        const LdReveal(
          delay: Duration(milliseconds: 280),
          child: Text(
            'dvoGPT in active development. PetPass to follow.',
            style: TextStyle(
              color: LdColor.inkMute,
              fontSize: 13,
              fontWeight: FontWeight.w800,
              letterSpacing: 0.3,
            ),
          ),
        ),
      ],
    );
  }
}

// ── Headline ──────────────────────────────────────────────────────────────────

class _HeroHeadline extends StatelessWidget {
  const _HeroHeadline({
    required this.fontSize,
    required this.line1,
    required this.line2,
  });

  final double fontSize;
  final String line1;
  final String line2;

  @override
  Widget build(BuildContext context) {
    final baseStyle = GoogleFonts.fraunces(
      fontSize: fontSize,
      height: 0.96,
      fontWeight: FontWeight.w800,
      letterSpacing: -math.min(fontSize * 0.032, 2.4),
    );
    return RichText(
      text: TextSpan(
        style: baseStyle.copyWith(color: LdColor.ink),
        children: [
          TextSpan(text: line1),
          TextSpan(
            text: '\n$line2',
            style: const TextStyle(color: LdColor.accentDeep),
          ),
        ],
      ),
    );
  }
}

// ── Badge ─────────────────────────────────────────────────────────────────────

class _HeroTag extends StatelessWidget {
  const _HeroTag({required this.label});

  final String label;

  @override
  Widget build(BuildContext context) {
    return LdBadge(
      label: label,
      foregroundColor: LdColor.accentDeep,
      backgroundColor: const Color(0x0F8B4A16),
      borderColor: const Color(0x388B4A16),
    );
  }
}

// ── Signal cards (equal-width row) ────────────────────────────────────────────

class _HeroSignalRow extends StatelessWidget {
  const _HeroSignalRow({required this.compact});

  final bool compact;

  @override
  Widget build(BuildContext context) {
    const s1 = _HeroSignal(
      title: 'Company presence live',
      body: 'Our mission, values, and contact flow are available now.',
    );
    const s2 = _HeroSignal(
      title: 'dvoGPT in active development',
      body: 'Building quietly for a safe, focused first release.',
    );

    if (compact) {
      return const Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [s1, SizedBox(height: 12), s2],
      );
    }

    return const IntrinsicHeight(
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Expanded(child: s1),
          SizedBox(width: 12),
          Expanded(child: s2),
        ],
      ),
    );
  }
}

class _HeroSignal extends StatelessWidget {
  const _HeroSignal({required this.title, required this.body});

  final String title;
  final String body;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(16, 14, 16, 14),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.82),
        borderRadius: const BorderRadius.all(Radius.circular(22)),
        border: const Border.fromBorderSide(BorderSide(color: LdColor.line)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: const TextStyle(
              color: LdColor.ink,
              fontSize: 14,
              fontWeight: FontWeight.w800,
            ),
          ),
          const SizedBox(height: 6),
          Text(
            body,
            style: const TextStyle(
              color: LdColor.inkSoft,
              fontSize: 13,
              height: 1.55,
            ),
          ),
        ],
      ),
    );
  }
}

// ── CTA buttons (equal-width row) ─────────────────────────────────────────────

class _HeroCtaRow extends StatelessWidget {
  const _HeroCtaRow({required this.compact, required this.onGo});

  final bool compact;
  final void Function(SecId id) onGo;

  @override
  Widget build(BuildContext context) {
    final primary = LdBtn(
      big: true,
      full: true,
      onTap: () => onGo(SecId.dvogpt),
      child: const Text('Explore dvoGPT'),
    );
    final outline = LdBtn(
      big: true,
      full: true,
      kind: LdBtnKind.out,
      onTap: () => onGo(SecId.contact),
      child: const Text('Get Early Access'),
    );

    if (compact) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [primary, const SizedBox(height: 14), outline],
      );
    }

    return Row(
      children: [
        Expanded(child: primary),
        const SizedBox(width: 14),
        Expanded(child: outline),
      ],
    );
  }
}

// ── Visual panel (right column) ───────────────────────────────────────────────

class _HeroVisualPanel extends StatelessWidget {
  const _HeroVisualPanel();

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [Color(0xFFFFF9F1), Colors.white],
        ),
        borderRadius: const BorderRadius.all(Radius.circular(34)),
        border: const Border.fromBorderSide(
          BorderSide(color: LdColor.lineStrong),
        ),
        boxShadow: const [
          BoxShadow(
            color: Color(0x160F172A),
            blurRadius: 36,
            offset: Offset(0, 22),
          ),
        ],
      ),
      child: Padding(
        padding: const EdgeInsets.all(22),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                  colors: [
                    LdColor.accentSoft.withValues(alpha: 0.16),
                    LdColor.mintSoft.withValues(alpha: 0.7),
                  ],
                ),
                borderRadius: const BorderRadius.all(Radius.circular(28)),
              ),
              child: ClipRRect(
                borderRadius: const BorderRadius.all(Radius.circular(22)),
                child: AspectRatio(
                  aspectRatio: 1.05,
                  child: safeAssetImage(
                    'assets/img/dvogpt.png',
                    fit: BoxFit.cover,
                    fallbackIcon: Icons.shield_outlined,
                    fallbackSize: 54,
                  ),
                ),
              ),
            ),
            const SizedBox(height: 18),
            const Wrap(
              spacing: 10,
              runSpacing: 10,
              children: [
                _StatusChip(
                  icon: Icons.public_outlined,
                  label: 'lockard.llc live',
                ),
                _StatusChip(
                  icon: Icons.rocket_launch_outlined,
                  label: 'dvoGPT in development',
                ),
              ],
            ),
            const SizedBox(height: 18),
            const Text(
              'Active development',
              style: TextStyle(
                color: LdColor.accentDeep,
                fontSize: 12,
                fontWeight: FontWeight.w800,
                letterSpacing: 0.4,
              ),
            ),
            const SizedBox(height: 8),
            const Text(
              'Private AI planning for survivors navigating danger, relocation, and uncertainty.',
              style: TextStyle(
                color: LdColor.ink,
                fontSize: 21,
                height: 1.36,
                fontWeight: FontWeight.w800,
                letterSpacing: -0.4,
              ),
            ),
            const SizedBox(height: 12),
            const Text(
              'dvoGPT helps you plan exits, research pet-friendly housing, and organize next steps — discreetly, with your data protected.',
              style: TextStyle(
                color: LdColor.inkSoft,
                fontSize: 14,
                height: 1.65,
              ),
            ),
            const SizedBox(height: 30),
          ],
        ),
      ),
    );
  }
}

// ── Shared decorative widgets ─────────────────────────────────────────────────

class _StatusChip extends StatelessWidget {
  const _StatusChip({required this.icon, required this.label});

  final IconData icon;
  final String label;

  @override
  Widget build(BuildContext context) {
    return LdBadge(
      label: label,
      icon: icon,
      foregroundColor: LdColor.ink,
      backgroundColor: Colors.white,
      borderColor: LdColor.lineStrong,
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
    );
  }
}

class _GlowCircle extends StatelessWidget {
  const _GlowCircle({required this.size, required this.color});

  final double size;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return IgnorePointer(
      child: Container(
        width: size,
        height: size,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          gradient: RadialGradient(
            colors: [color, color.withValues(alpha: 0)],
          ),
        ),
      ),
    );
  }
}

class _BackdropBand extends StatelessWidget {
  const _BackdropBand();

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 220,
      margin: const EdgeInsets.symmetric(horizontal: 28),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.48),
        borderRadius: const BorderRadius.all(Radius.circular(40)),
      ),
    );
  }
}
