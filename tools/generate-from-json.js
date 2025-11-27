const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..'); // Site root
const jsonDir = path.join(rootDir, 'json');

const templatePath = path.join(rootDir, 'template.html');
const template = fs.readFileSync(templatePath, 'utf8');

const jsonFiles = fs.readdirSync(rootDir).filter(file => file.endsWith('.json'));

jsonFiles.forEach(jsonFile => {
  const baseName = path.basename(jsonFile, '.json');
  const newHtmlFile = `${baseName}.html`;

  const updated = template.replace(/data\/[^"]+\.json/, `data/${jsonFile}`);

  fs.writeFileSync(path.join(rootDir, newHtmlFile), updated);
  console.log(`Generated ${newHtmlFile} from ${jsonFile}`);
});