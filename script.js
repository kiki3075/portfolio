// TEMA (svetlý / tmavý režim)
// Trieda 'light' sa aplikuje na <html> (v<head> skripte), aby sa predišlo bliknutiu pri načítaní.
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;

function applyTheme(isLight) {
    root.classList.toggle('light', isLight);
    themeToggle.textContent = isLight ? '☀️' : '🌙';
}

applyTheme(root.classList.contains('light'));

themeToggle.addEventListener('click', () => {
    const isLight = !root.classList.contains('light');
    applyTheme(isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

function setMenu(open) {
    navLinks.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
}

hamburger.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('active'));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
});

// Zatvorenie menu klávesom Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
});

// POHYBLIVÁ RAKETA – presúvanie myšou, dotykom alebo klávesnicou
const rocket = document.getElementById('draggable-rocket');
let rocketOffsetX = 0;
let rocketOffsetY = 0;
let rocketVelocityX = 110;
let rocketVelocityY = 75;
let rocketAutoResumeAt = 0;
let lastRocketFrame = 0;

function placeRocket() {
    const rect = rocket.getBoundingClientRect();
    rocket.style.left = `${rect.left}px`;
    rocket.style.top = `${rect.top}px`;
}

function keepRocketInViewport() {
    const rect = rocket.getBoundingClientRect();
    const maxX = window.innerWidth - rect.width;
    const maxY = window.innerHeight - rect.height;
    rocket.style.left = `${Math.max(0, Math.min(rect.left, maxX))}px`;
    rocket.style.top = `${Math.max(0, Math.min(rect.top, maxY))}px`;
}

placeRocket();

function flyRocket(timestamp) {
    if (!reduceMotion && timestamp >= rocketAutoResumeAt && !rocket.classList.contains('dragging')) {
        const deltaSeconds = lastRocketFrame ? Math.min((timestamp - lastRocketFrame) / 1000, 0.05) : 0;
        const rect = rocket.getBoundingClientRect();
        const maxX = window.innerWidth - rect.width;
        const maxY = window.innerHeight - rect.height;
        let left = rect.left + rocketVelocityX * deltaSeconds;
        let top = rect.top + rocketVelocityY * deltaSeconds;

        if (left <= 0 || left >= maxX) {
            rocketVelocityX *= -1;
            left = Math.max(0, Math.min(left, maxX));
        }
        if (top <= 0 || top >= maxY) {
            rocketVelocityY *= -1;
            top = Math.max(0, Math.min(top, maxY));
        }

        rocket.style.left = `${left}px`;
        rocket.style.top = `${top}px`;
    }

    lastRocketFrame = timestamp;
    requestAnimationFrame(flyRocket);
}

rocket.addEventListener('pointerdown', (event) => {
    const rect = rocket.getBoundingClientRect();
    rocketOffsetX = event.clientX - rect.left;
    rocketOffsetY = event.clientY - rect.top;
    rocket.classList.add('dragging');
    rocketAutoResumeAt = Infinity;
    rocket.setPointerCapture(event.pointerId);
});

rocket.addEventListener('pointermove', (event) => {
    if (!rocket.hasPointerCapture(event.pointerId)) return;

    const rect = rocket.getBoundingClientRect();
    const maxX = window.innerWidth - rect.width;
    const maxY = window.innerHeight - rect.height;
    const left = event.clientX - rocketOffsetX;
    const top = event.clientY - rocketOffsetY;

    rocket.style.left = `${Math.max(0, Math.min(left, maxX))}px`;
    rocket.style.top = `${Math.max(0, Math.min(top, maxY))}px`;
});

rocket.addEventListener('pointerup', (event) => {
    rocket.classList.remove('dragging');
    rocketAutoResumeAt = performance.now() + 1000;
    rocket.releasePointerCapture(event.pointerId);
});

rocket.addEventListener('pointercancel', () => {
    rocket.classList.remove('dragging');
    rocketAutoResumeAt = performance.now() + 1000;
});

rocket.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 30 : 10;
    const rect = rocket.getBoundingClientRect();
    const directions = {
        ArrowLeft: [rect.left - step, rect.top],
        ArrowRight: [rect.left + step, rect.top],
        ArrowUp: [rect.left, rect.top - step],
        ArrowDown: [rect.left, rect.top + step],
    };

    if (!directions[event.key]) return;

    event.preventDefault();
    rocketAutoResumeAt = performance.now() + 1000;
    const [left, top] = directions[event.key];
    rocket.style.left = `${Math.max(0, Math.min(left, window.innerWidth - rect.width))}px`;
    rocket.style.top = `${Math.max(0, Math.min(top, window.innerHeight - rect.height))}px`;
});

window.addEventListener('resize', keepRocketInViewport);
requestAnimationFrame(flyRocket);

// FADE-IN ANIMÁCIE pri scrollovaní
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // animácia stačí raz
                }
            });
        },
        { threshold: 0.1 }
    );
    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
} else {
    // Fallback pre staršie prehliadače – prvky zobrazíme hneď
    document.querySelectorAll('.fade-in').forEach((el) => el.classList.add('visible'));
}

// Respektuj požiadavku na obmedzenie animácií (prefers-reduced-motion)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduceMotion) {
    document.querySelectorAll('.fade-in').forEach((el) => el.classList.add('visible'));
}

// KONTAKTNÝ FORMULÁR – pripraví správu pre e-mailový klient
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('form-status');
    const form = new FormData(e.target);
    const subject = encodeURIComponent(form.get('subject'));
    const body = encodeURIComponent([
        `Meno: ${form.get('name')}`,
        `E-mail: ${form.get('email')}`,
        `Telefón: ${form.get('phone') || '—'}`,
        '',
        form.get('message'),
    ].join('\n'));

    status.textContent = 'Otvoril sa e-mailový klient s pripravenou správou.';
    window.location.href = `mailto:kerekepe75@gmail.com?subject=${subject}&body=${body}`;
});

// ŠÍPKA SPÄŤ HORE – zjaví sa po odscrollovaní, klikom sa vráti na úvod
const backToTop = document.getElementById('back-to-top');

function toggleBackToTop() {
    backToTop.classList.toggle('show', window.scrollY > 300);
}

window.addEventListener('scroll', toggleBackToTop, { passive: true });
toggleBackToTop();

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});

// COOKIE SÚHLAS
const cookieBanner = document.getElementById('cookie-banner');
const cookieAccept = document.getElementById('cookie-accept');
const cookieReject = document.getElementById('cookie-reject');
const cookieName = 'cookie_consent';

function getCookie(name) {
    const prefix = `${name}=`;
    const cookie = document.cookie
        .split('; ')
        .find((item) => item.startsWith(prefix));
    return cookie ? cookie.slice(prefix.length) : null;
}

function setCookieConsent(value) {
    document.cookie = `${cookieName}=${value}; max-age=31536000; path=/; SameSite=Lax`;
    cookieBanner.hidden = true;
}

if (!getCookie(cookieName)) {
    cookieBanner.hidden = false;
}

cookieAccept.addEventListener('click', () => setCookieConsent('accepted'));
cookieReject.addEventListener('click', () => setCookieConsent('rejected'));
