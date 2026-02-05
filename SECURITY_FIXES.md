# Security & Critical Fixes Required

## 🔴 CRITICAL - Fix Before Public Release

### 1. API Key Exposure (CRITICAL)

**File**: `background.js:6`

**Current Code**:
```javascript
const OPENEI_API_KEY = '1vVZfTwf5QIHPSzxRByWnFMt52g9aQHgXbDf0wW8';
```

**Problem**: API key is visible in source code. Anyone can extract and abuse it.

**Fix Option A - Environment Variable (Recommended)**:
```javascript
// Use build-time environment variable
const OPENEI_API_KEY = process.env.OPENEI_API_KEY || 'fallback_key';
```

**Fix Option B - Backend Proxy**:
Set up a simple backend that adds the API key server-side.

**Fix Option C - User-Provided Key**:
```javascript
// Prompt user to get their own free API key
async function getApiKey() {
  const { apiKey } = await chrome.storage.local.get('apiKey');
  if (!apiKey) {
    // Show setup instructions to user
    return null;
  }
  return apiKey;
}
```

---

### 2. Plaintext Password Storage (CRITICAL)

**File**: `background.js:41-44, 586-589`

**Current Code**:
```javascript
await chrome.storage.local.set({
  wattTimeUsername: username,
  wattTimePassword: password  // ❌ Stored in plaintext!
});
```

**Fix**:
```javascript
// NEVER store passwords - only store tokens
async function registerWattTimeUser(username, password, email, org) {
  // ... registration logic ...

  // After successful registration, get token
  const token = await authenticateWattTime(username, password);

  // Store ONLY the token
  await chrome.storage.local.set({
    wattTimeToken: token,
    wattTimeTokenExpiry: Date.now() + (23 * 60 * 60 * 1000)
  });

  // Don't store username/password!
  return { success: true };
}

// When re-authentication needed, prompt user again
async function reauthenticateWattTime() {
  // Show popup asking for credentials again
  // Never retrieve stored password
}
```

---

### 3. CSP Violation - Inline Event Handler (CRITICAL)

**File**: `content.js:708`

**Current Code**:
```javascript
<button class="energy-toggle-btn" onclick="...">▲</button>
```

**Fix**:
```javascript
// In renderEnergyData function, remove onclick attribute
return `
  <div class="energy-card-header">
    <svg class="energy-icon">...</svg>
    <h2>Energy Information</h2>
    <button class="energy-toggle-btn" data-action="toggle">▲</button>
  </div>
  ...
`;

// Then in displayEnergyCard function, add event listener AFTER insertion:
function displayEnergyCard(options) {
  const existingCard = document.getElementById('energy-info-card');
  if (existingCard) existingCard.remove();

  // ... create and insert card ...

  // Add event listener for toggle button
  const toggleBtn = card.querySelector('[data-action="toggle"]');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function() {
      const content = this.closest('.energy-info-card')
        .querySelector('.energy-card-content');
      content.classList.toggle('collapsed');
      this.textContent = content.classList.contains('collapsed') ? '▼' : '▲';
    });
  }

  insertElement(card, insertionPoint);
}
```

---

## 🟠 HIGH PRIORITY - Fix Soon

### 4. XSS Protection

**Add this utility function**:
```javascript
function escapeHtml(unsafe) {
  if (!unsafe) return '';
  return String(unsafe)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Use everywhere you insert data into HTML:
<div class="utility-name">${escapeHtml(utility.name)}</div>
<p class="error-detail">${escapeHtml(errorMessage)}</p>
```

---

### 5. Memory Leak Fix

**File**: `content.js:14`

**Current Code**:
```javascript
function init() {
  setInterval(checkForPropertyData, CONFIG.CHECK_INTERVAL);
  setTimeout(checkForPropertyData, 2000);
}
```

**Fix**:
```javascript
let checkInterval = null;

function init() {
  console.log('⚡ Energy Info Extension: Initialized');

  // Clear any existing interval
  if (checkInterval) {
    clearInterval(checkInterval);
  }

  checkInterval = setInterval(checkForPropertyData, CONFIG.CHECK_INTERVAL);
  setTimeout(checkForPropertyData, 2000);
}

// Add cleanup
window.addEventListener('beforeunload', () => {
  if (checkInterval) {
    clearInterval(checkInterval);
    checkInterval = null;
  }
});
```

---

### 6. Async Error Handling

**File**: `background.js:614-728`

**Fix**:
```javascript
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getEnergyData') {
    (async () => {
      try {
        // ... existing async code ...
        sendResponse({ success: true, data: {...} });
      } catch (error) {
        console.error('Error in getEnergyData:', error);
        sendResponse({
          success: false,
          error: error.message || 'Unknown error occurred'
        });
      }
    })();
    return true;
  }

  // Handle other actions...
});
```

---

### 7. Runtime Error Checks

**File**: `popup.js` (multiple locations)

**Fix**:
```javascript
chrome.runtime.sendMessage({ action: 'checkWattTimeStatus' }, (response) => {
  // ALWAYS check for errors first
  if (chrome.runtime.lastError) {
    console.error('Runtime error:', chrome.runtime.lastError);
    return;
  }

  if (!response) {
    console.error('No response received from background script');
    return;
  }

  // Now safe to use response
  if (response.configured) {
    // ...
  }
});
```

---

## 🟡 MEDIUM PRIORITY

### 8. Add Constants for Magic Numbers

**Create a constants file**:
```javascript
// constants.js
export const CONFIG = {
  // API Rate Limits
  NOMINATIM_RATE_LIMIT_MS: 1000,
  MIN_API_INTERVAL_MS: 2000,

  // Token Management
  WATTTIME_TOKEN_EXPIRY_HOURS: 23,
  HOURS_TO_MS: 60 * 60 * 1000,

  // UI Constants
  SEARCH_RESULTS_PRICE_THRESHOLD: 5,
  CHECK_INTERVAL_MS: 3000,
  INITIAL_CHECK_DELAY_MS: 2000,

  // Cache
  API_CACHE_TTL_MS: 30 * 60 * 1000, // 30 minutes
};
```

---

### 9. API Response Caching

```javascript
// Simple cache implementation
const apiCache = new Map();

async function getCachedUtilityInfo(lat, lon) {
  const cacheKey = `utility-${lat}-${lon}`;
  const cached = apiCache.get(cacheKey);

  if (cached && Date.now() < cached.expiry) {
    console.log('Using cached utility info');
    return cached.data;
  }

  const data = await getUtilityInfo(lat, lon);

  apiCache.set(cacheKey, {
    data,
    expiry: Date.now() + (30 * 60 * 1000) // 30 min cache
  });

  return data;
}
```

---

## Testing Checklist

After implementing fixes:

- [ ] Test inline event handler works without onclick
- [ ] Verify no passwords stored in chrome.storage.local
- [ ] Check console for CSP violations
- [ ] Test rapid property navigation (memory leak check)
- [ ] Try malicious HTML in error messages (XSS test)
- [ ] Test with network errors (error handling)
- [ ] Check chrome.runtime.lastError is handled
- [ ] Verify API calls are rate limited

---

## Priority Order

1. **Today**: Fix #1 (API key), #2 (password storage), #3 (CSP violation)
2. **This Week**: Fix #4-7 (XSS, memory leak, error handling)
3. **This Month**: Fix #8-9 (constants, caching)
4. **Ongoing**: Address low priority issues as time permits

---

## Resources

- [Chrome Extension Security Best Practices](https://developer.chrome.com/docs/extensions/mv3/security/)
- [Content Security Policy](https://developer.chrome.com/docs/extensions/mv3/mv3-migration/#content-security-policy)
- [Message Passing Best Practices](https://developer.chrome.com/docs/extensions/mv3/messaging/)

