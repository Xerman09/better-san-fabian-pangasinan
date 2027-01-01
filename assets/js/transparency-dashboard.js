(() => {
  'use strict';

  // Guardrail G1: Strictly verified DPWH Pangasinan 2nd DEO contracts naming San Fabian, Pangasinan
  const DPWH_CONTRACTS = [
    {
      id: '27AH0057',
      title: 'Construction of Road, Barangay Mabilao, San Fabian, Pangasinan',
      barangay: 'Brgy. Mabilao',
      abc: '₱4,950,000.00',
      source: 'DPWH Pangasinan 2nd DEO · NEP FY 2027 ITB (Dec. 21, 2026)',
      lat: 16.1620,
      lon: 120.4350
    },
    {
      id: '25AH0016',
      title: 'Construction of Road at Barangay Bigbiga, San Fabian, Pangasinan',
      barangay: 'Brgy. Bigbiga',
      abc: '₱4,950,000.00',
      source: 'DPWH Pangasinan 2nd DEO · Final APP FY 2025 (Jan. 31, 2025)',
      lat: 16.1530,
      lon: 120.4510
    },
    {
      id: '25AH0026',
      title: 'Infrastructure / Road Project, San Fabian, Pangasinan',
      barangay: 'San Fabian, Pangasinan',
      abc: '₱4,950,000.00',
      source: 'DPWH Pangasinan 2nd DEO · Post-Contract Award Disclosure (Feb. 2025)',
      lat: 16.1224,
      lon: 120.4035
    },
    {
      id: '22AH0083',
      title: 'Construction of Road at Barangay Rabon, San Fabian, Pangasinan',
      barangay: 'Brgy. Rabon',
      abc: 'Contract Awarded (FY 2022)',
      source: 'DPWH Pangasinan 2nd DEO · Contract Agreement (Feb. 22, 2022)',
      lat: 16.2016,
      lon: 120.4218
    }
  ];

  let dpwhMap = null;
  const markers = {};

  function initDpwhMap() {
    const mapEl = document.getElementById('dpwh-leaflet-map');
    if (!mapEl || typeof window.L === 'undefined') return;
    if (dpwhMap) {
      setTimeout(() => dpwhMap.invalidateSize(), 60);
      return;
    }

    dpwhMap = window.L.map(mapEl).setView([16.1500, 120.4250], 12);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(dpwhMap);

    for (const c of DPWH_CONTRACTS) {
      const m = window.L.marker([c.lat, c.lon]).addTo(dpwhMap);
      const pop = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = `${c.id} · ${c.barangay}`;
      const p1 = document.createElement('div');
      p1.textContent = c.title;
      const p2 = document.createElement('div');
      p2.style.fontSize = '0.8rem';
      p2.style.color = '#475569';
      p2.textContent = `${c.abc} — ${c.source}`;
      pop.appendChild(strong);
      pop.appendChild(p1);
      pop.appendChild(p2);
      m.bindPopup(pop);
      markers[c.id] = m;
    }
  }

  function renderDpwhList() {
    const listEl = document.getElementById('dpwh-contract-list');
    if (!listEl) return;
    listEl.textContent = '';

    DPWH_CONTRACTS.forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dpwh-card' + (idx === 0 ? ' is-active' : '');

      const idEl = document.createElement('div');
      idEl.style.fontWeight = '800';
      idEl.style.color = '#0032a0';
      idEl.textContent = `${c.id} · ${c.barangay}`;

      const titleEl = document.createElement('div');
      titleEl.style.fontSize = '0.88rem';
      titleEl.style.margin = '0.2rem 0';
      titleEl.textContent = c.title;

      const metaEl = document.createElement('div');
      metaEl.style.fontSize = '0.78rem';
      metaEl.style.color = '#475569';
      metaEl.textContent = `${c.abc} · ${c.source}`;

      btn.appendChild(idEl);
      btn.appendChild(titleEl);
      btn.appendChild(metaEl);

      btn.addEventListener('click', () => {
        listEl.querySelectorAll('.dpwh-card').forEach(x => x.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (dpwhMap && markers[c.id]) {
          dpwhMap.setView([c.lat, c.lon], 14, { animate: true });
          markers[c.id].openPopup();
        }
      });

      listEl.appendChild(btn);
    });
  }

  function initTabs() {
    const tabs = document.querySelectorAll('[data-transparency-tab]');
    const panels = document.querySelectorAll('[data-transparency-panel]');
    if (!tabs.length) return;

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-transparency-tab');
        tabs.forEach(t => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach(p => {
          p.hidden = p.getAttribute('data-transparency-panel') !== target;
        });
        if (target === 'dpwh') {
          initDpwhMap();
        }
      });
    });

    renderDpwhList();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTabs);
  } else {
    initTabs();
  }
})();
