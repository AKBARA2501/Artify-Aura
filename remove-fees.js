const fs = require('fs');

// 1. UPDATE INDEX.HTML
let html = fs.readFileSync('C:\\\\Artifu Aura\\\\index.html', 'utf-8');

// Remove rows from price-summary-box
html = html.replace(/<div class="price-row">\s*<span>Courier Rate \(Tamil Nadu Only\):<\/span>\s*<strong id="summary-price-courier">.*?<\/strong>\s*<\/div>/g, '');
html = html.replace(/<div class="price-row">\s*<span>Gift Packing Charge \(Optional\):<\/span>\s*<strong id="summary-price-packing">.*?<\/strong>\s*<\/div>/g, '');

// Remove table headers
html = html.replace(/<th>Courier \(TN Only\)<\/th>\n\s*/g, '');
html = html.replace(/<th>Gift Packing<\/th>\n\s*/g, '');

// Update "Why Choose" section text
html = html.replace(/Enjoy free door-step shipping across all orders\. Courier rate \(Tamil Nadu only\) is just ₹50-60\/-\./g, 'Enjoy free door-step shipping across all orders.');

fs.writeFileSync('C:\\\\Artifu Aura\\\\index.html', html);


// 2. UPDATE APP.JS
let js = fs.readFileSync('C:\\\\Artifu Aura\\\\app.js', 'utf-8');

// Remove from specs array
js = js.replace(/, 'Courier \(TN\): ₹\d+\/-', 'Gift Packing: ₹\d+\/-'/g, '');

// Remove from visualizer element assignments
js = js.replace(/summaryPriceCourier\.textContent = `₹\$\{selectedSizeObj\.courier\}\/-\`;\n\s*/g, '');
js = js.replace(/summaryPricePacking\.textContent = `₹\$\{selectedSizeObj\.packing\}\/-\`;\n\s*/g, '');

// Clean up dom queries if any
js = js.replace(/const summaryPriceCourier = document\.getElementById\('summary-price-courier'\);\n\s*/g, '');
js = js.replace(/const summaryPricePacking = document\.getElementById\('summary-price-packing'\);\n\s*/g, '');

// Remove from whatsapp msg in visualizer
js = js.replace(/\\n🚚 \*Courier Rate \(TN\):\* ₹\$\{selectedSizeObj\.courier\}\/-\\n🎁 \*Gift Packing:\* ₹\$\{selectedSizeObj\.packing\}\/-/g, '');

// Remove from whatsapp msg in pricing table
js = js.replace(/\\n🚚 \*Courier \(TN\):\* ₹\$\{f\.courier\}\/-/g, '');

// Remove from pricing table HTML builder
js = js.replace(/<td>₹\$\{f\.courier\}\/-<\/td>\n\s*/g, '');
js = js.replace(/<td>₹\$\{f\.packing\}\/-<\/td>\n\s*/g, '');

fs.writeFileSync('C:\\\\Artifu Aura\\\\app.js', js);
