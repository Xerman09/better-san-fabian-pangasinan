# AGENTS.md — BetterSanFabian (San Fabian, Pangasinan)

**Canonical Domain (`LIVE_DOMAIN`):** `bettersanfabian.org`  
**Target Municipality:** Municipality of San Fabian, Province of Pangasinan, Ilocos Region (Region I), Philippines (`PSGC 0105533000`, `ZIP 2433`, 4th Congressional District, 34 barangays).

## Core Contributor & AI Agent Rules

1. **Disambiguation Lock:** Always target **San Fabian, Pangasinan** (`PH-PAN`, `2433`, `0105533000`). Never mix data with *Brgy. San Fabian* (Echague, Isabela) or *San Fabian* (Santo Domingo, Nueva Ecija).
2. **Single Source of Truth (`bettersanfabian.org`):** Keep `CNAME`, `index.html`, `robots.txt`, `sitemap.xml`, `package.json`, `README.md`, `AGENTS.md`, `scripts/verify-pr-gate.js`, and `scripts/sync-sanfabian-pangasinan-news.js` aligned to `bettersanfabian.org`.
3. **Static Security Discipline:**
   - Keep `vercel.json` with `"cleanUrls": true` and strict CSP without `'unsafe-inline'` in `script-src`.
   - Every `target="_blank"` anchor must include `rel="noopener noreferrer"`.
   - Render all dynamic JSON/RSS strings with `textContent`, never unsafe `innerHTML`.
   - Keep passive Web Crypto SHA-256 PoW anti-bot shield (`assets/js/human-check.js`) active.
4. **Zero Synthetic Data (Mandatory):**
   - Publish **only** verified public data from PSA, COMELEC, DOF/BLGF, Sangguniang Panlalawigan of Pangasinan, DPWH Pangasinan 2nd DEO, COA, DepEd SDO Pangasinan II, Archdiocese of Lingayen-Dagupan, DECORP, OSM, and `sanfabian.gov.ph`.
   - Never fabricate statistics, DPWH contract IDs, phone numbers, emails, or historical mayor term years.
   - Always distinguish DOF DO 074-2024 **issued November 5, 2024** from **effective January 1, 2025**.
   - All 34 barangay rows must sum strictly to `pop2020 = 87,428`, `pop2024 = 87,714`, and `voters2025 = 56,888`.
   - All GIS POIs must fall strictly inside San Fabian's verified bounding box `[16.08, 16.22, 120.37, 120.49]`.
5. **Original Branding Only:** Never copy, trace, or hotlink the official LGU seal. Use `scripts/generate_sanfabian_pangasinan_logo.js` for original geometric civic branding.
6. **Pre-Commit Verification:** Always run `node scripts/verify-pr-gate.js` before committing.
