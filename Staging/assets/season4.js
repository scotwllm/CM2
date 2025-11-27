function getSeasonFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("season");
}

document.addEventListener("DOMContentLoaded", () => {
  const season = getSeasonFromURL();
  console.log("✅ DOMContentLoaded, season is:", season);

  if (!season) return;

  // Add season class to body
  document.body.classList.add(`season-${season}`);

  // Wait for partials to load before updating logos
  document.addEventListener("includes:loaded", () => {
    console.log("🔄 includes:loaded triggered");

    const logos = document.querySelectorAll("img.seasonal-logo");
    console.log(`🔍 Found ${logos.length} seasonal logo(s)`);

    logos.forEach(img => {
      const seasonalSrc = img.dataset[season];
      console.log(`🎯 Updating logo to: ${seasonalSrc}`);
      if (seasonalSrc) {
        img.src = seasonalSrc;
      }
    });
  });
});
