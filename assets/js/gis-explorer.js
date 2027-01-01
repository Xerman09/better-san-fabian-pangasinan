(() => {
  'use strict';

  async function initGisDirectory() {
    const mapEl = document.getElementById('gis-leaflet-map');
    const filterEl = document.getElementById('gis-category-filters');
    const countEl = document.getElementById('gis-poi-count');
    if (!mapEl || typeof window.L === 'undefined') return;

    try {
      const res = await fetch('data/sanfabian-pangasinan-gis.json');
      if (!res.ok) throw new Error('GIS data failed');
      const data = await res.json();
      const pois = data.pois || [];

      const map = window.L.map(mapEl).setView(data.center || [16.135, 120.418], 12);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      if (Array.isArray(data.boundary) && data.boundary.length > 2) {
        window.L.polygon(data.boundary, {
          color: '#0032a0',
          weight: 2,
          fillColor: '#0032a0',
          fillOpacity: 0.08
        }).addTo(map);
      }

      const layerGroup = window.L.layerGroup().addTo(map);

      function renderCategory(cat) {
        layerGroup.clearLayers();
        const filtered = cat === 'All' ? pois : pois.filter(p => p.category === cat);
        if (countEl) {
          countEl.textContent = `Showing ${filtered.length} of ${pois.length} verified POIs in San Fabian, Pangasinan`;
        }
        for (const p of filtered) {
          const m = window.L.marker([p.lat, p.lon]).addTo(layerGroup);
          const pop = document.createElement('div');
          const strong = document.createElement('strong');
          strong.textContent = p.name;
          const catLine = document.createElement('div');
          catLine.style.fontSize = '0.76rem';
          catLine.style.fontWeight = '700';
          catLine.style.color = '#0032a0';
          catLine.textContent = `${p.category} · ${p.barangay}`;
          const addr = document.createElement('div');
          addr.style.fontSize = '0.8rem';
          addr.style.color = '#475569';
          addr.textContent = p.address;
          pop.appendChild(strong);
          pop.appendChild(catLine);
          pop.appendChild(addr);
          m.bindPopup(pop);
        }
      }

      if (filterEl) {
        const categories = ['All', 'Municipal Gov', 'Barangay', 'Health / Clinic', 'Schools', 'Landmarks'];
        filterEl.textContent = '';
        categories.forEach((cat, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'filter-pill' + (idx === 0 ? ' is-active' : '');
          btn.textContent = cat;
          btn.addEventListener('click', () => {
            filterEl.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            renderCategory(cat);
          });
          filterEl.appendChild(btn);
        });
      }

      renderCategory('All');
    } catch (_) {
      if (countEl) countEl.textContent = 'Unable to load GIS directory.';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGisDirectory);
  } else {
    initGisDirectory();
  }
})();
