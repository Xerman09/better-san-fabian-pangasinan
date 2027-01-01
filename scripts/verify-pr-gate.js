#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const EXPECTED_DOMAIN = 'bettersanfabian.org';

// Guardrail G6: Blocklist of non-San-Fabian template towns/utilities/phones.
// Never block "(075)", "DECORP", "Dagupan", "Lingayen", "(075) 600-7333", or "(075) 636-3664".
const BLOCKLIST_PATTERNS = [
  /\brosales\b/i,
  /\bvillasis\b/i,
  /\bbamban\b/i,
  /\bsolano\b/i,
  /\bsan manuel\b/i,
  /\bsan nicolas\b/i,
  /\bmoncada\b/i,
  /\btarlac\b/i,
  /\btarelco\b/i,
  /\bpanelco\b/i,
  /\bnuvelco\b/i,
  /\bechague\b/i,
  /\bisabela\b/i,
  /582-4920/i,
  /632-2152/i,
  /r16054118/i
];

let failures = 0;

function pass(msg) {
  console.log(`  [PASS] ${msg}`);
}

function fail(msg) {
  console.error(`  [FAIL] ${msg}`);
  failures++;
}

function walkFiles(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, exts));
    } else if (!exts || exts.some(ext => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

console.log('=== BetterSanFabian Automated PR Quality & Security Gate ===');

// 1. CNAME Single Source of Truth (Guardrail G7)
const cnamePath = path.join(ROOT, 'CNAME');
if (!fs.existsSync(cnamePath)) {
  fail('CNAME file missing');
} else {
  const cname = fs.readFileSync(cnamePath, 'utf8').trim();
  if (cname === EXPECTED_DOMAIN) {
    pass(`CNAME matches ${EXPECTED_DOMAIN}`);
  } else {
    fail(`CNAME expected "${EXPECTED_DOMAIN}", got "${cname}"`);
  }
}

// 2. vercel.json security headers & cleanUrls
const vercelPath = path.join(ROOT, 'vercel.json');
if (!fs.existsSync(vercelPath)) {
  fail('vercel.json missing');
} else {
  try {
    const vj = JSON.parse(fs.readFileSync(vercelPath, 'utf8'));
    if (vj.cleanUrls === true) pass('vercel.json cleanUrls: true');
    else fail('vercel.json cleanUrls must be true');

    const headers = (vj.headers || []).flatMap(h => h.headers || []);
    const getHeader = key => (headers.find(h => h.key.toLowerCase() === key.toLowerCase()) || {}).value || '';

    const csp = getHeader('Content-Security-Policy');
    const scriptSrc = (csp.match(/script-src\s+([^;]+)/i) || [])[1] || '';
    if (csp && !scriptSrc.includes("'unsafe-inline'")) {
      pass("CSP script-src excludes 'unsafe-inline'");
    } else {
      fail("CSP missing or script-src contains 'unsafe-inline'");
    }

    if (getHeader('Strict-Transport-Security').includes('max-age=')) pass('HSTS header present');
    else fail('HSTS header missing');

    if (getHeader('Cross-Origin-Opener-Policy') === 'same-origin') pass('COOP header present');
    else fail('COOP header missing');

    if (getHeader('X-Frame-Options') === 'DENY') pass('X-Frame-Options: DENY present');
    else fail('X-Frame-Options: DENY missing');

    if (getHeader('X-Content-Type-Options') === 'nosniff') pass('X-Content-Type-Options: nosniff present');
    else fail('X-Content-Type-Options: nosniff missing');
  } catch (err) {
    fail(`vercel.json invalid JSON: ${err.message}`);
  }
}

// 3. JavaScript syntax check
const jsFiles = [
  ...walkFiles(path.join(ROOT, 'assets', 'js'), ['.js']),
  ...walkFiles(path.join(ROOT, 'scripts'), ['.js']),
  ...(fs.existsSync(path.join(ROOT, 'sw.js')) ? [path.join(ROOT, 'sw.js')] : [])
];
for (const f of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' });
  } catch (err) {
    fail(`JS syntax error in ${path.relative(ROOT, f)}: ${err.stderr?.toString() || err.message}`);
  }
}
pass(`JS syntax verified (${jsFiles.length} file(s))`);

// 4. JSON validity check in data/
const jsonFiles = walkFiles(path.join(ROOT, 'data'), ['.json']);
for (const f of jsonFiles) {
  try {
    JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch (err) {
    fail(`Invalid JSON in ${path.relative(ROOT, f)}: ${err.message}`);
  }
}
pass(`JSON files verified (${jsonFiles.length} file(s))`);

// 5. Template leftover / disambiguation blocklist audit (Guardrail G6)
const scanTargets = [
  path.join(ROOT, 'index.html'),
  path.join(ROOT, 'offline.html'),
  ...walkFiles(path.join(ROOT, 'assets', 'js'), ['.js']),
  ...walkFiles(path.join(ROOT, 'data'), ['.json'])
].filter(f => fs.existsSync(f));

let leftoverHits = 0;
for (const f of scanTargets) {
  const content = fs.readFileSync(f, 'utf8');
  for (const rx of BLOCKLIST_PATTERNS) {
    if (rx.test(content)) {
      fail(`Blocklist pattern ${rx} matched in ${path.relative(ROOT, f)}`);
      leftoverHits++;
    }
  }
}
if (leftoverHits === 0) pass(`Guardrail G6 leftover scan clean (${scanTargets.length} file(s))`);

// 6. target="_blank" security check (noopener noreferrer)
for (const htmlName of ['index.html', 'offline.html']) {
  const htmlPath = path.join(ROOT, htmlName);
  if (!fs.existsSync(htmlPath)) continue;
  const html = fs.readFileSync(htmlPath, 'utf8');
  const anchors = html.match(/<a\b[^>]*target="_blank"[^>]*>/gi) || [];
  let badAnchors = 0;
  for (const tag of anchors) {
    const relMatch = tag.match(/rel="([^"]*)"/i);
    const relVal = relMatch ? relMatch[1].toLowerCase() : '';
    if (!relVal.includes('noopener') || !relVal.includes('noreferrer')) {
      fail(`Missing rel="noopener noreferrer" in ${htmlName}: ${tag.slice(0, 100)}`);
      badAnchors++;
    }
  }
  if (badAnchors === 0) pass(`${htmlName}: all ${anchors.length} target="_blank" links secured`);
}

// 7. Cross-file Barangay Math Check (Guardrail G8)
const brgyMapPath = path.join(ROOT, 'data', 'sanfabian-pangasinan-barangays-map.json');
if (fs.existsSync(brgyMapPath)) {
  const b = JSON.parse(fs.readFileSync(brgyMapPath, 'utf8'));
  const list = b.barangays || b;
  const sum = k => list.reduce((a, x) => a + Number(x[k] || 0), 0);
  const res = {
    count: list.length,
    pop2020: sum('pop2020'),
    pop2024: sum('pop2024'),
    voters2025: sum('voters2025')
  };
  if (res.count === 34 && res.pop2020 === 87428 && res.pop2024 === 87714 && res.voters2025 === 56888) {
    pass(`Barangay math exact: ${JSON.stringify(res)}`);
  } else {
    fail(`Barangay math mismatch: ${JSON.stringify(res)}`);
  }
}

// 8. GIS Bounding-Box Check (Guardrail G3)
const gisPath = path.join(ROOT, 'data', 'sanfabian-pangasinan-gis.json');
if (fs.existsSync(gisPath)) {
  const g = JSON.parse(fs.readFileSync(gisPath, 'utf8'));
  const [minLat, maxLat, minLon, maxLon] = [16.08, 16.22, 120.37, 120.49];
  const pois = g.pois || g.features || [];
  const bad = pois.filter(p => {
    const lat = p.lat ?? p.geometry?.coordinates?.[1];
    const lon = p.lon ?? p.geometry?.coordinates?.[0];
    return typeof lat !== 'number' || typeof lon !== 'number' || lat < minLat || lat > maxLat || lon < minLon || lon > maxLon;
  });
  if (bad.length === 0) {
    pass(`GIS bounding-box check passed (${pois.length} POIs inside San Fabian bbox)`);
  } else {
    fail(`GIS out-of-bounds POIs (${bad.length}): ${bad.map(x => x.name || x.properties?.name).join(', ')}`);
  }
}

if (failures > 0) {
  console.error(`\nPR Quality Gate FAILED with ${failures} error(s).`);
  process.exit(1);
}
console.log('\nPR Quality Gate PASSED (0 errors).');
