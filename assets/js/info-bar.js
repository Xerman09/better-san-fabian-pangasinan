(() => {
  'use strict';

  const SANFABIAN_LAT = 16.1224;
  const SANFABIAN_LON = 120.4035;

  const WMO_LABELS = {
    0: 'Clear Sky',
    1: 'Mainly Clear',
    2: 'Partly Cloudy',
    3: 'Overcast',
    45: 'Fog',
    51: 'Light Drizzle',
    61: 'Light Rain',
    63: 'Moderate Rain',
    65: 'Heavy Rain',
    80: 'Rain Showers',
    95: 'Thunderstorm'
  };

  function updatePhtClock() {
    const el = document.getElementById('info-pht-clock');
    if (!el) return;
    try {
      const fmt = new Intl.DateTimeFormat('en-PH', {
        timeZone: 'Asia/Manila',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
      el.textContent = `PHT: ${fmt.format(new Date())}`;
    } catch (_) {
      el.textContent = 'PHT (UTC+8)';
    }
  }

  async function fetchWeather() {
    const el = document.getElementById('info-weather');
    if (!el) return;
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${SANFABIAN_LAT}&longitude=${SANFABIAN_LON}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FManila`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('weather fetch failed');
      const data = await res.json();
      const c = data.current || {};
      const temp = typeof c.temperature_2m === 'number' ? `${Math.round(c.temperature_2m)}°C` : '--°C';
      const hum = typeof c.relative_humidity_2m === 'number' ? `${c.relative_humidity_2m}% RH` : '';
      const label = WMO_LABELS[c.weather_code] || 'Coastal Conditions';
      el.textContent = `San Fabian: ${temp} · ${label}${hum ? ` (${hum})` : ''}`;

      const cardTemp = document.getElementById('weather-card-temp');
      const cardMeta = document.getElementById('weather-card-meta');
      if (cardTemp) cardTemp.textContent = `${temp} — ${label}`;
      if (cardMeta) {
        const wind = typeof c.wind_speed_10m === 'number' ? `${c.wind_speed_10m} km/h wind` : '';
        cardMeta.textContent = `Humidity: ${hum || 'N/A'}${wind ? ` · ${wind}` : ''} · Open-Meteo Live (16.1224° N, 120.4035° E)`;
      }
    } catch (_) {
      el.textContent = 'San Fabian: Lingayen Gulf Coastal Weather';
    }
  }

  async function fetchFx() {
    const el = document.getElementById('info-fx');
    if (!el) return;
    try {
      const res = await fetch('https://open.er-api.com/v6/latest/PHP');
      if (!res.ok) throw new Error('fx fetch failed');
      const data = await res.json();
      const usdPerPhp = data.rates && data.rates.USD;
      const phpPerUsd = usdPerPhp ? (1 / usdPerPhp).toFixed(2) : null;
      if (phpPerUsd) {
        el.textContent = `USD/PHP: ₱${phpPerUsd}`;
      }
    } catch (_) {
      el.textContent = 'FX: PHP (Live API)';
    }
  }

  function init() {
    updatePhtClock();
    setInterval(updatePhtClock, 1000);
    fetchWeather();
    fetchFx();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
