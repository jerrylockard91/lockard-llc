enum PetClassification { service, esa, companion }

class PetProfile {
  final String id;
  final String name;
  final double weightLbs;
  final PetClassification classification;
  final bool verifiedVax;
  final List<HealthRecord> healthHistory;

  PetProfile({
    required this.id,
    required this.name,
    required this.weightLbs,
    required this.classification,
    required this.verifiedVax,
    this.healthHistory = const [],
  });
}

class HealthRecord {
  final String id;
  final DateTime date;
  final String diagnosis;
  final String notes;
  final String vet;
  final double weightAtTime;

  HealthRecord({
    required this.id,
    required this.date,
    required this.diagnosis,
    required this.notes,
    required this.vet,
    required this.weightAtTime,
  });
}
