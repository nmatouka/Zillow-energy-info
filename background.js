// Import utility and CCA data
import { IOUs } from './data/iou-data.js';
import { CCAs } from './data/cca-data.js';
import { CCA_BOUNDARIES } from './data/cca-boundaries.js';

// API Key management
// IMPORTANT: This is a shared demo key with rate limits. For production use or
// heavy usage, get your own free key from: https://openei.org/services/api/signup/
// You can override this by setting your own key in chrome.storage.local.openEIApiKey
const DEFAULT_OPENEI_KEY = '1vVZfTwf5QIHPSzxRByWnFMt52g9aQHgXbDf0wW8';

let wattTimeToken = null;
let tokenExpiry = null;

// Authentication retry tracking to prevent account lockout
let authFailures = 0;
const MAX_AUTH_FAILURES = 3;
const BACKOFF_TIME_MS = 60000; // 1 minute
let lastAuthAttempt = 0;

// Simple rate limiter to prevent API abuse
class RateLimiter {
  constructor(minInterval = 2000) {
    this.minInterval = minInterval;
    this.lastCall = 0;
  }

  async waitIfNeeded() {
    const now = Date.now();
    const timeSinceLastCall = now - this.lastCall;

    if (timeSinceLastCall < this.minInterval) {
      const waitTime = this.minInterval - timeSinceLastCall;
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }

    this.lastCall = Date.now();
  }
}

// Create rate limiters for different APIs
const openEILimiter = new RateLimiter(2000); // 2 seconds between OpenEI calls
const nominatimLimiter = new RateLimiter(1000); // 1 second for Nominatim (their requirement)

// Get OpenEI API key from storage or use default
async function getOpenEIKey() {
  const stored = await chrome.storage.local.get('openEIApiKey');
  if (stored.openEIApiKey) {
    console.log('Using user-provided OpenEI API key');
    return stored.openEIApiKey;
  }
  console.log('Using default OpenEI API key (consider getting your own at https://openei.org)');
  return DEFAULT_OPENEI_KEY;
}

// Legacy constant name for backward compatibility - now imported from iou-data.js
const HARDCODED_RATES = IOUs;

// Register new WattTime user
async function registerWattTimeUser(username, password, email, org) {
  try {
    const response = await fetch('https://api.watttime.org/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        username: username,
        password: password,
        email: email,
        org: org
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Registration failed');
    }

    const data = await response.json();
    console.log('WattTime registration successful:', data);

    // Get token immediately after registration (don't store password!)
    const token = await authenticateWattTimeWithCredentials(username, password);

    if (token) {
      // Store ONLY the token and username (for display purposes)
      await chrome.storage.local.set({
        wattTimeUsername: username,
        wattTimeToken: token,
        wattTimeTokenExpiry: Date.now() + (23 * 60 * 60 * 1000)
      });
      // Password is NEVER stored
    }

    return { success: true, data };
  } catch (error) {
    console.error('WattTime registration error:', error);
    return { success: false, error: error.message };
  }
}

// Authenticate with WattTime using username and password (only during registration/login)
async function authenticateWattTimeWithCredentials(username, password) {
  // Prevent rapid retry after failures to avoid account lockout
  const timeSinceLastAttempt = Date.now() - lastAuthAttempt;
  if (authFailures >= MAX_AUTH_FAILURES && timeSinceLastAttempt < BACKOFF_TIME_MS) {
    console.log('Too many auth failures, backing off for 1 minute');
    const remainingTime = Math.ceil((BACKOFF_TIME_MS - timeSinceLastAttempt) / 1000);
    throw new Error(`Too many failed login attempts. Please wait ${remainingTime} seconds before retrying.`);
  }

  lastAuthAttempt = Date.now();

  try {
    const response = await fetch('https://api.watttime.org/login', {
      method: 'GET',
      headers: {
        'Authorization': 'Basic ' + btoa(`${username}:${password}`)
      }
    });

    if (!response.ok) {
      authFailures++;
      throw new Error('Invalid username or password');
    }

    const data = await response.json();
    const token = data.token;
    const expiry = Date.now() + (23 * 60 * 60 * 1000); // 23 hours

    // Reset failure count on success
    authFailures = 0;

    // Update in-memory token
    wattTimeToken = token;
    tokenExpiry = expiry;

    // Store token (not password!)
    await chrome.storage.local.set({
      wattTimeToken: token,
      wattTimeTokenExpiry: expiry
    });

    return token;
  } catch (error) {
    console.error('WattTime authentication error:', error);
    throw error;
  }
}

// Authenticate with WattTime using stored token
async function authenticateWattTime() {
  // Check in-memory token first
  if (wattTimeToken && tokenExpiry && Date.now() < tokenExpiry) {
    return wattTimeToken;
  }

  try {
    // Load token from storage
    const stored = await chrome.storage.local.get(['wattTimeToken', 'wattTimeTokenExpiry']);

    if (stored.wattTimeToken && stored.wattTimeTokenExpiry && Date.now() < stored.wattTimeTokenExpiry) {
      // Token is still valid
      wattTimeToken = stored.wattTimeToken;
      tokenExpiry = stored.wattTimeTokenExpiry;
      return wattTimeToken;
    }

    // Token expired or doesn't exist - user needs to re-authenticate
    console.log('WattTime token expired or not found. User must re-authenticate via popup.');
    return null;
  } catch (error) {
    console.error('WattTime token loading error:', error);
    return null;
  }
}

// Get balancing authority from coordinates (needed for WattTime)
async function getBalancingAuthority(lat, lon) {
  try {
    const token = await authenticateWattTime();
    if (!token) return null;

    const response = await fetch(
      `https://api.watttime.org/v3/region-from-loc?latitude=${lat}&longitude=${lon}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );

    if (!response.ok) throw new Error('Failed to get balancing authority');
    const data = await response.json();
    return data.region;
  } catch (error) {
    console.error('Error getting balancing authority:', error);
    return null;
  }
}

// Get generation mix from WattTime
async function getGenerationMix(region) {
  try {
    console.log('Attempting to get generation mix for region:', region);
    const token = await authenticateWattTime();
    
    if (!token) {
      console.log('No WattTime token available');
      return null;
    }

    console.log('WattTime authenticated, fetching forecast data...');

    // Get current data point for the region
    const response = await fetch(
      `https://api.watttime.org/v3/forecast?region=${region}&signal_type=co2_moer`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );

    console.log('WattTime response status:', response.status);

    if (!response.ok) {
      console.log('WattTime forecast request failed:', response.status, response.statusText);
      const errorText = await response.text();
      console.log('Error response:', errorText);
      return null;
    }
    
    const data = await response.json();
    console.log('WattTime data received:', data);
    
    // WattTime provides emissions intensity data
    // We can use this to give relative information about grid cleanliness
    if (data && data.data && data.data.length > 0) {
      // Get current and average values
      const currentPoint = data.data[0];
      const allValues = data.data.map(d => d.value);
      const avgValue = allValues.reduce((a, b) => a + b, 0) / allValues.length;
      const minValue = Math.min(...allValues);
      const maxValue = Math.max(...allValues);
      
      // Calculate relative cleanliness (0-100, higher is cleaner)
      const relativeClean = 100 - ((currentPoint.value - minValue) / (maxValue - minValue) * 100);
      
      const result = {
        available: true,
        region: region,
        moer: currentPoint.value,
        percentClean: Math.round(relativeClean),
        timestamp: currentPoint.point_time,
        avgMoer: Math.round(avgValue)
      };
      
      console.log('Generation mix result:', result);
      return result;
    }
    
    console.log('No data in WattTime response');
    return null;
  } catch (error) {
    console.error('Error getting generation mix:', error);
    return null;
  }
}

// Get utility information from OpenEI
async function getUtilityInfo(lat, lon) {
  try {
    // Apply rate limiting
    await openEILimiter.waitIfNeeded();

    const apiKey = await getOpenEIKey();
    const response = await fetch(
      `https://api.openei.org/utility_rates?version=8&format=json&api_key=${apiKey}&lat=${lat}&lon=${lon}&limit=1`
    );

    if (!response.ok) throw new Error('Failed to get utility info');
    const data = await response.json();
    
    if (data.items && data.items.length > 0) {
      const utility = data.items[0];
      return {
        name: utility.utility,
        utilityId: utility.eiaid,
        rates: utility
      };
    }
    return null;
  } catch (error) {
    console.error('Error getting utility info:', error);
    return null;
  }
}

/**
 * Point-in-polygon algorithm using ray casting method
 * Works with GeoJSON Polygon and MultiPolygon geometries
 * @param {number} lon - Longitude of the point
 * @param {number} lat - Latitude of the point
 * @param {Array} polygon - Array of coordinate pairs [[lon, lat], [lon, lat], ...]
 * @returns {boolean} - True if point is inside polygon
 */
function pointInPolygon(lon, lat, polygon) {
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0], yi = polygon[i][1];
    const xj = polygon[j][0], yj = polygon[j][1];

    const intersect = ((yi > lat) !== (yj > lat)) &&
      (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi);

    if (intersect) inside = !inside;
  }

  return inside;
}

/**
 * Check if a point is inside a GeoJSON Feature (Polygon or MultiPolygon)
 * @param {number} lon - Longitude of the point
 * @param {number} lat - Latitude of the point
 * @param {Object} feature - GeoJSON Feature object with Polygon or MultiPolygon geometry
 * @returns {boolean} - True if point is inside any polygon
 */
function booleanPointInPolygon(lon, lat, feature) {
  const geometry = feature.geometry;

  if (geometry.type === 'Polygon') {
    // For Polygon: coordinates is an array of rings (first is outer ring, rest are holes)
    // We only check the outer ring (index 0) for simplicity
    const outerRing = geometry.coordinates[0];
    return pointInPolygon(lon, lat, outerRing);
  } else if (geometry.type === 'MultiPolygon') {
    // For MultiPolygon: coordinates is an array of Polygon coordinate arrays
    // Check if point is in ANY of the polygons
    for (const polygonCoords of geometry.coordinates) {
      const outerRing = polygonCoords[0];
      if (pointInPolygon(lon, lat, outerRing)) {
        return true;
      }
    }
    return false;
  }

  return false;
}

// Detect if coordinates fall within a CCA service territory
async function detectCCA(lat, lon, iouName) {
  try {
    console.log(`🔍 Detecting CCA for coordinates: ${lat}, ${lon} (IOU: ${iouName})`);

    // Normalize IOU name for comparison (handle "Pacific Gas & Electric" vs "Pacific Gas and Electric")
    const normalizeIOU = (name) => {
      if (!name) return '';
      return name.toLowerCase()
        .replace(/\s+&\s+/g, ' and ')  // Replace " & " with " and "
        .replace(/\s+/g, ' ')           // Normalize whitespace
        .trim();
    };

    const normalizedIOU = normalizeIOU(iouName);

    // Filter CCAs by underlying IOU (performance optimization)
    // Only check CCAs that are served by the detected IOU
    const relevantCCAs = Object.entries(CCAs).filter(
      ([_, cca]) => normalizeIOU(cca.underlyingIOU) === normalizedIOU
    );

    if (relevantCCAs.length === 0) {
      console.log(`No CCAs found for IOU: ${iouName} (normalized: ${normalizedIOU})`);
      return null;
    }

    console.log(`Found ${relevantCCAs.length} CCAs to check for ${iouName}`);

    // Check each relevant CCA's boundary
    for (const [ccaName, ccaData] of relevantCCAs) {
      const boundaryKey = ccaData.territory;
      const boundary = CCA_BOUNDARIES[boundaryKey];

      if (!boundary) {
        console.warn(`No boundary data found for CCA: ${ccaName} (key: ${boundaryKey})`);
        continue;
      }

      // Perform point-in-polygon check using our custom implementation
      // Note: GeoJSON uses [lon, lat] format
      const isInside = booleanPointInPolygon(lon, lat, boundary);

      if (isInside) {
        console.log(`✅ CCA detected: ${ccaName}`);
        return ccaName;
      }
    }

    console.log(`No CCA detected for coordinates`);
    return null;
  } catch (error) {
    console.error('Error detecting CCA:', error);
    return null;
  }
}

// Get detailed rate information including TOU and EV rates
async function getRateDetails(utilityId, lat, lon, utilityName) {
  try {
    // Apply rate limiting
    await openEILimiter.waitIfNeeded();

    const apiKey = await getOpenEIKey();
    const response = await fetch(
      `https://api.openei.org/utility_rates?version=8&format=json&api_key=${apiKey}&lat=${lat}&lon=${lon}&sector=Residential`
    );

    if (!response.ok) throw new Error('Failed to get rate details');
    const data = await response.json();
    
    console.log('OpenEI returned', data.items?.length || 0, 'rate plans');
    
    // Process rates to extract TOU and EV rates
    const rates = {
      standard: [],
      ev: null,
      tou: []
    };

    if (data.items) {
      console.log('Processing rate plans...');
      
      for (const item of data.items) {
        // Look for EV rates
        if (item.name && (
          item.name.toLowerCase().includes('ev') || 
          item.name.toLowerCase().includes('electric vehicle') ||
          item.name.toLowerCase().includes('e-tou-d') ||
          item.name.toLowerCase().includes('time-of-use')
        )) {
          if (!rates.ev && item.energyratestructure) {
            rates.ev = {
              name: item.name,
              rate: extractLowestRate(item.energyratestructure)
            };
            console.log('Found EV rate:', rates.ev);
          }
        }

        // Look for TOU rates - check if rate structure has time-based tiers
        if (item.energyratestructure && Array.isArray(item.energyratestructure)) {
          // Check if this is a TOU rate (has time-based pricing)
          let hasTOU = false;
          for (const period of item.energyratestructure) {
            if (Array.isArray(period)) {
              for (const tier of period) {
                if (tier.starttime !== undefined || tier.endtime !== undefined) {
                  hasTOU = true;
                  break;
                }
              }
            }
            if (hasTOU) break;
          }
          
          if (hasTOU) {
            console.log('Found TOU rate plan:', item.name);
            rates.tou.push({
              name: item.name,
              structure: item.energyratestructure[0]
            });
          }
        }
      }
      
      console.log('OpenEI rates found:', {
        evRates: rates.ev ? 1 : 0,
        touRates: rates.tou.length
      });
    }

    // If no rates found from OpenEI, check for hardcoded rates
    if (rates.tou.length === 0 && utilityName) {
      console.log('No OpenEI rates found, checking hardcoded rates for:', utilityName);
      
      // Try to match utility name (handle variations like & vs and)
      let hardcodedData = HARDCODED_RATES[utilityName];
      
      // If no exact match, try normalized matching
      if (!hardcodedData) {
        const normalizedName = utilityName.toLowerCase().replace(/&/g, 'and').replace(/,/g, '').replace(/\s+/g, ' ').trim();
        console.log('Normalized utility name:', normalizedName);
        
        for (const key in HARDCODED_RATES) {
          const normalizedKey = key.toLowerCase().replace(/&/g, 'and').replace(/,/g, '').replace(/\s+/g, ' ').trim();
          console.log('Comparing with:', normalizedKey);
          
          if (normalizedName === normalizedKey) {
            hardcodedData = HARDCODED_RATES[key];
            console.log('Matched utility via normalization:', key);
            break;
          }
        }
      }
      
      if (hardcodedData) {
        console.log('Using hardcoded rates for', hardcodedData.name);
        
        // Determine current season (approximate)
        const month = new Date().getMonth() + 1; // 1-12
        const season = getSeason(month, utilityName);
        
        console.log('Current season:', season);
        
        for (const plan of hardcodedData.plans) {
          const seasonData = plan.seasons[season];
          
          if (plan.isEV && !rates.ev) {
            // Find lowest rate for EV
            const lowestRate = Math.min(...seasonData.periods.map(p => p.rate));
            rates.ev = {
              name: plan.name,
              rate: lowestRate
            };
            console.log('Using hardcoded EV rate:', rates.ev);
          }
          
          if (plan.isTOU && !plan.isEV) {
            rates.tou.push({
              name: `${plan.name} (${season === 'summer' ? 'Summer' : 'Winter'} rates)`,
              structure: seasonData.periods
            });
            console.log('Using hardcoded TOU rate:', plan.name);
          }
        }
      } else {
        console.log('No hardcoded rates available for', utilityName);
      }
    }

    console.log('Final rates:', {
      evRates: rates.ev ? 1 : 0,
      touRates: rates.tou.length
    });

    return rates;
  } catch (error) {
    console.error('Error getting rate details:', error);
    return null;
  }
}

// Determine season based on month and utility
function getSeason(month, utilityName) {
  // Different utilities have different summer/winter definitions
  if (utilityName === 'Sacramento Municipal Utility District') {
    // SMUD: Summer is June-September (6-9)
    return (month >= 6 && month <= 9) ? 'summer' : 'winter';
  } else if (utilityName === 'San Diego Gas & Electric') {
    // SDG&E: Summer is June-October (6-10)
    return (month >= 6 && month <= 10) ? 'summer' : 'winter';
  } else {
    // PG&E, SCE, LADWP: Summer is June-September (6-9)
    return (month >= 6 && month <= 9) ? 'summer' : 'winter';
  }
}

function extractLowestRate(structure) {
  let lowestRate = Infinity;
  
  for (const period of structure) {
    for (const tier of period) {
      if (tier.rate && tier.rate < lowestRate) {
        lowestRate = tier.rate;
      }
    }
  }
  
  return lowestRate === Infinity ? null : lowestRate;
}

// Process TOU structure into readable format
function processTOUStructure(structure) {
  const periods = [];
  
  for (const period of structure) {
    for (const tier of period) {
      if (tier.rate !== undefined) {
        periods.push({
          rate: tier.rate,
          startTime: tier.starttime || 0,
          endTime: tier.endtime || 2400,
          weekday: tier.weekday || 1,
          month: tier.month || 1
        });
      }
    }
  }
  
  return periods;
}

// Geocode address
async function geocodeAddress(address) {
  try {
    // Apply rate limiting (Nominatim requires 1 req/sec max)
    await nominatimLimiter.waitIfNeeded();

    // Using OpenStreetMap Nominatim (free, no API key needed)
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`,
      {
        headers: {
          'User-Agent': 'ZillowEnergyInfoPlugin/1.0'
        }
      }
    );

    if (!response.ok) throw new Error('Geocoding failed');
    const data = await response.json();
    
    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lon: parseFloat(data[0].lon)
      };
    }
    return null;
  } catch (error) {
    console.error('Error geocoding address:', error);
    return null;
  }
}

// Main message handler
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'registerWattTime') {
    (async () => {
      try {
        const result = await registerWattTimeUser(
          request.username,
          request.password,
          request.email,
          request.org
        );
        sendResponse(result);
      } catch (error) {
        console.error('Error in registerWattTime:', error);
        sendResponse({
          success: false,
          error: error.message || 'Unknown error occurred during registration'
        });
      }
    })();
    return true;
  }
  
  if (request.action === 'testWattTimeLogin') {
    (async () => {
      try {
        // Authenticate and get token (password is NOT stored)
        const token = await authenticateWattTimeWithCredentials(request.username, request.password);

        // Login successful - token and username (for display) are stored
        await chrome.storage.local.set({
          wattTimeUsername: request.username
          // Token already stored by authenticateWattTimeWithCredentials
        });

        sendResponse({ success: true });
      } catch (error) {
        console.error('Login test error:', error);
        sendResponse({ success: false, error: error.message });
      }
    })();
    return true;
  }
  
  if (request.action === 'checkWattTimeStatus') {
    (async () => {
      try {
        const stored = await chrome.storage.local.get(['wattTimeToken', 'wattTimeUsername', 'wattTimeTokenExpiry']);
        const isConfigured = stored.wattTimeToken && stored.wattTimeTokenExpiry && Date.now() < stored.wattTimeTokenExpiry;

        sendResponse({
          configured: isConfigured,
          username: stored.wattTimeUsername
        });
      } catch (error) {
        console.error('Error in checkWattTimeStatus:', error);
        sendResponse({
          configured: false,
          error: error.message || 'Unknown error occurred'
        });
      }
    })();
    return true;
  }
  
  if (request.action === 'getEnergyData') {
    (async () => {
      try {
        console.log('Received getEnergyData request:', request);
        const { address, latitude, longitude } = request;
        
        console.log('Extracted values:', { address, latitude, longitude });
        
        // Check if we have coordinates
        if (!latitude || !longitude) {
          console.log('No coordinates provided - cannot fetch energy data');
          sendResponse({ error: 'No coordinates available for this property' });
          return;
        }
        
        const coords = { lat: latitude, lon: longitude };
        console.log('Using coordinates:', coords);

        // Step 2: Get utility information
        const utilityInfo = await getUtilityInfo(coords.lat, coords.lon);
        
        // Step 3: Get rate details
        const rateDetails = await getRateDetails(
          utilityInfo?.utilityId,
          coords.lat,
          coords.lon,
          utilityInfo?.name
        );

        // Step 3.5: Detect CCA
        const ccaName = utilityInfo?.name ?
          await detectCCA(coords.lat, coords.lon, utilityInfo.name) :
          null;
        const ccaInfo = ccaName ? CCAs[ccaName] : null;

        // Step 4: Get balancing authority for WattTime
        const region = await getBalancingAuthority(coords.lat, coords.lon);

        // Step 5: Get generation mix
        const generationMix = region ? await getGenerationMix(region) : null;

        // Calculate EV charging costs
        let evRate;
        let rateBreakdown = null;

        if (ccaInfo) {
          // CCA detected: Use CCA generation + estimated IOU delivery
          const ccaPlan = ccaInfo.plans.find(p => p.isDefault) || ccaInfo.plans[0];
          const ccaGenRate = ccaPlan.generationRate;

          // IOU bundled rates are typically: ~40-50% generation + ~50-60% delivery
          // Estimate delivery-only rate from IOU bundled rate
          let iouDeliveryRate = 0.12; // Default delivery estimate

          if (rateDetails?.ev?.rate) {
            // If IOU has an EV rate, estimate delivery as 50% of bundled rate
            iouDeliveryRate = rateDetails.ev.rate * 0.5;
          } else if (rateDetails?.tou[0]) {
            // Use lowest TOU rate and estimate delivery as 50% of that
            const lowestBundledRate = extractLowestRate([rateDetails.tou[0].structure]);
            iouDeliveryRate = lowestBundledRate * 0.5;
          }

          evRate = ccaGenRate + iouDeliveryRate;
          rateBreakdown = {
            ccaGeneration: ccaGenRate,
            iouDelivery: iouDeliveryRate,
            total: evRate,
            source: 'CCA generation + estimated IOU delivery'
          };
        } else {
          // No CCA: Use IOU bundled rate (generation + delivery)
          evRate = rateDetails?.ev?.rate ||
                  (rateDetails?.tou[0] ? extractLowestRate([rateDetails.tou[0].structure]) : 0.13);
          rateBreakdown = {
            total: evRate,
            source: rateDetails?.ev ? 'IOU EV rate' : 'IOU lowest TOU rate'
          };
        }

        const teslaModelYCost = 75 * evRate;
        const fordMachECost = 88 * evRate;

        sendResponse({
          success: true,
          data: {
            address,
            coordinates: coords,
            utility: utilityInfo,
            cca: ccaInfo,
            rates: rateDetails,
            generationMix,
            region,
            evCharging: {
              teslaModelY: {
                batterySize: 75,
                cost: teslaModelYCost
              },
              fordMachE: {
                batterySize: 88,
                cost: fordMachECost
              },
              rateUsed: evRate,
              rateBreakdown: rateBreakdown  // Show how rate was calculated
            }
          }
        });
      } catch (error) {
        console.error('Error fetching energy data:', error);
        sendResponse({ error: error.message });
      }
    })();
    
    return true; // Keep message channel open for async response
  }
});