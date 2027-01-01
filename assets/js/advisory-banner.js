(() => {
  'use strict';

  async function loadAdvisories() {
    const banner = document.getElementById('advisory-banner');
    if (!banner) return;

    try {
      const res = await fetch('data/advisories.json', { cache: 'no-cache' });
      if (!res.ok) return;
      const list = await res.json();
      if (!Array.isArray(list)) return;

      const active = list.find(item => item && item.critical === true && item.active !== false);
      if (!active) {
        banner.hidden = true;
        return;
      }

      banner.textContent = '';

      const inner = document.createElement('div');
      inner.className = 'container advisory-inner';

      const badge = document.createElement('span');
      badge.className = 'advisory-badge';
      badge.textContent = active.source ? `ALERT · ${active.source}` : 'CRITICAL ADVISORY';

      const msg = document.createElement('span');
      msg.className = 'advisory-text';
      msg.textContent = String(active.message || active.title || '');

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'advisory-close';
      closeBtn.setAttribute('aria-label', 'Dismiss advisory');
      closeBtn.textContent = '×';
      closeBtn.addEventListener('click', () => {
        banner.hidden = true;
      });

      inner.appendChild(badge);
      inner.appendChild(msg);
      if (active.url && /^https:\/\//i.test(active.url)) {
        const link = document.createElement('a');
        link.href = active.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'advisory-link';
        link.textContent = 'Read Bulletin';
        inner.appendChild(link);
      }
      inner.appendChild(closeBtn);
      banner.appendChild(inner);
      banner.hidden = false;
    } catch (_) {
      banner.hidden = true;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadAdvisories);
  } else {
    loadAdvisories();
  }
})();
