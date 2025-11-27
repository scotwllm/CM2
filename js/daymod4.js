function daymod4() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);
  const n = dayOfYear % 4; // 0–3

  const logo = document.querySelector('img.logo');
  if (logo) logo.src = `png/logo${n}.png`;

  const styles = [
    { background: '#eecec3', color: '#000000' },
    { background: '#f8e6d9', color: '#5F574A' },
    { background: '#f1ddd6', color: '#446986' },
    { background: '#f1d4c1', color: '#575046' }
  ];

  const selected = styles[n];
  document.body.style.backgroundColor = selected.background;
  document.body.style.setProperty('--day-color', selected.background);
  document.body.style.color = selected.color;

  const resultEl = document.getElementById("daymod4result");
  if (resultEl) {
    resultEl.textContent = n;
  }

  return n;
}

daymod4(); // Call it immediately