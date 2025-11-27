const fs = require('fs');
const path = require('path');

const now = new Date();
const timestamp = now.toISOString().replace(/[-:]/g, '').slice(0, 15); // e.g., 20250916T1350

const files = fs.readdirSync('.').filter(file =>
  file.endsWith('.html') &&
  file !== 'template.html' &&
  file !== 'index.html'
);

files.forEach(file => {
  const base = path.basename(file, '.html');
  const archived = `${base}.${timestamp}.html`;
  fs.renameSync(file, archived);
  console.log(`Renamed ${file} → ${archived}`);
});
