(() => {
  'use strict';

  function initLandmarksFilter() {
    const buttons = document.querySelectorAll('[data-landmark-filter]');
    const cards = document.querySelectorAll('[data-landmark-cat]');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-landmark-filter');
        buttons.forEach(b => b.classList.toggle('is-active', b === btn));
        cards.forEach(card => {
          const match = cat === 'All' || card.getAttribute('data-landmark-cat') === cat;
          card.hidden = !match;
        });
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLandmarksFilter);
  } else {
    initLandmarksFilter();
  }
})();
