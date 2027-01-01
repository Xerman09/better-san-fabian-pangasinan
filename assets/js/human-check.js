(() => {
  'use strict';

  // Passive Web Crypto SHA-256 Proof-of-Work anti-bot shield (no CAPTCHA popup)
  async function runPassivePow() {
    if (!window.crypto || !window.crypto.subtle) return;
    try {
      const existing = sessionStorage.getItem('bsf_pow_verified');
      if (existing) {
        document.documentElement.dataset.humanVerified = '1';
        return;
      }
      const enc = new TextEncoder();
      const seed = `bettersanfabian.org:${new Date().toISOString().slice(0, 10)}`;
      let nonce = 0;
      while (nonce < 50000) {
        const digest = await window.crypto.subtle.digest('SHA-256', enc.encode(`${seed}:${nonce}`));
        const bytes = new Uint8Array(digest);
        // 12-bit leading zero target (fast passive verification)
        if (bytes[0] === 0 && (bytes[1] & 0xf0) === 0) {
          sessionStorage.setItem('bsf_pow_verified', String(nonce));
          document.documentElement.dataset.humanVerified = '1';
          break;
        }
        nonce++;
      }
    } catch (_) {}
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      runPassivePow();
      registerServiceWorker();
    });
  } else {
    runPassivePow();
    registerServiceWorker();
  }
})();
