import 'package:flutter/material.dart';
import '../models/county.dart';

class CountyDetailScreen extends StatelessWidget {
  final County county;

  const CountyDetailScreen({super.key, required this.county});

  static const Map<String, Color> _stateColors = {
    'CA': Color(0xFF1565C0),
    'OR': Color(0xFF2E7D32),
    'WA': Color(0xFFE65100),
  };

  static const Map<String, String> _scoreDescriptions = {
    'H': 'Exposure to natural coastal hazards including sea level rise, flooding, erosion, and extreme events.',
    'E': 'Degree of exposure based on population, land use, infrastructure, and assets in the coastal zone.',
    'S': 'Susceptibility of people and assets to harm, including vulnerable populations and critical assets in the LECZ.',
    'AC': 'Adaptive capacity based on socioeconomic indicators: education, income, employment, and emergency resources.',
    'MHRI': 'Multi-Hazard Resilience Index — composite score integrating Hazard, Exposure, Susceptibility, and Adaptive Capacity.',
  };

  @override
  Widget build(BuildContext context) {
    final stateColor = _stateColors[county.stateCode] ?? const Color(0xFF1565C0);

    return Scaffold(
      backgroundColor: const Color(0xFF0D1B2A),
      appBar: AppBar(
        backgroundColor: const Color(0xFF0D1B2A),
        foregroundColor: Colors.white,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back),
          onPressed: () => Navigator.pop(context),
        ),
        title: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              county.displayName,
              style: const TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w600,
                color: Colors.white,
              ),
            ),
            Text(
              'Multi-Hazard Resilience Index',
              style: TextStyle(
                fontSize: 11,
                color: Colors.white.withValues(alpha: 0.6),
              ),
            ),
          ],
        ),
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(3),
          child: Container(
            height: 3,
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: [stateColor, stateColor.withValues(alpha: 0.0)],
              ),
            ),
          ),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 960),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Header info bar
                _buildHeaderBar(stateColor),
                const SizedBox(height: 12),
                // Score grid: H, E, S, AC in 2 columns
                _buildScoreGrid(context),
                const SizedBox(height: 12),
                // MHRI full-width card
                _buildScoreCard(context, County.scoreTypes[4], fullWidth: true),
                const SizedBox(height: 16),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildHeaderBar(Color stateColor) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      decoration: BoxDecoration(
        color: stateColor.withValues(alpha: 0.15),
        border: Border.all(color: stateColor.withValues(alpha: 0.4)),
        borderRadius: BorderRadius.circular(10),
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
            decoration: BoxDecoration(
              color: stateColor,
              borderRadius: BorderRadius.circular(6),
            ),
            child: Text(
              county.stateCode,
              style: const TextStyle(
                color: Colors.white,
                fontWeight: FontWeight.bold,
                fontSize: 13,
              ),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  county.displayName,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 15,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                const SizedBox(height: 2),
                const Text(
                  'Click any score map to view full size',
                  style: TextStyle(color: Colors.white54, fontSize: 11),
                ),
              ],
            ),
          ),
          const Icon(Icons.location_on, color: Colors.white38, size: 20),
        ],
      ),
    );
  }

  Widget _buildScoreGrid(BuildContext context) {
    // First 4 scores in 2x2 grid
    final gridScores = County.scoreTypes.take(4).toList();
    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2,
        mainAxisSpacing: 12,
        crossAxisSpacing: 12,
        mainAxisExtent: 310, // fixed tile height — avoids too-tall tiles on wide screens
      ),
      itemCount: gridScores.length,
      itemBuilder: (context, i) => _buildScoreCard(context, gridScores[i]),
    );
  }

  Widget _buildScoreCard(
    BuildContext context,
    Map<String, String> scoreType, {
    bool fullWidth = false,
  }) {
    final code = scoreType['code']!;
    final label = scoreType['label']!;
    final imagePath = county.scoreImagePath(code);
    final description = _scoreDescriptions[code] ?? '';

    final cardColor = _scoreCardColor(code);

    return GestureDetector(
      onTap: () => _showFullscreenImage(context, imagePath, label),
      child: Container(
        decoration: BoxDecoration(
          color: const Color(0xFF132232),
          border: Border.all(color: cardColor.withValues(alpha: 0.4)),
          borderRadius: BorderRadius.circular(10),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          mainAxisSize: MainAxisSize.min,
          children: [
            // Card header
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              decoration: BoxDecoration(
                color: cardColor.withValues(alpha: 0.2),
                borderRadius:
                    const BorderRadius.vertical(top: Radius.circular(9)),
              ),
              child: Row(
                children: [
                  Container(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                    decoration: BoxDecoration(
                      color: cardColor,
                      borderRadius: BorderRadius.circular(4),
                    ),
                    child: Text(
                      code,
                      style: const TextStyle(
                        color: Colors.white,
                        fontWeight: FontWeight.bold,
                        fontSize: 11,
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      label,
                      style: const TextStyle(
                        color: Colors.white,
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                      ),
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                  const Icon(Icons.zoom_in, color: Colors.white38, size: 16),
                ],
              ),
            ),
            // Image — fixed height avoids Expanded inside unbounded Column
            SizedBox(
              height: fullWidth ? 320 : 200,
              child: ClipRRect(
                borderRadius: const BorderRadius.vertical(
                  bottom: Radius.circular(9),
                ),
                child: Image.asset(
                  imagePath,
                  fit: BoxFit.contain,
                  errorBuilder: (_, e, stack) => Container(
                    color: const Color(0xFF0D1B2A),
                    child: const Center(
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Icon(Icons.image_not_supported,
                              color: Colors.white24, size: 32),
                          SizedBox(height: 6),
                          Text('No image',
                              style: TextStyle(
                                  color: Colors.white38, fontSize: 11)),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            ),
            // Description
            Padding(
              padding: const EdgeInsets.fromLTRB(10, 6, 10, 10),
              child: Text(
                description,
                style: const TextStyle(color: Colors.white54, fontSize: 10),
                maxLines: fullWidth ? 2 : 3,
                overflow: TextOverflow.ellipsis,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Color _scoreCardColor(String code) {
    return switch (code) {
      'H' => const Color(0xFFB71C1C),
      'E' => const Color(0xFFE65100),
      'S' => const Color(0xFF6A1B9A),
      'AC' => const Color(0xFF1B5E20),
      'MHRI' => const Color(0xFF0D47A1),
      _ => const Color(0xFF37474F),
    };
  }

  void _showFullscreenImage(
      BuildContext context, String imagePath, String title) {
    showDialog(
      context: context,
      builder: (_) => Dialog(
        backgroundColor: const Color(0xFF0D1B2A),
        insetPadding: const EdgeInsets.all(16),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            // Dialog header
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 12, 8, 8),
              child: Row(
                children: [
                  Expanded(
                    child: Text(
                      '${county.displayName} — $title',
                      style: const TextStyle(
                          color: Colors.white, fontWeight: FontWeight.w600),
                    ),
                  ),
                  IconButton(
                    icon: const Icon(Icons.close, color: Colors.white70),
                    onPressed: () => Navigator.pop(context),
                  ),
                ],
              ),
            ),
            const Divider(color: Colors.white12, height: 1),
            // Full image
            ConstrainedBox(
              constraints: BoxConstraints(
                maxHeight: MediaQuery.of(context).size.height * 0.75,
                maxWidth: MediaQuery.of(context).size.width * 0.9,
              ),
              child: InteractiveViewer(
                child: Image.asset(
                  imagePath,
                  fit: BoxFit.contain,
                  errorBuilder: (_, e, stack) => const Padding(
                    padding: EdgeInsets.all(32),
                    child: Text('Image not found',
                        style: TextStyle(color: Colors.white54)),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 12),
          ],
        ),
      ),
    );
  }
}
