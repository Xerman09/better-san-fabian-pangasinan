(() => {
  'use strict';

  function initAccessibilityAndVolunteer() {
    const btnText = document.getElementById('a11y-large-text');
    const btnContrast = document.getElementById('a11y-contrast');
    const btnReset = document.getElementById('a11y-reset');

    if (btnText) {
      btnText.addEventListener('click', () => {
        const on = document.body.classList.toggle('large-text');
        btnText.setAttribute('aria-pressed', String(on));
      });
    }
    if (btnContrast) {
      btnContrast.addEventListener('click', () => {
        const on = document.body.classList.toggle('high-contrast');
        btnContrast.setAttribute('aria-pressed', String(on));
      });
    }
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        document.body.classList.remove('large-text', 'high-contrast');
        if (btnText) btnText.setAttribute('aria-pressed', 'false');
        if (btnContrast) btnContrast.setAttribute('aria-pressed', 'false');
      });
    }

    const volOverlay = document.getElementById('vol-popup-overlay');
    const volClose = document.getElementById('vol-popup-close');
    const volTriggers = document.querySelectorAll('[data-open-volunteer]');

    if (volOverlay) {
      volTriggers.forEach(btn => btn.addEventListener('click', () => {
        volOverlay.hidden = false;
      }));
      if (volClose) {
        volClose.addEventListener('click', () => {
          volOverlay.hidden = true;
        });
      }
      volOverlay.addEventListener('click', e => {
        if (e.target === volOverlay) volOverlay.hidden = true;
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccessibilityAndVolunteer);
  } else {
    initAccessibilityAndVolunteer();
  }
})();
