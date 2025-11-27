/* =========================================================
   ColorMeToo — site.js (includes loader + seasonal theming)
   ========================================================= */

/* === includes loader (fetches [data-include] partials) === */
(() => {
  const FLAG = "__includes_wired__";
  if (window[FLAG]) return;
  window[FLAG] = true;

  function loadIncludes(root = document) {
    const els = [...root.querySelectorAll("[data-include]")];

    if (els.length === 0) {
      // No includes; still announce ready so listeners run.
      window.__includesLoaded = true;
      document.dispatchEvent(new Event("includes:loaded"));
      return Promise.resolve();
    }

    return Promise.all(
      els.map(el => {
        const url = el.getAttribute("data-include");
        if (!url) return Promise.resolve();
        return fetch(url, { cache: "no-cache" })
          .then(r => (r.ok ? r.text() : Promise.reject(r.status)))
          .then(html => { el.innerHTML = html; })
          .catch(err => console.warn("Include failed:", url, err));
      })
    ).then(() => {
      window.__includesLoaded = true;
      document.dispatchEvent(new Event("includes:loaded"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { loadIncludes(); }, { once: true });
  } else {
    loadIncludes();
  }

  // Optional manual refresh if you ever need it
  window.reloadIncludes = () => loadIncludes();
})();

/* === seasonal theming (adds body.season-* and swaps logo) === */
(() => {
  const FLAG = "__season_wired__";
  if (window[FLAG]) return;
  window[FLAG] = true;

  // URL override: ?season=winter|spring|summer|autumn
  const ALLOWED = ["winter","spring","summer","autumn"];
  let OVERRIDE_SEASON = (() => {
    try {
      const q = new URLSearchParams(location.search).get("season");
      return ALLOWED.includes(q) ? q : null;
    } catch { return null; }
  })();

  // Default logo paths (used if no data-* attributes on the <img>)
  const IMG_BY_SEASON = {
    winter: "/assets/seasonal-logo-winter.png",
    spring: "/assets/seasonal-logo-spring.png",
    summer: "/assets/seasonal-logo-summer.png",
    autumn: "/assets/seasonal-logo-autumn.png",
  };

  // Month-based mapping (swap later if you adopt the 4-day modulo)
  function getSeason(d = new Date()) {
    const m = d.getMonth(); // 0=Jan
    if (m === 11 || m <= 1) return "winter";
    if (m >= 2 && m <= 4)   return "spring";
    if (m >= 5 && m <= 7)   return "summer";
    return "autumn";
  }

  // If your 4-day cycle is desired, replace getSeason with this and set anchor:
  /*
  const MODULO_ANCHOR = new Date('2025-01-01T00:00:00Z'); // Day 1 anchor (UTC)
  function getSeason(d = new Date()) {
    const daysSince = Math.floor(
      (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) -
       Date.UTC(MODULO_ANCHOR.getUTCFullYear(), MODULO_ANCHOR.getUTCMonth(), MODULO_ANCHOR.getUTCDate())) / 86400000
    );
    const idx = ((daysSince % 4) + 4) % 4; // 0..3
    return ['spring','summer','autumn','winter'][idx];
  }
  */

  function pickLogoUrl(imgEl, season) {
    // Prefer per-image data attributes if present (works with relative paths in partials)
    const dataUrl = imgEl?.dataset?.[season]; // e.g., data-autumn="assets/..."
    if (dataUrl) return dataUrl;
    // Fallback to global map
    return IMG_BY_SEASON[season] || null;
  }

  function setLogo(season) {
    const logo = document.querySelector("img.seasonal-logo, #season-logo");
    if (!logo) return;
    const url = pickLogoUrl(logo, season);
    if (!url) return;
    logo.src = url;
    logo.decoding = "async";
  }

  function applySeason() {
    const season = OVERRIDE_SEASON || getSeason();
    document.body.classList.remove("season-winter","season-spring","season-summer","season-autumn");
    document.body.classList.add(`season-${season}`);
    setLogo(season);

    const badge = document.getElementById("season-badge");
    if (badge) {
      const label = badge.querySelector("span:last-child");
      if (label) label.textContent = `Today's palette: ${season[0].toUpperCase()}${season.slice(1)}`;
    }
  }

  // Ensure we run after partials are injected so the logo element exists
  document.addEventListener("includes:loaded", applySeason);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applySeason, { once: true });
  } else {
    applySeason();
  }

  // DevTools helper + programmatic override (also reflects in URL)
  window.setSeason = (name) => {
    if (!ALLOWED.includes(name)) return;
    OVERRIDE_SEASON = name;
    applySeason();
    try {
      const url = new URL(location.href);
      url.searchParams.set("season", name);
      history.replaceState(null, "", url);
    } catch {}
  };
})();
