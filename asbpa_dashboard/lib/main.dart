import 'package:flutter/material.dart';
import 'screens/home_screen.dart';

void main() {
  runApp(const ASBPAApp());
}

class ASBPAApp extends StatelessWidget {
  const ASBPAApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'ASBPA Coastal Risk Dashboard',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF1565C0),
          brightness: Brightness.dark,
        ),
        useMaterial3: true,
        scaffoldBackgroundColor: const Color(0xFF0D1B2A),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF0D1B2A),
          foregroundColor: Colors.white,
          elevation: 0,
        ),
      ),
      home: const HomeScreen(),
    );
  }
}
