# Data Sources Documentation

This document tracks the sources and last verification dates for all utility rate data and CCA boundaries used in the Zillow Energy Info extension.

## Investor-Owned Utilities (IOUs)

### 1. Pacific Gas and Electric Co (PG&E)
- **Official Name**: Pacific Gas and Electric Company
- **Website**: https://www.pge.com
- **Rate Schedule URL**: https://www.pge.com/tariffs/en/rate-information/electric-rates.html
- **Plans Tracked**:
  - E-TOU-C (Time-of-Use) - Standard residential TOU
  - EV2-A (Electric Vehicle) - EV-specific rate
- **Rate Source**: PG&E published tariffs, December 2024
- **Last Verified**: 2024-12
- **Notes**: Summer season June-September, Winter October-May
- **Rates Current As Of**: December 2024

### 2. Southern California Edison (SCE)
- **Official Name**: Southern California Edison Company
- **Website**: https://www.sce.com
- **Rate Schedule URL**: https://www.sce.com/save-money/rates-financing/sce-rate-advisory
- **Plans Tracked**:
  - TOU-D-4-9PM - Standard residential TOU (4-9 PM peak)
  - TOU-EV-1 - Electric vehicle rate
- **Rate Source**: SCE rate advisory, effective January 1, 2026
- **Last Verified**: 2026-01
- **Notes**: Summer season June-September, Winter October-May
- **Rates Current As Of**: January 2026

### 3. San Diego Gas & Electric (SDG&E)
- **Official Name**: San Diego Gas & Electric Company
- **Website**: https://www.sdge.com
- **Rate Schedule URL**: https://www.sdge.com/rates-and-regulations
- **Plans Tracked**:
  - TOU-DR - Standard residential TOU
  - EV-TOU-5 - Electric vehicle rate
- **Rate Source**: SDG&E tariffs, effective January 1, 2026
- **Last Verified**: 2026-01
- **Notes**: Summer season June-October (extended), Winter November-May
- **Rates Current As Of**: January 2026

### 4. Sacramento Municipal Utility District (SMUD)
- **Official Name**: Sacramento Municipal Utility District
- **Website**: https://www.smud.org
- **Rate Schedule URL**: https://www.smud.org/en/Rate-Information/Residential-rates
- **Plans Tracked**:
  - Time-of-Day Rate 5-8pm - Standard residential TOU
  - EV Rate - Electric vehicle rate
- **Rate Source**: SMUD published rates, December 2024
- **Last Verified**: 2024-12
- **Notes**: Summer season June-September, Winter October-May
- **Rates Current As Of**: December 2024

### 5. Los Angeles Department of Water and Power (LADWP)
- **Official Name**: Los Angeles Department of Water and Power
- **Website**: https://www.ladwp.com
- **Rate Schedule URL**: https://www.ladwp.com/ladwp/faces/ladwp/residential/r-financialservices/r-fs-electricrates
- **Plans Tracked**:
  - TOU-R - Residential Time-of-Use
  - EV-1 - Electric vehicle rate
- **Rate Source**: LADWP tariffs, December 2024
- **Last Verified**: 2024-12
- **Notes**: Summer season June-September, Winter October-May
- **Rates Current As Of**: December 2024

### 6. PacifiCorp (Pacific Power)
- **Official Name**: PacifiCorp dba Pacific Power
- **Service Territory**: Eastern California (Susanville area)
- **Website**: https://www.pacificpower.net
- **Rate Schedule URL**: https://www.pacificpower.net/about/rates-regulation/california-rates-tariffs.html
- **Plans Tracked**:
  - Schedule 1 - Residential Service
- **Rate Source**:
  - Primary: PacifiCorp 2024 California Annual Energy Efficiency Program Report (~$0.17/kWh average)
  - Secondary: Best Energy Providers listing (11.852¢/kWh as of Jan 2026)
- **Last Verified**: 2026-01
- **Data Quality**: ⚠️ **Mixed** - Based on annual average rate, not detailed tariff schedule
- **Notes**: Small IOU serving limited California territory. Rate shown is annual average, not broken down by season or TOU.
- **Rates Current As Of**: January 2026
- **Sources**:
  - [PacifiCorp CA Annual Report 2024](https://www.pacificorp.com/content/dam/pcorp/documents/en/pacificorp/environment/dsm/california/California_Annual_Energy_Efficiency_Program_Report_2024.pdf)
  - [Pacific Power Rates (January 2026)](https://www.bestenergyproviders.com/electricity-plan-333.html)

### 7. Bear Valley Electric Service (BVES)
- **Official Name**: Bear Valley Electric Service, Inc.
- **Service Territory**: San Bernardino County mountains (Big Bear area)
- **Website**: https://www.bvesinc.com
- **Rate Schedule URL**: https://www.bvesinc.com/customer-service/rates-regulations/general-rate-schedules
- **Plans Tracked**:
  - Schedule DE - Domestic Electric Service
- **Rate Source**: **Estimated based on**:
  - 22% rate increase in 2025
  - Typical small IOU rate patterns
  - Similar to other mountain/rural IOUs
- **Last Verified**: 2026-01
- **Data Quality**: ⚠️ **Estimated** - Actual tariff schedule in PDF format not fully accessible
- **Notes**:
  - New Base Service Charge (BSC) structure effective Q1 2026
  - Rates estimated at ~$0.35-0.38/kWh based on 22% increase and regional comparisons
  - Small IOU serving mountain communities
- **Rates Current As Of**: January 2026 (estimated)
- **Sources**:
  - [BVES Rate Increase Notice (March 2025)](https://www.bigbeargrizzly.net/news/update-bear-valley-electric-rates-increase-march-1/article_0cb025e2-f85b-11ef-b76f-1b8e38869ac5.html)
  - [BVES 2026 Rate Schedule (PDF)](https://www.bvesinc.com/assets/documents/rates/1-1-2026/sch-de-2026.pdf)

### 8. Liberty Utilities
- **Official Name**: Liberty Utilities (CalPeco Electric) LLC
- **Service Territory**: Eastern California (Truckee, Tahoe area)
- **Website**: https://california.libertyutilities.com
- **Rate Schedule URL**: https://california.libertyutilities.com/verdi/residential/rates-and-tariffs/electrical.html
- **Plans Tracked**:
  - D-1 Domestic Service - Standard residential
  - D-1 TOU - Time-of-Use residential
- **Rate Source**: **Estimated based on**:
  - 19% revenue increase request for 2025
  - Typical small IOU and mountain utility rates
  - Regional rate patterns
- **Last Verified**: 2026-01
- **Data Quality**: ⚠️ **Estimated** - Actual tariff PDF not fully accessible
- **Notes**:
  - Serves Truckee, Tahoe, and surrounding areas
  - TOU rate structure estimated based on typical utility patterns
  - Small IOU with higher rates due to terrain and customer density
- **Rates Current As Of**: January 2025 (estimated)
- **Sources**:
  - [Liberty Utilities Rate Information](https://california.libertyutilities.com/verdi/residential/rates-and-tariffs/electrical.html)
  - [Liberty Rate Increase Coverage (2025)](https://www.moonshineink.com/tahoe-news/liberty-and-higher-electricity-rates-for-all/)

---

## Community Choice Aggregators (CCAs)

**Important Note**: CCA rates shown are generation-only. Customers pay CCA generation rate + underlying IOU delivery rate.

### Phase 1 Test CCAs

#### 1. Marin Clean Energy (MCE)
- **Official Name**: Marin Clean Energy
- **Abbreviation**: MCE
- **Service Territory**: Marin County + parts of Contra Costa and Napa
- **Underlying IOU**: Pacific Gas and Electric Co
- **Website**: https://www.mcecleanenergy.org/
- **Rate Schedule URL**: https://www.mcecleanenergy.org/rates/
- **Plans Tracked**:
  - Light Green (50% renewable) - Default plan
  - Deep Green (100% renewable)
- **Generation Rate Source**: MCE published rates, 2024
- **Boundary Source**: Simplified test boundary (Phase 1) - Marin County bounding box
- **Last Verified**: 2024-12
- **Data Quality**: ⚠️ **Boundary Simplified** - Phase 1 uses approximate rectangular boundary
- **Notes**:
  - First CCA in California (operational since 2010)
  - Rates shown are generation-only; customer pays MCE generation + PG&E delivery
  - Boundary will be replaced with accurate GeoJSON in Phase 3
- **Rates Current As Of**: 2024
- **Test Addresses**: San Rafael CA 94901, Novato CA 94945

#### 2. Peninsula Clean Energy (PCE)
- **Official Name**: Peninsula Clean Energy Authority
- **Abbreviation**: PCE
- **Service Territory**: San Mateo County
- **Underlying IOU**: Pacific Gas and Electric Co
- **Website**: https://www.peninsulacleanenergy.com/
- **Rate Schedule URL**: https://www.peninsulacleanenergy.com/residential/rates-billing/residential-rates/
- **Plans Tracked**:
  - ECOplus (50% renewable) - Default plan
  - ECO100 (100% renewable)
- **Generation Rate Source**: PCE published rates, 2024
- **Boundary Source**: Simplified test boundary (Phase 1) - San Mateo County bounding box
- **Last Verified**: 2024-12
- **Data Quality**: ⚠️ **Boundary Simplified** - Phase 1 uses approximate rectangular boundary
- **Notes**:
  - Operational since 2016
  - Rates shown are generation-only
  - Boundary will be replaced with accurate GeoJSON in Phase 3
- **Rates Current As Of**: 2024
- **Test Addresses**: Palo Alto CA 94301, Redwood City CA 94063

### Phase 3 Priority CCAs (Top 10)

#### 3. Clean Power Alliance (CPA)
- **Official Name**: Clean Power Alliance of Southern California
- **Abbreviation**: CPA
- **Service Territory**: Parts of Los Angeles and Ventura counties (30+ cities)
- **Underlying IOU**: Southern California Edison Co
- **Website**: https://cleanpoweralliance.org/
- **Rate Schedule URL**: https://cleanpoweralliance.org/rates/
- **Plans Tracked**:
  - Lean Power (36% renewable) - Default plan
  - Clean Power (50% renewable)
  - 100% Green Power (100% renewable)
- **Generation Rate Source**: **Estimated based on typical CCA generation rates**
- **Boundary Source**: Simplified boundary covering major service areas (Phase 3)
- **Last Verified**: 2026-02
- **Data Quality**: ⚠️ **Estimated Rates** - Contact CPA for current rates
- **Notes**:
  - Largest CCA in California (3M+ customers)
  - Serves cities including Los Angeles (partial), Santa Monica, Beverly Hills, Ventura
  - Rates are generation-only estimates
- **Rates Current As Of**: February 2026 (estimated)
- **Test Addresses**: Los Angeles (Westwood) CA 90024, Santa Monica CA 90401

#### 4. Silicon Valley Clean Energy (SVCE)
- **Official Name**: Silicon Valley Clean Energy Authority
- **Abbreviation**: SVCE
- **Service Territory**: Multiple cities in Santa Clara County (excluding San Jose)
- **Underlying IOU**: Pacific Gas and Electric Co
- **Website**: https://www.svcleanenergy.org/
- **Rate Schedule URL**: https://www.svcleanenergy.org/residential-rates/
- **Plans Tracked**:
  - GreenStart (50% renewable) - Default plan
  - GreenPrime (100% renewable)
- **Generation Rate Source**: SVCE website, July 2024 rate schedule
- **Boundary Source**: Simplified boundary covering Santa Clara County cities (Phase 3)
- **Last Verified**: 2026-02
- **Data Quality**: ⚠️ **Mixed** - GreenStart rate from July 2024, GreenPrime estimated
- **Notes**:
  - Serves Sunnyvale, Mountain View, Cupertino, and other cities
  - Rate may have changed since July 2024
- **Rates Current As Of**: July 2024 (GreenStart), February 2026 (GreenPrime est)
- **Test Addresses**: Sunnyvale CA 94086, Mountain View CA 94043

#### 5. San José Clean Energy (SJCE)
- **Official Name**: San José Clean Energy
- **Abbreviation**: SJCE
- **Service Territory**: City of San Jose
- **Underlying IOU**: Pacific Gas and Electric Co
- **Website**: https://www.sanjosecleanenergy.org/
- **Rate Schedule URL**: https://www.sanjosecleanenergy.org/rates/
- **Plans Tracked**:
  - GreenSource (60% renewable) - Default plan
  - TotalGreen (100% renewable)
- **Generation Rate Source**: SJCE rate schedule
- **Boundary Source**: Simplified City of San Jose boundary (Phase 3)
- **Last Verified**: 2026-02
- **Data Quality**: ⚠️ **Mixed** - GreenSource rate from schedule, TotalGreen estimated
- **Notes**:
  - Serves only the City of San Jose
  - Silicon Valley's largest city
- **Rates Current As Of**: February 2026
- **Test Addresses**: San Jose CA 95110, San Jose CA 95113

#### 6. Sonoma Clean Power (SCP)
- **Official Name**: Sonoma Clean Power Authority
- **Abbreviation**: SCP
- **Service Territory**: Sonoma and Mendocino counties
- **Underlying IOU**: Pacific Gas and Electric Co
- **Website**: https://sonomacleanpower.org/
- **Rate Schedule URL**: https://sonomacleanpower.org/programs/evergreen/
- **Plans Tracked**:
  - CleanStart (51% renewable) - Default plan
  - EverGreen (100% renewable)
- **Generation Rate Source**: **Estimated based on typical CCA generation rates**
- **Boundary Source**: Simplified Sonoma + Mendocino county boundaries (Phase 3)
- **Last Verified**: 2026-02
- **Data Quality**: ⚠️ **Estimated Rates** - Contact SCP for current rates
- **Notes**:
  - Serves entire Sonoma and Mendocino counties
  - One of California's first CCAs (operational since 2014)
- **Rates Current As Of**: February 2026 (estimated)
- **Test Addresses**: Santa Rosa CA 95401, Ukiah CA 95482

#### 7. Lancaster Choice Energy (LCE)
- **Official Name**: Lancaster Choice Energy
- **Abbreviation**: LCE
- **Service Territory**: City of Lancaster
- **Underlying IOU**: Southern California Edison Co
- **Website**: https://www.lancasterchoiceenergy.com/
- **Rate Schedule URL**: https://www.lancasterchoiceenergy.com/rates/
- **Plans Tracked**:
  - Standard Service (50% renewable) - Default plan
  - 100% Renewable
- **Generation Rate Source**: Lancaster Choice Energy rate schedule (10.61 cents/kWh average)
- **Boundary Source**: Simplified City of Lancaster boundary (Phase 3)
- **Last Verified**: 2026-02
- **Data Quality**: ⚠️ **Mixed** - Standard rate from schedule, 100% Renewable estimated
- **Notes**:
  - Serves City of Lancaster in northern Los Angeles County
  - Lancaster is a renewable energy leader
- **Rates Current As Of**: February 2026
- **Test Addresses**: Lancaster CA 93534, Lancaster CA 93535

#### 8. CleanPowerSF (CPSF)
- **Official Name**: CleanPowerSF
- **Abbreviation**: CPSF
- **Service Territory**: City and County of San Francisco
- **Underlying IOU**: Pacific Gas and Electric Co
- **Website**: https://www.cleanpowersf.org/
- **Rate Schedule URL**: https://www.cleanpowersf.org/rates
- **Plans Tracked**:
  - Green (SuperGreen 50% renewable) - Default plan
  - SuperGreen (100% renewable)
- **Generation Rate Source**: **Estimated based on 20-25% rate reduction (effective March 2026)**
- **Boundary Source**: Simplified San Francisco County boundary (Phase 3)
- **Last Verified**: 2026-02
- **Data Quality**: ⚠️ **Estimated Rates** - Based on announced rate reduction
- **Notes**:
  - Serves entire City and County of San Francisco
  - Announced 20-25% rate reduction effective March 1, 2026
- **Rates Current As Of**: February 2026 (estimated)
- **Test Addresses**: San Francisco CA 94102, San Francisco CA 94110

#### 9. Valley Clean Energy (VCE)
- **Official Name**: Valley Clean Energy Alliance
- **Abbreviation**: VCE
- **Service Territory**: Parts of Yolo County (Davis, Woodland, Winters, etc.)
- **Underlying IOU**: Pacific Gas and Electric Co
- **Website**: https://valleycleanenergy.org/
- **Rate Schedule URL**: https://valleycleanenergy.org/residential-rates/
- **Plans Tracked**:
  - Smart Choice (50% renewable) - Default plan
  - Ultra Green (100% renewable)
- **Generation Rate Source**: **Estimated based on typical CCA generation rates**
- **Boundary Source**: Simplified Yolo County service area boundary (Phase 3)
- **Last Verified**: 2026-02
- **Data Quality**: ⚠️ **Estimated Rates** - Contact VCE for current rates
- **Notes**:
  - Serves cities in Yolo County including Davis and Woodland
  - Does not serve entire county
- **Rates Current As Of**: February 2026 (estimated)
- **Test Addresses**: Davis CA 95616, Woodland CA 95695

#### 10. Central Coast Community Energy (3CE)
- **Official Name**: Central Coast Community Energy
- **Abbreviation**: 3CE
- **Service Territory**: Monterey, San Benito, and Santa Cruz counties
- **Underlying IOU**: Pacific Gas and Electric Co
- **Website**: https://3cenergy.org/
- **Rate Schedule URL**: https://3cenergy.org/residential-rates/
- **Plans Tracked**:
  - 3C Prime Power (60% renewable) - Default plan
  - 3C Prime Plus (100% renewable)
- **Generation Rate Source**: Central Coast Community Energy rate data (14.6 cents/kWh)
- **Boundary Source**: Simplified multi-county boundary (Phase 3)
- **Last Verified**: 2026-02
- **Data Quality**: ⚠️ **Mixed** - Prime Power rate from published data, Prime Plus estimated
- **Notes**:
  - Serves three full counties on California's central coast
  - Large service territory spanning rural and urban areas
- **Rates Current As Of**: February 2026
- **Test Addresses**: Monterey CA 93940, Santa Cruz CA 95060, Hollister CA 95023

#### 11. Ava Community Energy (Ava)
- **Official Name**: Ava Community Energy (formerly East Bay Community Energy)
- **Abbreviation**: Ava
- **Service Territory**: Alameda County
- **Underlying IOU**: Pacific Gas and Electric Co
- **Website**: https://www.avaenergy.org/
- **Rate Schedule URL**: https://www.avaenergy.org/rates/
- **Plans Tracked**:
  - Bright Choice (38% renewable) - Default plan
  - Renewable 100 (100% renewable)
- **Generation Rate Source**: **Estimated based on 20% rate reduction (Jan 2026)**
- **Boundary Source**: Simplified Alameda County boundary (Phase 3)
- **Last Verified**: 2026-02
- **Data Quality**: ⚠️ **Estimated Rates** - Based on announced rate reductions
- **Notes**:
  - Serves entire Alameda County (rebranded from EBCE in 2024)
  - Announced 20% reduction for Bright Choice, 15% for Renewable 100 (Jan 2026)
- **Rates Current As Of**: February 2026 (estimated)
- **Test Addresses**: Oakland CA 94612, Berkeley CA 94704, Fremont CA 94538

#### 12. Redwood Coast Energy Authority (RCEA)
- **Official Name**: Redwood Coast Energy Authority
- **Abbreviation**: RCEA
- **Service Territory**: Humboldt County
- **Underlying IOU**: Pacific Gas and Electric Co
- **Website**: https://redwoodenergy.org/
- **Rate Schedule URL**: https://redwoodenergy.org/community-choice-energy/rates/
- **Plans Tracked**:
  - REpower (42% renewable) - Default plan
  - REpower+ (90% renewable)
- **Generation Rate Source**: **Estimated at 0.5% lower than PG&E generation rate**
- **Boundary Source**: Simplified Humboldt County boundary (Phase 3)
- **Last Verified**: 2026-02
- **Data Quality**: ⚠️ **Estimated Rates** - Contact RCEA for current rates
- **Notes**:
  - Serves entire Humboldt County
  - Rates set at 0.5% lower than PG&E
  - Rural service territory in far Northern California
- **Rates Current As Of**: February 2026 (estimated)
- **Test Addresses**: Eureka CA 95501, Arcata CA 95521

---

## Boundary Data Sources

### CCA Boundaries - Phase 1 (Test)

**Source**: Manually created simplified bounding boxes for testing

**Data Quality**: ⚠️ **APPROXIMATE** - Not suitable for production

**Boundaries Included**:
- Marin Clean Energy: Rectangular box covering approximate Marin County area
  - Coordinates: 122.65°W to 122.35°W, 37.85°N to 38.20°N
- Peninsula Clean Energy: Rectangular box covering approximate San Mateo County area
  - Coordinates: 122.52°W to 122.08°W, 37.11°N to 37.71°N

**Known Issues**:
- Boundaries are rectangular approximations, not accurate county/city lines
- May include areas outside actual CCA service territory
- May exclude areas within actual CCA service territory
- Edge cases near boundaries will be inaccurate

### CCA Boundaries - Phase 3 (Priority CCAs)

**Source**: Simplified polygons based on county/city extents

**Data Quality**: ⚠️ **SIMPLIFIED** - Improved from Phase 1 but not production-quality

**Boundaries Included** (10 priority CCAs):
- **Full-county CCAs** (using county extents):
  - CleanPowerSF: San Francisco County
  - Ava Community Energy: Alameda County
  - Redwood Coast Energy Authority: Humboldt County
  - Sonoma Clean Power: Sonoma + Mendocino counties (MultiPolygon)
  - Central Coast Community Energy: Monterey + San Benito + Santa Cruz counties (MultiPolygon)

- **Partial-territory CCAs** (simplified coverage areas):
  - Clean Power Alliance: Parts of LA/Ventura counties
  - Silicon Valley Clean Energy: Parts of Santa Clara County (excluding San Jose)
  - San José Clean Energy: City of San Jose
  - Lancaster Choice Energy: City of Lancaster
  - Valley Clean Energy: Parts of Yolo County

**Boundary Creation Method**:
- County boundaries: Based on known geographic extents from California Open Data Portal
- City boundaries: Simplified bounding boxes covering major service areas
- Format: GeoJSON Polygon and MultiPolygon features
- Coordinates: WGS84 (EPSG:4326) in [longitude, latitude] format

**Known Issues**:
- Boundaries are simplified rectangles, not actual city/county polygons
- May include small areas outside actual CCA service territories
- May exclude edge areas within actual CCA service territories
- Partial-territory CCAs especially approximate

**Data Sources Referenced**:
- California Counties GeoJSON: https://data.ca.gov/dataset/california-counties
- CalCCA Interactive Map: https://cal-cca.org/cca-map/ (visual reference)
- Individual CCA service area maps (from CCA websites)

**Future Improvement** (Phase 4+):
- Replace with accurate GeoJSON from CalCCA or county GIS departments
- Use actual city boundary data from California Open Data Portal
- Apply mapshaper simplification to reduce file size while maintaining accuracy

---

## Data Quality Legend

- ✅ **Verified** - Rates obtained directly from utility tariff schedules
- ⚠️ **Estimated** - Rates estimated based on available information and regional patterns
- ⚠️ **Simplified** - Boundaries are approximate, not production-quality
- ⚠️ **Mixed** - Some verified data, some estimated

---

## Update Schedule

### High-Priority IOUs (Large 3)
- **PG&E, SCE, SDG&E**: Update quarterly or when major rate changes announced
- **Next Review**: April 2026

### Medium-Priority IOUs (Municipal)
- **SMUD, LADWP**: Update semi-annually
- **Next Review**: June 2026

### Low-Priority IOUs (Small 3)
- **PacifiCorp, BVES, Liberty**: Update annually or when major rate changes announced
- **Next Review**: January 2027

### CCAs
- **Phase 1 (2 test CCAs)**: Update when accurate boundaries added (Phase 3)
- **Phase 3+ (All CCAs)**: Update annually or when rates change significantly
- **Next Review**: After Phase 3 completion

---

## Disclaimer

**FOR INFORMATIONAL PURPOSES ONLY**: All rate data and utility information provided in this extension is for educational and informational purposes only.

**Important Notes**:
- Utility rates change frequently
- Rates shown may be outdated or inaccurate
- CCA rates are generation-only; customers pay CCA + IOU delivery charges
- Some rates are estimated based on available public information
- Phase 1 boundaries are approximate and not suitable for precise location determination

**Always Verify**: Contact your utility provider directly for current, accurate rate information before making financial or energy-related decisions.

---

## Contact Information for Rate Verification

### Utilities
- **PG&E**: 1-800-743-5000 | https://www.pge.com
- **SCE**: 1-800-655-4555 | https://www.sce.com
- **SDG&E**: 1-800-411-7343 | https://www.sdge.com
- **SMUD**: 1-888-742-7683 | https://www.smud.org
- **LADWP**: 1-800-342-5397 | https://www.ladwp.com
- **PacifiCorp**: 1-888-221-7070 | https://www.pacificpower.net
- **BVES**: 1-800-808-2837 | https://www.bvesinc.com
- **Liberty**: 1-800-782-2506 | https://california.libertyutilities.com

### CCAs
- **Marin Clean Energy**: 1-888-632-3674 | https://www.mcecleanenergy.org
- **Peninsula Clean Energy**: 1-866-966-0110 | https://www.peninsulacleanenergy.com

### Regulatory
- **CPUC**: 1-800-649-7570 | https://www.cpuc.ca.gov
- **CalCCA**: https://cal-cca.org

---

**Last Updated**: February 5, 2026
**Next Scheduled Update**: April 2026 (Large IOUs)
**Document Version**: 2.0 (Phase 3 complete - 10 priority CCAs added)
