
<?php
$currentYear = date('Y');

$skills = [
    ['🌐', 'HTML5', 'Sémantický a čistý kód'],
    ['🎨', 'CSS3', 'Responzívny dizajn'],
    ['⚡', 'JavaScript', 'Interaktivita a funkcie'],
    ['🔧', 'Git & GitHub', 'Verzionovanie kódu'],
];

$projects = [
    ['🛒', 'E-shop', 'Jednoduchý e-shop s košíkom a produktmi.', 'https://kiki3075.github.io/moja-stranka/'],
    ['📊', 'Dashboard', 'Interaktívny dashboard s grafmi.', '#'],
    ['📝', 'Blog', 'Moderný blog s článkami.', '#'],
];
?>
<!DOCTYPE html>
<html lang="sk">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Osobné portfolio – tvorba moderných webových stránok, e-shopov a aplikácií.">
    <title>Peter Kerekeš – Portfolio</title>
    <link rel="stylesheet" href="style.css">
    <script>
        if (localStorage.getItem('theme') === 'light') {
            document.documentElement.classList.add('light');
        }
    </script>
</head>
<body>
    <a href="#home" class="skip-link">Preskočiť na obsah</a>

    <nav class="navbar">
        <div class="nav-container">
            <div class="logo">Portfolio</div>
            <ul class="nav-links" id="nav-links">
                <li><a href="#home">Domov</a></li>
                <li><a href="#about">O mne</a></li>
                <li><a href="#skills">Zručnosti</a></li>
                <li><a href="#projects">Projekty</a></li>
                <li><a href="#contact">Kontakt</a></li>
            </ul>
            <div class="nav-actions">
                <button id="theme-toggle" title="Prepnúť tému" aria-label="Prepnúť svetlú/tmavú tému">🌙</button>
                <button class="hamburger" id="hamburger" aria-label="Otvoriť menu" aria-expanded="false" aria-controls="nav-links">
                    <span></span><span></span><span></span>
                </button>
            </div>
        </div>
    </nav>

    <section id="home" class="hero">
        <div class="hero-content">
            <p class="greeting">Ahoj, som</p>
            <h1 class="name">Peter Kerekeš</h1>
            <h2 class="role">Web Developer &amp; Tvorca</h2>
            <p class="tagline">Tvorím moderné webové stránky, e-shopy a aplikácie.</p>
            <div class="cta-buttons">
                <a href="#projects" class="btn btn-primary">Moje projekty</a>
                <a href="#contact" class="btn btn-secondary">Kontaktujte ma</a>
            </div>
        </div>
        <div class="hero-visual">
            <div class="avatar" role="img" aria-label="Illustrácia vývojára">👨‍💻</div>
        </div>
    </section>

    <main>
        <section id="about" class="section">
            <h2 class="section-title">O mne</h2>
            <div class="about-content">
                <div class="about-text fade-in">
                    <p>Som vášnivý tvorca, ktorý sa zaujíma o moderné webové technológie. Rád budujem veci, ktoré nielen dobre vyzerajú, ale aj fungujú.</p>
                    <p>Vždy sa učím niečo nové a hľadám spôsoby, ako zlepšiť používateľský zážitok.</p>
                </div>
                <div class="stats fade-in">
                    <div class="stat"><h3>3+</h3><p>Roky praxe</p></div>
                    <div class="stat"><h3>10+</h3><p>Projektov</p></div>
                    <div class="stat"><h3>100%</h3><p>Odovzdanie</p></div>
                </div>
            </div>
        </section>

        <section id="skills" class="section alt">
            <h2 class="section-title">Zručnosti</h2>
            <div class="skills-grid">
                <?php foreach ($skills as [$icon, $name, $description]): ?>
                    <div class="skill-card fade-in">
                        <span class="icon" aria-hidden="true"><?= htmlspecialchars($icon, ENT_QUOTES, 'UTF-8') ?></span>
                        <h3><?= htmlspecialchars($name, ENT_QUOTES, 'UTF-8') ?></h3>
                        <p><?= htmlspecialchars($description, ENT_QUOTES, 'UTF-8') ?></p>
                    </div>
                <?php endforeach; ?>
            </div>
        </section>

        <section id="projects" class="section">
            <h2 class="section-title">Projekty</h2>
            <div class="projects-grid">
                <?php foreach ($projects as [$icon, $name, $description, $url]): ?>
                    <article class="project-card fade-in">
                        <div class="project-img" aria-hidden="true"><?= htmlspecialchars($icon, ENT_QUOTES, 'UTF-8') ?></div>
                        <h3><?= htmlspecialchars($name, ENT_QUOTES, 'UTF-8') ?></h3>
                        <p><?= htmlspecialchars($description, ENT_QUOTES, 'UTF-8') ?></p>
                        <a href="<?= htmlspecialchars($url, ENT_QUOTES, 'UTF-8') ?>" class="project-link" <?= $url !== '#' ? 'target="_blank" rel="noopener noreferrer"' : '' ?>>Pozrieť →</a>
                    </article>
                <?php endforeach; ?>
            </div>
        </section>

        <section id="contact" class="section alt">
            <h2 class="section-title">Kontakt</h2>
            <form class="contact-form" id="contact-form">
                <div class="form-row">
                    <label class="sr-only" for="name">Vaše meno</label>
                    <input type="text" id="name" name="name" placeholder="Vaše meno" autocomplete="name" required>
                    <label class="sr-only" for="email">Váš email</label>
                    <input type="email" id="email" name="email" placeholder="Váš email" autocomplete="email" required>
                </div>
                <label class="sr-only" for="message">Vaša správa</label>
                <textarea id="message" name="message" placeholder="Napíš mi svoju správu…" rows="6" required></textarea>
                <button type="submit" class="btn btn-primary">Odoslať správu</button>
                <p id="form-status" role="status" aria-live="polite"></p>
            </form>
            <div class="socials">
                <a href="https://github.com/kiki3075" target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub">GitHub</a>
                <a href="https://www.facebook.com/peter.kerekes" target="_blank" rel="noopener noreferrer" title="Facebook" aria-label="Facebook">Facebook</a>
                <a href="mailto:priklad@email.sk" title="Email" aria-label="Email">Email</a>
            </div>
        </section>
    </main>

    <footer>
        <p>© <?= htmlspecialchars($currentYear, ENT_QUOTES, 'UTF-8') ?> Peter Kerekeš | skuska ❤️</p>
    </footer>

    <button id="back-to-top" class="back-to-top" aria-label="Späť na úvod stránky" title="Späť hore">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="12" y1="19" x2="12" y2="5"></line>
            <polyline points="5 12 12 5 19 12"></polyline>
        </svg>
    </button>

    <script src="script.js"></script>
</body>
</html>
