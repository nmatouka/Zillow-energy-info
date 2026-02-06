(function() {
  'use strict';

  const CONFIG = {
    CHECK_INTERVAL: 3000,
  };

  let currentPropertyData = null;
  let isProcessing = false;
  let hasShownSearchPageMessage = false;
  let checkInterval = null;

  function init() {
    console.log('⚡ Energy Info Extension: Initialized');

    // Clear any existing interval to prevent memory leaks
    if (checkInterval) {
      clearInterval(checkInterval);
    }

    checkInterval = setInterval(checkForPropertyData, CONFIG.CHECK_INTERVAL);
    setTimeout(checkForPropertyData, 2000);
  }

  // Add cleanup on page unload to prevent memory leaks
  window.addEventListener('beforeunload', () => {
    if (checkInterval) {
      clearInterval(checkInterval);
      checkInterval = null;
    }
  });

  function checkForPropertyData() {
    if (isProcessing) return;
    
    // Check if we're on a search results page
    if (isSearchResultsPage() && !hasShownSearchPageMessage) {
      console.log('⚡ On search results page - extension works on individual property pages');
      hasShownSearchPageMessage = true;
      return;
    }
    
    // Skip if on search results
    if (isSearchResultsPage()) {
      return;
    }
    
    const propertyData = extractPropertyData();
    
    if (propertyData && !isSameProperty(propertyData)) {
      console.log('⚡ New property detected, processing...');
      currentPropertyData = propertyData;
      processProperty(propertyData);
    }
  }

  function isSearchResultsPage() {
    // Check if we're on a detail page first (these should NOT be search pages)
    if (window.location.pathname.includes('/homedetails/')) {
      return false;
    }
    
    // Check URL patterns for search pages
    if (window.location.pathname.includes('/homes/') || 
        window.location.pathname === '/ca/' ||
        window.location.search.includes('searchQueryState')) {
      return true;
    }
    
    // Check for multiple price elements (indicates search results)
    const priceElements = document.querySelectorAll('[class*="Price"]');
    if (priceElements.length > 5) {
      return true;
    }
    
    return false;
  }

  function extractPropertyData() {
    // Method 1: Try JSON-LD (most reliable)
    const jsonLdScripts = document.querySelectorAll('script[type="application/ld+json"]');

    for (let script of jsonLdScripts) {
      try {
        const data = JSON.parse(script.textContent);

        if (data['@type'] === 'SingleFamilyResidence' ||
            data['@type'] === 'Apartment' ||
            data['@type'] === 'House') {
          if (data.address) {
            console.log('⚡ Found property via JSON-LD');
            console.log('⚡ Address data:', data.address);
            if (data.geo) {
              console.log('⚡ ✅ Coordinates from Zillow:', data.geo);
            } else {
              console.log('⚡ ⚠️ No coordinates in Zillow data - will need to geocode');
            }

            return {
              address: `${data.address.streetAddress}, ${data.address.addressLocality}, ${data.address.addressRegion} ${data.address.postalCode}`,
              latitude: data.geo?.latitude,
              longitude: data.geo?.longitude,
              streetAddress: data.address.streetAddress,
              city: data.address.addressLocality,
              state: data.address.addressRegion,
              zip: data.address.postalCode
            };
          }
        }
      } catch (e) {
        // Continue to next script
        console.log('⚡ JSON-LD parsing error:', e.message);
      }
    }

    // Method 2: Try to extract from URL
    // Validate pathname length to prevent ReDoS attacks
    if (window.location.pathname.length > 500) {
      console.warn('⚡ Pathname too long, skipping URL parse');
      return null;
    }

    const urlMatch = window.location.pathname.match(/\/homedetails\/([^/]+)\/(\d+)_zpid/);
    if (urlMatch) {
      const addressSlug = urlMatch[1];
      const addressParts = addressSlug.split('-');
      
      let state = null;
      let city = null;
      let zip = null;
      
      // Work backwards through address parts
      for (let i = addressParts.length - 1; i >= 0; i--) {
        const part = addressParts[i];
        
        // Check if it's a ZIP code (5 digits)
        if (/^\d{5}$/.test(part)) {
          zip = part;
          continue;
        }
        
        // Check if it's a state code (2 uppercase letters)
        if (/^[A-Z]{2}$/i.test(part) && !state) {
          state = part.toUpperCase();
          // City is usually the part before state
          if (i > 0) {
            city = addressParts[i - 1];
          }
          break;
        }
      }
      
      console.log('⚡ Found property via URL:', addressSlug);
      
      return {
        address: addressSlug.replace(/-/g, ' '),
        latitude: null,
        longitude: null,
        state: state,
        city: city,
        zip: zip
      };
    }
    
    // Method 3: Try to find address in page header
    const addressSelectors = [
      'h1[data-test="address"]',
      'h1[class*="address"]',
      '[data-test="property-header-address"]',
      'header h1',
      '.ds-address-container h1',
      'h1[data-testid="bdp-header-address"]'
    ];
    
    for (let selector of addressSelectors) {
      const element = document.querySelector(selector);
      if (element && element.textContent.trim()) {
        const text = element.textContent.trim();
        const stateMatch = text.match(/\b([A-Z]{2})\s+\d{5}/);
        console.log('⚡ Found property via header:', text);
        return {
          address: text,
          latitude: null,
          longitude: null,
          state: stateMatch ? stateMatch[1] : null
        };
      }
    }
    
    return null;
  }

  function isSameProperty(newData) {
    return currentPropertyData && 
           currentPropertyData.address === newData.address;
  }

  async function processProperty(propertyData) {
    isProcessing = true;
    
    try {
      console.log('⚡ Step 1: Processing property:', propertyData.address);
      
      // Show loading card
      displayEnergyCard({ loading: true });
      
      // If we don't have coordinates, geocode first
      if (!propertyData.latitude || !propertyData.longitude) {
        console.log('⚡ Step 2: No coordinates from Zillow, attempting to geocode address...');
        console.log('⚡ Address to geocode:', propertyData.address);

        const coords = await geocodeAddress(propertyData);
        if (coords) {
          propertyData.latitude = coords.lat;
          propertyData.longitude = coords.lon;
          console.log('⚡ ✅ Geocoded successfully to:', coords);
        } else {
          console.error('⚡ ❌ Geocoding failed for address:', propertyData.address);
          displayEnergyCard({
            error: true,
            errorMessage: `Unable to determine location for this property. The address "${propertyData.address}" could not be geocoded. This may be a new listing or an address not recognized by geocoding services.`
          });
          isProcessing = false;
          return;
        }
      } else {
        console.log('⚡ Step 2: Using coordinates from Zillow:', { lat: propertyData.latitude, lon: propertyData.longitude });
      }
      
      // Send message to background script to fetch data
      console.log('⚡ Step 3: Requesting energy data from background script...');
      console.log('⚡ Property data:', propertyData);
      
      chrome.runtime.sendMessage(
        { 
          action: 'getEnergyData', 
          address: propertyData.address,
          latitude: propertyData.latitude,
          longitude: propertyData.longitude
        },
        (response) => {
          if (chrome.runtime.lastError) {
            console.error('⚡ Error:', chrome.runtime.lastError);
            displayEnergyCard({ 
              error: true, 
              errorMessage: chrome.runtime.lastError.message 
            });
            isProcessing = false;
            return;
          }
          
          console.log('⚡ Step 4: Received response:', response);
          
          if (response.success) {
            displayEnergyCard({ data: response.data });
          } else {
            displayEnergyCard({ 
              error: true, 
              errorMessage: response.error || 'Unknown error' 
            });
          }
          
          isProcessing = false;
        }
      );
      
    } catch (error) {
      console.error('⚡ ❌ ERROR in processProperty:', error);
      displayEnergyCard({ 
        error: true, 
        errorMessage: error.message 
      });
      isProcessing = false;
    }
  }

  async function geocodeAddress(propertyData) {
    try {
      // Add delay to respect rate limits (1 request per second)
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Build address from structured data if available
      let cleanAddress;
      if (propertyData.streetAddress && propertyData.city && propertyData.state && propertyData.zip) {
        cleanAddress = `${propertyData.streetAddress}, ${propertyData.city}, ${propertyData.state} ${propertyData.zip}`;
        console.log('⚡ Using structured address:', cleanAddress);
      } else {
        // Parse the address string
        cleanAddress = propertyData.address;
        console.log('⚡ Using raw address:', cleanAddress);
        
        // If address has no commas, try to add them
        if (!cleanAddress.includes(',')) {
          const parts = cleanAddress.split(' ');
          
          // Find ZIP code (last part, 5 digits)
          const zipIndex = parts.findIndex(p => /^\d{5}$/.test(p));
          
          // Find state (2 letter code before ZIP)
          const stateIndex = parts.findIndex(p => /^[A-Z]{2}$/i.test(p));
          
          if (zipIndex > 0 && stateIndex > 0 && stateIndex === zipIndex - 1) {
            const zip = parts[zipIndex];
            const state = parts[stateIndex];
            
            // Everything between state and street is city
            // Street types to look for (where street address likely ends)
            const streetTypes = ['st', 'ave', 'rd', 'dr', 'ln', 'ct', 'way', 'pl', 'blvd', 'cir', 'ter'];
            
            // Find where street ends (last street type before city)
            let streetEndIndex = -1;
            for (let i = 0; i < stateIndex; i++) {
              if (streetTypes.includes(parts[i].toLowerCase())) {
                streetEndIndex = i;
              }
            }
            
            if (streetEndIndex > 0 && streetEndIndex < stateIndex - 1) {
              // We found a street type
              const street = parts.slice(0, streetEndIndex + 1).join(' ');
              const city = parts.slice(streetEndIndex + 1, stateIndex).join(' ');
              cleanAddress = `${street}, ${city}, ${state} ${zip}`;
            } else {
              // Fallback: assume last word before state is part of city
              // and everything else is street
              const street = parts.slice(0, stateIndex - 1).join(' ');
              const city = parts[stateIndex - 1];
              cleanAddress = `${street}, ${city}, ${state} ${zip}`;
            }
          }
        }
      }
      
      console.log('⚡ Geocoding address:', cleanAddress);

      // Using OpenStreetMap Nominatim (free, no API key needed)
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cleanAddress)}&limit=1&countrycodes=us`;
      console.log('⚡ Nominatim URL:', url);

      const response = await fetch(url, {
        headers: {
          'User-Agent': 'ZillowEnergyInfoPlugin/1.0'
        }
      });

      if (!response.ok) {
        console.error('⚡ Geocoding HTTP error:', response.status, response.statusText);
        const errorText = await response.text();
        console.error('⚡ Response body:', errorText);
        return null;
      }

      const data = await response.json();
      console.log('⚡ Nominatim response:', data);

      if (data && data.length > 0) {
        const coords = {
          lat: parseFloat(data[0].lat),
          lon: parseFloat(data[0].lon)
        };
        console.log('⚡ ✅ Successfully geocoded to:', coords);
        console.log('⚡ Nominatim display name:', data[0].display_name);
        return coords;
      }

      console.error('⚡ ❌ No geocoding results for full address:', cleanAddress);

      // Fallback: Try geocoding with just city, state, zip
      if (propertyData.city && propertyData.state) {
        console.log('⚡ Attempting fallback geocoding with city/state only...');
        const fallbackAddress = propertyData.zip
          ? `${propertyData.city}, ${propertyData.state} ${propertyData.zip}`
          : `${propertyData.city}, ${propertyData.state}`;

        console.log('⚡ Fallback address:', fallbackAddress);

        const fallbackUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(fallbackAddress)}&limit=1&countrycodes=us`;

        // Add another delay for rate limiting
        await new Promise(resolve => setTimeout(resolve, 1000));

        const fallbackResponse = await fetch(fallbackUrl, {
          headers: {
            'User-Agent': 'ZillowEnergyInfoPlugin/1.0'
          }
        });

        if (fallbackResponse.ok) {
          const fallbackData = await fallbackResponse.json();
          if (fallbackData && fallbackData.length > 0) {
            const coords = {
              lat: parseFloat(fallbackData[0].lat),
              lon: parseFloat(fallbackData[0].lon)
            };
            console.log('⚡ ⚠️ Fallback geocoding succeeded (approximate location):', coords);
            console.log('⚡ Fallback display name:', fallbackData[0].display_name);
            return coords;
          }
        }
      }

      console.error('⚡ ❌ All geocoding attempts failed');
      return null;
    } catch (error) {
      console.error('⚡ ❌ Exception during geocoding:', error);
      console.error('⚡ Error details:', error.message, error.stack);
      return null;
    }
  }

  function displayEnergyCard(options) {
    const existingCard = document.getElementById('energy-info-card');
    if (existingCard) existingCard.remove();

    const insertionPoint = findInsertionPoint();
    if (!insertionPoint.element) {
      console.error('⚡ Cannot find suitable insertion point for card');
      return;
    }

    const card = document.createElement('div');
    card.id = 'energy-info-card';
    card.className = 'energy-info-card';

    if (options.loading) {
      card.innerHTML = `
        <div class="energy-card-header">
          <svg class="energy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>
          </svg>
          <h2>Energy Information</h2>
        </div>
        <div class="energy-card-loading">
          <div class="spinner"></div>
          <p>Loading energy data...</p>
        </div>
      `;
    } else if (options.error) {
      card.innerHTML = `
        <div class="energy-card-header">
          <svg class="energy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>
          </svg>
          <h2>Energy Information</h2>
        </div>
        <div class="energy-card-error">
          <p>Unable to load energy data for this property.</p>
          <p class="error-detail">${escapeHtml(options.errorMessage)}</p>
        </div>
      `;
    } else if (options.data) {
      card.innerHTML = renderEnergyData(options.data);
    }

    insertElement(card, insertionPoint);

    // Add event listener for toggle button (CSP-compliant, no inline onclick)
    const toggleBtn = card.querySelector('[data-action="toggle"]');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function() {
        const content = this.closest('.energy-info-card').querySelector('.energy-card-content');
        content.classList.toggle('collapsed');
        this.textContent = content.classList.contains('collapsed') ? '▼' : '▲';
      });
    }

    console.log('⚡ ✅ Card inserted successfully!');
  }

  function renderEnergyData(data) {
    const { utility, cca, rates, region, evCharging, generationMix } = data;
    
    // Build utility section
    let utilityHTML = '';
    if (utility) {
      // Check if CCA is detected
      if (cca) {
        // Property is served by a CCA - show both CCA and IOU
        const ccaPlan = cca.plans.find(p => p.isDefault) || cca.plans[0];
        utilityHTML = `
          <div class="energy-section cca-detected">
            <h3>
              <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>
              </svg>
              Electricity Providers
            </h3>

            <div class="cca-section">
              <div class="provider-label">
                <svg class="leaf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>
                  <line x1="16" y1="8" x2="2" y2="22"/>
                  <line x1="17.5" y1="15" x2="9" y2="15"/>
                </svg>
                Generation Provider (CCA)
              </div>
              <div class="provider-name">${escapeHtml(cca.name)}</div>
              <div class="provider-detail">Default Plan: ${escapeHtml(ccaPlan.name)}</div>
              <div class="provider-detail">Generation Rate: $${ccaPlan.generationRate.toFixed(4)}/kWh</div>
              ${cca.website ? `<div class="provider-link"><a href="${escapeHtml(cca.website)}" target="_blank" rel="noopener noreferrer">Learn More →</a></div>` : ''}
            </div>

            <div class="iou-section">
              <div class="provider-label">
                <svg class="plug-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="7" y="2" width="10" height="8" rx="1"/>
                  <line x1="9" y1="2" x2="9" y2="6"/>
                  <line x1="15" y1="2" x2="15" y2="6"/>
                  <path d="M11 10v4"/>
                  <path d="M13 10v4"/>
                  <path d="M10 14h4"/>
                  <path d="M12 18v4"/>
                </svg>
                Delivery Provider (Utility)
              </div>
              <div class="provider-name">${escapeHtml(utility.name || 'Unknown Utility')}</div>
              <div class="provider-detail">Handles transmission & delivery</div>
            </div>

            <div class="combined-info">
              <svg class="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="16" x2="12" y2="12"/>
                <line x1="12" y1="8" x2="12.01" y2="8"/>
              </svg>
              Your total electricity cost = CCA generation rate + ${escapeHtml(utility.name)} delivery rate
            </div>
          </div>
        `;
      } else {
        // No CCA detected - traditional utility service only
        utilityHTML = `
          <div class="energy-section">
            <h3>
              <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>
              </svg>
              Electric Utility
            </h3>
            <div class="utility-info">
              <div class="utility-name">${escapeHtml(utility.name || 'Unknown Utility')}</div>
            </div>
          </div>
        `;
      }
    }
    
    // Build generation mix section
    let generationMixHTML = '';
    if (generationMix && generationMix.available) {
      const cleanPercent = generationMix.percentClean;
      const cleanLevel = cleanPercent >= 70 ? 'high' : cleanPercent >= 40 ? 'medium' : 'low';
      const cleanColor = cleanPercent >= 70 ? '#10b981' : cleanPercent >= 40 ? '#f59e0b' : '#ef4444';
      
      generationMixHTML = `
        <div class="energy-section">
          <h3>
            <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a10 10 0 0 0 0 20"/>
            </svg>
            Grid Cleanliness
          </h3>
          <div class="generation-mix">
            <div class="region-name">Region: ${escapeHtml(generationMix.region)}</div>
            <div class="cleanliness-bar">
              <div class="cleanliness-label">Current Grid Cleanliness</div>
              <div class="cleanliness-bar-bg">
                <div class="cleanliness-bar-fill" style="width: ${cleanPercent}%; background-color: ${cleanColor}"></div>
              </div>
              <div class="cleanliness-percent" style="color: ${cleanColor}">${cleanPercent}% clean</div>
            </div>
            <div class="mix-note">Based on real-time grid emissions data from WattTime. Higher percentage indicates cleaner energy mix with lower carbon intensity.</div>
          </div>
        </div>
      `;
    } else if (region) {
      generationMixHTML = `
        <div class="energy-section">
          <h3>
            <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 2a10 10 0 0 0 0 20"/>
            </svg>
            Grid Region
          </h3>
          <div class="generation-mix">
            <div class="region-name">${escapeHtml(region)}</div>
            <div class="mix-note">Configure WattTime in extension settings to see real-time grid cleanliness data.</div>
          </div>
        </div>
      `;
    }
    
    // Build rates section
    let ratesHTML = '';
    if (rates && rates.tou && rates.tou.length > 0) {
      const touPeriods = processTOUPeriods(rates.tou[0].structure);

      // If CCA detected, show combined rates (CCA generation + IOU delivery)
      let ccaGenRate = null;
      let rateNote = '';

      if (cca) {
        const ccaPlan = cca.plans.find(p => p.isDefault) || cca.plans[0];
        ccaGenRate = ccaPlan.generationRate;
        rateNote = `
          <div class="tou-note">
            <svg class="info-icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="16" x2="12" y2="12"/>
              <line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
            Combined rates: ${escapeHtml(cca.name)} generation (${formatCurrency(ccaGenRate)}/kWh) + ${escapeHtml(utility.name)} delivery (varies by time)
          </div>
        `;
      }

      const periodsHTML = touPeriods.map(period => {
        let displayRate = period.rate;
        let rateLabel = '';

        if (ccaGenRate !== null) {
          // Estimate delivery-only rate (assume bundled rate is ~50% delivery)
          const estimatedDelivery = period.rate * 0.5;
          displayRate = ccaGenRate + estimatedDelivery;
          rateLabel = ` <span class="rate-breakdown-small">(${formatCurrency(ccaGenRate)} gen + ${formatCurrency(estimatedDelivery)} del)</span>`;
        }

        return `
          <div class="rate-period">
            <div class="period-info">
              <div class="period-name">${period.name}</div>
              <div class="period-time">${period.timeRange}</div>
            </div>
            <div class="period-rate-container">
              <div class="period-rate">${formatCurrency(displayRate)}/kWh</div>
              ${rateLabel}
            </div>
          </div>
        `;
      }).join('');

      ratesHTML = `
        <div class="energy-section">
          <h3>
            <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            Time-of-Use Rates ${cca ? '(Combined)' : ''}
          </h3>
          <div class="rate-plan-name">${escapeHtml(rates.tou[0].name)}${cca ? ' + ' + escapeHtml(cca.name) : ''}</div>
          ${rateNote}
          <div class="rates-list">
            ${periodsHTML}
          </div>
        </div>
      `;
    }
    
    // Build EV section
    let evBannerHTML = '';
    if (rates && rates.ev) {
      evBannerHTML = `
        <div class="ev-rate-banner">
          <strong>EV Rate Available:</strong> ${formatCurrency(rates.ev.rate)}/kWh <span class="rate-plan-small">(${escapeHtml(rates.ev.name)})</span>
        </div>
      `;
    }
    
    const evRate = evCharging.rateUsed;
    const breakdown = evCharging.rateBreakdown;

    // Build rate breakdown display
    let rateBreakdownHTML = '';
    if (breakdown && breakdown.ccaGeneration !== undefined) {
      // CCA detected - show breakdown
      rateBreakdownHTML = `
        <div class="rate-breakdown">
          <div class="breakdown-item">
            <span class="breakdown-label">CCA Generation:</span>
            <span class="breakdown-value">${formatCurrency(breakdown.ccaGeneration)}/kWh</span>
          </div>
          <div class="breakdown-item">
            <span class="breakdown-label">IOU Delivery (est.):</span>
            <span class="breakdown-value">${formatCurrency(breakdown.iouDelivery)}/kWh</span>
          </div>
          <div class="breakdown-item breakdown-total">
            <span class="breakdown-label">Total Rate:</span>
            <span class="breakdown-value">${formatCurrency(breakdown.total)}/kWh</span>
          </div>
        </div>
      `;
    } else {
      // No CCA - show simple rate
      rateBreakdownHTML = `
        <div class="rate-used">Calculated using: ${formatCurrency(evRate)}/kWh ${breakdown?.source ? `(${breakdown.source})` : ''}</div>
      `;
    }

    const evChargingHTML = `
      <div class="energy-section">
        <h3>
          <svg class="section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="5" y="6" width="14" height="14" rx="2"/>
            <path d="M12 6V2"/>
            <path d="M12 18v4"/>
          </svg>
          Full Charge Cost (0-100%)
        </h3>
        ${evBannerHTML}
        <div class="ev-charging-list">
          <div class="ev-vehicle">
            <div class="vehicle-info">
              <div class="vehicle-name">Tesla Model Y Long Range</div>
              <div class="vehicle-battery">${evCharging.teslaModelY.batterySize} kWh battery</div>
            </div>
            <div class="vehicle-cost">${formatCurrency(evCharging.teslaModelY.cost)}</div>
          </div>
          <div class="ev-vehicle">
            <div class="vehicle-info">
              <div class="vehicle-name">Ford Mustang Mach-E</div>
              <div class="vehicle-battery">${evCharging.fordMachE.batterySize} kWh battery</div>
            </div>
            <div class="vehicle-cost">${formatCurrency(evCharging.fordMachE.cost)}</div>
          </div>
        </div>
        ${rateBreakdownHTML}
      </div>
    `;
    
    return `
      <div class="energy-card-header">
        <svg class="energy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"/>
        </svg>
        <h2>Energy Information</h2>
        <button class="energy-toggle-btn" data-action="toggle">▲</button>
      </div>
      <div class="energy-card-content">
        ${utilityHTML}
        ${generationMixHTML}
        ${ratesHTML}
        ${evChargingHTML}
        <div class="energy-disclaimer">
          <svg class="disclaimer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="16" x2="12" y2="12"/>
            <line x1="12" y1="8" x2="12.01" y2="8"/>
          </svg>
          Rates and generation mix are subject to change. Check with your utility provider for current rates.
        </div>
      </div>
    `;
  }

  /**
   * Escape HTML to prevent XSS attacks
   * @param {string} unsafe - Untrusted string that may contain HTML
   * @returns {string} - HTML-escaped safe string
   */
  function escapeHtml(unsafe) {
    if (unsafe === null || unsafe === undefined) return '';
    return String(unsafe)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }

  function formatTime(militaryTime) {
    const hours = Math.floor(militaryTime / 100);
    const minutes = militaryTime % 100;
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
  }

  function processTOUPeriods(structure) {
    const periods = [];
    const periodMap = new Map();

    for (const tier of structure) {
      const rate = tier.rate;
      const start = tier.starttime || 0;
      const end = tier.endtime || 2400;
      
      const key = rate.toFixed(4);
      
      if (!periodMap.has(key)) {
        periodMap.set(key, {
          rate,
          times: []
        });
      }
      
      periodMap.get(key).times.push({ start, end });
    }

    for (const [key, data] of periodMap) {
      const sortedTimes = data.times.sort((a, b) => a.start - b.start);
      const timeRanges = sortedTimes.map(t => 
        `${formatTime(t.start)} - ${formatTime(t.end)}`
      ).join(', ');

      let periodName = 'Standard';
      if (data.rate < 0.15) periodName = 'Off-Peak';
      else if (data.rate < 0.25) periodName = 'Mid-Peak';
      else periodName = 'Peak';

      periods.push({
        name: periodName,
        rate: data.rate,
        timeRange: timeRanges
      });
    }

    return periods.sort((a, b) => a.rate - b.rate);
  }

  function findInsertionPoint() {
    let element = null;
    let method = null;
    
    // Strategy 1: Find price element
    const priceSelectors = [
      '[data-test="price"]',
      '[data-testid="price"]',
      '.ds-home-details-chip',
      '[class*="Text-c11n"][class*="price"]',
      'span[data-test="price"]',
      'div[data-test="price"]'
    ];
    
    for (let selector of priceSelectors) {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 1) {
        element = elements[0];
        method = 'afterPrice';
        console.log('⚡ Found price element');
        break;
      }
    }
    
    // Strategy 2: Find summary/facts section
    if (!element) {
      const summarySelectors = [
        '[data-test="home-details-summary"]',
        '.ds-home-details-chip-container',
        '[class*="summary"]',
        '.ds-overview-section'
      ];
      
      for (let selector of summarySelectors) {
        element = document.querySelector(selector);
        if (element) {
          method = 'afterSummary';
          console.log('⚡ Found summary element');
          break;
        }
      }
    }
    
    // Strategy 3: Find main content area
    if (!element) {
      const contentSelectors = [
        'article',
        'main',
        '[role="main"]',
        '.ds-data-col',
        '#ds-container'
      ];
      
      for (let selector of contentSelectors) {
        element = document.querySelector(selector);
        if (element) {
          method = 'prepend';
          console.log('⚡ Found main content');
          break;
        }
      }
    }
    
    return { element, method };
  }

  function insertElement(card, insertionPoint) {
    const { element, method } = insertionPoint;
    
    if (method === 'afterPrice' || method === 'afterSummary') {
      element.parentNode.insertBefore(card, element.nextSibling);
    } else if (method === 'prepend') {
      element.insertBefore(card, element.firstChild);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();