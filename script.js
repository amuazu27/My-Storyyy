# Create the COMPLETE script.js
js_content = '''document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navLinks = document.getElementById('navLinks');
    const navToggle = document.getElementById('navToggle');
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const typingText = document.getElementById('typingText');
    const typingCursor = document.getElementById('typingCursor');
    const particlesCanvas = document.getElementById('particlesCanvas');

    // Theme
    const currentTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    themeIcon.textContent = currentTheme === 'light' ? '🌙' : '☀️';
    themeToggle.addEventListener('click', () => {
        const t = document.documentElement.getAttribute('data-theme');
        const next = t === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        themeIcon.textContent = next === 'light' ? '🌙' : '☀️';
    });

    // Mobile nav
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
    }));

    // Scroll progress
    function updateScroll() {
        const st = window.scrollY;
        const dh = document.documentElement.scrollHeight - window.innerHeight;
        scrollProgress.style.width = (st / dh * 100) + '%';
        navbar.classList.toggle('scrolled', st > 50);
        backToTop.classList.toggle('visible', st > 500);
    }

    // Back to top
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Typing effect
    const title = "My Story With Mubaraka";
    let idx = 0, typing = true;
    function type() {
        if (typing) {
            if (idx < title.length) { typingText.textContent += title[idx++]; setTimeout(type, 100); }
            else { setTimeout(() => { typing = false; del(); }, 3500); }
        }
    }
    function del() {
        if (!typing) {
            if (idx > 0) { typingText.textContent = title.substring(0, --idx); setTimeout(del, 50); }
            else { typing = true; setTimeout(type, 600); }
        }
    }
    setTimeout(type, 800);

    // Particles
    const ctx = particlesCanvas.getContext('2d');
    let parts = [], animId;
    function resize() { particlesCanvas.width = window.innerWidth; particlesCanvas.height = window.innerHeight; }
    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * particlesCanvas.width;
            this.y = Math.random() * particlesCanvas.height;
            this.s = Math.random() * 3 + 1;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.o = Math.random() * 0.4 + 0.15;
            const c = ['212,101,42','232,144,80','201,79,124','42,157,143','241,196,15'];
            this.c = c[Math.floor(Math.random() * c.length)];
        }
        update() {
            this.x += this.vx; this.y += this.vy;
            if (this.x < 0 || this.x > particlesCanvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > particlesCanvas.height) this.vy *= -1;
        }
        draw() {
            ctx.beginPath(); ctx.arc(this.x, this.y, this.s, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.c},${this.o})`; ctx.fill();
        }
    }
    function initParts() {
        parts = [];
        const n = Math.min(50, Math.floor(window.innerWidth * window.innerHeight / 25000));
        for (let i = 0; i < n; i++) parts.push(new Particle());
    }
    function loop() {
        ctx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
        parts.forEach(p => { p.update(); p.draw(); });
        for (let i = 0; i < parts.length; i++) {
            for (let j = i + 1; j < parts.length; j++) {
                const dx = parts[i].x - parts[j].x, dy = parts[i].y - parts[j].y;
                const d = Math.sqrt(dx * dx + dy * dy);
                if (d < 120) {
                    ctx.beginPath(); ctx.moveTo(parts[i].x, parts[i].y); ctx.lineTo(parts[j].x, parts[j].y);
                    ctx.strokeStyle = `rgba(${parts[i].c},${0.06 * (1 - d / 120)})`; ctx.lineWidth = 0.5; ctx.stroke();
                }
            }
        }
        animId = requestAnimationFrame(loop);
    }
    resize(); initParts(); loop();
    window.addEventListener('resize', () => { resize(); initParts(); });

    // Intersection Observer
    const obsOpts = { threshold: 0.12, rootMargin: '0px 0px -60px 0px' };

    // Story blocks
    const blockObs = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                setTimeout(() => { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }, i * 150);
                blockObs.unobserve(e.target);
            }
        });
    }, obsOpts);
    document.querySelectorAll('.story-block').forEach((b) => {
        b.style.opacity = '0'; b.style.transform = 'translateY(30px)'; b.style.transition = 'all 0.6s ease';
        blockObs.observe(b);
    });

    // Trait boxes
    const traitObs = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                setTimeout(() => { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0) scale(1)'; }, i * 120);
                traitObs.unobserve(e.target);
            }
        });
    }, obsOpts);
    document.querySelectorAll('.trait-box').forEach((b) => {
        b.style.opacity = '0'; b.style.transform = 'translateY(30px) scale(0.95)'; b.style.transition = 'all 0.5s ease';
        traitObs.observe(b);
    });

    // Timeline nodes
    const tlObs = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                const card = e.target.querySelector('.tl-card');
                const marker = e.target.querySelector('.tl-marker');
                setTimeout(() => {
                    if (card) { card.style.opacity = '1'; card.style.transform = 'translateX(0)'; }
                    if (marker) { marker.style.transform = 'translateX(-50%) scale(1)'; marker.style.opacity = '1'; }
                }, i * 200);
                tlObs.unobserve(e.target);
            }
        });
    }, obsOpts);
    document.querySelectorAll('.tl-node').forEach((n, i) => {
        const card = n.querySelector('.tl-card');
        const marker = n.querySelector('.tl-marker');
        if (card) { card.style.opacity = '0'; card.style.transform = i % 2 === 0 ? 'translateX(-20px)' : 'translateX(20px)'; card.style.transition = 'all 0.5s ease'; }
        if (marker) { marker.style.transform = 'translateX(-50%) scale(0)'; marker.style.opacity = '0'; marker.style.transition = 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)'; }
        tlObs.observe(n);
    });

    // Timeline progress
    const timelineSection = document.getElementById('our-story');
    const tlProgress = document.getElementById('timelineProgress');
    if (timelineSection && tlProgress) {
        window.addEventListener('scroll', () => {
            const rect = timelineSection.getBoundingClientRect();
            const sectionH = timelineSection.offsetHeight;
            const viewportH = window.innerHeight;
            let progress = 0;
            if (rect.top < viewportH && rect.bottom > 0) {
                progress = Math.min(1, Math.max(0, (viewportH - rect.top) / (sectionH + viewportH - 400)));
            }
            tlProgress.style.height = (progress * 100) + '%';
        });
    }

    // Flow steps
    const flowObs = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                setTimeout(() => { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }, i * 200);
                flowObs.unobserve(e.target);
            }
        });
    }, obsOpts);
    document.querySelectorAll('.flow-step').forEach((s) => {
        s.style.opacity = '0'; s.style.transform = 'translateY(30px)'; s.style.transition = 'all 0.5s ease';
        flowObs.observe(s);
    });

    // Drama panels
    const dramaObs = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                setTimeout(() => { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }, i * 200);
                dramaObs.unobserve(e.target);
            }
        });
    }, obsOpts);
    document.querySelectorAll('.drama-panel').forEach((p) => {
        p.style.opacity = '0'; p.style.transform = 'translateY(30px)'; p.style.transition = 'all 0.5s ease';
        dramaObs.observe(p);
    });

    // Lesson cards
    const lessonObs = new IntersectionObserver((entries) => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                setTimeout(() => { e.target.classList.add('visible'); }, i * 120);
                lessonObs.unobserve(e.target);
            }
        });
    }, obsOpts);
    document.querySelectorAll('.lesson-card').forEach(c => lessonObs.observe(c));

    // Section headers
    const headerObs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const tag = e.target.querySelector('.section-tag');
                const title = e.target.querySelector('.section-title');
                const line = e.target.querySelector('.section-line');
                if (tag) { tag.style.opacity = '1'; tag.style.transform = 'translateY(0)'; }
                if (title) setTimeout(() => { title.style.opacity = '1'; title.style.transform = 'translateY(0)'; }, 100);
                if (line) setTimeout(() => { line.style.width = '70px'; }, 250);
                headerObs.unobserve(e.target);
            }
        });
    }, obsOpts);
    document.querySelectorAll('.section-header').forEach(h => {
        const tag = h.querySelector('.section-tag');
        const title = h.querySelector('.section-title');
        const line = h.querySelector('.section-line');
        if (tag) { tag.style.opacity = '0'; tag.style.transform = 'translateY(15px)'; tag.style.transition = 'all 0.5s ease'; }
        if (title) { title.style.opacity = '0'; title.style.transform = 'translateY(15px)'; title.style.transition = 'all 0.5s ease 0.1s'; }
        if (line) { line.style.width = '0'; line.style.transition = 'width 0.5s ease 0.25s'; }
        headerObs.observe(h);
    });

    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    function updateActive() {
        const sp = window.scrollY + 100;
        sections.forEach(s => {
            const st = s.offsetTop, sh = s.offsetHeight, id = s.getAttribute('id');
            if (sp >= st && sp < st + sh) {
                document.querySelectorAll('.nav-link').forEach(l => {
                    l.classList.toggle('active', l.getAttribute('href') === '#' + id);
                });
            }
        });
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function(e) {
            e.preventDefault();
            const t = document.querySelector(this.getAttribute('href'));
            if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
        });
    });

    // Throttled scroll
    let tick = false;
    window.addEventListener('scroll', () => {
        if (!tick) {
            requestAnimationFrame(() => { updateScroll(); updateActive(); tick = false; });
            tick = true;
        }
    });

    // Init
    updateScroll(); updateActive();
    window.addEventListener('beforeunload', () => { if (animId) cancelAnimationFrame(animId); });
});
'''

with open('/mnt/agents/output/mubaraka-website/script.js', 'w', encoding='utf-8') as f:
    f.write(js_content)


print(f"script.js written: {len(js_content)} chars")
