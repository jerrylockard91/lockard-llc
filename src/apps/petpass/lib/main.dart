import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/material.dart';
import 'firebase_options.dart';
import 'src/core/theme/pp_theme.dart';
import 'src/core/router/pp_router.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  try {
    await Firebase.initializeApp(
      options: DefaultFirebaseOptions.currentPlatform,
    );
  } catch (_) {}

  runApp(const PetPassApp());
}

class PetPassApp extends StatelessWidget {
  const PetPassApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      debugShowCheckedModeBanner: false,
      title: 'PetPass',
      theme: buildPpTheme(),
      routerConfig: ppRouter,
    );
  }
}
