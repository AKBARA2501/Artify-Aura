const fs = require('fs');

// 1. UPDATE INDEX.HTML
let html = fs.readFileSync('C:\\\\Artifu Aura\\\\index.html', 'utf-8');

// Add custom cursor
if (!html.includes('custom-cursor')) {
    html = html.replace('<body>', '<body>\n    <div class="custom-cursor"></div>\n    <div class="custom-cursor-follower"></div>');
}

// Add canvas to hero section
if (!html.includes('hero-particles')) {
    html = html.replace('<div class="hero-bg-overlay"></div>', '<div class="hero-bg-overlay"></div>\n        <canvas id="hero-particles"></canvas>');
}

fs.writeFileSync('C:\\\\Artifu Aura\\\\index.html', html);


// 2. UPDATE STYLE.CSS
let css = fs.readFileSync('C:\\\\Artifu Aura\\\\style.css', 'utf-8');

// Add custom cursor styles
if (!css.includes('.custom-cursor')) {
    css += `
/* --- Dynamic Aesthetic Enhancements --- */
@media (pointer: fine) {
    body {
        cursor: none;
    }
}
.custom-cursor, .custom-cursor-follower {
    position: fixed;
    top: 0; left: 0;
    pointer-events: none;
    border-radius: 50%;
    z-index: 9999;
    transform: translate(-50%, -50%);
}
.custom-cursor {
    width: 8px; height: 8px;
    background: var(--gold-primary);
    transition: width 0.2s, height 0.2s;
    box-shadow: 0 0 10px var(--gold-primary);
}
.custom-cursor-follower {
    width: 32px; height: 32px;
    border: 1px solid rgba(212, 175, 55, 0.5);
    transition: width 0.2s, height 0.2s, background 0.2s;
    transition-timing-function: ease-out;
}
.custom-cursor.active {
    width: 12px; height: 12px;
}
.custom-cursor-follower.active {
    width: 48px; height: 48px;
    background: rgba(212, 175, 55, 0.15);
}

/* Particles */
#hero-particles {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    z-index: 1;
    pointer-events: none;
}

/* Parallax */
.hero-section {
    background-attachment: fixed;
}

/* Shine Effect on Buttons */
.btn-primary {
    position: relative;
    overflow: hidden;
}
.btn-primary::after {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 50%; height: 100%;
    background: linear-gradient(to right, transparent, rgba(255,255,255,0.4), transparent);
    transform: skewX(-25deg);
    animation: shine 4s infinite;
}
@keyframes shine {
    0% { left: -100%; }
    20% { left: 200%; }
    100% { left: 200%; }
}

/* Enhanced Card Hover */
.catalog-card {
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
}
.catalog-card:hover {
    transform: translateY(-12px) scale(1.03);
    box-shadow: 0 20px 40px rgba(0,0,0,0.6), 0 0 20px rgba(212, 175, 55, 0.15);
    z-index: 10;
}
`;
}
fs.writeFileSync('C:\\\\Artifu Aura\\\\style.css', css);


// 3. UPDATE APP.JS
let js = fs.readFileSync('C:\\\\Artifu Aura\\\\app.js', 'utf-8');

if (!js.includes('hero-particles')) {
    js += `
// --- 11. Dynamic Aesthetics (Cursor & Particles) ---
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.custom-cursor-follower');

if (window.matchMedia("(pointer: fine)").matches) {
    let mouseX = 0, mouseY = 0;
    let posX = 0, posY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animateCursor() {
        posX += (mouseX - posX) * 0.15;
        posY += (mouseY - posY) * 0.15;
        if(follower) {
            follower.style.left = posX + 'px';
            follower.style.top = posY + 'px';
        }
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverElements = document.querySelectorAll('a, button, .catalog-card, .chip-btn, .nav-link');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
            follower.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
            follower.classList.remove('active');
        });
    });
}

// Canvas Particles for Hero Section
const canvas = document.getElementById('hero-particles');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];

    function initParticles() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = document.querySelector('.hero-section').offsetHeight;
        particles = [];
        for (let i = 0; i < 60; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 2.5 + 0.5,
                speedX: Math.random() * 0.6 - 0.3,
                speedY: Math.random() * -0.8 - 0.2,
                opacity: Math.random() * 0.6 + 0.1
            });
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = \`rgba(212, 175, 55, \${p.opacity})\`;
            ctx.fill();

            p.x += p.speedX;
            p.y += p.speedY;

            if (p.y < 0) {
                p.y = height;
                p.x = Math.random() * width;
            }
            if (p.x > width) p.x = 0;
            if (p.x < 0) p.x = width;
        });
        requestAnimationFrame(drawParticles);
    }

    initParticles();
    drawParticles();
    window.addEventListener('resize', initParticles);
}
`;
}
fs.writeFileSync('C:\\\\Artifu Aura\\\\app.js', js);
