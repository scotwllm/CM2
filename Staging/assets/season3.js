// assets/season.js

(function () {
  'use strict';

  // --- helpers & setup -------------------------------------------------------
  const root = document.documentElement;

  // If your HTML has class="no-js" on <html>, remove it once JS is running
  root.classList.remove('no-js');

  const badge = document.getElementById('season-badge');
  const meta =
    document.querySelector('meta[name="theme-color"]') ||
    (function () {
      const m = document.createElement('meta');
      m.name = 'theme-color';
      document.head.appendChild(m);
      return m;
    })();

  // Footer year (non-fatal if missing)
  const yEl = document.getElementById('y');
  if (yEl) yEl.textContent = new Date().getFullYear();

  // Your four marketing backgrounds
  const PALETTES = {
    spring: { name: 'Spring', hex: '#f8e6d9' },
    summer: { name: 'Summer', hex: '#f1ddd6' },
    autumn: { name: 'Autumn', hex: '#f1d4c1' },
    winter: { name: 'Winter', hex: '#eecec3' },
  };

  // Map day-of-year % 4 to a label (marketing seasons only—NOT real seasons)
  function daySeasonUTC() {
    const now = new Date();
    const y = now.getUTCFullYear();
    const startUTC = Date.UTC(y, 0, 1);
    const todayUTC = Date.UTC(y, now.getUTCMonth(), now.getUTCDate());
    const day = Math.floor((todayUTC - startUTC) / 86400000) + 1;
    const mod = day % 4; // 1,2,3,0
    return ({ 1: 'spring', 2: 'summer', 3: 'autumn', 0: 'winter' })[mod];
  }

  // Optional URL override (?season=summer or #season=winter)
  function readOverride() {
    const qs = new URLSearchParams(location.search);
    let v = (qs.get('season') || qs.get('s') || qs.get('palette') || '').toLowerCase();
    if (!v && location.hash) {
      const h = decodeURIComponent(location.hash.replace(/^#/, '')).trim();
      const m =
        h.match(/(?:season|s|palette)=([a-zA-Z]+)/) ||
        h.match(/^(spring|summer|autumn|fall|winter)$/i);
      v = m ? m[1].toLowerCase() : '';
    }
    if (v === 'fall') v = 'autumn';
    return ['spring', 'summer', 'autumn', 'winter'].includes(v) ? v : '';
  }

  // Load a 1x logo (no srcset while testing so retina files aren't required)
  function setLogo(season) {
    const img = document.getElementById('season-logo');
    if (!img) return;

    const src1x = `../assets/seasonal-logo-${season}.png`;
    img.src = src1x;

    console.log('[season.js] setting logo →', src1x);

    img.removeAttribute('srcset'); // ensure browser doesn't look for @2x
    img.src = src1x;
    img.alt = `Color Me Too — ${season} logo`;

    img.onerror = function () {
      console.warn('[season.js] logo failed:', this.src);
      if (season !== 'spring') {
        console.warn('[season.js] retrying with Spring…');
        setLogo('spring'); // sanity check path with a known file
      }
    };

    img.onload = function () {
      console.log('[season.js] logo loaded:', this.currentSrc || this.src);
    };
  }

  // Apply CSS vars + badge + theme color + logo + CSS class
  function applySeason(season) {
    const p = PALETTES[season];

    // Core CSS custom properties (optional fallback for inline styles)
    root.style.setProperty('--bg', p.hex);
    root.style.setProperty('--ink', '#0f172a');
    root.style.setProperty('--card', '#ffffff');
    root.style.setProperty('--ring', '#e2e8f0');

    root.style.setProperty(
      '--accent',
      season === 'autumn' ? '#b66a3a' :
      season === 'spring' ? '#ff7a59' :
      season === 'winter' ? '#3b82f6' : '#5b7fff'
    );

    // Set data attribute on <html>
    root.setAttribute('data-season', season);

    // ✅ Add class to <body> for seasonal background + text coloring
    document.body.classList.add(`season-${season}`);

    // Update theme color meta tag for mobile theming
    meta.content = p.hex;

    // Optional: badge element to show palette info
    if (badge) {
      const accent = getComputedStyle(root).getPropertyValue('--accent').trim();
      badge.innerHTML =
        `<span class="season-dot" style="background:${accent}"></span>
         <span>Today’s palette: <strong>${p.name}</strong>
         <code style="background:#0001;padding:2px 6px;border-radius:6px">${p.hex}</code></span>`;
    }

    setLogo(season);
  }

  // --- main ---------------------------------------------------------------
  try {
    const override = readOverride();
    const chosen = override || daySeasonUTC();
    console.log('[season.js] season pick →', { override: override || null, chosen });
    applySeason(chosen);
  } catch (e) {
    console.error('Season init failed:', e);
    if (badge) {
      badge.innerHTML =
        `<span class="season-dot"></span>
         <span>Couldn’t load today’s palette.</span>`;
    }
  }
})();
