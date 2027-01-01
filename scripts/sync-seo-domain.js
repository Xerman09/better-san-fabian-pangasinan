#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const rawArg = process.argv[2] || 'https://bettersanfabian.org';
const origin = rawArg.replace(/\/+$/, '');
const host = origin.replace(/^https?:\/\//i, '');

fs.writeFileSync(path.join(ROOT, 'CNAME'), `${host}\n`, 'utf8');

fs.writeFileSync(
  path.join(ROOT, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
  'utf8'
);

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${origin}/</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
  'utf8'
);

// Audit orphaned assets in assets/images/
const refCorpus = [
  'index.html',
  'offline.html',
  'assets/css/styles.css',
  'assets/css/ui-enhancements.css',
  'sw.js'
]
  .map(f => (fs.existsSync(path.join(ROOT, f)) ? fs.readFileSync(path.join(ROOT, f), 'utf8') : ''))
  .join('\n');

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

const imgs = walk(path.join(ROOT, 'assets', 'images'));
const orphaned = imgs.filter(img => {
  const base = path.basename(img);
  return !refCorpus.includes(base);
});

console.log(`Synced LIVE_DOMAIN=${host} (${origin}) across CNAME, robots.txt, and sitemap.xml.`);
console.log(`Checked ${imgs.length} image asset(s); orphaned: ${orphaned.length}`);
if (orphaned.length > 0) {
  console.error('Orphaned assets:', orphaned.map(p => path.relative(ROOT, p)));
  process.exit(1);
}
