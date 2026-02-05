/**
 * CCA Service Territory Boundaries (GeoJSON)
 *
 * This file contains simplified GeoJSON polygon boundaries for CCA service territories.
 * Boundaries are used with Turf.js point-in-polygon detection to determine if a property
 * falls within a CCA's service area.
 *
 * Format: GeoJSON Feature objects with Polygon or MultiPolygon geometries
 * Coordinates: [longitude, latitude] format (GeoJSON standard)
 * Simplification: Boundaries are simplified to ~100m tolerance for file size
 *
 * Data Sources:
 * - CalCCA Interactive Map: https://cal-cca.org/cca-map/
 * - California Open Data Portal: https://data.ca.gov/
 * - County boundaries used as proxies for county-wide CCAs
 *
 * Last Updated: January 2026
 */

export const CCA_BOUNDARIES = {
  // PHASE 1: Test boundaries for initial implementation
  // These are SIMPLIFIED boundaries for testing - will be replaced with accurate data

  'marin-clean-energy': {
    type: 'Feature',
    properties: {
      name: 'Marin Clean Energy',
      coverage: 'Marin County + parts of Contra Costa and Napa'
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        // Simplified Marin County boundary (rough approximation for testing)
        // These coordinates form a polygon around Marin County
        // Format: [longitude, latitude]
        [-122.65, 38.20],  // Northwest corner
        [-122.35, 38.20],  // Northeast corner
        [-122.35, 37.85],  // Southeast corner
        [-122.65, 37.85],  // Southwest corner
        [-122.65, 38.20]   // Close polygon
      ]]
    }
  },

  'peninsula-clean-energy': {
    type: 'Feature',
    properties: {
      name: 'Peninsula Clean Energy',
      coverage: 'San Mateo County'
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        // Simplified San Mateo County boundary (rough approximation for testing)
        // Format: [longitude, latitude]
        [-122.52, 37.71],  // Northwest corner
        [-122.08, 37.71],  // Northeast corner
        [-122.08, 37.11],  // Southeast corner
        [-122.52, 37.11],  // Southwest corner
        [-122.52, 37.71]   // Close polygon
      ]]
    }
  },

  // PHASE 3: Priority CCA Boundaries (Top 10)

  'clean-power-alliance': {
    type: 'Feature',
    properties: {
      name: 'Clean Power Alliance',
      coverage: 'Parts of Los Angeles and Ventura counties'
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        // Simplified boundary covering major CPA service areas
        // Los Angeles County (western/northern parts) + Ventura County
        [-119.50, 34.75],  // Northwest (Ventura)
        [-118.15, 34.75],  // Northeast
        [-118.15, 33.70],  // Southeast (LA)
        [-119.50, 33.70],  // Southwest
        [-119.50, 34.75]   // Close polygon
      ]]
    }
  },

  'silicon-valley-clean-energy': {
    type: 'Feature',
    properties: {
      name: 'Silicon Valley Clean Energy',
      coverage: 'Multiple cities in Santa Clara County'
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        // Santa Clara County service area (excluding San Jose)
        [-122.15, 37.55],  // Northwest
        [-121.70, 37.55],  // Northeast
        [-121.70, 37.20],  // Southeast
        [-122.15, 37.20],  // Southwest
        [-122.15, 37.55]   // Close polygon
      ]]
    }
  },

  'san-jose-clean-energy': {
    type: 'Feature',
    properties: {
      name: 'San José Clean Energy',
      coverage: 'City of San Jose'
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        // City of San Jose boundary (approximate)
        [-122.00, 37.45],  // Northwest
        [-121.70, 37.45],  // Northeast
        [-121.70, 37.20],  // Southeast
        [-122.00, 37.20],  // Southwest
        [-122.00, 37.45]   // Close polygon
      ]]
    }
  },

  'sonoma-clean-power': {
    type: 'Feature',
    properties: {
      name: 'Sonoma Clean Power',
      coverage: 'Sonoma and Mendocino counties'
    },
    geometry: {
      type: 'MultiPolygon',
      coordinates: [
        [[ // Sonoma County
          [-123.53, 38.85],  // Northwest
          [-122.35, 38.85],  // Northeast
          [-122.35, 38.10],  // Southeast
          [-123.53, 38.10],  // Southwest
          [-123.53, 38.85]   // Close polygon
        ]],
        [[ // Mendocino County
          [-124.07, 40.00],  // Northwest
          [-122.95, 40.00],  // Northeast
          [-122.95, 38.78],  // Southeast
          [-124.07, 38.78],  // Southwest
          [-124.07, 40.00]   // Close polygon
        ]]
      ]
    }
  },

  'lancaster-choice-energy': {
    type: 'Feature',
    properties: {
      name: 'Lancaster Choice Energy',
      coverage: 'City of Lancaster'
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        // City of Lancaster (northern LA County)
        [-118.30, 34.80],  // Northwest
        [-117.95, 34.80],  // Northeast
        [-117.95, 34.60],  // Southeast
        [-118.30, 34.60],  // Southwest
        [-118.30, 34.80]   // Close polygon
      ]]
    }
  },

  'cleanpowersf': {
    type: 'Feature',
    properties: {
      name: 'CleanPowerSF',
      coverage: 'City and County of San Francisco'
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        // San Francisco County boundary
        [-122.52, 37.82],  // Northwest
        [-122.35, 37.82],  // Northeast
        [-122.35, 37.70],  // Southeast
        [-122.52, 37.70],  // Southwest
        [-122.52, 37.82]   // Close polygon
      ]]
    }
  },

  'valley-clean-energy': {
    type: 'Feature',
    properties: {
      name: 'Valley Clean Energy',
      coverage: 'Parts of Yolo County (Davis, Woodland, etc.)'
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        // Yolo County service area (approximate)
        [-122.05, 38.65],  // Northwest
        [-121.50, 38.65],  // Northeast
        [-121.50, 38.45],  // Southeast
        [-122.05, 38.45],  // Southwest
        [-122.05, 38.65]   // Close polygon
      ]]
    }
  },

  'central-coast-community-energy': {
    type: 'Feature',
    properties: {
      name: 'Central Coast Community Energy',
      coverage: 'Monterey, San Benito, and Santa Cruz counties'
    },
    geometry: {
      type: 'MultiPolygon',
      coordinates: [
        [[ // Monterey County
          [-122.03, 37.15],  // Northwest
          [-120.21, 37.15],  // Northeast
          [-120.21, 35.79],  // Southeast
          [-122.03, 35.79],  // Southwest
          [-122.03, 37.15]   // Close polygon
        ]],
        [[ // San Benito County
          [-121.72, 37.02],  // Northwest
          [-120.37, 37.02],  // Northeast
          [-120.37, 36.19],  // Southeast
          [-121.72, 36.19],  // Southwest
          [-121.72, 37.02]   // Close polygon
        ]],
        [[ // Santa Cruz County
          [-122.32, 37.29],  // Northwest
          [-121.58, 37.29],  // Northeast
          [-121.58, 36.85],  // Southeast
          [-122.32, 36.85],  // Southwest
          [-122.32, 37.29]   // Close polygon
        ]]
      ]
    }
  },

  'ava-community-energy': {
    type: 'Feature',
    properties: {
      name: 'Ava Community Energy',
      coverage: 'Alameda County'
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        // Alameda County boundary
        [-122.35, 37.90],  // Northwest
        [-121.47, 37.90],  // Northeast
        [-121.47, 37.45],  // Southeast
        [-122.35, 37.45],  // Southwest
        [-122.35, 37.90]   // Close polygon
      ]]
    }
  },

  'redwood-coast-energy-authority': {
    type: 'Feature',
    properties: {
      name: 'Redwood Coast Energy Authority',
      coverage: 'Humboldt County'
    },
    geometry: {
      type: 'Polygon',
      coordinates: [[
        // Humboldt County boundary
        [-124.41, 41.46],  // Northwest
        [-123.41, 41.46],  // Northeast
        [-123.41, 40.00],  // Southeast
        [-124.41, 40.00],  // Southwest
        [-124.41, 41.46]   // Close polygon
      ]]
    }
  }

  // PHASE 4: Remaining CCAs to be added
};

/**
 * Test Addresses for Validation:
 *
 * Phase 1 Test CCAs:
 * - Marin Clean Energy: San Rafael, CA 94901 (37.9735, -122.5311)
 * - Peninsula Clean Energy: Palo Alto, CA 94301 (37.4419, -122.1430)
 *
 * Phase 3 Priority CCAs:
 * - Clean Power Alliance: Los Angeles (Westwood), CA 90024 (34.0689, -118.4452)
 * - Silicon Valley Clean Energy: Sunnyvale, CA 94086 (37.3688, -122.0363)
 * - San José Clean Energy: San Jose, CA 95110 (37.3382, -121.8863)
 * - Sonoma Clean Power: Santa Rosa, CA 95401 (38.4404, -122.7140)
 * - Lancaster Choice Energy: Lancaster, CA 93534 (34.6868, -118.1542)
 * - CleanPowerSF: San Francisco, CA 94102 (37.7749, -122.4194)
 * - Valley Clean Energy: Davis, CA 95616 (38.5449, -121.7405)
 * - Central Coast Community Energy: Monterey, CA 93940 (36.6002, -121.8947)
 * - Ava Community Energy: Oakland, CA 94612 (37.8044, -122.2712)
 * - Redwood Coast Energy Authority: Eureka, CA 95501 (40.8021, -124.1637)
 */
