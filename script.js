/* ==========================================================================
   main.js — Portofolio Ni Putu Saraswati
   ========================================================================== */
   if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', () => {

    /* ── Copyright Year ─────────────────────────────────────────────────── */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();


    /* ── Mobile Navigation ──────────────────────────────────────────────── */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks      = document.getElementById('nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
            mobileMenuBtn.setAttribute('aria-expanded', !expanded);
            navLinks.classList.toggle('active');
        });

        // Tutup menu saat salah satu link diklik
        document.querySelectorAll('.nav-links a').forEach(a => {
            a.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }


    /* ── Journey Interactive Panels ─────────────────────────────────────── */
    const journeyItems  = document.querySelectorAll('.journey-item');
    const journeyPanels = document.querySelectorAll('.journey-panel');

    journeyItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.dataset.journey;

            // Update active list item
            journeyItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            // Fade-swap panel
            journeyPanels.forEach(p => {
                p.classList.remove('active');
                p.classList.add('exit');
            });

            setTimeout(() => {
                journeyPanels.forEach(p => p.classList.remove('exit'));
                const next = document.getElementById('panel-' + target);
                if (next) next.classList.add('active');
            }, 180);
        });
    });


    /* ── Contact Form ───────────────────────────────────────────────────── */
    const form      = document.getElementById('contactForm');
    const msgArea   = document.getElementById('message');
    const charCount = document.getElementById('charCount');

    // Live character counter
    if (msgArea && charCount) {
        msgArea.addEventListener('input', () => {
            const len = msgArea.value.length;
            charCount.textContent = len;
            charCount.parentElement.style.color = len > 450 ? '#ef4444' : '';
        });
    }

    // Clear field error on change
    document.querySelectorAll('.contact-form input, .contact-form textarea, .contact-form select')
        .forEach(el => {
            el.addEventListener('input',  () => clearErr(el));
            el.addEventListener('change', () => clearErr(el));
        });

    function showErr(id, msg) {
        const el  = document.getElementById(id);
        const err = document.getElementById(id + 'Error');
        if (el)  el.classList.add('error');
        if (err) err.textContent = msg;
    }

    function clearErr(el) {
        el.classList.remove('error');
        const err = document.getElementById(el.id + 'Error');
        if (err) err.textContent = '';
    }

    function isValidEmail(val) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    }

    // Form submit handler
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            let ok = true;

            const fn  = document.getElementById('firstName').value.trim();
            const ln  = document.getElementById('lastName').value.trim();
            const em  = document.getElementById('email').value.trim();
            const sub = document.getElementById('subject').value.trim();
            const msg = document.getElementById('message').value.trim();
            const con = document.getElementById('consent').checked;

            if (!fn)                   { showErr('firstName', 'First name is required.'); ok = false; }
            if (!ln)                   { showErr('lastName',  'Last name is required.');  ok = false; }
            if (!em)                   { showErr('email', 'Email is required.'); ok = false; }
            else if (!isValidEmail(em)){ showErr('email', 'Enter a valid email address.'); ok = false; }
            if (!sub)                  { showErr('subject', 'Please add a subject.'); ok = false; }
            if (!msg)                  { showErr('message', 'Please write a message.'); ok = false; }
            else if (msg.length < 20)  { showErr('message', 'At least 20 characters required.'); ok = false; }
            if (!con)                  { showErr('consent', 'You must agree to continue.'); ok = false; }

            if (!ok) return;

            // Show loading state
            const btn     = document.getElementById('submitBtn');
            const btnText = document.getElementById('btnText');
            const btnLoad = document.getElementById('btnLoader');
            const btnIcon = document.getElementById('btnIcon');

            btn.disabled = true;
            btnText.classList.add('hidden');
            btnIcon.classList.add('hidden');
            btnLoad.classList.remove('hidden');

            // Simulate send (replace with real API call if needed)
            setTimeout(() => {
                form.classList.add('hidden');
                document.getElementById('formSuccess').classList.remove('hidden');
            }, 1400);
        });
    }

    // Reset form setelah berhasil kirim
    window.resetForm = function () {
        if (!form) return;
        form.reset();
        if (charCount) charCount.textContent = '0';
        form.classList.remove('hidden');
        document.getElementById('formSuccess').classList.add('hidden');

        const btn = document.getElementById('submitBtn');
        btn.disabled = false;
        document.getElementById('btnText').classList.remove('hidden');
        document.getElementById('btnIcon').classList.remove('hidden');
        document.getElementById('btnLoader').classList.add('hidden');
    };

    /* ── Dark Mode ───────────────────────────────────────── */
const themeToggle = document.getElementById('theme-toggle');

if (themeToggle) {

    // Load saved theme on page load
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}


/* ── Smooth Scrolling ───────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/* ── Scroll Reveal Animation ───────────────────────── */
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.15
});

reveals.forEach(el => observer.observe(el));

});