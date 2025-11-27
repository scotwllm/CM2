(function(){
  'use strict';

  const root = document.documentElement;
  const badge = document.getElementById('season-badge');
  const meta = document.querySelector('meta[name="theme-color"]') || (function(){
    const m = document.createElement('meta'); 
    m.name = 'theme-color'; 
    document.head.appendChild(m); 
    return m;
  })();

  // Marketing palettes (your chosen hex values)
  const PALETTES = {
    spring:{name:'Spring', hex:'#f8e6d9'},
    summer:{name:'Summer', hex:'#f1ddd6'},
    autumn:{name:'Autumn', hex:'#f1d4c1'},
    winter:{name:'Winter', hex:'#eecec3'}
  };

  function daySeasonUTC(){
    const now = new Date();
    const y = now.getUTCFullYear();
    const startUTC = Date.UTC(y,0,1);
    const todayUTC = Date.UTC(y, now.getUTCMonth(), now.getUTCDate());
    const day = Math.floor((todayUTC - startUTC)/86400000) + 1;
    const mod = day % 4; // 1,2,3,0
    return ({1:'spring', 2:'summer', 3:'autumn', 0:'winter'})[mod];
  }

  function readOverride(){
    const qs = new URLSearchParams(location.search);
    let v = (qs.get('season') || qs.get('s') || qs.get('palette') || '').toLowerCase();
    if(!v && location.hash){
      const h = decodeURIComponent(location.hash.replace(/^#/,'')).trim();
      const m = h.match(/(?:season|s|palette)=([a-zA-Z]+)/) || h.match(/^(spring|summer|autumn|fall|winter)$/i);
      v = m ? m[1].toLowerCase() : '';
    }
    if(v === 'fall') v = 'autumn';
    return ['spring','summer','autumn','winter'].includes(v) ? v : '';
  }

 /* function setLogo(season){
    const img = document.getElementById('season-logo');
    if(!img) return;
    const src1x = `assets/seasonal-logo-${season}.png`;
    const src2x = `assets/seasonal-logo-${season}@2x.png`;
    img.removeAttribute('srcset');
    img.src = src1x;
    if(window.devicePixelRatio && window.devicePixelRatio > 1.3){
      img.srcset = `${src1x} 1x, ${src2x} 2x`;
    }
    img.alt = `Color Me Too — ${PALETTES[season].name} logo`;
    img.onerror = function(){
      if(season !== 'spring'){ applySeason('spring'); } else { img.style.display = 'none'; }
    };
  }
    
function setLogo(season){
  const img = document.getElementById('season-logo');
  if(!img){ console.warn('No #season-logo element found'); return; }

  const src1x = `assets/seasonal-logo-${season}.png`;
  const src2x = `assets/seasonal-logo-${season}@2x.png`;

  console.log('[season.js] season:', season, '→ trying:', src1x);

  // make the box visible during testing
  img.style.outline = '1px dashed rgba(0,0,0,.25)';
  img.style.background = 'rgba(0,0,0,.03)';

  img.removeAttribute('srcset');
  img.src = src1x;

  if (window.devicePixelRatio && window.devicePixelRatio > 1.3) {
    img.srcset = `${src1x} 1x, ${src2x} 2x`;
  }
    */
function setLogo(season){
  const img = document.getElementById('season-logo');
  if(!img) return;

  const src1x = `assets/seasonal-logo-${season}.png`;
  const bust = `?v=${Date.now()}`; // cache-bust while testing

  console.log('[season.js] setting logo:', src1x);
  img.removeAttribute('srcset');     // ensure the browser doesn't try a 2x candidate
  img.src = src1x + bust;
  img.alt = `Color Me Too — ${season} logo`;

  img.onerror = function () {
    console.warn('[season.js] failed:', this.src);
    if (season !== 'spring') {
      console.warn('[season.js] retrying with Spring…');
      setLogo('spring');             // sanity check path with a known file
    }
  };
}



  img.onerror = function(){
    console.warn('[season.js] failed to load:', this.src);
    // sanity check: try Spring once
    if (season !== 'spring') {
      console.warn('[season.js] retrying with Spring logo…');
      setLogo('spring');
    } else {
      console.warn('[season.js] Spring also failed — leaving box visible');
    }
  };

  img.onload = function(){
    console.log('[season.js] loaded:', this.currentSrc || this.src);
    img.style.outline = 'none';
    img.style.background = 'transparent';
  };

  img.alt = `Color Me Too — ${season} logo`;
}



  function applySeason(season){
    const p = PALETTES[season];
    root.style.setProperty('--bg', p.hex);
    root.style.setProperty('--ink', '#0f172a');
    root.style.setProperty('--card', '#ffffff');
    root.style.setProperty('--ring', '#e2e8f0');
    root.style.setProperty('--accent',
      season==='autumn' ? '#b66a3a' :
      season==='spring' ? '#ff7a59' :
      season==='winter' ? '#3b82f6' : '#5b7fff'
    );
    root.setAttribute('data-season', season);

    if(badge){
      badge.innerHTML =
        `<span class="season-dot" style="background:${getComputedStyle(root).getPropertyValue('--accent')}"></span>
         <span>Today’s palette: <strong>${p.name}</strong> 
         <code style="background:#0001;padding:2px 6px;border-radius:6px">${p.hex}</code></span>`;
    }
    meta.content = p.hex;
    setLogo(season);
  }

  try {
    const override = readOverride();
    const chosen = override || daySeasonUTC();
    console.log('Season pick →', {override: override || null, chosen});
    applySeason(chosen);
    const yEl = document.getElementById('y'); 
    if(yEl) yEl.textContent = new Date().getFullYear();
  } catch (e) {
    console.error('Season init failed:', e);
    if (badge) badge.innerHTML = `<span class="season-dot"></span><span>Couldn’t load today’s palette.</span>`;
  }
})();
