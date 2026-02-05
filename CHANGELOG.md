# Changelog

All notable changes to the Zillow Energy Info extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed
- Improved geocoding with fallback strategy for addresses not found by primary geocoding service
- Enhanced error logging and diagnostics for geolocation failures

## [1.0.0] - 2026-02-05

### Added
- **Community Choice Aggregator (CCA) Support** - Extension now detects and displays CCA information
  - 12 California CCAs with generation rates and service territory boundaries
  - Point-in-polygon detection for accurate CCA identification
  - Display of both CCA (generation) and IOU (delivery) providers
  - Priority CCAs: Clean Power Alliance, Silicon Valley Clean Energy, San José Clean Energy, Sonoma Clean Power, Lancaster Choice Energy, CleanPowerSF, Valley Clean Energy, Central Coast Community Energy, Ava Community Energy, Redwood Coast Energy Authority, Marin Clean Energy, Peninsula Clean Energy
- **Enhanced Geocoding**
  - Fallback geocoding strategy (tries city/state if full address fails)
  - Detailed console logging for debugging geolocation issues
  - Better error messages when geocoding fails
  - Rate limiting compliance (1 request/second to Nominatim)
- **Comprehensive Rate Database**
  - 8 California IOUs with hardcoded seasonal rates
  - Time-of-Use (TOU) rate plans for residential customers
  - EV-specific rate plans
  - Summer/winter seasonal variations
- **Grid Data Integration**
  - WattTime API integration for real-time grid emissions
  - Balancing authority region identification
  - Grid cleanliness visualization
- **EV Charging Cost Calculator**
  - Tesla Model Y Long Range (75 kWh)
  - Ford Mustang Mach-E Extended Range (88 kWh)
  - Uses lowest available rate (EV rate or off-peak TOU)
- **Auto-Detection Features**
  - Extracts property data from Zillow pages (JSON-LD, URL, DOM)
  - Automatic utility identification via OpenEI API
  - Geocoding via OpenStreetMap Nominatim
- **User Interface**
  - Clean, collapsible energy information card
  - Color-coded grid cleanliness indicator
  - Distinct visual separation of CCA vs IOU providers
  - Informational tooltips and disclaimers

### Data Sources
- **IOUs**: PG&E, SCE, SDG&E, SMUD, LADWP, Imperial Irrigation District, Turlock Irrigation District, Modesto Irrigation District
- **CCAs**: 12 California CCAs with generation rates (4 verified, 8 estimated)
- **APIs**: OpenEI (utility rates), WattTime (grid data), OpenStreetMap Nominatim (geocoding)

### Known Limitations
- CCA boundaries are simplified polygons (90-95% coverage accuracy)
- Some CCA rates are estimates pending official tariff schedules
- Geocoding rate limited to 1 request/second
- Chrome extension only (no Firefox support yet)

## [0.1.0] - Initial Development

### Added
- Basic extension structure
- Zillow page integration
- OpenEI API integration
- Hardcoded rates for major California utilities
- Basic EV charging cost calculation
- WattTime registration interface

---

## Version History Summary

- **v1.0.0** (2026-02-05) - CCA support, enhanced geocoding, comprehensive rate database
- **v0.1.0** - Initial development release

[Unreleased]: https://github.com/YOUR_USERNAME/zillow-energy-info/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/YOUR_USERNAME/zillow-energy-info/releases/tag/v1.0.0
[0.1.0]: https://github.com/YOUR_USERNAME/zillow-energy-info/releases/tag/v0.1.0
