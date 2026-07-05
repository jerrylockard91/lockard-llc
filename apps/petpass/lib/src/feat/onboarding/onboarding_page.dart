import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../core/theme/pp_theme.dart';

class OnboardingPage extends StatefulWidget {
  const OnboardingPage({super.key});

  @override
  State<OnboardingPage> createState() => _OnboardingPageState();
}

class _OnboardingPageState extends State<OnboardingPage> {
  final PageController _pageController = PageController();
  final TextEditingController _petNameController = TextEditingController();
  final TextEditingController _petTypeController = TextEditingController();
  int _currentStep = 0;

  // Form State
  bool _fearForPetSafety = false;

  void _next() {
    if (_currentStep < 3) {
      _pageController.nextPage(
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeInOut,
      );
    } else {
      context.go('/dashboard');
    }
  }

  @override
  void dispose() {
    _pageController.dispose();
    _petNameController.dispose();
    _petTypeController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            Padding(
              padding: const EdgeInsets.all(24.0),
              child: Row(
                children: [
                  const Icon(
                    LucideIcons.shield,
                    color: PpColor.primary,
                    size: 32,
                  ),
                  const SizedBox(width: 12),
                  Text(
                    'PetPass',
                    style: Theme.of(context).textTheme.titleLarge?.copyWith(
                      color: PpColor.primary,
                      letterSpacing: -0.5,
                    ),
                  ),
                  const Spacer(),
                  Text(
                    'Step ${_currentStep + 1} of 4',
                    style: Theme.of(context).textTheme.bodySmall?.copyWith(
                      color: PpColor.inkMute,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ],
              ),
            ),
            Expanded(
              child: PageView(
                controller: _pageController,
                onPageChanged: (idx) => setState(() => _currentStep = idx),
                physics: const NeverScrollableScrollPhysics(),
                children: [
                  _buildWelcomeStep(),
                  _buildPetIntakeStep(),
                  _buildSafetyFearStep(),
                  _buildEsaInfoStep(),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildWelcomeStep() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32.0),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Container(
            padding: const EdgeInsets.all(24),
            decoration: BoxDecoration(
              color: PpColor.surfaceWarm,
              shape: BoxShape.circle,
            ),
            child: const Icon(
              LucideIcons.heart,
              size: 64,
              color: PpColor.accent,
            ),
          ),
          const SizedBox(height: 40),
          Text(
            'Keep them safe, too.',
            textAlign: TextAlign.center,
            style: Theme.of(context).textTheme.displaySmall,
          ),
          const SizedBox(height: 16),
          Text(
            'We know that for many survivors, a pet isn\'t just an animal—they\'re family. PetPass is here to ensure you and your companions can find a safe path forward together.',
            textAlign: TextAlign.center,
            style: Theme.of(
              context,
            ).textTheme.bodyLarge?.copyWith(color: PpColor.inkSoft),
          ),
          const SizedBox(height: 48),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: _next,
              child: const Text('Get Started'),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildPetIntakeStep() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const SizedBox(height: 40),
          Text(
            'Tell us about your pet',
            style: Theme.of(context).textTheme.displaySmall,
          ),
          const SizedBox(height: 32),
          TextFormField(
            controller: _petNameController,
            decoration: const InputDecoration(
              labelText: 'Pet Name',
              border: OutlineInputBorder(),
            ),
          ),
          const SizedBox(height: 20),
          TextFormField(
            controller: _petTypeController,
            decoration: const InputDecoration(
              labelText: 'Type of Pet (e.g. Dog, Cat, Bird)',
              border: OutlineInputBorder(),
            ),
          ),
          const Spacer(),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: _next,
              child: const Text('Continue'),
            ),
          ),
          const SizedBox(height: 32),
        ],
      ),
    );
  }

  Widget _buildSafetyFearStep() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const SizedBox(height: 40),
          Text(
            'Important Questions',
            style: Theme.of(context).textTheme.displaySmall,
          ),
          const SizedBox(height: 16),
          Text(
            'Your answers help us prioritize your immediate needs.',
            style: Theme.of(
              context,
            ).textTheme.bodyLarge?.copyWith(color: PpColor.inkSoft),
          ),
          const SizedBox(height: 40),
          _buildToggleOption(
            'Are you worried your partner might hurt your pet if you leave?',
            _fearForPetSafety,
            (val) => setState(() => _fearForPetSafety = val),
          ),
          const SizedBox(height: 24),
          _buildToggleOption(
            'Has your partner ever threatened to hurt your pet?',
            false, // Just example UI for now
            (val) {},
          ),
          const Spacer(),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: _next,
              child: const Text('Continue'),
            ),
          ),
          const SizedBox(height: 32),
        ],
      ),
    );
  }

  Widget _buildEsaInfoStep() {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.center,
        children: [
          const SizedBox(height: 40),
          const Icon(LucideIcons.home, size: 64, color: PpColor.primary),
          const SizedBox(height: 24),
          Text(
            'Bypass Pet Fees',
            textAlign: TextAlign.center,
            style: Theme.of(context).textTheme.displaySmall,
          ),
          const SizedBox(height: 16),
          Text(
            'Emotional Support Animal (ESA) certification can help you keep your pet in rental properties without paying extra monthly fees or deposits.',
            textAlign: TextAlign.center,
            style: Theme.of(
              context,
            ).textTheme.bodyLarge?.copyWith(color: PpColor.inkSoft),
          ),
          const SizedBox(height: 24),
          Text(
            'We can connect you with certified therapists and doctors to help you get this documentation.',
            textAlign: TextAlign.center,
            style: Theme.of(context).textTheme.bodyMedium?.copyWith(
              color: PpColor.primary,
              fontWeight: FontWeight.bold,
            ),
          ),
          const Spacer(),
          SizedBox(
            width: double.infinity,
            child: FilledButton(
              onPressed: _next,
              child: const Text('Finish Onboarding'),
            ),
          ),
          const SizedBox(height: 32),
        ],
      ),
    );
  }

  Widget _buildToggleOption(
    String label,
    bool value,
    Function(bool) onChanged,
  ) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label, style: const TextStyle(fontWeight: FontWeight.w600)),
            const SizedBox(height: 12),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton(
                    onPressed: () => onChanged(true),
                    style: OutlinedButton.styleFrom(
                      backgroundColor: value ? PpColor.primary : null,
                      foregroundColor: value ? Colors.white : null,
                    ),
                    child: const Text('Yes'),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: OutlinedButton(
                    onPressed: () => onChanged(false),
                    style: OutlinedButton.styleFrom(
                      backgroundColor: !value ? PpColor.primary : null,
                      foregroundColor: !value ? Colors.white : null,
                    ),
                    child: const Text('No'),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
