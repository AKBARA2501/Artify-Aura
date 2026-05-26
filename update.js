const fs = require('fs');

// 1. Update index.html
let html = fs.readFileSync('C:\\\\Artifu Aura\\\\index.html', 'utf-8');
html = html.replace(/<option value="([^"]+)"(.*?)>([^<]+) - ₹(\d+)\s*\(Retail\).*?<\/option>/g, '<option value="$1"$2>$3 - ₹$4</option>');

html = html.replace(/<th>Wholesale Price<\/th>\n\s*/g, '');
html = html.replace(/<div class="price-row">\s*<span>Wholesale Price:<\/span>\s*<strong id="summary-price-wholesale">.*?<\/strong>\s*<\/div>\n\s*/g, '');

// Replace text logo with image logo
html = html.replace(/<a href="#" class="logo">\s*<span class="logo-text">Artifu Aura<\/span>\s*<span class="logo-sub">GIFT & FRAME SHOP<\/span>\s*<\/a>/g, `<a href="#" class="logo">
                <img src="assets/logo.png" alt="Artifu Aura Logo" style="height: 60px; object-fit: contain;">
            </a>`);

// Also remove "Customer Price (Retail):" and change to "Price:"
html = html.replace(/<span>Customer Price \(Retail\):<\/span>/g, '<span>Price:</span>');
html = html.replace(/<th>Customer Price<\/th>/g, '<th>Price</th>');

fs.writeFileSync('C:\\\\Artifu Aura\\\\index.html', html);

// 2. Update app.js
let js = fs.readFileSync('C:\\\\Artifu Aura\\\\app.js', 'utf-8');
js = js.replace(/'Customer Rate: ₹(\d+)\/-', 'Wholesale Rate: ₹(\d+)\/-'/g, "'Price: ₹$1/-'");
js = js.replace(/\\n💰 \*Customer Price:\* ₹\$\{selectedSizeObj\.retail\}\/-\\n💼 \*Wholesale Price:\* ₹\$\{selectedSizeObj\.wholesale\}\/-/g, '\\n💰 *Price:* ₹${selectedSizeObj.retail}/-');
js = js.replace(/summaryPriceWholesale\.textContent = `₹\$\{selectedSizeObj\.wholesale\}\/-\`;\n\s*/g, '');
js = js.replace(/const summaryPriceWholesale = document.getElementById\('summary-price-wholesale'\);\n\s*/g, '');

js = js.replace(/<td>₹\$\{f\.wholesale\}\/-<\/td>\n\s*/g, '');

fs.writeFileSync('C:\\\\Artifu Aura\\\\app.js', js);
