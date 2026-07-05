enum SecId {
  about('about', 'About'),
  dvogpt('dvogpt', 'dvoGPT'),
  petpass('petpass', 'PetPass'),
  features('features', 'Values'),
  donate('donate', 'Support'),
  contact('contact', 'Contact');

  const SecId(this.anchor, this.navLabel);

  final String anchor;
  final String navLabel;
}

const landingSectionOrder = [
  SecId.about,
  SecId.dvogpt,
  SecId.petpass,
  SecId.features,
  SecId.donate,
  SecId.contact,
];

const landingPrimaryNavItems = [
  SecId.about,
  SecId.dvogpt,
  SecId.petpass,
  SecId.features,
  SecId.donate,
];
