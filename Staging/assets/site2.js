(() => {
  // Remove no-js class when JS is running
  document.documentElement.classList.remove('no-js');

  // Footer year
  const y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  // Day of year
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / (1000 * 60 * 60 * 24));

  // Rotate on marketing quarter (NOT real seasons)
  const mod = dayOfYear % 4;

  // Appearance map per mod value
  const appearances = [
    { bg: '#f8e6d9', text: '#1e3a1f', logo: 'assets/seasonal-logo-spring.png' },
    { bg: '#f1ddd6', text: '#24303a', logo: 'assets/seasonal-logo-summer.png' },
    { bg: '#f1d4c1', text: '#402c1e', logo: 'assets/seasonal-logo-autumn.png' },
    { bg: '#eecec3', text: '#102532', logo: 'assets/seasonal-logo-winter.png' }
  ];

  const current = appearances[mod];

  // Apply background + text color
  document.body.style.background = current.bg;
  document.body.style.color = current.text;

  // Swap logo
  const logo = document.getElementById('season-logo');
  if (logo) logo.src = current.logo;

  // Optional: update badge text color dot
  const dot = document.querySelector('.season-dot');
  if (dot) dot.style.background = current.text;

  // Optional: replace loading message with a simple confirmation
  const badgeMsg = document.querySelector('#season-badge span:last-child');
  if (badgeMsg) badgeMsg.textContent = 'Palette applied';
})();

