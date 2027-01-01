(() => {
  'use strict';

  function initWeatherMapToggle() {
    const btnStreet = document.getElementById('tab-street-map');
    const btnWindy = document.getElementById('tab-windy-radar');
    const panelStreet = document.getElementById('panel-street-map');
    const panelWindy = document.getElementById('panel-windy-radar');
    if (!btnStreet || !btnWindy || !panelStreet || !panelWindy) return;

    function activate(mode) {
      const isStreet = mode === 'street';
      btnStreet.classList.toggle('is-active', isStreet);
      btnStreet.setAttribute('aria-selected', String(isStreet));
      btnWindy.classList.toggle('is-active', !isStreet);
      btnWindy.setAttribute('aria-selected', String(!isStreet));
      panelStreet.hidden = !isStreet;
      panelWindy.hidden = isStreet;

      if (!isStreet && typeof window.loadSanFabianWindyRadar === 'function') {
        window.loadSanFabianWindyRadar();
      }
    }

    btnStreet.addEventListener('click', () => activate('street'));
    btnWindy.addEventListener('click', () => activate('windy'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWeatherMapToggle);
  } else {
    initWeatherMapToggle();
  }
})();
