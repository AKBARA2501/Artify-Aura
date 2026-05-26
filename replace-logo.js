const fs = require('fs');

let html = fs.readFileSync('C:\\\\Artifu Aura\\\\index.html', 'utf-8');

const newLogo = `
            <a href="#" class="logo" style="display: flex; flex-direction: column; align-items: center; text-decoration: none;">
                <div style="font-family: var(--font-serif); color: var(--gold-primary); display: flex; align-items: center; gap: 4px;">
                    <span style="font-size: 2.2rem; font-weight: 700; font-style: italic; line-height: 1;">A</span>
                    <div style="display: flex; flex-direction: column; line-height: 0.9; margin-top: 6px;">
                        <span style="font-size: 1.1rem; letter-spacing: 2px;">RTIFY</span>
                        <span style="font-size: 1.1rem; letter-spacing: 2px;">URA</span>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 4px; color: var(--text-light); margin-top: -2px; margin-left: 30px;">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M15 4V2"></path><path d="M15 16v-2"></path><path d="M8 9h2"></path><path d="M20 9h2"></path><path d="M17.8 11.8L19 13"></path><path d="M15 9h.01"></path><path d="M17.8 6.2L19 5"></path><path d="M3 21l9-9"></path><path d="M12.2 6.2L11 5"></path>
                    </svg>
                </div>
            </a>
`;

html = html.replace(/<a href="#" class="logo">\s*<img src="assets\/logo\.png"[^>]+>\s*<\/a>/, newLogo);

fs.writeFileSync('C:\\\\Artifu Aura\\\\index.html', html);
