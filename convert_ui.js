const fs = require('fs');
const path = require('path');

const uiDir = './components/ui';
const files = fs.readdirSync(uiDir).filter(f => f.endsWith('.tsx'));
const converted = fs.readdirSync(uiDir).filter(f => f.endsWith('.jsx') || f.endsWith('.js')).map(f => f.replace(/\.(jsx|js)$/, ''));

files.forEach(file => {
  const base = file.replace('.tsx', '');
  if (!converted.includes(base)) {
    const content = fs.readFileSync(path.join(uiDir, file), 'utf8');
    // Simple conversion: remove type annotations
    let jsxContent = content.replace(/: React\.ComponentProps.*?\n/g, '\n');
    jsxContent = jsxContent.replace(/: React\.ComponentProps<[^>]+>/g, '');
    jsxContent = jsxContent.replace(/<React\.ComponentProps<[^>]+>\s*&\s*VariantProps<[^>]+>>/g, '');
    jsxContent = jsxContent.replace(/VariantProps<[^>]+>/g, '');
    jsxContent = jsxContent.replace(/React\.ComponentProps<[^>]+>/g, '');
    jsxContent = jsxContent.replace(/type\s+\w+\s*=/g, 'const');
    jsxContent = jsxContent.replace(/:\s*\w+(\s*[,;])/g, '$1');
    jsxContent = jsxContent.replace(/from\s+'([^']+)'$/gm, "from '$1.js'");
    jsxContent = jsxContent.replace(/from\s+"([^"]+)"$/gm, 'from "$1.js"');
    
    const jsxFile = path.join(uiDir, base + '.jsx');
    fs.writeFileSync(jsxFile, jsxContent);
    console.log(`Created ${base}.jsx`);
  }
});
