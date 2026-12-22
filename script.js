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

// KONTAKTNÝ FORMULÁR
// Pozn.: Formulár zatiaľ len simuluje odoslanie. Pre reálny príjem správ
// napojte ho napr. na Formspree, EmailJS alebo vlastný backend.
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('form-status');
    status.textContent = '✓ Ďakujem! Správa bola odoslaná.';
    e.target.reset();
    setTimeout(() => {
        status.textContent = '';
    }, 4000);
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
