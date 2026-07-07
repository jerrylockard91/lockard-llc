import 'package:flutter_test/flutter_test.dart';
import 'package:petpass/main.dart';

void main() {
  testWidgets('PetPass Onboarding smoke test', (WidgetTester tester) async {
    // Build our app and trigger a frame.
    await tester.pumpWidget(const PetPassApp());

    // Verify that onboarding starts with the welcome message
    expect(find.text('Keep them safe, too.'), findsOneWidget);
    expect(find.text('Get Started'), findsOneWidget);
  });
}
