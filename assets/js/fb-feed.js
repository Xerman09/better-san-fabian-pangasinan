(() => {
  'use strict';

  const FB_PAGE_URL = 'https://www.facebook.com/LGUSanFabianPangasinan';

  function initFbFeed() {
    const iframe = document.getElementById('lgu-fb-iframe');
    if (!iframe) return;
    const width = Math.min(500, Math.max(280, Math.floor((iframe.parentElement?.clientWidth || 500) - 2)));
    const params = new URLSearchParams({
      href: FB_PAGE_URL,
      tabs: 'timeline',
      width: String(width),
      height: '420',
      small_header: 'true',
      adapt_container_width: 'true',
      hide_cover: 'false',
      show_facepile: 'false'
    });
    iframe.src = `https://www.facebook.com/plugins/page.php?${params.toString()}`;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFbFeed);
  } else {
    initFbFeed();
  }
})();
