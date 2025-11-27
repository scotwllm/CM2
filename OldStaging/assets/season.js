// /assets/season.js
(function () {
  'use strict';

  // Wall/background colors (Summer fixed to #EDE5E2)
  var WALL = {
    spring: '#EDE5DF',
    summer: '#EDE5E2',
    autumn: '#E3D7CF',
    winter: '#E3D6D1'
  };

  function getSeason() {
    var qs = new URLSearchParams(location.search);
    var v = (qs.get('season') || '').toLowerCase();
    if (!v && location.hash) v = location.hash.replace(/^#/, '').toLowerCase();
    if (v === 'fall') v = 'autumn';
    return ['spring','summer','autumn','winter'].indexOf(v) !== -1 ? v : 'spring';
  }

  // Use either id="season-logo" (index.html) or id="logo" (index2.html)
  var img = document.getElementById('season-logo') || document.getElementById('logo');
  if (!img) return; // no logo on this page

  var season = getSeason();

  // Set wall/background color
  document.documentElement.style.setProperty('--bg', WALL[season]);
  if (document.body) document.body.style.background = 'var(--bg)';

  // Point to your logo files
  var base = '/assets';
  img.style.display = '';
  img.src = base + '/seasonal-logo-' + season + '.png';
  img.alt = 'Color Me Too — ' + season.charAt(0).toUpperCase() + season.slice(1) + ' logo';

  // Fallback if a seasonal image is missing
  img.onerror = function () {
    if (season !== 'spring') {
      img.onerror = null;
      img.src = base + '/seasonal-logo-spring.png';
    } else {
      img.style.display = 'none';
    }
  };

  // Optional: remove the “Loading today’s palette…” badge line
  var badge = document.getElementById('season-badge');
  if (badge) badge.remove();

  // Optional: set © year
  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();
})();
