/**
 * California Investor-Owned Utility (IOU) Rate Data
 *
 * This file contains hardcoded rate structures for California's 8 investor-owned utilities.
 * Rates are organized by utility, with each utility having multiple plans (standard and EV rates).
 *
 * Data Structure:
 * - Each utility has a 'name' (abbreviation) and 'plans' array
 * - Each plan has: name, isEV flag, isTOU flag, and seasonal rates
 * - Seasonal rates (summer/winter) contain period arrays with:
 *   - name: Period name (Off-Peak, Peak, etc.)
 *   - rate: Rate in $/kWh (decimal format, e.g., 0.35 = $0.35/kWh)
 *   - starttime: Start time in military format (0-2400, e.g., 1600 = 4:00 PM)
 *   - endtime: End time in military format (0-2400)
 *
 * Last Updated: December 2024
 * Data Sources: Utility websites, CPUC filings, OpenEI database
 */

export const IOUs = {
  'Pacific Gas and Electric Co': {
    name: 'PG&E',
    plans: [
      {
        name: 'E-TOU-C (Time-of-Use)',
        isEV: false,
        isTOU: true,
        seasons: {
          summer: { // June - September
            periods: [
              { name: 'Off-Peak', rate: 0.38, starttime: 0, endtime: 1500 },
              { name: 'Off-Peak', rate: 0.38, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.54, starttime: 1600, endtime: 2100 }
            ]
          },
          winter: { // October - May
            periods: [
              { name: 'Off-Peak', rate: 0.37, starttime: 0, endtime: 1600 },
              { name: 'Off-Peak', rate: 0.37, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.42, starttime: 1600, endtime: 2100 }
            ]
          }
        }
      },
      {
        name: 'EV2-A (Electric Vehicle)',
        isEV: true,
        isTOU: true,
        seasons: {
          summer: {
            periods: [
              { name: 'Off-Peak', rate: 0.31, starttime: 0, endtime: 1500 },
              { name: 'Off-Peak', rate: 0.31, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.50, starttime: 1600, endtime: 2100 }
            ]
          },
          winter: {
            periods: [
              { name: 'Off-Peak', rate: 0.29, starttime: 0, endtime: 1500 },
              { name: 'Off-Peak', rate: 0.29, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.39, starttime: 1600, endtime: 2100 }
            ]
          }
        }
      }
    ]
  },
  'Southern California Edison Co': {
    name: 'SCE',
    plans: [
      {
        name: 'TOU-D-4-9PM',
        isEV: false,
        isTOU: true,
        seasons: {
          summer: { // June - September
            periods: [
              { name: 'Off-Peak', rate: 0.33, starttime: 0, endtime: 1600 },
              { name: 'Off-Peak', rate: 0.33, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.54, starttime: 1600, endtime: 2100 }
            ]
          },
          winter: {
            periods: [
              { name: 'Off-Peak', rate: 0.32, starttime: 0, endtime: 1600 },
              { name: 'Off-Peak', rate: 0.32, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.42, starttime: 1600, endtime: 2100 }
            ]
          }
        }
      },
      {
        name: 'TOU-EV-1',
        isEV: true,
        isTOU: true,
        seasons: {
          summer: {
            periods: [
              { name: 'Super Off-Peak', rate: 0.19, starttime: 0, endtime: 900 },
              { name: 'Off-Peak', rate: 0.31, starttime: 900, endtime: 1600 },
              { name: 'Off-Peak', rate: 0.31, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.49, starttime: 1600, endtime: 2100 }
            ]
          },
          winter: {
            periods: [
              { name: 'Super Off-Peak', rate: 0.18, starttime: 0, endtime: 900 },
              { name: 'Off-Peak', rate: 0.29, starttime: 900, endtime: 1600 },
              { name: 'Off-Peak', rate: 0.29, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.39, starttime: 1600, endtime: 2100 }
            ]
          }
        }
      }
    ]
  },
  'San Diego Gas & Electric': {
    name: 'SDG&E',
    plans: [
      {
        name: 'TOU-DR',
        isEV: false,
        isTOU: true,
        seasons: {
          summer: { // June - October
            periods: [
              { name: 'Super Off-Peak', rate: 0.31, starttime: 0, endtime: 600 },
              { name: 'Off-Peak', rate: 0.42, starttime: 600, endtime: 1600 },
              { name: 'Off-Peak', rate: 0.42, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.68, starttime: 1600, endtime: 2100 }
            ]
          },
          winter: {
            periods: [
              { name: 'Super Off-Peak', rate: 0.29, starttime: 0, endtime: 600 },
              { name: 'Off-Peak', rate: 0.39, starttime: 600, endtime: 1600 },
              { name: 'Off-Peak', rate: 0.39, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.52, starttime: 1600, endtime: 2100 }
            ]
          }
        }
      },
      {
        name: 'EV-TOU-5',
        isEV: true,
        isTOU: true,
        seasons: {
          summer: {
            periods: [
              { name: 'Super Off-Peak', rate: 0.25, starttime: 0, endtime: 600 },
              { name: 'Off-Peak', rate: 0.35, starttime: 600, endtime: 1600 },
              { name: 'Off-Peak', rate: 0.35, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.62, starttime: 1600, endtime: 2100 }
            ]
          },
          winter: {
            periods: [
              { name: 'Super Off-Peak', rate: 0.23, starttime: 0, endtime: 600 },
              { name: 'Off-Peak', rate: 0.32, starttime: 600, endtime: 1600 },
              { name: 'Off-Peak', rate: 0.32, starttime: 2100, endtime: 2400 },
              { name: 'Peak', rate: 0.46, starttime: 1600, endtime: 2100 }
            ]
          }
        }
      }
    ]
  },
  'Sacramento Municipal Utility District': {
    name: 'SMUD',
    plans: [
      {
        name: 'Time-of-Day Rate 5-8pm (Residential)',
        isEV: false,
        isTOU: true,
        seasons: {
          summer: { // June - September
            periods: [
              { name: 'Off-Peak', rate: 0.1344, starttime: 0, endtime: 1700 },
              { name: 'Off-Peak', rate: 0.1344, starttime: 2000, endtime: 2400 },
              { name: 'Peak', rate: 0.2844, starttime: 1700, endtime: 2000 }
            ]
          },
          winter: { // October - May
            periods: [
              { name: 'Off-Peak', rate: 0.1187, starttime: 0, endtime: 1700 },
              { name: 'Off-Peak', rate: 0.1187, starttime: 2000, endtime: 2400 },
              { name: 'Peak', rate: 0.1874, starttime: 1700, endtime: 2000 }
            ]
          }
        }
      },
      {
        name: 'EV Rate',
        isEV: true,
        isTOU: true,
        seasons: {
          summer: {
            periods: [
              { name: 'Super Off-Peak', rate: 0.0917, starttime: 0, endtime: 1200 },
              { name: 'Mid-Peak', rate: 0.1534, starttime: 1200, endtime: 1700 },
              { name: 'Mid-Peak', rate: 0.1534, starttime: 2000, endtime: 2400 },
              { name: 'Peak', rate: 0.2649, starttime: 1700, endtime: 2000 }
            ]
          },
          winter: {
            periods: [
              { name: 'Super Off-Peak', rate: 0.0897, starttime: 0, endtime: 1200 },
              { name: 'Mid-Peak', rate: 0.1215, starttime: 1200, endtime: 1700 },
              { name: 'Mid-Peak', rate: 0.1215, starttime: 2000, endtime: 2400 },
              { name: 'Peak', rate: 0.1724, starttime: 1700, endtime: 2000 }
            ]
          }
        }
      }
    ]
  },
  'Los Angeles Department of Water and Power': {
    name: 'LADWP',
    plans: [
      {
        name: 'TOU-R (Residential TOU)',
        isEV: false,
        isTOU: true,
        seasons: {
          summer: { // June - September
            periods: [
              { name: 'Low-Peak', rate: 0.1795, starttime: 0, endtime: 1000 },
              { name: 'Mid-Peak', rate: 0.2244, starttime: 1000, endtime: 1700 },
              { name: 'High-Peak', rate: 0.3142, starttime: 1700, endtime: 2000 },
              { name: 'Mid-Peak', rate: 0.2244, starttime: 2000, endtime: 2100 },
              { name: 'Low-Peak', rate: 0.1795, starttime: 2100, endtime: 2400 }
            ]
          },
          winter: {
            periods: [
              { name: 'Low-Peak', rate: 0.1615, starttime: 0, endtime: 1000 },
              { name: 'Mid-Peak', rate: 0.1974, starttime: 1000, endtime: 1700 },
              { name: 'High-Peak', rate: 0.2642, starttime: 1700, endtime: 2000 },
              { name: 'Mid-Peak', rate: 0.1974, starttime: 2000, endtime: 2100 },
              { name: 'Low-Peak', rate: 0.1615, starttime: 2100, endtime: 2400 }
            ]
          }
        }
      },
      {
        name: 'EV-1 (Electric Vehicle)',
        isEV: true,
        isTOU: true,
        seasons: {
          summer: {
            periods: [
              { name: 'Off-Peak', rate: 0.1395, starttime: 0, endtime: 900 },
              { name: 'Mid-Peak', rate: 0.1944, starttime: 900, endtime: 1400 },
              { name: 'Off-Peak', rate: 0.1395, starttime: 2100, endtime: 2400 },
              { name: 'High-Peak', rate: 0.2842, starttime: 1400, endtime: 2100 }
            ]
          },
          winter: {
            periods: [
              { name: 'Off-Peak', rate: 0.1215, starttime: 0, endtime: 900 },
              { name: 'Mid-Peak', rate: 0.1674, starttime: 900, endtime: 1400 },
              { name: 'Off-Peak', rate: 0.1215, starttime: 2100, endtime: 2400 },
              { name: 'High-Peak', rate: 0.2342, starttime: 1400, endtime: 2100 }
            ]
          }
        }
      }
    ]
  },

  // NEW IOUs - Phase 2: Researched January 2026
  'PacifiCorp': {
    name: 'PacifiCorp',
    plans: [
      {
        name: 'Schedule 1 - Residential Service',
        isEV: false,
        isTOU: false,
        seasons: {
          summer: { // June - September (approximate)
            periods: [
              { name: 'Standard', rate: 0.17, starttime: 0, endtime: 2400 }
            ]
          },
          winter: { // October - May (approximate)
            periods: [
              { name: 'Standard', rate: 0.17, starttime: 0, endtime: 2400 }
            ]
          }
        },
        rateSource: 'PacifiCorp 2024 CA Annual Report (~$0.17/kWh)',
        lastUpdated: '2026-01',
        disclaimer: 'Rate based on annual average. Contact PacifiCorp (Pacific Power) for current detailed rates.'
      }
    ]
  },
  'Bear Valley Electric Service': {
    name: 'BVES',
    plans: [
      {
        name: 'Schedule DE - Domestic Electric Service',
        isEV: false,
        isTOU: false,
        seasons: {
          summer: { // June - September
            periods: [
              { name: 'Standard', rate: 0.38, starttime: 0, endtime: 2400 }
            ]
          },
          winter: { // October - May
            periods: [
              { name: 'Standard', rate: 0.35, starttime: 0, endtime: 2400 }
            ]
          }
        },
        rateSource: 'Estimated based on 2025 rate increase (22%) and typical small IOU rates',
        lastUpdated: '2026-01',
        disclaimer: 'Rate is estimated. New Base Service Charge (BSC) structure effective Q1 2026. Contact BVES for current rates.'
      }
    ]
  },
  'Liberty Utilities': {
    name: 'Liberty',
    plans: [
      {
        name: 'D-1 Domestic Service',
        isEV: false,
        isTOU: false,
        seasons: {
          summer: { // June - September (approximate)
            periods: [
              { name: 'Standard', rate: 0.36, starttime: 0, endtime: 2400 }
            ]
          },
          winter: { // October - May (approximate)
            periods: [
              { name: 'Standard', rate: 0.33, starttime: 0, endtime: 2400 }
            ]
          }
        },
        rateSource: 'Estimated based on 2025 revenue increase (19%) and typical small IOU rates',
        lastUpdated: '2026-01',
        disclaimer: 'Rate is estimated. TOU rates also available. Contact Liberty Utilities for current detailed rates.'
      },
      {
        name: 'D-1 TOU (Time-of-Use)',
        isEV: false,
        isTOU: true,
        seasons: {
          summer: {
            periods: [
              { name: 'Off-Peak', rate: 0.30, starttime: 0, endtime: 1600 },
              { name: 'Peak', rate: 0.48, starttime: 1600, endtime: 2100 },
              { name: 'Off-Peak', rate: 0.30, starttime: 2100, endtime: 2400 }
            ]
          },
          winter: {
            periods: [
              { name: 'Off-Peak', rate: 0.28, starttime: 0, endtime: 1600 },
              { name: 'Peak', rate: 0.44, starttime: 1600, endtime: 2100 },
              { name: 'Off-Peak', rate: 0.28, starttime: 2100, endtime: 2400 }
            ]
          }
        },
        rateSource: 'Estimated TOU structure based on typical utility patterns',
        lastUpdated: '2026-01',
        disclaimer: 'Rate is estimated. Contact Liberty Utilities for current TOU rate details.'
      }
    ]
  }
};
