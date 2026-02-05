# Contributing to Zillow Energy Info

Thank you for your interest in contributing! This document provides guidelines for contributing to the Zillow Energy Info Chrome extension.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Adding New Data](#adding-new-data)
- [Testing Guidelines](#testing-guidelines)

## Code of Conduct

This project follows a simple code of conduct: Be respectful, be constructive, and help make this project better for everyone.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title** - Describe the issue briefly
- **Steps to reproduce** - How to trigger the bug
- **Expected behavior** - What should happen
- **Actual behavior** - What actually happens
- **Screenshots** - If applicable
- **Environment** - Chrome version, OS, extension version
- **Console logs** - Any error messages from DevTools (look for ⚡ prefix)

### Suggesting Enhancements

Enhancement suggestions are welcome! Please include:

- **Clear description** of the feature
- **Use cases** - Why is this useful?
- **Proposed implementation** - How might it work?
- **Alternatives considered** - Other approaches you've thought about

### Priority Contribution Areas

We especially welcome contributions in these areas:

1. **Rate Data Updates**
   - Updating hardcoded rates when utilities change their tariffs
   - Adding verified rates for CCAs currently using estimates
   - Expanding coverage to utilities outside California

2. **CCA Boundary Refinement**
   - Replacing simplified boundaries with accurate GeoJSON polygons
   - Adding new CCAs as they launch
   - Verifying existing CCA service territories

3. **Additional Utilities**
   - Adding rate data for utilities not currently supported
   - Expanding geographic coverage beyond California
   - Municipal utilities and electric cooperatives

4. **UI/UX Improvements**
   - Better visualization of rate data
   - Improved mobile responsiveness
   - Accessibility enhancements

5. **Data Sources**
   - Documentation of where rate data comes from
   - Links to official tariff schedules
   - Update dates and verification status

## Development Setup

### Prerequisites

- Google Chrome (latest stable version)
- Git
- Text editor or IDE (VS Code recommended)

### Getting Started

1. **Fork the repository** on GitHub

2. **Clone your fork:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/zillow-energy-info.git
   cd zillow-energy-info
   ```

3. **Create a branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Load the extension in Chrome:**
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `zillow-energy-info` directory

5. **Make your changes**

6. **Test thoroughly** (see Testing Guidelines below)

7. **Commit your changes:**
   ```bash
   git add .
   git commit -m "Brief description of changes"
   ```

8. **Push to your fork:**
   ```bash
   git push origin feature/your-feature-name
   ```

9. **Open a Pull Request** on GitHub

## Pull Request Process

### Before Submitting

- [ ] Code follows the project's coding standards
- [ ] Changes have been tested on multiple Zillow properties
- [ ] Console shows no errors (check with DevTools)
- [ ] New features include appropriate comments/documentation
- [ ] Rate data includes source documentation
- [ ] CHANGELOG.md updated (if applicable)

### PR Description Should Include

- **What** - What does this PR do?
- **Why** - Why is this change needed?
- **How** - How does it work?
- **Testing** - What testing was done?
- **Screenshots** - For UI changes
- **Related Issues** - Link to related issue(s)

### Review Process

1. Maintainer will review your PR
2. Address any requested changes
3. Once approved, PR will be merged
4. Your contribution will be included in the next release!

## Coding Standards

### JavaScript

- Use ES6+ syntax (const/let, arrow functions, async/await)
- Use meaningful variable names
- Add comments for complex logic
- Keep functions focused and single-purpose
- Use console.log with ⚡ prefix for extension-specific logs

### File Organization

```
background.js      - Service worker, API calls, rate logic
content.js         - DOM injection, Zillow integration
popup.js           - Extension popup interface
data/              - Rate data and boundaries
  ├── iou-data.js        - IOU rate structures
  ├── cca-data.js        - CCA rate structures
  └── cca-boundaries.js  - GeoJSON service territories
```

### Code Style

- 2-space indentation
- Single quotes for strings (where possible)
- Semicolons required
- Meaningful function and variable names
- JSDoc comments for public functions

Example:
```javascript
/**
 * Calculate EV charging cost
 * @param {number} batterySize - Battery capacity in kWh
 * @param {number} rate - Electricity rate in $/kWh
 * @returns {number} Total cost in dollars
 */
function calculateChargingCost(batterySize, rate) {
  return batterySize * rate;
}
```

## Adding New Data

### Adding a New Utility (IOU)

Edit `data/iou-data.js`:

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
            { name: 'Peak', rate: 0.30, starttime: 1600, endtime: 2100 },
            { name: 'Off-Peak', rate: 0.10, starttime: 2100, endtime: 2400 }
          ]
        },
        winter: {
          periods: [/* similar structure */]
        }
      }
    }
  ]
}
```

### Adding a New CCA

1. **Add rate data to `data/cca-data.js`:**

```javascript
'CCA Name': {
  name: 'Abbreviation',
  underlyingIOU: 'Pacific Gas and Electric',  // Must match IOU name
  territory: 'cca-name-slug',  // Key for boundary lookup
  website: 'https://cca-website.org',
  rateSchedule: 'https://cca-website.org/rates',
  plans: [
    {
      name: 'Default Plan',
      isDefault: true,
      generationRate: 0.095,  // $/kWh
      rateSource: 'verified',  // or 'estimated'
      lastUpdated: '2026-02-05',
      disclaimer: 'Rate verified from official schedule as of Feb 2026'
    }
  ]
}
```

2. **Add boundary to `data/cca-boundaries.js`:**

```javascript
'cca-name-slug': {
  type: 'Feature',
  properties: { name: 'CCA Name' },
  geometry: {
    type: 'Polygon',  // or 'MultiPolygon' for multiple areas
    coordinates: [[
      [-122.5, 37.5],  // [longitude, latitude]
      [-122.5, 37.8],
      [-122.2, 37.8],
      [-122.2, 37.5],
      [-122.5, 37.5]   // Close the polygon
    ]]
  }
}
```

3. **Document in `DATA_SOURCES.md`:**
   - Add source for rate data
   - Add source for boundary data
   - Note verification status
   - Include test address

### Rate Data Requirements

- **Source Documentation**: Link to official tariff or rate schedule
- **Verification Status**: Mark as "verified" or "estimated"
- **Last Updated**: Date when rate was verified
- **Seasonal Variations**: Include summer/winter if applicable
- **Time-of-Use Periods**: Specify times in 24-hour format (0-2400)

## Testing Guidelines

### Manual Testing Checklist

Test your changes on various types of properties:

- [ ] Single-family homes
- [ ] Condos/apartments
- [ ] New construction
- [ ] Different utilities (PG&E, SCE, SDG&E, etc.)
- [ ] Different CCAs (if applicable)
- [ ] Properties with and without coordinates in Zillow data
- [ ] Edge cases (city boundaries, county lines)

### Console Testing

Open Chrome DevTools (F12) and check:

- [ ] No JavaScript errors
- [ ] ⚡ log messages show correct flow
- [ ] Geocoding succeeds (or uses fallback appropriately)
- [ ] Coordinates are correct
- [ ] Utility detected correctly
- [ ] CCA detected correctly (if applicable)
- [ ] Rates display correctly

### Test Properties

Use these types of addresses for testing:

1. **Major Cities**: San Francisco, Los Angeles, San Diego, Sacramento
2. **CCA Territories**: San Mateo (PCE), Marin (MCE), San Jose (SJCE)
3. **Rural Areas**: Test utilities beyond major metros
4. **Edge Cases**: Properties near utility/CCA boundaries

### Testing Rate Calculations

Verify:
- Seasonal rates switch correctly (summer: June-Sept, winter: Oct-May)
- TOU periods are accurate
- EV charging costs calculated correctly
- Combined CCA+IOU rates make sense

## Documentation

When adding features, please update:

- **README.md** - If feature is user-facing
- **CHANGELOG.md** - For all changes
- **DATA_SOURCES.md** - For new rate data or boundaries
- **Code comments** - For complex logic

## Questions?

- **Open an issue** for questions about contributing
- **Check existing issues** for similar questions
- **Review closed PRs** to see examples of good contributions

## Recognition

All contributors will be acknowledged in the project. Thank you for helping make energy information more accessible!

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
