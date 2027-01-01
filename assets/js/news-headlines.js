(() => {
  'use strict';

  async function loadNews() {
    const grid = document.getElementById('news-headlines-grid');
    if (!grid) return;

    try {
      const res = await fetch('data/news-headlines.json');
      if (!res.ok) throw new Error('news load failed');
      const data = await res.json();
      const articles = Array.isArray(data.articles) ? data.articles : [];

      grid.textContent = '';
      if (!articles.length) {
        const p = document.createElement('p');
        p.className = 'section-subtitle';
        p.textContent = 'No recent headlines available. Run npm run sync:news to refresh verified San Fabian, Pangasinan RSS stories.';
        grid.appendChild(p);
        return;
      }

      for (const item of articles.slice(0, 6)) {
        const card = document.createElement('article');
        card.className = 'card';

        const meta = document.createElement('div');
        meta.style.fontSize = '0.76rem';
        meta.style.fontWeight = '700';
        meta.style.color = '#0032a0';
        meta.style.marginBottom = '0.35rem';
        meta.textContent = `${item.source || 'News'}${item.publishedAt ? ` · ${item.publishedAt}` : ''}`;

        const h3 = document.createElement('h3');
        h3.style.margin = '0 0 0.65rem';
        h3.style.fontSize = '1rem';
        h3.style.lineHeight = '1.35';
        h3.textContent = String(item.title || '');

        const a = document.createElement('a');
        a.href = /^https:\/\//i.test(item.url || '') ? item.url : 'https://www.sanfabian.gov.ph';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.style.fontSize = '0.84rem';
        a.style.fontWeight = '700';
        a.textContent = 'Read Full Story →';

        card.appendChild(meta);
        card.appendChild(h3);
        card.appendChild(a);
        grid.appendChild(card);
      }
    } catch (_) {
      grid.textContent = 'Unable to load news headlines.';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadNews);
  } else {
    loadNews();
  }
})();
