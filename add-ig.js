const fs = require('fs');

const igSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;
const igIconOnly = `<a href="https://instagram.com/artify__aura" target="_blank" rel="noopener noreferrer" class="btn btn-icon-only" aria-label="Enquire on Instagram" title="Enquire on Instagram">${igSvg}</a>`;

// 1. UPDATE INDEX.HTML
let html = fs.readFileSync('C:\\\\Artifu Aura\\\\index.html', 'utf-8');

// Update visualizer CTA
const visRegex = /(<a href="#" id="frame-order-cta" class="btn btn-primary btn-full-width">[\s\S]*?<\/a>)/;
if (!html.includes('Enquire on Instagram</a>')) {
    html = html.replace(visRegex, `$1\n                        <a href="https://instagram.com/artify__aura" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-full-width" style="margin-top: 12px;">${igSvg.replace('<svg ', '<svg class="btn-icon" ')} Enquire on Instagram</a>`);
}

// Update catalog cards (12 instances)
const cardBottomRegex = /(<button class="btn btn-icon-only btn-order-single"[^>]+>[\s\S]*?<\/button>)/g;
html = html.replace(cardBottomRegex, `<div style="display: flex; gap: 8px;">\n                            $1\n                            ${igIconOnly}\n                        </div>`);

// Update combos (8 instances)
const comboBtnRegex = /(<button class="btn btn-primary btn-full-width btn-order-combo"[^>]+>\s*Order Combo Bundle\s*<\/button>)/g;
html = html.replace(comboBtnRegex, `<div style="display: flex; gap: 10px;">\n                        $1\n                        <a href="https://instagram.com/artify__aura" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="padding: 12px; display: flex; align-items: center; justify-content: center;" title="Enquire on Instagram">${igSvg.replace('<svg ', '<svg style="width: 20px; height: 20px;" ')}</a>\n                    </div>`);

// Update pricing table header (1 instance)
html = html.replace(/<th>Order<\/th>/, '<th>Order / Enquire</th>');

// Update contact form button
const contactSubmitRegex = /(<button type="submit" class="btn btn-primary btn-full-width">[\s\S]*?<\/button>)/;
html = html.replace(contactSubmitRegex, `$1\n                    <a href="https://instagram.com/artify__aura" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-full-width" style="margin-top: 16px;">${igSvg.replace('<svg ', '<svg class="btn-icon" ')} Direct Message on Instagram</a>`);

fs.writeFileSync('C:\\\\Artifu Aura\\\\index.html', html);


// 2. UPDATE APP.JS
let js = fs.readFileSync('C:\\\\Artifu Aura\\\\app.js', 'utf-8');

// Update modal
const modalBtnRegex = /(<a href="\$\{waLink\}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">[\s\S]*?<\/a>)/;
js = js.replace(modalBtnRegex, `<div style="display: flex; gap: 12px; margin-top: 24px;">\n                        $1\n                        <a href="https://instagram.com/artify__aura" target="_blank" rel="noopener noreferrer" class="btn btn-outline" title="Enquire on Instagram">${igSvg.replace('<svg ', '<svg class="btn-icon" ')} Enquire</a>\n                    </div>`);

// Update pricing table rows
const tableOrderRegex = /(<a href="\$\{waLink\}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm btn-table-order">\s*Order\s*<\/a>)/g;
js = js.replace(tableOrderRegex, `<div style="display: flex; gap: 6px;">\n                            $1\n                            <a href="https://instagram.com/artify__aura" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" title="Enquire on Instagram" style="padding: 8px;">IG</a>\n                        </div>`);

fs.writeFileSync('C:\\\\Artifu Aura\\\\app.js', js);
