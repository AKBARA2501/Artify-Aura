const fs = require('fs');

const updateName = (text) => text.replace(/Artifu Aura/g, 'Artify Aura').replace(/artifu aura/g, 'artify aura');

// 1. UPDATE INDEX.HTML
let html = fs.readFileSync('C:\\\\Artifu Aura\\\\index.html', 'utf-8');
html = updateName(html);
// Change fonts
html = html.replace(
    /family=Cinzel:wght@400;600;700;800&family=Montserrat:wght@300;400;500;600;700&display=swap/g,
    'family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap'
);
fs.writeFileSync('C:\\\\Artifu Aura\\\\index.html', html);

// 2. UPDATE APP.JS
let js = fs.readFileSync('C:\\\\Artifu Aura\\\\app.js', 'utf-8');
js = updateName(js);
fs.writeFileSync('C:\\\\Artifu Aura\\\\app.js', js);

// 3. UPDATE STYLE.CSS
let css = fs.readFileSync('C:\\\\Artifu Aura\\\\style.css', 'utf-8');
css = updateName(css);

// Change Font families
css = css.replace(/--font-serif:\s*'Cinzel',\s*serif;/g, "--font-serif: 'Playfair Display', serif;");
css = css.replace(/--font-sans:\s*'Montserrat',\s*sans-serif;/g, "--font-sans: 'Outfit', sans-serif;");

// Update Color Theme (To a rich, modern "Midnight Charcoal & Champagne Gold" aesthetic)
css = css.replace(/--bg-deep: #050505;/g, '--bg-deep: #0F1218;'); // Slate dark
css = css.replace(/--bg-card: #0d0d0d;/g, '--bg-card: #161A23;'); // Slightly lighter slate
css = css.replace(/--bg-dark-gray: #141414;/g, '--bg-dark-gray: #1A1E29;'); // Rich slate
css = css.replace(/--gold-primary: #D4AF37;/g, '--gold-primary: #E2C08D;'); // Champagne gold
css = css.replace(/--gold-light: #F3E0B5;/g, '--gold-light: #FDF3E1;'); // Very light champagne
css = css.replace(/--gold-dark: #AA771C;/g, '--gold-dark: #A6865A;'); // Muted bronze
css = css.replace(/--gold-metallic: linear-gradient\(135deg, #AA771C 0%, #F5D382 30%, #D4AF37 50%, #F3E0B5 75%, #AA771C 100%\);/g, '--gold-metallic: linear-gradient(135deg, #C29B62 0%, #E2C08D 30%, #FDF3E1 50%, #E2C08D 75%, #A6865A 100%);');
css = css.replace(/--gold-glow: 0 0 10px rgba\(212, 175, 55, 0\.1\);/g, '--gold-glow: 0 0 15px rgba(226, 192, 141, 0.15);');
css = css.replace(/--gold-glow-hover: 0 0 15px rgba\(212, 175, 55, 0\.2\);/g, '--gold-glow-hover: 0 0 25px rgba(226, 192, 141, 0.3);');

// Replace any remaining rgba(212, 175, 55, ...) with the new gold rgba(226, 192, 141, ...)
css = css.replace(/rgba\(212, 175, 55,/g, 'rgba(226, 192, 141,');

fs.writeFileSync('C:\\\\Artifu Aura\\\\style.css', css);

console.log("Updated Artify Aura successfully.");
