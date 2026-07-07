import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../core/constants.dart';
import '../../core/model/sec_id.dart';
import '../../core/theme/ld_theme.dart';
import '../contact/contact_form_section.dart';
import 'landing_content.dart';
import 'landing_view_model.dart';
import 'sections/sections.dart';

class LandingPage extends StatefulWidget {
  const LandingPage({super.key});

  @override
  State<LandingPage> createState() => _LandingPageState();
}

class _LandingPageState extends State<LandingPage> {
  final _scrollController = ScrollController();
  final _viewModel = LandingViewModel();
  late final Map<SecId, GlobalKey> _sectionKeys = {
    for (final id in landingSectionOrder) id: GlobalKey(debugLabel: id.anchor),
  };

  @override
  void initState() {
    super.initState();
    _scrollController.addListener(_onScroll);
    HardwareKeyboard.instance.addHandler(_onKeyEvent);
  }

  @override
  void dispose() {
    HardwareKeyboard.instance.removeHandler(_onKeyEvent);
    _scrollController
      ..removeListener(_onScroll)
      ..dispose();
    _viewModel.dispose();
    super.dispose();
  }

  void _onScroll() {
    _viewModel.updateScrollOffset(
      _scrollController.hasClients ? _scrollController.offset : 0,
    );
  }

  bool _onKeyEvent(KeyEvent event) {
    if (_viewModel.registerEscape(event, DateTime.now())) {
      unawaited(_openDecoy());
    }
    return false;
  }

  Future<void> _openDecoy() async {
    await _openUrl(
      _viewModel.pickDecoyUrl(DateTime.now()),
      inSameTab: true,
    );
  }

  Future<void> _openUrl(String raw, {bool inSameTab = false}) async {
    try {
      await launchUrl(
        Uri.parse(raw),
        webOnlyWindowName: inSameTab ? '_self' : null,
      );
    } catch (error, stackTrace) {
      debugPrint('Failed to launch URL "$raw": $error');
      debugPrintStack(stackTrace: stackTrace);
    }
  }

  void _goTo(SecId id) {
    final context = _sectionKeys[id]?.currentContext;
    if (context == null) {
      return;
    }
    Scrollable.ensureVisible(
      context,
      duration: LdDurations.scroll,
      curve: Curves.easeInOutCubic,
      alignment: 0.06,
    );
    _viewModel.onSectionNavigated();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _viewModel,
      builder: (context, _) {
        return LayoutBuilder(
          builder: (context, constraints) {
            final mobile = _viewModel.isMobileWidth(constraints.maxWidth);
            final headerOffset = mobile ? 104.0 : 88.0;

            return Scaffold(
              backgroundColor: LdColor.bg,
              body: Stack(
                children: [
                  SingleChildScrollView(
                    controller: _scrollController,
                    child: Column(
                      children: [
                        SizedBox(height: headerOffset),
                        KeyedSubtree(
                          key: _sectionKeys[SecId.about],
                          child: LandingHeroSection(onGo: _goTo),
                        ),
                        const LandingRoadmapSection(),
                        LandingProductSection(
                          anchorKey: _sectionKeys[SecId.dvogpt]!,
                          data: landingDvo,
                          onContact: () => _goTo(SecId.contact),
                        ),
                        LandingProductSection(
                          anchorKey: _sectionKeys[SecId.petpass]!,
                          data: landingPetPass,
                          alternate: true,
                          onContact: () => _goTo(SecId.contact),
                        ),
                        const LandingStorySection(),
                        LandingValuesSection(
                          anchorKey: _sectionKeys[SecId.features]!,
                        ),
                        LandingSupportSection(
                          anchorKey: _sectionKeys[SecId.donate]!,
                          onOpen: _openUrl,
                        ),
                        KeyedSubtree(
                          key: _sectionKeys[SecId.contact],
                          child: const ContactFormSection(),
                        ),
                        LandingFooter(onGo: _goTo, onOpen: _openUrl),
                      ],
                    ),
                  ),
                  LandingHeader(
                    mobile: mobile,
                    scrolled: _viewModel.scrolled || _viewModel.mobMenu,
                    menuOpen: _viewModel.mobMenu,
                    onMenu: _viewModel.toggleMenu,
                    onGo: _goTo,
                    onOpen: _openUrl,
                  ),
                ],
              ),
            );
          },
        );
      },
    );
  }
}
