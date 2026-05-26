const fs = require('fs');
let html = fs.readFileSync('C:\\\\Artifu Aura\\\\index.html', 'utf-8');

const regex = /<a href="#" class="logo" style="display: flex; flex-direction: column; align-items: center; text-decoration: none;">[\s\S]*?<\/a>/;
const imageLogo = `<a href="#" class="logo">
                <img src="assets/logo.png" alt="Artify Aura Logo" style="height: 60px; object-fit: contain;">
            </a>`;

html = html.replace(regex, imageLogo);

fs.writeFileSync('C:\\\\Artifu Aura\\\\index.html', html);
