import 'package:go_router/go_router.dart';
import '../../feat/onboarding/onboarding_page.dart';
import '../../feat/dashboard/dashboard_page.dart';

final ppRouter = GoRouter(
  initialLocation: '/onboarding',
  routes: [
    GoRoute(
      path: '/onboarding',
      builder: (context, state) => const OnboardingPage(),
    ),
    GoRoute(
      path: '/dashboard',
      builder: (context, state) => const DashboardPage(),
    ),
  ],
);
