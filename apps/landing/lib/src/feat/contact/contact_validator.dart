String? validateEmail(String raw) {
  final v = raw.trim();
  if (v.isEmpty) {
    return 'Email is required.';
  }
  final ok = RegExp(r'^[^@\s]+@[^@\s]+\.[^@\s]+$').hasMatch(v);
  if (!ok) {
    return 'Enter a valid email address.';
  }
  return null;
}

String? validateMsg(String raw) {
  final v = raw.trim();
  if (v.isEmpty) {
    return 'Message is required.';
  }
  if (v.length < 10) {
    return 'Message is too short.';
  }
  if (v.length > 1500) {
    return 'Message is too long.';
  }
  return null;
}
