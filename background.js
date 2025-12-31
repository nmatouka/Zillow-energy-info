const OPENEI_API_KEY = '1vVZfTwf5QIHPSzxRByWnFMt52g9aQHgXbDf0wW8';
const WATTTIME_USERNAME = 'YOUR_WATTTIME_USERNAME'; // Will be set after registration
const WATTTIME_PASSWORD = 'YOUR_WATTTIME_PASSWORD'; // Will be set after registration

let wattTimeToken = null;
let tokenExpiry = null;

// Hardcoded rates for major California utilities
const HARDCODED_RATES = {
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
  }
};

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
    
    // Store credentials
    await chrome.storage.local.set({
      wattTimeUsername: username,
      wattTimePassword: password
    });
    
    return { success: true, data };
  } catch (error) {
    console.error('WattTime registration error:', error);
    return { success: false, error: error.message };
  }
}

// Load WattTime credentials from storage
async function loadWattTimeCredentials() {
  const stored = await chrome.storage.local.get(['wattTimeUsername', 'wattTimePassword']);
  if (stored.wattTimeUsername && stored.wattTimePassword) {
    return {
      username: stored.wattTimeUsername,
      password: stored.wattTimePassword
    };
  }
  return null;
}

// Authenticate with WattTime
async function authenticateWattTime() {
  if (wattTimeToken && tokenExpiry && Date.now() < tokenExpiry) {
    return wattTimeToken;
  }

  try {
    // First try to load credentials from storage
    const creds = await loadWattTimeCredentials();
    const username = creds?.username || WATTTIME_USERNAME;
    const password = creds?.password || WATTTIME_PASSWORD;

    if (!username || username === 'YOUR_WATTTIME_USERNAME') {
      console.log('WattTime credentials not configured');
      return null;
    }

    const response = await fetch('https://api.watttime.org/login', {
      method: 'GET',
      headers: {
        'Authorization': 'Basic ' + btoa(`${username}:${password}`)
      }
    });

    if (!response.ok) throw new Error('WattTime auth failed');

    const data = await response.json();
    wattTimeToken = data.token;
    tokenExpiry = Date.now() + (23 * 60 * 60 * 1000); // 23 hours
    return wattTimeToken;
  } catch (error) {
    console.error('WattTime authentication error:', error);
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
    const response = await fetch(
      `https://api.openei.org/utility_rates?version=8&format=json&api_key=${OPENEI_API_KEY}&lat=${lat}&lon=${lon}&limit=1`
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

// Get detailed rate information including TOU and EV rates
async function getRateDetails(utilityId, lat, lon, utilityName) {
  try {
    const response = await fetch(
      `https://api.openei.org/utility_rates?version=8&format=json&api_key=${OPENEI_API_KEY}&lat=${lat}&lon=${lon}&sector=Residential`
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
      const result = await registerWattTimeUser(
        request.username,
        request.password,
        request.email,
        request.org
      );
      sendResponse(result);
    })();
    return true;
  }
  
  if (request.action === 'testWattTimeLogin') {
    (async () => {
      try {
        // Try to authenticate with provided credentials
        const response = await fetch('https://api.watttime.org/login', {
          method: 'GET',
          headers: {
            'Authorization': 'Basic ' + btoa(`${request.username}:${request.password}`)
          }
        });

        if (!response.ok) {
          sendResponse({ success: false, error: 'Invalid username or password' });
          return;
        }

        const data = await response.json();
        
        if (data.token) {
          // Login successful, save credentials
          await chrome.storage.local.set({
            wattTimeUsername: request.username,
            wattTimePassword: request.password
          });
          
          sendResponse({ success: true });
        } else {
          sendResponse({ success: false, error: 'Authentication failed' });
        }
      } catch (error) {
        console.error('Login test error:', error);
        sendResponse({ success: false, error: error.message });
      }
    })();
    return true;
  }
  
  if (request.action === 'checkWattTimeStatus') {
    (async () => {
      const creds = await loadWattTimeCredentials();
      sendResponse({ 
        configured: creds !== null,
        username: creds?.username
      });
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

        // Step 4: Get balancing authority for WattTime
        const region = await getBalancingAuthority(coords.lat, coords.lon);

        // Step 5: Get generation mix
        const generationMix = region ? await getGenerationMix(region) : null;

        // Calculate EV charging costs
        const evRate = rateDetails?.ev?.rate || 
                      (rateDetails?.tou[0] ? extractLowestRate([rateDetails.tou[0].structure]) : 0.13);
        
        const teslaModelYCost = 75 * evRate;
        const fordMachECost = 88 * evRate;

        sendResponse({
          success: true,
          data: {
            address,
            coordinates: coords,
            utility: utilityInfo,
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
              rateUsed: evRate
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