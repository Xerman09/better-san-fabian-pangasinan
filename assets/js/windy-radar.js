(() => {
  'use strict';

  let loaded = false;

  window.loadSanFabianWindyRadar = function loadSanFabianWindyRadar() {
    if (loaded) return;
    const frame = document.getElementById('windy-radar-iframe');
    if (!frame) return;
    frame.src = 'https://embed.windy.com/embed2.html?lat=16.122&lon=120.404&detailLat=16.122&detailLon=120.404&width=650&height=400&zoom=9&level=surface&overlay=wind&product=ecmwf&menu=&message=true&marker=true&calendar=now&pressure=true&type=map&location=coordinates&detail=&metricWind=km%2Fh&metricTemp=%C2%B0C&radarRange=-1';
    loaded = true;
  };
})();
