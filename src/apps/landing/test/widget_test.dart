import 'package:flutter_test/flutter_test.dart';
import 'package:visibility_detector/visibility_detector.dart';

import 'package:landing/main.dart';

void main() {
  testWidgets('LandingApp renders the core product messaging', (
    WidgetTester tester,
  ) async {
    VisibilityDetectorController.instance.updateInterval = Duration.zero;

    await tester.pumpWidget(const LandingApp());
    await tester.pump(const Duration(milliseconds: 400));

    expect(find.text('Now building: dvoGPT'), findsOneWidget);
    expect(find.text('Explore dvoGPT'), findsOneWidget);
    expect(find.text('Join the PetPass waitlist'), findsOneWidget);
  });
}
