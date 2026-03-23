/* ══════════════════════════════════════════════
   PHẠM LONG VŨ — PORTFOLIO SCRIPTS
   main.js
   ══════════════════════════════════════════════ */

// ── CANVAS PARTICLE SYSTEM ────────────────────
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const PARTICLE_COUNT = 80;
const particles = [];

class Particle {
    constructor() { this.reset(true); }

    reset(init = false) {
        this.x = Math.random() * canvas.width;
        this.y = init ? Math.random() * canvas.height : canvas.height + 10;
        this.size = Math.random() * 1.5 + 0.3;
        this.speedY = Math.random() * 0.4 + 0.1;
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.opacity = Math.random() * 0.5 + 0.1;
        this.color = Math.random() > 0.5 ? '124,106,247' : '56,189,248';
    }

    update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        if (this.y < -10) this.reset();
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
        ctx.fill();
    }
}

for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 100) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(124,106,247,${0.08 * (1 - dist / 100)})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ── CUSTOM CURSOR ─────────────────────────────
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
});

function animateCursor() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .skill-item, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.background = 'var(--accent2)';
        ring.style.width = '50px';
        ring.style.height = '50px';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '12px';
        cursor.style.height = '12px';
        cursor.style.background = 'var(--accent)';
        ring.style.width = '36px';
        ring.style.height = '36px';
    });
});

// ── SCROLL REVEAL ─────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .timeline-item').forEach(el => revealObserver.observe(el));

// ── PROJECT CARDS STAGGER ─────────────────────
const allCards = document.querySelectorAll('.project-card');

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const delay = Array.from(allCards).indexOf(entry.target) * 120;
            setTimeout(() => entry.target.classList.add('visible'), delay);
        }
    });
}, { threshold: 0.1 });

allCards.forEach(card => cardObserver.observe(card));

// ── COUNTER ANIMATION ─────────────────────────
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => counterObserver.observe(el));

function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.count === '100' ? '%' : '+';
    let start = 0;
    const duration = 1500;

    const step = timestamp => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target) + (progress === 1 ? suffix : '');
        if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
}

// ── NAV SCROLL EFFECT ─────────────────────────
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 50;
    nav.style.background = scrolled
        ? 'rgba(10,10,15,0.95)'
        : 'rgba(10,10,15,0.7)';
});

// ── MODAL ─────────────────────────────────────
const modal = document.getElementById('contactModal');
const contactBtn = document.getElementById('contactBtn');
const modalClose = document.getElementById('modalClose');

contactBtn.addEventListener('click', e => {
    e.preventDefault();
    modal.classList.add('open');
});

modalClose.addEventListener('click', () => {
    modal.classList.remove('open');
});

modal.addEventListener('click', e => {
    if (e.target === modal) modal.classList.remove('open');
});

// ── TIMELINE STAGGER ──────────────────────────
const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const items = document.querySelectorAll('.timeline-item');
            items.forEach((item, i) => {
                setTimeout(() => item.classList.add('visible'), i * 150);
            });
            tlObserver.disconnect();
        }
    });
}, { threshold: 0.1 });

const timeline = document.querySelector('.timeline');
if (timeline) tlObserver.observe(timeline);