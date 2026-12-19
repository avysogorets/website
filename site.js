// Site-wide behaviour: mobile menu, contents highlighting, problem links, solution toggles.
(() => {
    const header = document.getElementById('site-header');
    const toggle = header && header.querySelector('.nav-toggle');

    // ---- mobile menu
    if (toggle) {
        const setOpen = (open) => {
            header.classList.toggle('nav-open', open);
            toggle.setAttribute('aria-expanded', String(open));
        };
        toggle.addEventListener('click', () => setOpen(!header.classList.contains('nav-open')));
        toggle.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(!header.classList.contains('nav-open')); }
        });
        document.addEventListener('click', (e) => { if (!header.contains(e.target)) setOpen(false); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
        window.matchMedia('(min-width: 761px)').addEventListener('change', () => setOpen(false));
    }

    // ---- contents: highlight the section currently on screen
    const tocLinks = [...document.querySelectorAll('.toc-list a[href^="#"]')];
    if (tocLinks.length) {
        const byId = new Map(tocLinks.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
        const targets = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);
        let current = null, queued = false;
        const update = () => {
            queued = false;
            // the active entry is the last heading/problem whose top has scrolled past the header
            const line = (header ? header.offsetHeight : 0) + 90;
            let active = targets[0];
            for (const t of targets) {
                if (t.getBoundingClientRect().top <= line) active = t; else break;
            }
            // at the very bottom the last entries can't reach the line; pick the last one on screen
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
                active = [...targets].reverse().find((t) => t.getBoundingClientRect().top < window.innerHeight) || active;
            }
            if (active === current) return;
            current = active;
            tocLinks.forEach((a) => a.classList.remove('active'));
            const link = byId.get(active.id);
            link.classList.add('active');
            const box = link.closest('.toc');
            if (box && box.scrollHeight > box.clientHeight) {
                const r = link.getBoundingClientRect(), b = box.getBoundingClientRect();
                if (r.top < b.top + 20) box.scrollTop -= b.top + 20 - r.top;
                else if (r.bottom > b.bottom - 20) box.scrollTop += r.bottom - b.bottom + 20;
            }
        };
        const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        update();
        // on narrow screens the contents box is collapsible: close it after a jump
        tocLinks.forEach((a) => a.addEventListener('click', () => {
            const box = a.closest('.toc-box');
            if (box && window.matchMedia('(max-width: 1000px)').matches) box.open = false;
        }));
    }
    // the contents box starts open on desktop, closed on small screens
    const tocBox = document.querySelector('.toc-box');
    if (tocBox && window.matchMedia('(max-width: 1000px)').matches) tocBox.open = false;

    // ---- problem links: copy the URL, briefly confirm
    document.querySelectorAll('.problem .anchor').forEach((a) => {
        a.addEventListener('click', (e) => {
            const url = location.origin + location.pathname + a.hash;
            if (navigator.clipboard && location.protocol.startsWith('http')) {
                e.preventDefault();
                history.replaceState(null, '', a.hash);
                navigator.clipboard.writeText(url).then(() => {
                    a.classList.add('copied');
                    setTimeout(() => a.classList.remove('copied'), 1400);
                });
                document.getElementById(a.hash.slice(1))?.scrollIntoView();
            }
        });
    });

    // ---- show / hide every solution at once
    const allBtn = document.querySelector('[data-toggle-solutions]');
    if (allBtn) {
        const all = () => [...document.querySelectorAll('details.solution')];
        allBtn.addEventListener('click', () => {
            const open = allBtn.getAttribute('aria-pressed') !== 'true';
            all().forEach((d) => (d.open = open));
            allBtn.setAttribute('aria-pressed', String(open));
            allBtn.textContent = open ? 'Hide all solutions' : 'Show all solutions';
        });
    }

    // ---- step-by-step quizzes inside solutions. A button either replaces its question with the
    // next one (data-next) or ends the quiz, revealing an optional reply (data-show) and the explanation.
    document.querySelectorAll('.quiz').forEach((quiz) => {
        const steps = [...quiz.querySelectorAll('[data-step]')];
        const more = quiz.querySelector('.quiz-more');
        const buttons = [...quiz.querySelectorAll('.quiz-choices button')];
        const step = (id) => steps.find((s) => s.dataset.step === id);
        const hideEnd = () => {
            steps.filter((s) => !s.querySelector('.quiz-choices')).forEach((s) => (s.hidden = true));
            if (more) { more.hidden = true; more.open = false; }
        };
        const reset = () => {
            steps.forEach((s, i) => (s.hidden = i > 0));
            buttons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
            hideEnd();
        };
        reset();
        // closing the solution starts the quiz over
        quiz.closest('details.solution')?.addEventListener('toggle', (e) => { if (!e.target.open) reset(); });
        buttons.forEach((b) => b.addEventListener('click', () => {
            const here = b.closest('[data-step]');
            hideEnd();
            here.querySelectorAll('.quiz-choices button').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
            if (b.dataset.next) {
                here.hidden = true;
                step(b.dataset.next).hidden = false;
            } else {
                if (b.dataset.show) step(b.dataset.show).hidden = false;
                if (more) more.hidden = false;
            }
        }));
    });

    // ---- printing: expand everything
    window.addEventListener('beforeprint', () => document.querySelectorAll('details').forEach((d) => {
        d.dataset.wasOpen = d.open; d.open = true;
    }));
    window.addEventListener('afterprint', () => document.querySelectorAll('details').forEach((d) => {
        d.open = d.dataset.wasOpen === 'true';
    }));
})();
