#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const QUERY = '"San Fabian, Pangasinan" -Echague -Isabela -"Santo Domingo"';
const RSS_URL = `https://news.google.com/rss/search?q=${encodeURIComponent(QUERY)}&hl=en-PH&gl=PH&ceid=PH:en`;
const OUT_FILE = path.resolve(__dirname, '..', 'data', 'news-headlines.json');
const USER_AGENT = 'BetterSanFabian/1.0 (+https://bettersanfabian.org)';

function decodeEntities(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function isCleanTitle(title) {
  if (!title || title.length < 18) return false;
  // Guardrail G8: Drop mojibake, replacement chars, or truncated ellipses
  if (/[\uFFFD]|Ã.|â€|\.\.\.$/.test(title)) return false;
  // Disambiguation Lock: reject Echague / Isabela / Santo Domingo / template collisions
  if (/\b(echague|isabela|santo domingo|rosales|villasis|bamban|moncada|solano|tarlac)\b/i.test(title)) return false;
  return true;
}

function parseRss(xml) {
  const items = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const raw of itemMatches) {
    const titleRaw = (raw.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
    const linkRaw = (raw.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '';
    const pubDateRaw = (raw.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '';
    const sourceRaw = (raw.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || 'Local News';

    let title = decodeEntities(titleRaw);
    const source = decodeEntities(sourceRaw);
    if (source && title.endsWith(` - ${source}`)) {
      title = title.slice(0, -(` - ${source}`).length).trim();
    }
    const link = decodeEntities(linkRaw);
    const pubDate = decodeEntities(pubDateRaw);

    if (!isCleanTitle(title)) continue;
    if (!/^https:\/\//i.test(link)) continue;
    if (items.some(x => x.title.toLowerCase() === title.toLowerCase())) continue;

    items.push({
      title,
      source,
      publishedAt: pubDate ? new Date(pubDate).toISOString().slice(0, 10) : '',
      url: link
    });
    if (items.length >= 6) break;
  }
  return items;
}

async function main() {
  let articles = [];
  try {
    const res = await fetch(RSS_URL, {
      headers: { 'User-Agent': USER_AGENT }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    articles = parseRss(xml);
  } catch (err) {
    console.warn(`Warning: Live RSS fetch failed (${err.message}); preserving existing verified headlines if present.`);
    if (fs.existsSync(OUT_FILE)) {
      const existing = JSON.parse(fs.readFileSync(OUT_FILE, 'utf8'));
      if (Array.isArray(existing.articles) && existing.articles.length > 0) {
        console.log(`Preserved ${existing.articles.length} existing verified headlines.`);
        return;
      }
    }
  }

  const payload = {
    source: 'Google News RSS',
    municipality: 'San Fabian, Pangasinan',
    domain: 'bettersanfabian.org',
    updatedAt: new Date().toISOString(),
    articles
  };

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${articles.length} sanitized headlines to data/news-headlines.json`);
}

main();
