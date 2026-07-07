import 'package:flutter/material.dart';
import 'package:lucide_icons/lucide_icons.dart';
import '../../core/theme/pp_theme.dart';
import '../../core/model/pet_models.dart';

class DashboardPage extends StatelessWidget {
  const DashboardPage({super.key});

  @override
  Widget build(BuildContext context) {
    // Mock Pet Data from Sentinel Protocol Handoff
    final pet = PetProfile(
      id: 'KY-PET-88291',
      name: 'Luna',
      weightLbs: 45.2,
      classification: PetClassification.esa,
      verifiedVax: true,
      healthHistory: [
        HealthRecord(
          id: 'h1',
          date: DateTime.now().subtract(const Duration(days: 15)),
          diagnosis: 'Rabies Vaccination Booster',
          notes: 'Verified for co-sheltering requirements.',
          vet: 'Bluegrass Veterinary Partners',
          weightAtTime: 45.2,
        ),
        HealthRecord(
          id: 'h2',
          date: DateTime.now().subtract(const Duration(days: 90)),
          diagnosis: 'Weight Management Update',
          notes: 'Switching to high-protein diet.',
          vet: 'Covington Animal Hospital',
          weightAtTime: 44.8,
        ),
      ],
    );

    return Scaffold(
      backgroundColor: PpColor.bg,
      body: CustomScrollView(
        slivers: [
          _buildAppBar(context),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(20.0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  _buildDriversLicense(context, pet),
                  const SizedBox(height: 32),
                  _buildSectionHeader('Verification & History', 'Official records for property managers'),
                  const SizedBox(height: 16),
                  _buildHealthTimeline(context, pet),
                  const SizedBox(height: 32),
                  _buildSectionHeader('Kentucky Pet Partners', 'Exclusive discounts & crisis support'),
                  const SizedBox(height: 16),
                  _buildPartnerGrid(context),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildAppBar(BuildContext context) {
    return SliverAppBar(
      expandedHeight: 80,
      floating: true,
      pinned: true,
      backgroundColor: PpColor.bg,
      centerTitle: true,
      title: Column(
        children: [
          Text(
            'PETPASS.HELP',
            style: Theme.of(context).textTheme.titleSmall?.copyWith(
              letterSpacing: 2,
              fontWeight: FontWeight.w900,
              color: PpColor.primary,
              fontSize: 12,
            ),
          ),
          const Text(
            'Digital Credential',
            style: TextStyle(fontSize: 10, color: PpColor.inkMute, fontWeight: FontWeight.bold),
          ),
        ],
      ),
      actions: [
        IconButton(
          icon: const Icon(LucideIcons.settings, color: PpColor.inkSoft),
          onPressed: () {},
        ),
      ],
    );
  }

  Widget _buildDriversLicense(BuildContext context, PetProfile pet) {
    return Container(
      height: 240,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(20),
        gradient: LinearGradient(
          colors: [
            Colors.white,
            PpColor.surfaceWarm.withValues(alpha: 0.5),
          ],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.1),
            blurRadius: 20,
            offset: const Offset(0, 10),
          )
        ],
        border: Border.all(color: PpColor.lineStrong, width: 1),
      ),
      child: Stack(
        children: [
          // Background Watermark
          Positioned(
            right: -20,
            top: -20,
            child: Icon(
              LucideIcons.shield,
              size: 200,
              color: PpColor.primary.withValues(alpha: 0.03),
            ),
          ),
          
          // License Content
          Column(
            children: [
              // Header
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                decoration: const BoxDecoration(
                  color: PpColor.primary,
                  borderRadius: BorderRadius.only(
                    topLeft: Radius.circular(19),
                    topRight: Radius.circular(19),
                  ),
                ),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text(
                      'KENTUCKY STATE PET LICENSE',
                      style: TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.w900, letterSpacing: 0.5),
                    ),
                    Icon(LucideIcons.shieldCheck, color: PpColor.secondary.withValues(alpha: 0.8), size: 14),
                  ],
                ),
              ),
              
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.all(16.0),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Pet "Photo" Placeholder
                      Column(
                        children: [
                          Container(
                            width: 90,
                            height: 110,
                            decoration: BoxDecoration(
                              color: PpColor.bg,
                              borderRadius: BorderRadius.circular(8),
                              border: Border.all(color: PpColor.lineStrong),
                            ),
                            child: const Icon(LucideIcons.dog, size: 48, color: PpColor.inkMute),
                          ),
                          const SizedBox(height: 8),
                          const Text('VERIFIED', style: TextStyle(color: PpColor.primary, fontSize: 8, fontWeight: FontWeight.w900)),
                        ],
                      ),
                      
                      const SizedBox(width: 16),
                      
                      // Data
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'PET NAME: ${pet.name.toUpperCase()}',
                              style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 16, color: PpColor.ink),
                            ),
                            Text(
                              'LICENSE #: ${pet.id}',
                              style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 10, color: PpColor.bad),
                            ),
                            const SizedBox(height: 12),
                            _buildLicenseRow('BREED', 'GOLDEN RETRIEVER'),
                            _buildLicenseRow('WEIGHT', '${pet.weightLbs} LBS'),
                            _buildLicenseRow('CLASS', pet.classification.name.toUpperCase()),
                            _buildLicenseRow('EXPIRES', '04/11/2027'),
                            const Spacer(),
                            // QR Code Mock
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                const Icon(LucideIcons.qrCode, size: 32, color: PpColor.ink),
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                                  decoration: BoxDecoration(
                                    color: PpColor.primary.withValues(alpha: 0.1),
                                    borderRadius: BorderRadius.circular(4),
                                  ),
                                  child: const Text('ESA CERTIFIED', style: TextStyle(color: PpColor.primary, fontSize: 8, fontWeight: FontWeight.w900)),
                                ),
                              ],
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildLicenseRow(String label, String value) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 2.0),
      child: Row(
        children: [
          Text('$label: ', style: const TextStyle(fontSize: 9, fontWeight: FontWeight.bold, color: PpColor.inkMute)),
          Text(value, style: const TextStyle(fontSize: 9, fontWeight: FontWeight.w900, color: PpColor.inkSoft)),
        ],
      ),
    );
  }

  Widget _buildSectionHeader(String title, String subtitle) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: const TextStyle(
            fontSize: 18,
            fontWeight: FontWeight.w900,
            color: PpColor.ink,
            letterSpacing: -0.5,
          ),
        ),
        Text(
          subtitle,
          style: const TextStyle(color: PpColor.inkMute, fontSize: 12, fontWeight: FontWeight.w500),
        ),
      ],
    );
  }

  Widget _buildHealthTimeline(BuildContext context, PetProfile pet) {
    return Column(
      children: pet.healthHistory.map((record) => _buildTimelineItem(record)).toList(),
    );
  }

  Widget _buildTimelineItem(HealthRecord record) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: PpColor.lineStrong.withValues(alpha: 0.5)),
      ),
      child: Row(
        children: [
          const Icon(LucideIcons.fileCheck, color: PpColor.primary, size: 20),
          const SizedBox(width: 16),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  '${record.date.day} ${_getMonth(record.date.month)} ${record.date.year}',
                  style: const TextStyle(color: PpColor.inkMute, fontSize: 10, fontWeight: FontWeight.w800),
                ),
                Text(
                  record.diagnosis,
                  style: const TextStyle(color: PpColor.ink, fontSize: 14, fontWeight: FontWeight.w700),
                ),
                Text(
                  record.vet,
                  style: const TextStyle(color: PpColor.inkSoft, fontSize: 11),
                ),
              ],
            ),
          ),
          const Icon(LucideIcons.chevronRight, color: PpColor.lineStrong, size: 16),
        ],
      ),
    );
  }

  Widget _buildPartnerGrid(BuildContext context) {
    return GridView.count(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      crossAxisCount: 2,
      mainAxisSpacing: 12,
      crossAxisSpacing: 12,
      childAspectRatio: 1.3,
      children: [
        _buildPartnerItem(LucideIcons.tag, 'VET COUPONS', 'Save 15% Locally'),
        _buildPartnerItem(LucideIcons.home, 'CO-SHELTER', 'Pet-Safe Housing'),
        _buildPartnerItem(LucideIcons.heart, 'SAFE HAVEN', 'Emergency Boarding'),
        _buildPartnerItem(LucideIcons.fileText, 'ESA DRAFTS', 'Legal Templates'),
      ],
    );
  }

  Widget _buildPartnerItem(IconData icon, String title, String subtitle) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: PpColor.lineStrong.withValues(alpha: 0.5)),
      ),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(icon, color: PpColor.primary, size: 24),
          const SizedBox(height: 8),
          Text(
            title,
            textAlign: TextAlign.center,
            style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 11, color: PpColor.ink),
          ),
          const SizedBox(height: 2),
          Text(
            subtitle,
            textAlign: TextAlign.center,
            style: const TextStyle(fontSize: 9, color: PpColor.primary, fontWeight: FontWeight.w700),
          ),
        ],
      ),
    );
  }

  String _getMonth(int m) => ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][m - 1];
}
