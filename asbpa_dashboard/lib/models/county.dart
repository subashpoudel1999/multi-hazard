import 'package:latlong2/latlong.dart';

class County {
  final String key; // e.g. "Alameda_CA"
  final String displayName; // e.g. "Alameda County, California"
  final String stateCode; // "CA", "OR", or "WA"
  final List<List<LatLng>> rings; // outer ring + holes

  const County({
    required this.key,
    required this.displayName,
    required this.stateCode,
    required this.rings,
  });

  List<LatLng> get outerRing => rings.isNotEmpty ? rings[0] : [];

  String scoreImagePath(String scoreCode) =>
      'assets/score_images/${key}_${scoreCode}_Score.png';

  static const List<Map<String, String>> scoreTypes = [
    {'code': 'H', 'label': 'Hazard Score'},
    {'code': 'E', 'label': 'Exposure Score'},
    {'code': 'S', 'label': 'Susceptibility Score'},
    {'code': 'AC', 'label': 'Adaptive Capacity'},
    {'code': 'MHRI', 'label': 'MHRI Composite'},
  ];
}
