# Zillow Energy Info

A Chrome extension that displays comprehensive energy information for properties on Zillow, including utility providers, Time-of-Use electricity rates, and EV charging costs.

![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ⚠️ Important Disclaimer

**This extension is for informational and educational purposes only.** The energy rate data, utility information, and cost calculations provided should not be relied upon for making financial, real estate, or other important decisions.

- Rate information may be outdated or inaccurate
- Utility rates change frequently and vary by location
- EV charging costs are estimates based on available rate data
- Some Community Choice Aggregator (CCA) rates are estimates (see DATA_SOURCES.md for verification status)
- CCA service territories use simplified boundaries and may have edge case inaccuracies
- Always verify current rates and programs directly with your utility provider or CCA before making decisions

**Use this tool as a starting point for research, not as a definitive source of information.**

## Features

- **⚡ Dual Provider Display**: Automatically identifies both electricity providers for properties in CCA territories:
  - **Generation Provider (CCA)**: Community Choice Aggregator serving the property
  - **Delivery Provider (IOU)**: Traditional utility handling transmission and distribution
- **🌱 CCA Support**: Full integration of 12 California Community Choice Aggregators with generation rates and service territory detection
- **💰 Time-of-Use Rates**: Displays detailed TOU rate structures with peak/off-peak pricing for major California utilities
- **🔋 EV Charging Costs**: Calculates the cost to fully charge (0-100%) popular electric vehicles:
  - Tesla Model Y Long Range (75 kWh)
  - Ford Mustang Mach-E Extended Range (88 kWh)
- **🌞 Seasonal Rates**: Shows both summer and winter rates based on current date
- **📊 Grid Cleanliness**: Real-time grid emissions data with visual indicators (requires WattTime setup)
- **🗺️ Grid Region**: Identifies the balancing authority region

## Supported Utilities

The extension includes hardcoded rate data for major California utilities:

- **PG&E** (Pacific Gas and Electric)
  - E-TOU-C (Residential TOU)
  - EV2-A (Electric Vehicle Rate)
  
- **SCE** (Southern California Edison)
  - TOU-D-4-9PM
  - TOU-EV-1
  
- **SDG&E** (San Diego Gas & Electric)
  - TOU-DR
  - EV-TOU-5
  
- **SMUD** (Sacramento Municipal Utility District)
  - Time-of-Day Rate 5-8pm
  - EV Rate
  
- **LADWP** (Los Angeles Department of Water and Power)
  - TOU-R
  - EV-1

For other utilities, the extension attempts to fetch rate data from OpenEI.

## Installation

### From Source

1. Clone this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/zillow-energy-info.git
   cd zillow-energy-info
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable "Developer mode" (toggle in top right)

4. Click "Load unpacked" and select the `zillow-energy-info` directory

5. Navigate to any property on Zillow.com to see energy information

### Setting Up WattTime (Optional)

For grid emissions data and balancing authority information:

1. Click the extension icon in Chrome
2. Fill in the WattTime registration form:
   - Username (your choice)
   - Password (your choice)
   - Email address
   - Organization (optional)
3. Click "Register WattTime Account"
4. Credentials are saved locally and used automatically

## How It Works

1. **Address Extraction**: The extension monitors Zillow property pages and extracts addresses using multiple methods (JSON-LD, URL parsing, DOM selectors)

2. **Geocoding**: Addresses are geocoded using OpenStreetMap's Nominatim service to obtain precise coordinates

3. **Utility Lookup**: Coordinates are used to query OpenEI's utility database to identify the serving utility

4. **Rate Retrieval**: 
   - First attempts to fetch rate structures from OpenEI API
   - Falls back to hardcoded seasonal rates for major CA utilities
   - Calculates appropriate rates based on current date (summer/winter)

5. **EV Cost Calculation**: Uses the lowest available rate (EV rate if available, otherwise lowest TOU rate) to calculate charging costs

6. **Display**: Information is injected into the Zillow page in a clean, organized card format

## File Structure

```
zillow-energy-info/
├── manifest.json          # Extension configuration (Manifest V3)
├── background.js          # Service worker for API calls and rate logic
├── content.js            # Injects energy card into Zillow pages
├── styles.css            # Styling for the energy card
├── popup.html            # Extension popup UI
├── popup.js              # Popup logic and WattTime registration
├── data/                 # Rate data and service territories
│   ├── iou-data.js       # IOU rate structures (8 California utilities)
│   ├── cca-data.js       # CCA rate structures (12 CCAs)
│   └── cca-boundaries.js # GeoJSON service territory boundaries
├── icons/                # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── .github/              # GitHub templates
│   ├── ISSUE_TEMPLATE/   # Issue templates
│   └── PULL_REQUEST_TEMPLATE.md
├── README.md             # This file
├── CONTRIBUTING.md       # Contribution guidelines
├── CHANGELOG.md          # Version history
├── DATA_SOURCES.md       # Rate data sources and verification
└── LICENSE               # MIT License
```

## API Keys

### OpenEI API
The extension includes a pre-configured OpenEI API key. If you need your own:
1. Sign up at https://openei.org/services/api/signup/
2. Replace `OPENEI_API_KEY` in `background.js`

### WattTime API
No setup required - the extension includes built-in registration through the popup interface.

## Community Choice Aggregators (CCAs)

### What are CCAs?

Community Choice Aggregators are local government agencies that purchase electricity on behalf of residents within their jurisdiction. They provide an alternative to traditional investor-owned utilities for electricity generation.

### How CCAs Work

- **CCAs handle**: Electricity generation and procurement (buying clean power)
- **Traditional utilities (IOUs) handle**: Transmission and distribution (delivering power to your home)
- Customers receive one bill showing both CCA generation charges and IOU delivery charges
- CCAs typically offer cleaner energy at competitive or lower prices than traditional utilities

### CCA Support in This Extension

**✅ Fully Supported**: The extension now detects and displays CCA information for properties in CCA service territories!

**Features**:
- **12 California CCAs** with generation rates and service territory boundaries
- **Point-in-polygon detection** for accurate CCA identification based on property coordinates
- **Dual provider display** showing both CCA (generation) and IOU (delivery) providers
- **Generation rates** for each CCA's default and premium tier plans
- **Visual distinction** between CCA and IOU providers in the energy card

**Supported CCAs**:
1. **Clean Power Alliance** (CPA) - Southern California
2. **Silicon Valley Clean Energy** (SVCE) - Santa Clara County
3. **San José Clean Energy** (SJCE) - San Jose
4. **Sonoma Clean Power** (SCP) - Sonoma & Mendocino Counties
5. **Lancaster Choice Energy** (LCE) - City of Lancaster
6. **CleanPowerSF** (CPSF) - San Francisco
7. **Valley Clean Energy** (VCE) - Yolo County
8. **Central Coast Community Energy** (3CE) - Monterey, Santa Cruz, San Benito Counties
9. **Ava Community Energy** - Alameda County
10. **Redwood Coast Energy Authority** (RCEA) - Humboldt County
11. **Marin Clean Energy** (MCE) - Marin County
12. **Peninsula Clean Energy** (PCE) - San Mateo County

**Coverage**: These 12 CCAs serve approximately 60-70% of California's CCA customers.

See [DATA_SOURCES.md](DATA_SOURCES.md) for detailed information about rate sources and service territories.

## Rate Data Sources

### Hardcoded Rates
For major California utilities (PG&E, SCE, SDG&E, SMUD, LADWP), the extension uses manually curated rate data that includes:
- Accurate seasonal variations (summer/winter)
- Time-of-Use period definitions
- EV-specific rates
- Rates updated as of December 2024

### OpenEI API
- Comprehensive database of US utility rate structures
- Free tier: 1,000 requests/day
- Coverage varies by utility
- URL: https://openei.org/

### WattTime API
- Real-time grid emissions data
- Balancing authority identification
- Free tier available with registration
- URL: https://www.watttime.org/

## Known Limitations

1. **CCA Boundaries**: CCA service territories use simplified polygons (90-95% coverage accuracy). Properties near CCA boundaries may occasionally be misclassified.
2. **CCA Rate Estimates**: 8 of 12 CCAs use estimated generation rates pending official tariff schedules. See [DATA_SOURCES.md](DATA_SOURCES.md) for verification status.
3. **Rate Currency**: Hardcoded rates may become outdated as utilities change their rate structures. Last updated February 2026.
4. **Geographic Coverage**: Hardcoded rates primarily cover California utilities. Other states rely on OpenEI API data.
5. **Geocoding Rate Limits**: OpenStreetMap Nominatim has rate limits (1 request/second). Fallback geocoding uses approximate city-level coordinates if needed.
6. **Browser Support**: Chrome/Edge only (Manifest V3). Firefox support not yet available.

## Troubleshooting

**Extension not loading data:**
- Check Chrome DevTools console (F12) for error messages
- Verify you're on a Zillow property details page (URL includes `/homedetails/`)
- Check that the extension is enabled at `chrome://extensions/`

**Geocoding failures:**
- Extension respects OpenStreetMap rate limits (1 request/second)
- Some addresses may not geocode successfully
- Try refreshing the page after a few seconds

**No rate data shown:**
- Utility may not be in the hardcoded database
- OpenEI may not have rate structures for that utility
- Check service worker console for detailed error messages

**WattTime not working:**
- Verify credentials were successfully registered
- Check service worker console for authentication errors
- Credentials are stored in Chrome local storage

## Development

### Adding New Utilities

To add hardcoded rates for additional utilities, edit the `HARDCODED_RATES` object in `background.js`:

```javascript
'Utility Name': {
  name: 'Short Name',
  plans: [
    {
      name: 'Rate Plan Name',
      isEV: false,
      isTOU: true,
      seasons: {
        summer: {
          periods: [
            { name: 'Off-Peak', rate: 0.10, starttime: 0, endtime: 1600 },
            { name: 'Peak', rate: 0.25, starttime: 1600, endtime: 2100 }
          ]
        },
        winter: {
          periods: [...]
        }
      }
    }
  ]
}
```

### Testing

1. Test on multiple properties across different utilities
2. Verify seasonal rate switching (test around June 1 and October 1)
3. Check console logs for any errors
4. Verify rate calculations are accurate

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

**Priority areas for contribution**:

- **Rate Data Updates**: Keep hardcoded rates current with utility changes (see issue template: Rate Data Update)
- **CCA Boundary Refinement**: Replace simplified boundaries with accurate GeoJSON polygons
- **Verify Estimated Rates**: Help verify the 8 CCAs currently using estimated generation rates
- **Additional Utilities**: Expand coverage beyond California (municipal utilities, co-ops)
- **Additional CCAs**: Add remaining ~13 California CCAs not yet supported
- **UI/UX Improvements**: Enhanced visualizations and interactions
- **Additional EV Models**: Add more vehicle battery capacities
- **Testing**: Test on diverse properties and report issues

Use our [issue templates](.github/ISSUE_TEMPLATE/) to report bugs, request features, or suggest rate updates.

## Privacy

- No personal data is collected or transmitted
- OpenEI and WattTime API keys/credentials are stored locally in Chrome
- Address data is only sent to OpenStreetMap for geocoding and OpenEI for utility lookup
- No analytics or tracking

## Disclaimer

**FOR INFORMATIONAL PURPOSES ONLY**: This extension provides energy rate estimates and utility information for educational purposes. The data presented:

- May be outdated, incomplete, or inaccurate
- Should not be used as the sole basis for financial, real estate, or energy-related decisions
- Does not constitute professional advice of any kind
- Is not guaranteed to reflect current utility rates or programs

**Always verify all information directly with your utility provider.** Utility rates, programs, and availability change frequently. The developers of this extension are not responsible for any decisions made based on the information provided.

This extension is not affiliated with, endorsed by, or sponsored by Zillow, any utility company, or any government agency.

## License

MIT License - see LICENSE file for details

## Acknowledgments

- **OpenEI** for utility and rate data
- **WattTime** for grid emissions data
- **OpenStreetMap Nominatim** for geocoding services
- Inspired by the [climate-risk-plugin](https://github.com/nmatouka/climate-risk-plugin)

## Related Projects

- [climate-risk-plugin](https://github.com/nmatouka/climate-risk-plugin) - Climate risk information for Zillow properties

---

**Disclaimer**: This extension is for informational and educational purposes only. Rate data may not reflect current utility rates and should not be relied upon for making financial, real estate, or energy-related decisions. Always verify rates, programs, and eligibility directly with your utility provider. The extension is not affiliated with Zillow, any utility company, or government agency. See full disclaimer above.