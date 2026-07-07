import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../model/pet_models.dart';

class SessionManager {
  static const String _petKey = 'petpass_pet_profile';

  /// Save the pet profile to local storage
  /// Note: In a real app, we would use a more robust serialization like json_serializable
  static Future<void> savePetProfile(PetProfile pet) async {
    final prefs = await SharedPreferences.getInstance();
    // Simple manual mapping for now
    final data = {
      'id': pet.id,
      'name': pet.name,
      'weightLbs': pet.weightLbs,
      'classification': pet.classification.index,
      'verified_vax': pet.verifiedVax,
    };
    await prefs.setString(_petKey, jsonEncode(data));
  }

  /// Retrieve the pet profile from local storage
  static Future<PetProfile?> getPetProfile() async {
    final prefs = await SharedPreferences.getInstance();
    final dataString = prefs.getString(_petKey);
    if (dataString == null) return null;

    try {
      final data = jsonDecode(dataString);
      return PetProfile(
        id: data['id'],
        name: data['name'],
        weightLbs: data['weightLbs'],
        classification: PetClassification.values[data['classification']],
        verifiedVax: data['verified_vax'],
      );
    } catch (e) {
      return null;
    }
  }

  /// Clear all local session data
  static Future<void> clearSession() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.clear();
  }
}
