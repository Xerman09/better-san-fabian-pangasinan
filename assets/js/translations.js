(() => {
  'use strict';

  const DICT = {
    en: {
      hotline_label: '24/7 Hotlines:',
      nav_about: 'About',
      nav_services: 'Services',
      nav_transparency: 'Transparency',
      nav_barangays: 'Barangays',
      nav_gis: 'GIS Map',
      nav_weather: 'Weather',
      nav_news: 'News',
      nav_hotlines: 'Hotlines',
      search_placeholder: 'Search barangays, services, officials...',
      hero_pill: 'Independent Civic Portal · PSGC 0105533000 · ZIP 2433',
      hero_title: 'Welcome to San Fabian, Pangasinan',
      hero_subtitle: 'Open public data, 34-barangay explorer, budget transparency, DPWH projects, live Lingayen Gulf weather radar, and verified emergency hotlines.',
      hero_cta_services: 'Explore Citizen Services',
      hero_cta_transparency: 'View Transparency Dashboard',
      about_eyebrow: 'Municipal Profile',
      about_title: 'About San Fabian, Pangasinan',
      mayors_title: 'Chronological Mayors Historical Timeline',
      services_title: 'Municipal Services & Citizen Guides',
      transparency_title: 'Transparency Dashboard',
      barangay_title: 'Explore by Barangay (34 Barangays)',
      gis_title: 'Municipal Geospatial Directory',
      weather_title: 'Weather, Street Map & Live Typhoon Radar',
      history_title: 'Brief History of San Fabian',
      landmarks_title: 'Landmarks & Points of Interest',
      news_title: 'Verified Local News Headlines',
      leadership_title: 'Municipal Leadership (2025–2028)',
      hotlines_title: 'Emergency Hotlines — Who to Call'
    },
    fil: {
      hotline_label: '24/7 Hotline:',
      nav_about: 'Tungkol',
      nav_services: 'Serbisyo',
      nav_transparency: 'Transparensiya',
      nav_barangays: 'Barangay',
      nav_gis: 'Mapa (GIS)',
      nav_weather: 'Panahon',
      nav_news: 'Balita',
      nav_hotlines: 'Hotline',
      search_placeholder: 'Maghanap ng barangay, serbisyo, opisyal...',
      hero_pill: 'Malayang Portal ng Mamamayan · PSGC 0105533000 · ZIP 2433',
      hero_title: 'Maligayang Pagdating sa San Fabian, Pangasinan',
      hero_subtitle: 'Bukas na datos pampubliko, mapa ng 34 na barangay, badyet, proyektong DPWH, lagay ng panahon sa Lingayen Gulf, at beripikadong mga hotline.',
      hero_cta_services: 'Tingnan ang mga Serbisyo',
      hero_cta_transparency: 'Buksan ang Transparensiya',
      about_eyebrow: 'Profile ng Bayan',
      about_title: 'Tungkol sa San Fabian, Pangasinan',
      mayors_title: 'Kronolohikal na Talaan ng mga Alkalde',
      services_title: 'Mga Serbisyong Munisipal at Gabay ng Mamamayan',
      transparency_title: 'Dashboard ng Transparensiya',
      barangay_title: 'Tuklasin ang 34 na Barangay',
      gis_title: 'Direktoryong Geospatial ng Munisipyo',
      weather_title: 'Panahon, Mapa at Live na Radar ng Bagyo',
      history_title: 'Maikling Kasaysayan ng San Fabian',
      landmarks_title: 'Mga Pook-Palatandaan at Atraksyon',
      news_title: 'Mga Beripikadong Balitang Lokal',
      leadership_title: 'Mga Pinuno ng Munisipyo (2025–2028)',
      hotlines_title: 'Mga Emergency Hotline — Sino ang Tatawagan'
    },
    ilo: {
      hotline_label: '24/7 a Hotline:',
      nav_about: 'Maipapan',
      nav_services: 'Serbisio',
      nav_transparency: 'Transparensia',
      nav_barangays: 'Baranggay',
      nav_gis: 'Mapa (GIS)',
      nav_weather: 'Panawen',
      nav_news: 'Damag',
      nav_hotlines: 'Hotline',
      search_placeholder: 'Agbirok iti baranggay, serbisio, opisial...',
      hero_pill: 'Nawaya a Portal ti Umili · PSGC 0105533000 · ZIP 2433',
      hero_title: 'Naragsak nga Isasangbay iti San Fabian, Pangasinan',
      hero_subtitle: 'Silulukat a datos publiko, mapa dagiti 34 a baranggay, badyet, proyekto ti DPWH, kasasaad ti panawen iti Lingayen Gulf, ken beripikado a hotline.',
      hero_cta_services: 'Kitaen dagiti Serbisio',
      hero_cta_transparency: 'Luktan ti Transparensia',
      about_eyebrow: 'Profile ti Ili',
      about_title: 'Maipapan iti San Fabian, Pangasinan',
      mayors_title: 'Kronolohikal a Listaan dagiti Mayor',
      services_title: 'Serbisio Munisipal ken Giya dagiti Umili',
      transparency_title: 'Dashboard ti Transparensia',
      barangay_title: 'Sukisoken dagiti 34 a Baranggay',
      gis_title: 'Direktorio a Geospatial ti Ili',
      weather_title: 'Panawen, Mapa ken Live a Radar ti Bagyo',
      history_title: 'Ababa a Pakasaritaan ti San Fabian',
      landmarks_title: 'Dagiti Pasiaran ken Pagilasinan',
      news_title: 'Beripikado a Lokal a Damdamag',
      leadership_title: 'Dagiti Lider ti Ili (2025–2028)',
      hotlines_title: 'Emergency Hotlines — Siasino ti Awagan'
    }
  };

  function applyLang(lang) {
    const table = DICT[lang] || DICT.en;
    document.documentElement.lang = lang === 'en' ? 'en' : lang === 'fil' ? 'tl' : 'ilo';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (table[key]) el.textContent = table[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (table[key]) el.setAttribute('placeholder', table[key]);
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    try {
      localStorage.setItem('bsf-lang', lang);
    } catch (_) {}
  }

  function initI18n() {
    let saved = 'en';
    try {
      const s = localStorage.getItem('bsf-lang');
      if (s && DICT[s]) saved = s;
    } catch (_) {}
    applyLang(saved);

    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (DICT[lang]) applyLang(lang);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initI18n);
  } else {
    initI18n();
  }
})();
