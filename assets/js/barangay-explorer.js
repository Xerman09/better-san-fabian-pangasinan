(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  async function initBarangayExplorer() {
    const svg = document.getElementById('barangay-voronoi-svg');
    const select = document.getElementById('barangay-select');
    const detail = document.getElementById('barangay-detail-panel');
    if (!svg || !detail) return;

    try {
      const res = await fetch('data/sanfabian-pangasinan-barangays-map.json');
      if (!res.ok) throw new Error('Failed to load barangay map');
      const data = await res.json();
      const list = data.barangays || [];

      svg.setAttribute('viewBox', data.viewBox || '0 0 600 520');
      svg.textContent = '';

      const polyMap = new Map();

      function selectBarangay(name) {
        const b = list.find(item => item.name.toLowerCase() === String(name).toLowerCase()) || list[0];
        if (!b) return;

        polyMap.forEach((el, key) => {
          el.classList.toggle('is-selected', key === b.name);
        });
        if (select) select.value = b.name;

        detail.textContent = '';

        const tag = document.createElement('span');
        tag.className = 'section-eyebrow';
        tag.textContent = `${b.classification} Barangay · PSGC ${b.psgc}`;

        const title = document.createElement('h3');
        title.style.margin = '0.35rem 0 0.5rem';
        title.style.fontFamily = 'var(--font-display)';
        title.textContent = `Barangay ${b.name}`;

        const notes = document.createElement('p');
        notes.className = 'section-subtitle';
        notes.style.marginBottom = '1rem';
        notes.textContent = b.notes;

        const stats = document.createElement('div');
        stats.className = 'grid-2';
        stats.style.marginBottom = '1rem';

        const pairs = [
          ['PSA 2024 Population', b.pop2024.toLocaleString()],
          ['PSA 2020 Population', b.pop2020.toLocaleString()],
          ['2025 Registered Voters', b.voters2025.toLocaleString()],
          ['Land Area', `${b.areaKm2} km²`]
        ];
        for (const [k, v] of pairs) {
          const box = document.createElement('div');
          box.style.padding = '0.75rem';
          box.style.background = '#f8fafc';
          box.style.borderRadius = '8px';
          box.style.border = '1px solid #e2e8f0';
          const val = document.createElement('div');
          val.className = 'tabular-nums';
          val.style.fontWeight = '800';
          val.style.color = '#0032a0';
          val.style.fontSize = '1.15rem';
          val.textContent = v;
          const lbl = document.createElement('div');
          lbl.style.fontSize = '0.78rem';
          lbl.style.color = '#475569';
          lbl.textContent = k;
          box.appendChild(val);
          box.appendChild(lbl);
          stats.appendChild(box);
        }

        const dir = document.createElement('a');
        dir.className = 'btn btn--navy';
        dir.href = b.directionsUrl;
        dir.target = '_blank';
        dir.rel = 'noopener noreferrer';
        dir.textContent = `Directions to Brgy. ${b.name}`;

        detail.appendChild(tag);
        detail.appendChild(title);
        detail.appendChild(notes);
        detail.appendChild(stats);
        detail.appendChild(dir);
      }

      window.selectSanFabianBarangay = selectBarangay;

      if (select) {
        select.textContent = '';
        for (const b of list) {
          const opt = document.createElement('option');
          opt.value = b.name;
          opt.textContent = `${b.name} (${b.pop2024.toLocaleString()})`;
          select.appendChild(opt);
        }
        select.addEventListener('change', () => selectBarangay(select.value));
      }

      for (const b of list) {
        const poly = document.createElementNS(SVG_NS, 'polygon');
        poly.setAttribute('points', b.svgPoints);
        poly.setAttribute('class', 'brgy-poly');
        poly.setAttribute('tabindex', '0');
        poly.setAttribute('role', 'button');
        poly.setAttribute('aria-label', `Barangay ${b.name}, 2024 population ${b.pop2024.toLocaleString()}`);

        const titleEl = document.createElementNS(SVG_NS, 'title');
        titleEl.textContent = `${b.name} — Pop 2024: ${b.pop2024.toLocaleString()} | Voters 2025: ${b.voters2025.toLocaleString()}`;
        poly.appendChild(titleEl);

        poly.addEventListener('click', () => selectBarangay(b.name));
        poly.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectBarangay(b.name);
          }
        });

        svg.appendChild(poly);
        polyMap.set(b.name, poly);
      }

      // Default select Poblacion
      selectBarangay('Poblacion');
    } catch (_) {
      detail.textContent = 'Unable to load barangay map data.';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBarangayExplorer);
  } else {
    initBarangayExplorer();
  }
})();
