document.addEventListener("includes:loaded", () => {
  const season = new URLSearchParams(window.location.search).get("season");
  if (!season) return;

  // Set body class for seasonal theming
document.body.classList.remove('season-spring', 'season-summer', 'season-autumn', 'season-winter');
document.body.classList.add(`season-${season}`);

  // Swap logo image
  const logo = document.querySelector("img.seasonal-logo");
  if (logo && logo.dataset[season.toLowerCase()]) {
    logo.src = logo.dataset[season.toLowerCase()];
  }
});

