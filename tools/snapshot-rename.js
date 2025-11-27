const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..'); // Go up one level to site root
const now = new Date();
const timestamp = now.toISOString().replace(/[-:]/g, '').slice(0, 15); // e.g., 20250916T1402

const files = fs.readdirSync(rootDir).filter(file =>
  file.endsWith('.html') &&
  file !== 'template.html' &&
  file !== 'index.html' &&
  file !== 'nav.html'
);

files.forEach(file => {
  const base = path.basename(file, '.html');
  const archived = `${base}.${timestamp}.html`;
  fs.renameSync(
    path.join(rootDir, file),
    path.join(rootDir, archived)
  );
  console.log(`Renamed ${file} → ${archived}`);
});