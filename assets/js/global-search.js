(() => {
  'use strict';

  const BARANGAYS = [
    { name: 'Alacan', pop2020: 1968, pop2024: 2117, voters2025: 1315 },
    { name: 'Ambalangan-Dalin', pop2020: 2331, pop2024: 2202, voters2025: 1289 },
    { name: 'Angio', pop2020: 3416, pop2024: 3536, voters2025: 2197 },
    { name: 'Anonang', pop2020: 4688, pop2024: 4749, voters2025: 3132 },
    { name: 'Aramal', pop2020: 3490, pop2024: 3459, voters2025: 2189 },
    { name: 'Bigbiga', pop2020: 1309, pop2024: 1318, voters2025: 788 },
    { name: 'Binday', pop2020: 2377, pop2024: 2301, voters2025: 1412 },
    { name: 'Bolaoen', pop2020: 1519, pop2024: 1368, voters2025: 762 },
    { name: 'Bolasi', pop2020: 3108, pop2024: 3126, voters2025: 1932 },
    { name: 'Cabaruan', pop2020: 1473, pop2024: 1505, voters2025: 1066 },
    { name: 'Cayanga', pop2020: 4735, pop2024: 4797, voters2025: 3016 },
    { name: 'Colisao', pop2020: 861, pop2024: 985, voters2025: 620 },
    { name: 'Gumot', pop2020: 917, pop2024: 905, voters2025: 692 },
    { name: 'Inmalog Norte', pop2020: 1310, pop2024: 1338, voters2025: 1015 },
    { name: 'Inmalog Sur', pop2020: 1908, pop2024: 1804, voters2025: 1122 },
    { name: 'Lekep-Butao', pop2020: 2761, pop2024: 2935, voters2025: 1920 },
    { name: 'Lipit-Tomeeng', pop2020: 2259, pop2024: 2236, voters2025: 1370 },
    { name: 'Longos Central', pop2020: 2849, pop2024: 2772, voters2025: 1889 },
    { name: 'Longos Proper', pop2020: 2431, pop2024: 2295, voters2025: 1418 },
    { name: 'Longos-Amangonan-Parac-Parac Fabrica', pop2020: 2820, pop2024: 2858, voters2025: 1804 },
    { name: 'Mabilao', pop2020: 2977, pop2024: 3065, voters2025: 1980 },
    { name: 'Nibaliw Central', pop2020: 811, pop2024: 694, voters2025: 730 },
    { name: 'Nibaliw East', pop2020: 2535, pop2024: 2371, voters2025: 1724 },
    { name: 'Nibaliw Magliba', pop2020: 1765, pop2024: 1720, voters2025: 1133 },
    { name: 'Nibaliw Narvarte (Nibaliw West Compound)', pop2020: 2707, pop2024: 2751, voters2025: 1791 },
    { name: 'Nibaliw Vidal (Nibaliw West Proper)', pop2020: 3576, pop2024: 3623, voters2025: 2294 },
    { name: 'Palapad', pop2020: 1883, pop2024: 2208, voters2025: 1339 },
    { name: 'Poblacion', pop2020: 3910, pop2024: 3978, voters2025: 2836 },
    { name: 'Rabon', pop2020: 2536, pop2024: 2713, voters2025: 1507 },
    { name: 'Sagud-Bahley', pop2020: 4354, pop2024: 3890, voters2025: 2704 },
    { name: 'Sobol', pop2020: 2862, pop2024: 3174, voters2025: 1948 },
    { name: 'Tempra-Guilig', pop2020: 3924, pop2024: 3958, voters2025: 2728 },
    { name: 'Tiblong', pop2020: 1281, pop2024: 1289, voters2025: 831 },
    { name: 'Tocok', pop2020: 3777, pop2024: 3674, voters2025: 2395 }
  ];

  const INDEX = [
    ...BARANGAYS.map(b => ({
      title: `Brgy. ${b.name}`,
      category: 'Barangay',
      meta: `2024 Pop: ${b.pop2024.toLocaleString()} · 2020: ${b.pop2020.toLocaleString()} · Voters: ${b.voters2025.toLocaleString()}`,
      href: '#explore-by-barangay',
      barangay: b.name
    })),
    { title: 'Hon. Marlyn Espino-Agbayani', category: 'Official', meta: 'Municipal Mayor (2025–2028) · Lakas-CMD', href: '#leadership' },
    { title: 'Hon. Constante Batrina Agbayani', category: 'Official', meta: 'Municipal Vice Mayor (2025–2028) · NP', href: '#leadership' },
    { title: 'Hon. Maria Georgina "Manay Gina" P. De Venecia', category: 'Official', meta: '4th District Representative · Pangasinan', href: '#leadership' },
    { title: 'Hon. Fina I. Ibasan', category: 'Official', meta: 'Sangguniang Bayan · Majority Floor Leader', href: '#leadership' },
    { title: 'Hon. Melody R. Rapallo-Erfe', category: 'Official', meta: 'Sangguniang Bayan · Asst. Majority Floor Leader', href: '#leadership' },
    { title: 'Hon. Chelsea Mae N. Narvasa', category: 'Official', meta: 'Sangguniang Bayan Member', href: '#leadership' },
    { title: 'Hon. Mamerto "Pitong" A. Malanum', category: 'Official', meta: 'Sangguniang Bayan · Minority Floor Leader', href: '#leadership' },
    { title: 'Hon. Marieta C. Cuaresma', category: 'Official', meta: 'Sangguniang Bayan Member', href: '#leadership' },
    { title: 'Hon. Hercules P. Magliba', category: 'Official', meta: 'Sangguniang Bayan · Asst. Majority Floor Leader', href: '#leadership' },
    { title: 'Hon. Kimberly G. Bandarlipe-De Guzman', category: 'Official', meta: 'Sangguniang Bayan Member', href: '#leadership' },
    { title: 'Hon. Rolando J. Pedralvez', category: 'Official', meta: 'Sangguniang Bayan Member', href: '#leadership' },
    { title: 'Hon. David B. Agbayani', category: 'Official', meta: 'ABC President · Ex-Officio SB Member', href: '#leadership' },
    { title: 'Hon. Isaac Geneson S. Agbayani', category: 'Official', meta: 'SK Federation President · Ex-Officio SB Member', href: '#leadership' },
    { title: 'Civil Registry Office (MCRO)', category: 'Service', meta: 'Birth, Marriage & Death Certificates · Poblacion', href: '#municipal-services-gateway' },
    { title: 'Business Permits & Licensing (BPLO)', category: 'Service', meta: 'New & Renewal Business Permits · Municipal Hall', href: '#municipal-services-gateway' },
    { title: 'Municipal Treasury (RPT)', category: 'Service', meta: 'Real Property Tax & Local Assessments', href: '#municipal-services-gateway' },
    { title: 'San Fabian Rural Health Unit (RHU)', category: 'Health', meta: 'Tel: (075) 511-3593 · Primary Care & Immunization', href: '#municipal-services-gateway' },
    { title: 'Social Services (MSWDO)', category: 'Service', meta: 'Senior Citizen, PWD & Indigent Assistance', href: '#municipal-services-gateway' },
    { title: 'MDRRMO & Coastal Safety', category: 'Service', meta: 'Disaster Preparedness & Lingayen Gulf Advisories', href: '#municipal-services-gateway' },
    { title: 'San Fabian National High School', category: 'School', meta: 'Brgy. Nibaliw East · Tel: (075) 511-4465', href: '#gis-directory' },
    { title: 'Ambalangan Dalin National High School', category: 'School', meta: 'Brgy. Ambalangan-Dalin · DepEd Pangasinan II', href: '#gis-directory' },
    { title: 'Anonang National High School', category: 'School', meta: 'Brgy. Anonang · DepEd Pangasinan II', href: '#gis-directory' },
    { title: 'Binday National High School', category: 'School', meta: 'Brgy. Binday · DepEd Pangasinan II', href: '#gis-directory' },
    { title: 'Mabilao National High School', category: 'School', meta: 'Brgy. Mabilao · DepEd Pangasinan II', href: '#gis-directory' },
    { title: 'San Fabian Integrated School SPED Center', category: 'School', meta: 'Brgy. Mabilao · DepEd Pangasinan II', href: '#gis-directory' },
    { title: 'St. Fabian, Pope and Martyr Parish Church', category: 'Landmark', meta: 'Brgy. Poblacion · Archdiocese of Lingayen-Dagupan', href: '#landmarks' },
    { title: 'San Fabian Municipal Hall & Bulwagan', category: 'Landmark', meta: 'Alvear St., Brgy. Poblacion', href: '#landmarks' },
    { title: 'White & Blue Beaches (WWII Landing Zones)', category: 'Landmark', meta: 'Brgy. Nibaliw Vidal, Nibaliw Central & Bolasi', href: '#landmarks' },
    { title: 'PNP San Fabian Police Station', category: 'Hotline', meta: '(075) 636-3664 · 0998-967-3007', href: '#hotlines' },
    { title: 'BFP San Fabian Fire Station', category: 'Hotline', meta: '(075) 511-4606 · Alvear St., Poblacion', href: '#hotlines' },
    { title: 'Dagupan Electric Corporation (DECORP)', category: 'Hotline', meta: '(075) 600-7333 · Power Outage Reporting', href: '#hotlines' },
    { title: 'Pangasinan PDRRMO (24/7 Rescue)', category: 'Hotline', meta: '(075) 600-0692 · 0998-584-6867', href: '#hotlines' },
    { title: 'CY 2026 Municipal Budget (₱395.87M)', category: 'Transparency', meta: 'Pangasinan SP Res. No. 473-2026', href: '#transparency' },
    { title: 'DPWH Pangasinan 2nd DEO Projects', category: 'Transparency', meta: '27AH0057 (Mabilao), 25AH0016 (Bigbiga), 25AH0026, 22AH0083 (Rabon)', href: '#transparency' }
  ];

  function initGlobalSearch() {
    const overlay = document.getElementById('search-modal-overlay');
    const input = document.getElementById('search-modal-input');
    const resultsBox = document.getElementById('search-results-list');
    const closeBtn = document.getElementById('search-modal-close');
    const triggers = document.querySelectorAll('[data-open-search]');
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');

    if (navToggle && mainNav) {
      navToggle.addEventListener('click', () => {
        const open = mainNav.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(open));
      });
      mainNav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
          mainNav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    if (!overlay || !input || !resultsBox) return;

    function render(query) {
      const q = (query || '').trim().toLowerCase();
      const matches = q
        ? INDEX.filter(item =>
            item.title.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.meta.toLowerCase().includes(q)
          ).slice(0, 14)
        : INDEX.slice(0, 10);

      resultsBox.textContent = '';

      if (matches.length === 0) {
        const empty = document.createElement('p');
        empty.style.padding = '1rem';
        empty.style.color = '#475569';
        empty.textContent = `No matches found for "${query}". Try searching a barangay (e.g., Cayanga, Poblacion, Nibaliw East) or hotline.`;
        resultsBox.appendChild(empty);
        return;
      }

      for (const item of matches) {
        const a = document.createElement('a');
        a.className = 'search-result-item';
        a.href = item.href;

        const left = document.createElement('div');
        const title = document.createElement('div');
        title.style.fontWeight = '700';
        title.textContent = item.title;
        const meta = document.createElement('div');
        meta.style.fontSize = '0.78rem';
        meta.style.color = '#475569';
        meta.textContent = item.meta;
        left.appendChild(title);
        left.appendChild(meta);

        const badge = document.createElement('span');
        badge.className = 'section-eyebrow';
        badge.style.marginBottom = '0';
        badge.textContent = item.category;

        a.appendChild(left);
        a.appendChild(badge);
        a.addEventListener('click', () => {
          closeModal();
          if (item.barangay && typeof window.selectSanFabianBarangay === 'function') {
            window.selectSanFabianBarangay(item.barangay);
          }
        });
        resultsBox.appendChild(a);
      }
    }

    function openModal(initialQuery) {
      overlay.hidden = false;
      input.value = initialQuery || '';
      render(input.value);
      setTimeout(() => input.focus(), 20);
    }

    function closeModal() {
      overlay.hidden = true;
    }

    window.openGlobalSearch = openModal;

    const heroForm = document.getElementById('hero-search-form');
    const heroInput = document.getElementById('hero-search-input');
    if (heroForm && heroInput) {
      heroForm.addEventListener('submit', e => {
        e.preventDefault();
        openModal(heroInput.value);
      });
    }

    triggers.forEach(btn => btn.addEventListener('click', () => openModal('')));
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeModal();
    });

    input.addEventListener('input', () => render(input.value));

    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (overlay.hidden) openModal('');
        else closeModal();
      } else if (e.key === 'Escape' && !overlay.hidden) {
        closeModal();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGlobalSearch);
  } else {
    initGlobalSearch();
  }
})();
