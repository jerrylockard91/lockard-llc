import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

import '../../core/constants.dart';

class LandingViewModel extends ChangeNotifier {
  bool _scrolled = false;
  bool get scrolled => _scrolled;

  bool _mobMenu = false;
  bool get mobMenu => _mobMenu;

  int _escCount = 0;
  DateTime? _lastEscAt;

  String pickDecoyUrl(DateTime now) {
    final pick = now.millisecondsSinceEpoch % LdUrls.decoySites.length;
    return LdUrls.decoySites[pick];
  }

  bool isMobileWidth(double width) => width < LdBreakpoints.mobile;

  void updateScrollOffset(double offset) {
    final next = offset > 8;
    if (next == _scrolled) {
      return;
    }
    _scrolled = next;
    notifyListeners();
  }

  void toggleMenu() {
    _mobMenu = !_mobMenu;
    notifyListeners();
  }

  void closeMenu() {
    if (!_mobMenu) {
      return;
    }
    _mobMenu = false;
    notifyListeners();
  }

  void onSectionNavigated() => closeMenu();

  bool registerEscape(KeyEvent event, DateTime now) {
    if (event is! KeyDownEvent ||
        event.logicalKey != LogicalKeyboardKey.escape) {
      return false;
    }
    final isInWindow = _lastEscAt != null &&
        now.difference(_lastEscAt!) <= LdEasterEgg.escapeWindow;
    _escCount = isInWindow ? _escCount + 1 : 1;
    _lastEscAt = now;
    if (_escCount < LdEasterEgg.escapeThreshold) {
      return false;
    }
    _escCount = 0;
    return true;
  }
}
