import 'package:flutter/material.dart';

const landingProductStatus = 'In Development';

const landingLivePhase = PhaseData(
  title: 'Phase 1 — Live',
  status: 'Live',
  statusColor: Color(0xFF059669),
  detail:
      'The company site is live with mission, values, support links, and contact flow — so people can understand who we are before dvoGPT launches.',
  items: [
    PhaseItemData(label: 'lockard.llc landing site', status: 'Live'),
    PhaseItemData(label: 'Mission, values, and support', status: 'Live'),
    PhaseItemData(
        label: 'Contact intake for interest and partnerships', status: 'Live'),
  ],
);

const landingBuildPhase = PhaseData(
  title: 'Phase 2 — dvoGPT',
  status: landingProductStatus,
  statusColor: Color(0xFFF59E0B),
  detail:
      'dvoGPT is the active build priority: private exit planning, safety-aware guidance, pet-friendly housing search, and trust hardening before public access opens.',
  items: [
    PhaseItemData(
      label: 'Exit planning and safety guidance',
      status: 'Priority',
    ),
    PhaseItemData(
      label: 'Pet-friendly housing search',
      status: landingProductStatus,
    ),
    PhaseItemData(
      label: 'PetPass platform — follows dvoGPT launch',
      status: 'Later',
    ),
  ],
);

const landingDvo = ProdData(
  eyebrow: 'dvoGPT',
  availability: landingProductStatus,
  tagline: 'Your private AI companion for safer exits and steadier next steps.',
  desc:
      'dvoGPT is a private AI planning companion built for survivors navigating danger, relocation, and housing uncertainty. It helps you think through exits, find pet-friendly housing, and organize next steps — without judgment, without noise, and without your data being sold or shared.',
  summaryTitle: 'What dvoGPT helps you do',
  helpItems: [
    'Step-by-step exit safety planning',
    'Pet-friendly housing search and filtering',
    'Relocation checklists for your situation',
    'Calm, private guidance when it matters most',
  ],
  trustLabel:
      'Quiet, practical support in high-risk moments — no account required for core features.',
  privacy:
      'Zero-knowledge where possible. Location handling is opt-in and explicit.',
  imgPath: 'assets/img/dvogpt.png',
  imageGlow: [Color(0x33F59E0B), Color(0x110F172A)],
  ctaMain: 'Get early access',
  ctaAlt: 'Learn how dvoGPT works',
);

const landingPetPass = ProdData(
  eyebrow: 'PetPass',
  availability: landingProductStatus,
  tagline: 'Keep pets connected when families are forced to move fast.',
  desc:
      'PetPass is built for the reality that pets are family — and that leaving them behind is not an option. Secure records, foster coordination, and transport planning designed for high-stress moves where every detail matters.',
  summaryTitle: 'What PetPass is designed to do',
  helpItems: [
    'Emergency-ready pet records',
    'Foster and temporary care coordination',
    'Transport and handoff planning',
    'Keeping pets connected to their people',
  ],
  trustLabel:
      'Pets are part of the family. PetPass keeps them connected when everything else is uncertain.',
  privacy: 'Records encrypted at rest; sharing is explicit and revocable.',
  imgPath: 'assets/img/petpass.png',
  imageGlow: [Color(0x220F766E), Color(0x110F172A)],
  ctaMain: 'Join the PetPass waitlist',
  ctaAlt: 'Contact us',
);

const landingValues = [
  ValueData(
    icon: Icons.assistant_direction_outlined,
    title: 'Crisis Resource Navigation',
    desc:
        'AI guidance should reduce confusion quickly and point people toward safe, realistic next steps.',
  ),
  ValueData(
    icon: Icons.diversity_3_outlined,
    title: 'Warm Handoffs',
    desc:
        'Granular consent should let advocates, legal aid, and clinicians coordinate without forcing survivors to retell trauma.',
  ),
  ValueData(
    icon: Icons.self_improvement_outlined,
    title: 'Trauma-Informed UX',
    desc:
        'Calm prompts, low-arousal visuals, gentle motion, and quick exits should keep the experience steady under stress.',
  ),
  ValueData(
    icon: Icons.privacy_tip_outlined,
    title: 'Ethical Data Covenant',
    desc:
        'No data sales or silent inference. Sharing must stay explicit, plain-language, and revocable.',
  ),
  ValueData(
    icon: Icons.hub_outlined,
    title: 'Practical Infrastructure',
    desc:
        'The stack should support real shelter, housing, and care workflows instead of abstract demos.',
  ),
  ValueData(
    icon: Icons.groups_outlined,
    title: 'Lived-Experience Review',
    desc:
        'Features should be shaped with paid lived-experience advisors and trauma specialists before broad release.',
  ),
];

class PhaseData {
  const PhaseData({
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
}

class PhaseItemData {
  const PhaseItemData({required this.label, required this.status});

  final String label;
  final String status;
}

class ProdData {
  const ProdData({
    required this.eyebrow,
    required this.availability,
    required this.tagline,
    required this.desc,
    required this.summaryTitle,
    required this.helpItems,
    required this.trustLabel,
    required this.privacy,
    required this.imgPath,
    required this.imageGlow,
    required this.ctaMain,
    required this.ctaAlt,
  });

  final String eyebrow;
  final String availability;
  final String tagline;
  final String desc;
  final String summaryTitle;
  final List<String> helpItems;
  final String trustLabel;
  final String privacy;
  final String imgPath;
  final List<Color> imageGlow;
  final String ctaMain;
  final String ctaAlt;
}

class ValueData {
  const ValueData({
    required this.icon,
    required this.title,
    required this.desc,
  });

  final IconData icon;
  final String title;
  final String desc;
}
