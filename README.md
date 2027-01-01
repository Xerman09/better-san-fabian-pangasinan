# BetterSanFabian — San Fabian, Pangasinan Civic Portal

**Live Domain:** [https://bettersanfabian.org](https://bettersanfabian.org)  
**Cost to the people of San Fabian, Pangasinan:** `₱0` (100% open-source, volunteer-maintained civic portal)

> **Disclaimer:** BetterSanFabian is an independent, volunteer-led civic information portal for residents and visitors of the **Municipality of San Fabian, Pangasinan** (PSGC `0105533000`, ZIP `2433`). It is **not** an official website of the Local Government Unit of San Fabian. Official municipal services and announcements remain at [sanfabian.gov.ph](https://www.sanfabian.gov.ph).

## Verified Municipal Profile

| Metric | Verified Value | Primary Source |
| :--- | :--- | :--- |
| **Population (2024)** | **87,714** (25,302 households) | PSA 2024 POPCEN |
| **Population (2020)** | **87,428** | PSA 2020 CPH |
| **Registered Voters (2025)** | **56,888** (82.7% turnout) | COMELEC May 12, 2025 |
| **Component Barangays** | **34** (4 Urban, 30 Rural) | DILG / PSA PSGC `0105533000` |
| **Land Area** | **81.28 km²** | PSA / NAMRIA |
| **Population Density** | **1,079.2 / km²** | Computed (`87,714 ÷ 81.28`) |
| **Income Classification** | **1st Class Municipality** | RA 11964 / DOF DO 074-2024 (issued Nov. 5, 2024; effective Jan. 1, 2025) |
| **CY 2026 Annual Budget** | **₱395,865,000.00** | Pangasinan SP Res. No. 473-2026 |
| **CY 2025 Annual Budget** | **₱349,835,000.00** | Pangasinan SP Res. No. 317-2025 |
| **GIS Directory POIs** | **16** verified POIs across 5 categories | OSM / DepEd / Archdiocese / LGU |
| **Verified Landmarks Showcase** | **6** official civic, heritage & coastal landmarks | LGU / DOT / Archdiocese |

## Features

- **Zero-Synthetic-Data Architecture:** Every census figure, voter count, budget total, DPWH contract ID, and emergency hotline is locked to verified primary public records (`docs/verified-data.md`).
- **Interactive 34-Barangay SVG Voronoi Map & Geospatial Directory:** Clickable Voronoi map of all 34 barangays plus a Leaflet-powered GIS directory with 5 categories (`Municipal Gov`, `Barangay`, `Health / Clinic`, `Schools`, `Landmarks`).
- **Transparency Dashboard:** BLGF/COA CY 2024 fiscal summary, SP-approved CY 2025–2026 budgets, verified DPWH Pangasinan 2nd DEO contracts map, and COA audit links.
- **Live Info Bar & Typhoon Radar:** Real-time Open-Meteo weather (`16.1224° N, 120.4035° E`), PHP exchange rates, PHT live clock, and Windy typhoon radar toggle.
- **Multilingual (`EN / FIL / ILO`), `Ctrl+K` Global Search, Accessibility Bar & Offline PWA (`sw.js`, `offline.html`).**

## Verification & Local Development

```bash
# Run automated PR quality, syntax, domain, and security gate
npm run verify

# Regenerate original geometric civic emblem & favicons
npm run generate:logo

# Sync verified Google News RSS headlines for San Fabian, Pangasinan
npm run sync:news

# Sync canonical LIVE_DOMAIN across SEO metadata files
npm run sync:seo
```
