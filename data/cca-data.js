/**
 * California Community Choice Aggregator (CCA) Data
 *
 * This file contains CCA definitions and their generation rates.
 * CCAs layer on top of investor-owned utilities (IOUs) - the CCA handles
 * electricity generation/procurement while the IOU handles transmission/delivery.
 *
 * Data Structure:
 * - name: CCA abbreviation
 * - underlyingIOU: Full name of the IOU that provides transmission/delivery (must match key in iou-data.js)
 * - territory: Key that maps to boundary data in cca-boundaries.js
 * - plans: Array of rate plans (typically multiple tiers like "Light Green", "Deep Green", etc.)
 *   - name: Plan name with renewable percentage
 *   - generationRate: CCA's generation-only rate in $/kWh (does NOT include IOU delivery charges)
 *   - isDefault: Boolean indicating if this is the default plan customers are enrolled in
 *   - renewable Percentage: Percentage of renewable energy in this plan
 *
 * Note: Customer's total rate = CCA generation rate + IOU delivery rate
 *
 * Last Updated: January 2026
 * Data Sources: Individual CCA websites, CalCCA, CPUC filings
 */

export const CCAs = {
  // PHASE 1: Test CCAs for initial implementation
  'Marin Clean Energy': {
    name: 'MCE',
    underlyingIOU: 'Pacific Gas and Electric Co',
    territory: 'marin-clean-energy',
    website: 'https://www.mcecleanenergy.org/',
    plans: [
      {
        name: 'Light Green (50% renewable)',
        generationRate: 0.082,  // Generation only, as of 2024
        isDefault: true,
        renewablePercentage: 50
      },
      {
        name: 'Deep Green (100% renewable)',
        generationRate: 0.085,
        isDefault: false,
        renewablePercentage: 100
      }
    ]
  },
  'Peninsula Clean Energy': {
    name: 'PCE',
    underlyingIOU: 'Pacific Gas and Electric Co',
    territory: 'peninsula-clean-energy',
    website: 'https://www.peninsulacleanenergy.com/',
    plans: [
      {
        name: 'ECOplus (50% renewable)',
        generationRate: 0.080,  // Generation only, as of 2024
        isDefault: true,
        renewablePercentage: 50
      },
      {
        name: 'ECO100 (100% renewable)',
        generationRate: 0.083,
        isDefault: false,
        renewablePercentage: 100
      }
    ]
  },

  // PHASE 3: Priority CCAs (Top 10 by population)
  'Clean Power Alliance': {
    name: 'CPA',
    underlyingIOU: 'Southern California Edison Co',
    territory: 'clean-power-alliance',
    website: 'https://cleanpoweralliance.org/',
    plans: [
      {
        name: 'Lean Power (36% renewable)',
        generationRate: 0.095,  // Estimated generation rate
        isDefault: true,
        renewablePercentage: 36,
        rateSource: 'Estimated based on typical CCA generation rates',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact Clean Power Alliance for current rates.'
      },
      {
        name: 'Clean Power (50% renewable)',
        generationRate: 0.098,
        isDefault: false,
        renewablePercentage: 50,
        rateSource: 'Estimated',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact Clean Power Alliance for current rates.'
      },
      {
        name: '100% Green Power (100% renewable)',
        generationRate: 0.102,
        isDefault: false,
        renewablePercentage: 100,
        rateSource: 'Estimated',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact Clean Power Alliance for current rates.'
      }
    ]
  },
  'Silicon Valley Clean Energy': {
    name: 'SVCE',
    underlyingIOU: 'Pacific Gas and Electric Co',
    territory: 'silicon-valley-clean-energy',
    website: 'https://www.svcleanenergy.org/',
    plans: [
      {
        name: 'GreenStart (50% renewable)',
        generationRate: 0.1596,  // July 2024 rate
        isDefault: true,
        renewablePercentage: 50,
        rateSource: 'SVCE website, July 2024 rate schedule',
        lastUpdated: '2026-02',
        disclaimer: 'Rate may have changed since July 2024. Contact SVCE for current rates.'
      },
      {
        name: 'GreenPrime (100% renewable)',
        generationRate: 0.1646,  // Estimated ~5% premium
        isDefault: false,
        renewablePercentage: 100,
        rateSource: 'Estimated based on GreenStart rate',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact SVCE for current rates.'
      }
    ]
  },
  'San José Clean Energy': {
    name: 'SJCE',
    underlyingIOU: 'Pacific Gas and Electric Co',
    territory: 'san-jose-clean-energy',
    website: 'https://www.sanjosecleanenergy.org/',
    plans: [
      {
        name: 'GreenSource (Default)',
        generationRate: 0.13565,  // From rate schedule
        isDefault: true,
        renewablePercentage: 60,
        rateSource: 'SJCE rate schedule',
        lastUpdated: '2026-02',
        disclaimer: 'Contact San José Clean Energy for current rates.'
      },
      {
        name: 'TotalGreen (100% renewable)',
        generationRate: 0.1406,  // Estimated
        isDefault: false,
        renewablePercentage: 100,
        rateSource: 'Estimated based on GreenSource rate',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact SJCE for current rates.'
      }
    ]
  },
  'Sonoma Clean Power': {
    name: 'SCP',
    underlyingIOU: 'Pacific Gas and Electric Co',
    territory: 'sonoma-clean-power',
    website: 'https://sonomacleanpower.org/',
    plans: [
      {
        name: 'CleanStart (51% renewable)',
        generationRate: 0.095,  // Estimated
        isDefault: true,
        renewablePercentage: 51,
        rateSource: 'Estimated based on typical CCA generation rates',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact Sonoma Clean Power for current rates.'
      },
      {
        name: 'EverGreen (100% renewable)',
        generationRate: 0.098,
        isDefault: false,
        renewablePercentage: 100,
        rateSource: 'Estimated',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact Sonoma Clean Power for current rates.'
      }
    ]
  },
  'Lancaster Choice Energy': {
    name: 'LCE',
    underlyingIOU: 'Southern California Edison Co',
    territory: 'lancaster-choice-energy',
    website: 'https://www.lancasterchoiceenergy.com/',
    plans: [
      {
        name: 'Standard Service',
        generationRate: 0.1061,  // 10.61 cents/kWh average
        isDefault: true,
        renewablePercentage: 50,
        rateSource: 'Lancaster Choice Energy rate schedule',
        lastUpdated: '2026-02',
        disclaimer: 'Contact Lancaster Choice Energy for current rates.'
      },
      {
        name: '100% Renewable',
        generationRate: 0.1111,  // Estimated
        isDefault: false,
        renewablePercentage: 100,
        rateSource: 'Estimated based on standard rate',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact Lancaster Choice Energy for current rates.'
      }
    ]
  },
  'CleanPowerSF': {
    name: 'CPSF',
    underlyingIOU: 'Pacific Gas and Electric Co',
    territory: 'cleanpowersf',
    website: 'https://www.cleanpowersf.org/',
    plans: [
      {
        name: 'Green (SuperGreen 50% renewable)',
        generationRate: 0.095,  // Estimated based on 20-25% reduction
        isDefault: true,
        renewablePercentage: 50,
        rateSource: 'Estimated based on 20-25% rate reduction effective March 2026',
        lastUpdated: '2026-02',
        disclaimer: 'Rate reflects estimated 20-25% reduction. Contact CleanPowerSF for current rates.'
      },
      {
        name: 'SuperGreen (100% renewable)',
        generationRate: 0.105,
        isDefault: false,
        renewablePercentage: 100,
        rateSource: 'Estimated',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact CleanPowerSF for current rates.'
      }
    ]
  },
  'Valley Clean Energy': {
    name: 'VCE',
    underlyingIOU: 'Pacific Gas and Electric Co',
    territory: 'valley-clean-energy',
    website: 'https://valleycleanenergy.org/',
    plans: [
      {
        name: 'Smart Choice (50% renewable)',
        generationRate: 0.092,  // Estimated
        isDefault: true,
        renewablePercentage: 50,
        rateSource: 'Estimated based on typical CCA generation rates',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact Valley Clean Energy for current rates.'
      },
      {
        name: 'Ultra Green (100% renewable)',
        generationRate: 0.095,
        isDefault: false,
        renewablePercentage: 100,
        rateSource: 'Estimated',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact Valley Clean Energy for current rates.'
      }
    ]
  },
  'Central Coast Community Energy': {
    name: '3CE',
    underlyingIOU: 'Pacific Gas and Electric Co',
    territory: 'central-coast-community-energy',
    website: 'https://3cenergy.org/',
    plans: [
      {
        name: '3C Prime Power (60% renewable)',
        generationRate: 0.146,  // 14.6 cents/kWh
        isDefault: true,
        renewablePercentage: 60,
        rateSource: 'Central Coast Community Energy rate data',
        lastUpdated: '2026-02',
        disclaimer: 'Contact 3CE for current rates.'
      },
      {
        name: '3C Prime Plus (100% renewable)',
        generationRate: 0.151,  // Estimated
        isDefault: false,
        renewablePercentage: 100,
        rateSource: 'Estimated based on Prime Power rate',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact 3CE for current rates.'
      }
    ]
  },
  'Ava Community Energy': {
    name: 'Ava',
    underlyingIOU: 'Pacific Gas and Electric Co',
    territory: 'ava-community-energy',
    website: 'https://www.avaenergy.org/',
    plans: [
      {
        name: 'Bright Choice (38% renewable)',
        generationRate: 0.085,  // Estimated based on 20% reduction
        isDefault: true,
        renewablePercentage: 38,
        rateSource: 'Estimated based on 20% rate reduction (Jan 2026)',
        lastUpdated: '2026-02',
        disclaimer: 'Rate reflects estimated 20% reduction. Contact Ava Community Energy for current rates.'
      },
      {
        name: 'Renewable 100 (100% renewable)',
        generationRate: 0.090,  // Estimated based on 15% reduction
        isDefault: false,
        renewablePercentage: 100,
        rateSource: 'Estimated based on 15% rate reduction (Jan 2026)',
        lastUpdated: '2026-02',
        disclaimer: 'Rate reflects estimated 15% reduction. Contact Ava Community Energy for current rates.'
      }
    ]
  },
  'Redwood Coast Energy Authority': {
    name: 'RCEA',
    underlyingIOU: 'Pacific Gas and Electric Co',
    territory: 'redwood-coast-energy-authority',
    website: 'https://redwoodenergy.org/',
    plans: [
      {
        name: 'REpower (42% renewable)',
        generationRate: 0.095,  // Estimated at 0.5% lower than PG&E
        isDefault: true,
        renewablePercentage: 42,
        rateSource: 'Estimated at 0.5% lower than PG&E generation rate',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact RCEA for current rates.'
      },
      {
        name: 'REpower+ (90% renewable)',
        generationRate: 0.098,
        isDefault: false,
        renewablePercentage: 90,
        rateSource: 'Estimated',
        lastUpdated: '2026-02',
        disclaimer: 'Rate is estimated. Contact RCEA for current rates.'
      }
    ]
  }

  // PHASE 4: Remaining CCAs - TO BE ADDED
  // - Pioneer Community Energy
  // - Apple Valley Choice Energy
  // - Pico Rivera Innovative Municipal Energy
  // - San Jacinto Power
  // - Rancho Mirage Energy Authority
  // - Pomona Choice Energy
  // - Santa Barbara Clean Energy
  // - Energy for Palmdale's Independent Choice
  // ... and more
};
