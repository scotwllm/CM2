const fs = require('fs');
const path = require('path');

const imageDir = path.join(__dirname, 'images');
const output = [];

fs.readdirSync(imageDir).forEach(file => {
  const ext = path.extname(file).toLowerCase();
  if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
    const safeAlt = file.replace(/[-_]/g, ' ').replace(/\.[^/.]+$/, '');
    output.push(`
  <div class="card">
    <a href="images/${file}" class="lightbox">
      <img src="images/${file}" alt="${safeAlt}" />
    </a>
    <a class="download" href="images/${file}" download>Download</a>
  </div>`);
  }
});

console.log(output.join('\n'));