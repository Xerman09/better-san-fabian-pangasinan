#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT_DIR = path.resolve(__dirname, '..', 'assets', 'images', 'logo');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Original geometric civic emblem for BetterSanFabian (San Fabian, Pangasinan):
// Civic Navy (#0032a0) shield-circle + Golden Yellow (#f2c91d) rising coastal sun rays + Lingayen Gulf waves.
const EMBLEM_INNER = `
  <defs>
    <linearGradient id="bsf-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0032a0"/>
      <stop offset="100%" stop-color="#001f66"/>
    </linearGradient>
    <clipPath id="bsf-clip">
      <rect x="4" y="4" width="56" height="56" rx="14"/>
    </clipPath>
  </defs>
  <rect x="4" y="4" width="56" height="56" rx="14" fill="url(#bsf-sky)"/>
  <g clip-path="url(#bsf-clip)">
    <!-- Golden sun rays -->
    <g stroke="#f2c91d" stroke-width="2.4" stroke-linecap="round" opacity="0.9">
      <line x1="32" y1="11" x2="32" y2="16"/>
      <line x1="17" y1="17" x2="21" y2="21"/>
      <line x1="47" y1="17" x2="43" y2="21"/>
      <line x1="12" y1="30" x2="17" y2="30"/>
      <line x1="52" y1="30" x2="47" y2="30"/>
    </g>
    <!-- Rising coastal sun -->
    <circle cx="32" cy="33" r="10.5" fill="#f2c91d"/>
    <!-- Lingayen Gulf geometric waves -->
    <path d="M4 39 Q13 33 22 39 T40 39 T60 39 L60 60 L4 60 Z" fill="#ffffff" opacity="0.96"/>
    <path d="M4 45 Q13 39 22 45 T40 45 T60 45 L60 60 L4 60 Z" fill="#0044cc"/>
    <path d="M4 51.5 Q13 46.5 22 51.5 T40 51.5 T60 51.5 L60 60 L4 60 Z" fill="#002373"/>
  </g>
  <rect x="4" y="4" width="56" height="56" rx="14" fill="none" stroke="#f2c91d" stroke-width="2"/>
`;

const emblemSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="BetterSanFabian Civic Emblem">${EMBLEM_INNER}</svg>\n`;

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">${EMBLEM_INNER}</svg>\n`;

const wordmarkLightSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 64" width="300" height="64" role="img" aria-label="BetterSanFabian — San Fabian, Pangasinan">
  <g>${EMBLEM_INNER}</g>
  <text x="74" y="34" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="22" font-weight="800" fill="#0032a0" letter-spacing="-0.4">Better<tspan fill="#0f172a">SanFabian</tspan></text>
  <text x="75" y="51" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="600" fill="#475569" letter-spacing="1.1">SAN FABIAN, PANGASINAN</text>
</svg>\n`;

const wordmarkDarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 64" width="300" height="64" role="img" aria-label="BetterSanFabian — San Fabian, Pangasinan">
  <g>${EMBLEM_INNER}</g>
  <text x="74" y="34" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="22" font-weight="800" fill="#f2c91d" letter-spacing="-0.4">Better<tspan fill="#ffffff">SanFabian</tspan></text>
  <text x="75" y="51" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="600" fill="#cbd5e1" letter-spacing="1.1">SAN FABIAN, PANGASINAN</text>
</svg>\n`;

fs.writeFileSync(path.join(OUT_DIR, 'logo-emblem.svg'), emblemSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'favicon.svg'), faviconSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'logo-wordmark.svg'), wordmarkLightSvg, 'utf8');
fs.writeFileSync(path.join(OUT_DIR, 'logo-wordmark-dark.svg'), wordmarkDarkSvg, 'utf8');

// Pure-Node PNG encoder for multi-resolution favicon.ico (16x16, 32x32, 48x48)
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function renderEmblemPng(size) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const cx = size * 0.5;
  const sunCy = size * 0.52;
  const sunR = size * 0.17;
  const radius = size * 0.22;
  const pad = Math.max(1, Math.round(size * 0.06));

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter none
    for (let x = 0; x < size; x++) {
      const idx = rowStart + 1 + x * 4;
      // Rounded square SDF
      const qx = Math.abs(x + 0.5 - cx) - (size / 2 - pad - radius);
      const qy = Math.abs(y + 0.5 - cx) - (size / 2 - pad - radius);
      const dist = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - radius;

      if (dist > 0.5) {
        raw[idx] = 0; raw[idx + 1] = 0; raw[idx + 2] = 0; raw[idx + 3] = 0;
        continue;
      }

      // Default civic navy gradient
      let r = 0, g = Math.round(50 - (y / size) * 18), b = Math.round(160 - (y / size) * 50), a = 255;

      // Golden border
      if (dist > -Math.max(1.2, size * 0.045)) {
        r = 242; g = 201; b = 29;
      } else {
        // Wave equations
        const nx = x / size;
        const ny = y / size;
        const w1 = 0.61 + 0.045 * Math.sin(nx * Math.PI * 3.5);
        const w2 = 0.71 + 0.045 * Math.sin(nx * Math.PI * 3.5);
        const w3 = 0.81 + 0.04 * Math.sin(nx * Math.PI * 3.5);

        if (ny >= w3) {
          r = 0; g = 35; b = 115;
        } else if (ny >= w2) {
          r = 0; g = 68; b = 204;
        } else if (ny >= w1) {
          r = 255; g = 255; b = 255;
        } else if (Math.hypot(x + 0.5 - cx, y + 0.5 - sunCy) <= sunR) {
          r = 242; g = 201; b = 29;
        }
      }

      raw[idx] = r;
      raw[idx + 1] = g;
      raw[idx + 2] = b;
      raw[idx + 3] = a;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw)),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

function buildMultiResIco(sizes) {
  const images = sizes.map(s => ({ size: s, data: renderEmblemPng(s) }));
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // ICO
  header.writeUInt16LE(images.length, 4);

  const entries = [];
  let offset = 6 + images.length * 16;
  for (const img of images) {
    const e = Buffer.alloc(16);
    e[0] = img.size === 256 ? 0 : img.size;
    e[1] = img.size === 256 ? 0 : img.size;
    e[2] = 0;
    e[3] = 0;
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(img.data.length, 8);
    e.writeUInt32LE(offset, 12);
    entries.push(e);
    offset += img.data.length;
  }

  return Buffer.concat([header, ...entries, ...images.map(i => i.data)]);
}

const icoBuf = buildMultiResIco([16, 32, 48]);
fs.writeFileSync(path.join(OUT_DIR, 'favicon.ico'), icoBuf);

console.log('Generated BetterSanFabian civic emblem, wordmarks, favicon.svg, and multi-res favicon.ico (16/32/48) in assets/images/logo/.');
