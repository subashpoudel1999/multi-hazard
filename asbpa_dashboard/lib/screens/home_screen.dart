import 'dart:convert';
import 'dart:math' show Point;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_map/flutter_map.dart';
import 'package:latlong2/latlong.dart';
import '../models/county.dart';
import 'county_detail_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  List<County> _counties = [];
  bool _loading = true;
  bool _useSatellite = false;
  County? _hoveredCounty;
  // Screen point from LayerHitResult — used to position the tooltip
  Point<double>? _hitScreenPoint;

  // LayerHitNotifier is a typedef for ValueNotifier<LayerHitResult<T>?>
  final LayerHitNotifier<County> _hitNotifier = ValueNotifier(null);

  static const Map<String, Color> _stateColors = {
    'CA': Color(0xFF1565C0),
    'OR': Color(0xFF2E7D32),
    'WA': Color(0xFFE65100),
  };

  @override
  void initState() {
    super.initState();
    _loadCounties();
    _hitNotifier.addListener(_onHitChanged);
  }

  @override
  void dispose() {
    _hitNotifier.removeListener(_onHitChanged);
    _hitNotifier.dispose();
    super.dispose();
  }

  void _onHitChanged() {
    final hit = _hitNotifier.value;
    final county = hit?.hitValues.firstOrNull;
    setState(() {
      _hoveredCounty = county;
      _hitScreenPoint = hit?.point;
    });
  }

  Future<void> _loadCounties() async {
    final raw = await rootBundle.loadString('assets/counties.geojson');
    final geojson = jsonDecode(raw) as Map<String, dynamic>;
    final features = geojson['features'] as List<dynamic>;

    final counties = <County>[];
    for (final feature in features) {
      final props = feature['properties'] as Map<String, dynamic>;
      final key = (props['county_key'] as String?) ?? '';
      final displayName = (props['display_name'] as String?) ?? key;
      final stateCode = (props['state_code'] as String?) ?? '';
      final geometry = feature['geometry'] as Map<String, dynamic>;
      final geoType = geometry['type'] as String;
      final coords = geometry['coordinates'];

      final rings = _extractRings(geoType, coords);
      if (rings.isEmpty) continue;

      counties.add(County(
        key: key,
        displayName: displayName,
        stateCode: stateCode,
        rings: rings,
      ));
    }

    setState(() {
      _counties = counties;
      _loading = false;
    });
  }

  List<List<LatLng>> _extractRings(String type, dynamic coords) {
    if (type == 'Polygon') {
      return (coords as List<dynamic>)
          .map<List<LatLng>>(_coordsToLatLng)
          .toList();
    } else if (type == 'MultiPolygon') {
      // Return only the outer ring of the largest polygon
      List<LatLng> biggest = [];
      for (final poly in coords as List<dynamic>) {
        final outer = _coordsToLatLng((poly as List<dynamic>)[0]);
        if (outer.length > biggest.length) biggest = outer;
      }
      return biggest.isEmpty ? [] : [biggest];
    }
    return [];
  }

  List<LatLng> _coordsToLatLng(dynamic ring) {
    return (ring as List<dynamic>).map<LatLng>((c) {
      final pt = c as List<dynamic>;
      return LatLng((pt[1] as num).toDouble(), (pt[0] as num).toDouble());
    }).toList();
  }

  void _onMapTap(TapPosition tapPosition, LatLng latLng) {
    final hit = _hitNotifier.value;
    if (hit != null && hit.hitValues.isNotEmpty) {
      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (_) => CountyDetailScreen(county: hit.hitValues.first),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Row(
          children: [
            Icon(Icons.waves, color: Color(0xFF42A5F5)),
            SizedBox(width: 10),
            Text(
              'ASBPA Coastal Risk Dashboard',
              style: TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.w600,
                letterSpacing: 0.5,
              ),
            ),
          ],
        ),
        actions: [
          _buildLegendChip('CA', _stateColors['CA']!),
          _buildLegendChip('OR', _stateColors['OR']!),
          _buildLegendChip('WA', _stateColors['WA']!),
          const SizedBox(width: 12),
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 8, horizontal: 8),
            child: ToggleButtons(
              isSelected: [!_useSatellite, _useSatellite],
              onPressed: (i) => setState(() => _useSatellite = i == 1),
              borderRadius: BorderRadius.circular(8),
              selectedColor: Colors.white,
              color: Colors.white54,
              fillColor: const Color(0xFF1565C0),
              borderColor: Colors.white24,
              selectedBorderColor: const Color(0xFF42A5F5),
              constraints: const BoxConstraints(minHeight: 32, minWidth: 72),
              children: const [
                Text('OSM', style: TextStyle(fontSize: 12)),
                Text('Satellite', style: TextStyle(fontSize: 12)),
              ],
            ),
          ),
          const SizedBox(width: 8),
        ],
      ),
      body: _loading
          ? const Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  CircularProgressIndicator(color: Color(0xFF42A5F5)),
                  SizedBox(height: 16),
                  Text(
                    'Loading county data...',
                    style: TextStyle(color: Colors.white70),
                  ),
                ],
              ),
            )
          : _buildMap(),
    );
  }

  Widget _buildLegendChip(String state, Color color) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 12),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
        decoration: BoxDecoration(
          color: color.withValues(alpha: 0.3),
          border: Border.all(color: color),
          borderRadius: BorderRadius.circular(4),
        ),
        child: Text(
          state,
          style: const TextStyle(color: Colors.white, fontSize: 12),
        ),
      ),
    );
  }

  Widget _buildMap() {
    // Position the tooltip near the cursor using the hit result's screen point
    final pt = _hitScreenPoint;
    final tipLeft = pt != null ? pt.x + 14 : 0.0;
    final tipTop = pt != null ? (pt.y - 44).clamp(0.0, double.infinity) : 0.0;

    return Stack(
      children: [
        FlutterMap(
          options: MapOptions(
            initialCenter: const LatLng(40.5, -123.5),
            initialZoom: 5.5,
            minZoom: 4,
            maxZoom: 12,
            onTap: _onMapTap,
          ),
          children: [
            TileLayer(
              urlTemplate: _useSatellite
                  ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
                  : 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
              userAgentPackageName: 'com.asbpa.dashboard',
              maxZoom: 19,
            ),
            PolygonLayer<County>(
              hitNotifier: _hitNotifier,
              polygons: _counties.map((county) {
                final isHovered = _hoveredCounty?.key == county.key;
                final baseColor =
                    _stateColors[county.stateCode] ?? Colors.grey;
                return Polygon<County>(
                  points: county.outerRing,
                  color: isHovered
                      ? baseColor.withValues(alpha: 0.55)
                      : baseColor.withValues(alpha: 0.25),
                  borderColor: isHovered
                      ? Colors.white
                      : baseColor.withValues(alpha: 0.7),
                  borderStrokeWidth: isHovered ? 2.0 : 0.8,
                  hitValue: county,
                );
              }).toList(),
            ),
            const RichAttributionWidget(
              attributions: [
                TextSourceAttribution('OpenStreetMap contributors'),
                TextSourceAttribution('ASBPA MHRI Analysis'),
              ],
            ),
          ],
        ),
        // Hover tooltip — only shown when hovering over a county polygon
        if (_hoveredCounty != null)
          Positioned(
            left: tipLeft,
            top: tipTop,
            child: IgnorePointer(
              child: Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                decoration: BoxDecoration(
                  color: const Color(0xFF0D1B2A).withValues(alpha: 0.92),
                  border: Border.all(
                    color: _stateColors[_hoveredCounty!.stateCode] ??
                        Colors.white24,
                  ),
                  borderRadius: BorderRadius.circular(6),
                  boxShadow: const [
                    BoxShadow(color: Colors.black38, blurRadius: 6),
                  ],
                ),
                child: Text(
                  _hoveredCounty!.displayName,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 13,
                    fontWeight: FontWeight.w500,
                  ),
                ),
              ),
            ),
          ),
      ],
    );
  }
}
