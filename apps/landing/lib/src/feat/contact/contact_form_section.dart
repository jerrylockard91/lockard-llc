import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../core/theme/ld_theme.dart';
import '../../core/widgets/ld_badge.dart';
import '../../core/widgets/ld_btn.dart';
import '../../core/widgets/ld_reveal.dart';
import '../../core/widgets/ld_wrap.dart';
import 'contact_validator.dart';

enum CtStatus { idle, sending, ok, err }

class ContactFormSection extends StatefulWidget {
  const ContactFormSection({super.key});

  @override
  State<ContactFormSection> createState() => _ContactFormSectionState();
}

class _ContactFormSectionState extends State<ContactFormSection> {
  final _formKey = GlobalKey<FormState>();
  final _mailCtl = TextEditingController();
  final _msgCtl = TextEditingController();
  var _st = CtStatus.idle;
  String? _err;

  Future<void> _send() async {
    if (_st == CtStatus.sending) {
      return;
    }
    final ok = _formKey.currentState?.validate() ?? false;
    if (!ok) {
      return;
    }

    setState(() {
      _st = CtStatus.sending;
      _err = null;
    });

    try {
      final mailUri = Uri(
        scheme: 'mailto',
        path: 'hello@lockard.llc',
        queryParameters: {
          'subject': 'Lockard Contact Request',
          'body': 'From: ${_mailCtl.text.trim()}\n\n${_msgCtl.text.trim()}',
        },
      );

      final launched = await launchUrl(mailUri);
      if (!launched) {
        throw StateError('Could not launch mail client.');
      }

      if (!mounted) {
        return;
      }
      setState(() {
        _st = CtStatus.ok;
      });
      _mailCtl.clear();
      _msgCtl.clear();
      _formKey.currentState?.reset();
    } catch (error, stackTrace) {
      debugPrint('Contact form submit failed: $error');
      debugPrintStack(stackTrace: stackTrace);
      if (!mounted) {
        return;
      }
      setState(() {
        _st = CtStatus.err;
        _err = 'Could not open your email app. Email hello@lockard.llc.';
      });
    }
  }

  @override
  void dispose() {
    _mailCtl.dispose();
    _msgCtl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [LdColor.surface, Color(0xFFF8F2E7), LdColor.surface],
        ),
      ),
      padding: const EdgeInsets.symmetric(vertical: 96),
      child: LdWrap(
        child: Column(
          children: [
            const LdReveal(
              child: Column(
                children: [
                  SizedBox(
                    child: LdBadge(
                      label: 'Contact',
                      foregroundColor: Color(0xFF8B4A16),
                      backgroundColor: Color(0xFFFFF4E3),
                      borderColor: Color(0xFFF0C78A),
                      padding: EdgeInsets.symmetric(
                        horizontal: 16,
                        vertical: 9,
                      ),
                    ),
                  ),
                  SizedBox(height: 18),
                  Text(
                    'Get in Touch',
                    style: TextStyle(
                      fontSize: 38,
                      fontWeight: FontWeight.w700,
                      color: LdColor.ink,
                      letterSpacing: -0.5,
                    ),
                  ),
                  SizedBox(height: 12),
                  Text(
                    "Interested in our work or mission? We'd love to hear from you.",
                    textAlign: TextAlign.center,
                    style: TextStyle(
                      color: LdColor.inkSoft,
                      fontSize: 17,
                      height: 1.5,
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 30),
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 640),
              child: LdReveal(
                delay: const Duration(milliseconds: 120),
                child: DecoratedBox(
                  decoration: const BoxDecoration(
                    color: Color(0xD1FFFFFF),
                    borderRadius: BorderRadius.all(Radius.circular(30)),
                    border: Border.fromBorderSide(
                      BorderSide(color: LdColor.lineStrong),
                    ),
                    boxShadow: [
                      BoxShadow(
                        color: Color(0x120F172A),
                        blurRadius: 30,
                        offset: Offset(0, 18),
                      ),
                    ],
                  ),
                  child: Padding(
                    padding: const EdgeInsets.all(28),
                    child: Form(
                      key: _formKey,
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          _Lab(
                            text: 'Email Address',
                            child: TextFormField(
                              controller: _mailCtl,
                              keyboardType: TextInputType.emailAddress,
                              validator: (v) => validateEmail(v ?? ''),
                              decoration: _fieldDec('you@example.com'),
                            ),
                          ),
                          const SizedBox(height: 18),
                          _Lab(
                            text: 'Message',
                            child: TextFormField(
                              controller: _msgCtl,
                              maxLines: 5,
                              validator: (v) => validateMsg(v ?? ''),
                              decoration: _fieldDec('How can we help?'),
                            ),
                          ),
                          const SizedBox(height: 22),
                          LdBtn(
                            full: true,
                            big: true,
                            onTap: _send,
                            child: Text(
                              _st == CtStatus.sending
                                  ? 'Sending...'
                                  : 'Send Message',
                            ),
                          ),
                          const SizedBox(height: 14),
                          if (_st == CtStatus.ok)
                            _state(
                              color: LdColor.ok,
                              bg: const Color(0xFFECFDF3),
                              text:
                                  'Draft opened. Send it from your email app.',
                            ),
                          if (_st == CtStatus.err)
                            _state(
                              color: LdColor.bad,
                              bg: const Color(0xFFFEF2F2),
                              text: _err ?? 'Request failed.',
                            ),
                          if (_st == CtStatus.idle)
                            const Text(
                              'Sending opens your email app with this message prefilled.',
                              style: TextStyle(
                                fontSize: 12,
                                color: LdColor.inkMute,
                              ),
                            ),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  static const _kFieldRadius = BorderRadius.all(Radius.circular(16));
  static const _kEnabledBorder = OutlineInputBorder(
    borderRadius: _kFieldRadius,
    borderSide: BorderSide(color: LdColor.lineStrong),
  );
  static const _kFocusedBorder = OutlineInputBorder(
    borderRadius: _kFieldRadius,
    borderSide: BorderSide(color: LdColor.accent, width: 1.6),
  );

  static InputDecoration _fieldDec(String hint) {
    return InputDecoration(
      hintText: hint,
      contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
      filled: true,
      fillColor: LdColor.surface,
      border: _kEnabledBorder,
      enabledBorder: _kEnabledBorder,
      focusedBorder: _kFocusedBorder,
    );
  }

  Widget _state({
    required Color color,
    required Color bg,
    required String text,
  }) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: const BorderRadius.all(Radius.circular(10)),
        border: Border.all(color: color.withValues(alpha: 0.35)),
      ),
      child: Text(
        text,
        textAlign: TextAlign.center,
        style: TextStyle(
          color: color,
          fontWeight: FontWeight.w600,
          fontSize: 13,
        ),
      ),
    );
  }
}

class _Lab extends StatelessWidget {
  const _Lab({required this.text, required this.child});

  final String text;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          text,
          style: const TextStyle(
            color: LdColor.inkSoft,
            fontSize: 13,
            fontWeight: FontWeight.w700,
          ),
        ),
        const SizedBox(height: 8),
        child,
      ],
    );
  }
}
