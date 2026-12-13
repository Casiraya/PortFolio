/* ==========================================================================
   KEVIN.DEV — Smooth Animations & Projects/Reports CRUD (Tailwind Edition)
   ========================================================================== */

(function () {
    'use strict';

    const PROJECTS_KEY = 'kevin_portfolio_projects_v1';
    const REPORTS_KEY = 'kevin_portfolio_reports_v1';

    const PREVIEW_GRADIENTS = [
        'from-violet-100 via-purple-200/80 to-violet-300/70',
        'from-purple-100 via-fuchsia-100 to-purple-300/70',
        'from-indigo-100 via-violet-100 to-purple-200',
        'from-violet-50 via-violet-200/80 to-purple-300/60',
        'from-fuchsia-50 via-purple-200/70 to-violet-300/70'
    ];

    const DEFAULT_PROJECTS = [
        {
            id: 'proj-vika',
            title: 'Vika de Luxe',
            mockup: 'Vika.',
            badge: 'Full-Stack Web',
            categories: ['web'],
            variant: 0,
            description: 'A full-stack salon reservation and management system featuring dynamic service booking, user authentication, and administrative database controls.',
            tags: ['PHP', 'MySQL', 'CSS Grid'],
            url: 'https://github.com/Casiraya/Salon_reserve_system_final'
        },
        {
            id: 'proj-cookbook',
            title: 'CookBook++',
            mockup: 'Cook++',
            badge: 'Native Mobile',
            categories: ['mobile'],
            variant: 1,
            description: 'A native mobile application for discovering and sharing recipes, built with modern Android UI components and secure navigation logic.',
            tags: ['Kotlin', 'Android Studio', 'XML'],
            url: 'https://github.com/Casiraya/CookBook-'
        },
        {
            id: 'proj-ai-predictor',
            title: 'Academic AI Predictor',
            mockup: 'AI.ML',
            badge: 'AI / NLP Engine',
            categories: ['ai', 'web'],
            variant: 2,
            description: 'A web-based tool utilizing a trained machine learning NLP model to analyze form data and predict student academic pass/fail metrics.',
            tags: ['Python', 'Django', 'NLP', 'Pandas'],
            url: 'https://github.com/Casiraya/AI-Performance-Predictor'
        },
        {
            id: 'proj-internship-tracker',
            title: 'Internship Tracker',
            mockup: 'Track.',
            badge: 'Web Dashboard',
            categories: ['web'],
            variant: 3,
            description: 'A centralized dashboard designed to track internship applications, interview stages, and response deadlines with organized status visualizations.',
            tags: ['JavaScript', 'Node.js', 'NoSQL'],
            url: 'https://github.com/Casiraya/InternshipTracker'
        },
        {
            id: 'proj-pokidex',
            title: 'Pokidex',
            mockup: 'Poki.',
            badge: 'REST API App',
            categories: ['web'],
            variant: 4,
            description: 'An interactive web application that dynamically fetches and displays character data, statistics, and abilities using an external REST API.',
            tags: ['JavaScript', 'REST API', 'HTML/CSS'],
            url: 'https://github.com/Casiraya/Casiraya-Pokidex'
        }
    ];

    const DEFAULT_REPORTS = [
        {
            id: 'rep-week-2',
            date: 'MAY 4, 2026',
            title: 'Week 2: SMTP Integration, Dynamic DOM Manipulation & Mobile Optimization',
            tags: ['PHPMailer / SMTP', 'JavaScript', 'Responsive UI'],
            body: `// System Overview & Security
This week, my focus shifted toward enhancing system security and improving the user experience. A major milestone was transitioning the signup process from local simulation to a live, 6-digit OTP (One-Time Password) email verification system sent directly to user inboxes.

Alongside backend security, I achieved 100% mobile responsiveness for the Landing Page and Signup/Login portals by implementing flexible grid layouts and CSS Media Queries.

// The Challenge: Secure SMTP on Localhost
During the email integration, I encountered a persistent "Could Not Authenticate" error when attempting to fire emails from my local XAMPP server using Gmail's SMTP servers. Because of Google's strict security standards, standard login attempts were actively rejected.

I resolved this server configuration issue by enabling the OpenSSL extension within my \`php.ini\` environment and generating a dedicated Google **App Password**. This allowed the PHPMailer library to bypass standard authentication blocks and transmit securely.

// Dynamic UX & Task Builders
On the frontend, I overhauled the Task Management module. I engineered a "Step-by-Step" dynamic instruction builder that utilizes JavaScript to let administrators add, edit, or delete individual sub-tasks without requiring a page reload. On the intern side, I built an interactive checklist that provides immediate visual feedback and utilizes \`LocalStorage\` for data persistence.

I also solved a layout bug where standard success messages were pushing the dashboard layout out of alignment. I redesigned the notification system into a custom, AJAX-driven floating Modal Overlay with smooth entry animations to keep the core UI intact.

// Next Directives
For Week 3, I am planning to carry these mobile-responsive updates into the main Intern Dashboard and Daily Journal views. I will also be building out a secure "Forgot Password" routing workflow utilizing the new SMTP infrastructure and performing a security audit on the system's file upload directories.`
        },
        {
            id: 'rep-week-1',
            date: 'APRIL 27, 2026',
            title: 'Week 1: Architecting the Admin Portal & Just-In-Time Provisioning',
            tags: ['PHP MVC', 'MySQL', 'System Architecture'],
            body: `// System Overview
This week, my principal assignment was to architect and build the complete Administrative Portal for the Internship Tracker system. My role involved writing the backend logic in PHP/MySQL and designing the responsive split-screen UI using modern CSS Grid.

By the end of the week, I achieved 85% completion of the core MVP, deploying modules for live attendance tracking, dynamic KPI scoring, task assignments, and a daily journal review interface.

// The Challenge: Tracking Absences without Cron Jobs
One of the most significant architectural hurdles was figuring out how to accurately track intern absences. The database only records when an intern clocks in, not when they fail to show up. Since our server environment does not rely on automated background tasks (like Cron jobs), I had to engineer a creative workaround.

I resolved this by engineering a **"Just-In-Time" (JIT) script** named \`AbsenceChecker.php\`. Now, whenever the Admin logs into the dashboard, the script silently executes in the background. It cross-references the previous day's schedules against the attendance logs using nested subqueries. If an intern was scheduled but missed their shift, it automatically writes a permanent record to a new Absences table. This complex SQL logic solved the problem dynamically without adding continuous server overhead.

// Database Optimization
To handle bulk assignments, I implemented optimized SQL operations using \`INSERT ... ON DUPLICATE KEY UPDATE\`. This allows the supervisor to assign weekly shifts to all registered interns simultaneously without locking the database.

// Next Directives
Moving into Week 2, my focus shifts to comprehensive end-to-end testing of both the Intern and Admin portals to eliminate edge-case bugs during the clock-in workflows. I will also be refining mobile responsiveness for the data tables and preparing the codebase for a live supervisor code review.`
        }
    ];

    /* --- Helpers --- */
    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function safeUrl(url) {
        const trimmed = String(url || '').trim();
        if (/^https?:\/\//i.test(trimmed)) return trimmed;
        return 'https://github.com/Casiraya';
    }

    function loadStore(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return fallback.map((item) => ({ ...item }));
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : fallback.map((item) => ({ ...item }));
        } catch (err) {
            return fallback.map((item) => ({ ...item }));
        }
    }

    function saveStore(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (err) {
            showToast('Could not save changes to browser storage.');
            return false;
        }
    }

    let toastTimer = null;
    function showToast(message) {
        let toast = document.getElementById('portfolio-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'portfolio-toast';
            toast.className = 'portfolio-toast fixed bottom-7 left-1/2 z-[1200] rounded-full bg-[#1B1330] px-5 py-2.5 text-sm font-semibold text-white shadow-xl shadow-violet-950/25';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    }

    function formatReportBody(rawText) {
        const lines = String(rawText || '').split(/\r?\n/);
        const htmlParts = [];
        let paragraphBuffer = [];

        function flushParagraph() {
            if (!paragraphBuffer.length) return;
            let text = escapeHtml(paragraphBuffer.join(' '));
            text = text.replace(/`([^`]+)`/g, '<code>$1</code>');
            text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
            htmlParts.push(`<p>${text}</p>`);
            paragraphBuffer = [];
        }

        lines.forEach((line) => {
            const trimmed = line.trim();
            if (!trimmed) {
                flushParagraph();
            } else if (trimmed.startsWith('//')) {
                flushParagraph();
                htmlParts.push(`<h3>${escapeHtml(trimmed)}</h3>`);
            } else if (trimmed.startsWith('- ')) {
                flushParagraph();
                let itemText = escapeHtml(trimmed.slice(2).trim());
                itemText = itemText.replace(/`([^`]+)`/g, '<code>$1</code>');
                itemText = itemText.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
                const prev = htmlParts[htmlParts.length - 1];
                if (prev && prev.startsWith('<ul>')) {
                    htmlParts[htmlParts.length - 1] = prev.replace('</ul>', `<li>${itemText}</li></ul>`);
                } else {
                    htmlParts.push(`<ul><li>${itemText}</li></ul>`);
                }
            } else {
                paragraphBuffer.push(trimmed);
            }
        });
        flushParagraph();

        return htmlParts.join('\n');
    }

    function estimateReadTime(text) {
        const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
        const mins = Math.max(1, Math.round(words / 180));
        return `${mins} min read`;
    }

    /* --- Reading Scroll Progress Bar --- */
    function initScrollProgress() {
        const bar = document.createElement('div');
        bar.className = 'scroll-progress';
        bar.setAttribute('aria-hidden', 'true');
        document.body.prepend(bar);

        const update = () => {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
            bar.style.width = `${pct.toFixed(1)}%`;
        };

        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });
        update();
    }

    /* --- Copy Email Buttons --- */
    function initCopyEmail() {
        document.querySelectorAll('[data-copy-email]').forEach((btn) => {
            btn.addEventListener('click', async () => {
                const email = btn.getAttribute('data-copy-email') || 'ralph123kevin@gmail.com';
                try {
                    await navigator.clipboard.writeText(email);
                    showToast('Email copied to clipboard!');
                } catch (err) {
                    showToast(`Email: ${email}`);
                }
            });
        });
    }

    /* --- Smooth Scroll Reveal Animations --- */
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.reveal');
        if (!reveals.length) return;

        if (!('IntersectionObserver' in window)) {
            reveals.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const delay = entry.target.getAttribute('data-delay');
                        if (delay) {
                            entry.target.style.transitionDelay = `${delay}ms`;
                        }
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
        );

        reveals.forEach((el) => observer.observe(el));
    }

    /* --- Sticky Navbar & Mobile Menu --- */
    function initNavbar() {
        const navbar = document.querySelector('.navbar-shell');
        const menuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        if (navbar) {
            window.addEventListener(
                'scroll',
                () => {
                    navbar.classList.toggle('scrolled', window.scrollY > 18);
                },
                { passive: true }
            );
        }

        if (menuBtn && mobileMenu) {
            const closeMenu = () => {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex');
                menuBtn.setAttribute('aria-expanded', 'false');
            };

            menuBtn.addEventListener('click', () => {
                const isHidden = mobileMenu.classList.toggle('hidden');
                mobileMenu.classList.toggle('flex', !isHidden);
                menuBtn.setAttribute('aria-expanded', String(!isHidden));
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
                    closeMenu();
                    menuBtn.focus();
                }
            });

            window.addEventListener('resize', () => {
                if (window.innerWidth >= 768 && !mobileMenu.classList.contains('hidden')) {
                    closeMenu();
                }
            });
        }
    }

    /* --- Shared Tailwind CRUD Modal --- */
    function ensureCrudModal() {
        let backdrop = document.getElementById('crud-modal-backdrop');
        if (backdrop) return backdrop;

        backdrop = document.createElement('div');
        backdrop.id = 'crud-modal-backdrop';
        backdrop.className = 'crud-modal-backdrop fixed inset-0 z-[1100] flex items-center justify-center bg-[#1B1330]/45 p-4 backdrop-blur-md';
        backdrop.setAttribute('aria-hidden', 'true');
        backdrop.innerHTML = `
            <div class="crud-modal-panel flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-violet-200/80 bg-white shadow-2xl shadow-violet-950/20" role="dialog" aria-modal="true" aria-labelledby="crud-modal-title">
                <div class="flex items-center justify-between border-b border-violet-100 bg-violet-50/80 px-6 py-4">
                    <h2 id="crud-modal-title" class="text-lg font-extrabold tracking-tight text-[#1B1330]">Manage Item</h2>
                    <button type="button" id="crud-modal-close" aria-label="Close modal" class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-violet-200 bg-white text-xl leading-none text-[#5B5275] transition-all duration-200 hover:bg-violet-100 hover:text-violet-700">&times;</button>
                </div>
                <form id="crud-modal-form" class="flex flex-col gap-4 overflow-y-auto px-6 py-5"></form>
                <div class="flex items-center justify-end gap-2.5 border-t border-violet-100 bg-white px-6 py-4">
                    <button type="button" id="crud-modal-cancel" class="rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-semibold text-[#5B5275] transition-all duration-200 hover:bg-violet-50 hover:text-violet-700">Cancel</button>
                    <button type="submit" form="crud-modal-form" id="crud-modal-submit" class="rounded-full bg-gradient-to-r from-violet-500 to-violet-600 px-5 py-2 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-violet-600 hover:to-violet-700 hover:shadow-violet-500/35">Save</button>
                </div>
            </div>
        `;
        document.body.appendChild(backdrop);

        let lastFocused = null;
        const close = () => {
            backdrop.classList.remove('open');
            backdrop.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
            if (lastFocused && typeof lastFocused.focus === 'function') {
                lastFocused.focus();
                lastFocused = null;
            }
        };

        document.getElementById('crud-modal-close').addEventListener('click', close);
        document.getElementById('crud-modal-cancel').addEventListener('click', close);
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) close();
        });
        document.addEventListener('keydown', (e) => {
            if (!backdrop.classList.contains('open')) return;
            if (e.key === 'Escape') {
                close();
                return;
            }
            if (e.key === 'Tab') {
                const focusables = backdrop.querySelectorAll(
                    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
                );
                if (!focusables.length) return;
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        backdrop._closeModal = close;
        backdrop._openModal = () => {
            lastFocused = document.activeElement;
            backdrop.classList.add('open');
            backdrop.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            setTimeout(() => {
                const firstInput = backdrop.querySelector('#crud-modal-form input, #crud-modal-form textarea, #crud-modal-close');
                firstInput?.focus();
            }, 40);
        };

        return backdrop;
    }

    const INPUT_CLS =
        'w-full rounded-xl border border-violet-200/80 bg-[#FAF8FF] px-3.5 py-2.5 text-sm text-[#1B1330] placeholder-[#867CA3] transition-all duration-200 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-400/20';

    /* --- PROJECTS CRUD (projects.html) --- */
    function initProjectsCrud() {
        const grid = document.getElementById('projects-grid');
        if (!grid) return;

        let projects = loadStore(PROJECTS_KEY, DEFAULT_PROJECTS);
        let activeFilter = 'all';
        let searchQuery = '';

        const filterBtns = document.querySelectorAll('.filter-btn');
        const addBtn = document.getElementById('add-project-btn');
        const searchInput = document.getElementById('project-search');
        const countBadge = document.getElementById('projects-count');
        const resetBtn = document.getElementById('reset-projects-btn');
        const modal = ensureCrudModal();

        function updateFilterStyles() {
            filterBtns.forEach((btn) => {
                const isActive = (btn.getAttribute('data-filter') || 'all') === activeFilter;
                btn.setAttribute('aria-pressed', String(isActive));
                btn.classList.toggle('bg-violet-600', isActive);
                btn.classList.toggle('text-white', isActive);
                btn.classList.toggle('border-violet-600', isActive);
                btn.classList.toggle('shadow-md', isActive);
                btn.classList.toggle('shadow-violet-500/25', isActive);
                btn.classList.toggle('bg-white', !isActive);
                btn.classList.toggle('text-[#5B5275]', !isActive);
                btn.classList.toggle('border-violet-200/80', !isActive);
            });
        }

        function renderProjects() {
            const q = searchQuery.trim().toLowerCase();
            const visible = projects.filter((p) => {
                const matchesCat = activeFilter === 'all' || (p.categories || []).includes(activeFilter);
                if (!matchesCat) return false;
                if (!q) return true;
                const haystack = `${p.title} ${p.badge} ${p.description} ${(p.tags || []).join(' ')}`.toLowerCase();
                return haystack.includes(q);
            });

            if (countBadge) {
                countBadge.textContent = `${visible.length} ${visible.length === 1 ? 'build' : 'builds'}`;
            }

            if (!visible.length) {
                grid.innerHTML = `
                    <div class="animate-card-in col-span-full rounded-3xl border border-dashed border-violet-300 bg-white/80 px-8 py-14 text-center shadow-sm">
                        <h3 class="text-xl font-extrabold text-[#1B1330]">No projects in this view</h3>
                        <p class="mt-2 mb-6 text-sm text-[#5B5275]">Add a new project or switch categories to browse your builds.</p>
                        <button type="button" id="empty-add-project" class="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-violet-600 hover:to-violet-700">+ Add Project</button>
                    </div>
                `;
                document.getElementById('empty-add-project')?.addEventListener('click', () => openProjectForm(null));
                return;
            }

            grid.innerHTML = visible
                .map((p, idx) => {
                    const grad = PREVIEW_GRADIENTS[(p.variant ?? idx) % PREVIEW_GRADIENTS.length];
                    const tagsHtml = (p.tags || [])
                        .map((t) => `<span class="rounded-full border border-violet-200/70 bg-violet-50 px-3 py-1 font-mono text-xs font-medium text-violet-700">${escapeHtml(t)}</span>`)
                        .join('');
                    const url = safeUrl(p.url);

                    return `
                        <article class="animate-card-in group flex flex-col overflow-hidden rounded-3xl border border-violet-200/70 bg-white shadow-sm shadow-violet-900/5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-violet-400 hover:shadow-xl hover:shadow-violet-500/15" style="animation-delay: ${Math.min(idx * 65, 320)}ms" data-project-id="${escapeHtml(p.id)}">
                            <div class="relative flex h-44 flex-col justify-between overflow-hidden bg-gradient-to-br ${grad} p-6">
                                <span class="self-start rounded-full bg-white/85 px-3 py-1 font-mono text-xs font-semibold text-violet-700 backdrop-blur-sm">${escapeHtml(p.badge || 'Project')}</span>
                                <div class="text-4xl font-extrabold tracking-tighter text-violet-900/20 transition-all duration-500 ease-out group-hover:translate-x-2 group-hover:text-violet-900/35">${escapeHtml(p.mockup || p.title.slice(0, 6))}</div>
                            </div>
                            <div class="flex flex-1 flex-col p-6">
                                <div class="mb-2.5 flex items-center justify-between gap-3">
                                    <h2 class="text-xl font-extrabold tracking-tight text-[#1B1330]">${escapeHtml(p.title)}</h2>
                                    <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(p.title)} on GitHub" class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-200/70 bg-violet-50 text-violet-600 transition-all duration-300 group-hover:rotate-45 group-hover:border-violet-600 group-hover:bg-violet-600 group-hover:text-white">&#8599;</a>
                                </div>
                                <p class="mb-5 text-sm leading-relaxed text-[#5B5275]">${escapeHtml(p.description)}</p>
                                <div class="mt-auto flex flex-wrap gap-1.5">${tagsHtml}</div>
                                <div class="mt-5 flex items-center justify-between gap-3 border-t border-violet-100 pt-4">
                                    <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 rounded-full border border-violet-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#1B1330] transition-all duration-200 hover:border-violet-500 hover:bg-violet-50 hover:text-violet-700">Source Code &#8599;</a>
                                    <div class="flex items-center gap-1.5">
                                        <button type="button" data-edit-project="${escapeHtml(p.id)}" class="rounded-full border border-violet-200/80 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-700 transition-all duration-200 hover:border-violet-400 hover:bg-violet-100">Edit</button>
                                        <button type="button" data-delete-project="${escapeHtml(p.id)}" class="rounded-full border border-violet-200/80 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-[#5B5275] transition-all duration-200 hover:border-red-300 hover:bg-red-50 hover:text-red-600">Delete</button>
                                    </div>
                                </div>
                            </div>
                        </article>
                    `;
                })
                .join('');

            grid.querySelectorAll('[data-edit-project]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const target = projects.find((p) => p.id === btn.getAttribute('data-edit-project'));
                    if (target) openProjectForm(target);
                });
            });

            grid.querySelectorAll('[data-delete-project]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const id = btn.getAttribute('data-delete-project');
                    const target = projects.find((p) => p.id === id);
                    if (!target) return;
                    if (!window.confirm(`Delete project "${target.title}"?`)) return;

                    const cardEl = btn.closest('article');
                    if (cardEl) cardEl.classList.add('card-deleting');

                    setTimeout(() => {
                        projects = projects.filter((p) => p.id !== id);
                        saveStore(PROJECTS_KEY, projects);
                        renderProjects();
                        showToast('Project deleted.');
                    }, 220);
                });
            });
        }

        function openProjectForm(existing) {
            const isEdit = Boolean(existing);
            const titleEl = document.getElementById('crud-modal-title');
            const formEl = document.getElementById('crud-modal-form');
            const submitEl = document.getElementById('crud-modal-submit');

            titleEl.textContent = isEdit ? 'Edit Project' : 'Add New Project';
            submitEl.textContent = isEdit ? 'Save Changes' : 'Create Project';

            const cats = existing?.categories || ['web'];
            formEl.innerHTML = `
                <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div class="flex flex-col gap-1.5">
                        <label for="proj-title" class="text-xs font-bold text-[#5B5275]">Project Title</label>
                        <input type="text" id="proj-title" required class="${INPUT_CLS}" value="${escapeHtml(existing?.title || '')}" placeholder="e.g. TaskFlow Pro" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label for="proj-mockup" class="text-xs font-bold text-[#5B5275]">Preview Mark</label>
                        <input type="text" id="proj-mockup" maxlength="10" class="${INPUT_CLS}" value="${escapeHtml(existing?.mockup || '')}" placeholder="e.g. Task." />
                    </div>
                </div>

                <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div class="flex flex-col gap-1.5">
                        <label for="proj-badge" class="text-xs font-bold text-[#5B5275]">Category Badge</label>
                        <input type="text" id="proj-badge" required class="${INPUT_CLS}" value="${escapeHtml(existing?.badge || 'Full-Stack Web')}" placeholder="e.g. Full-Stack Web" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label for="proj-url" class="text-xs font-bold text-[#5B5275]">Source Code URL</label>
                        <input type="url" id="proj-url" required class="${INPUT_CLS}" value="${escapeHtml(existing?.url || 'https://github.com/Casiraya')}" placeholder="https://github.com/..." />
                    </div>
                </div>

                <div class="flex flex-col gap-1.5">
                    <label class="text-xs font-bold text-[#5B5275]">Filter Categories</label>
                    <div class="flex flex-wrap gap-2">
                        <label class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1.5 text-xs font-semibold text-[#5B5275] transition-colors hover:border-violet-400"><input type="checkbox" name="proj-cat" value="web" class="accent-violet-600" ${cats.includes('web') ? 'checked' : ''} /> Full-Stack Web</label>
                        <label class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1.5 text-xs font-semibold text-[#5B5275] transition-colors hover:border-violet-400"><input type="checkbox" name="proj-cat" value="mobile" class="accent-violet-600" ${cats.includes('mobile') ? 'checked' : ''} /> Native Mobile</label>
                        <label class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3.5 py-1.5 text-xs font-semibold text-[#5B5275] transition-colors hover:border-violet-400"><input type="checkbox" name="proj-cat" value="ai" class="accent-violet-600" ${cats.includes('ai') ? 'checked' : ''} /> AI / ML</label>
                    </div>
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="proj-desc" class="text-xs font-bold text-[#5B5275]">Description</label>
                    <textarea id="proj-desc" rows="3" required class="${INPUT_CLS}" placeholder="Describe what the project does and its architecture...">${escapeHtml(existing?.description || '')}</textarea>
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="proj-tags" class="text-xs font-bold text-[#5B5275]">Tech Stack Tags (comma-separated)</label>
                    <input type="text" id="proj-tags" class="${INPUT_CLS}" value="${escapeHtml((existing?.tags || []).join(', '))}" placeholder="PHP, MySQL, JavaScript" />
                </div>
            `;

            formEl.onsubmit = (e) => {
                e.preventDefault();
                const selectedCats = Array.from(formEl.querySelectorAll('input[name="proj-cat"]:checked')).map((el) => el.value);
                const tags = document
                    .getElementById('proj-tags')
                    .value.split(',')
                    .map((t) => t.trim())
                    .filter(Boolean);

                const title = document.getElementById('proj-title').value.trim();
                const mockup = document.getElementById('proj-mockup').value.trim() || `${title.slice(0, 5)}.`;

                const payload = {
                    id: existing?.id || `proj-${Date.now()}`,
                    title,
                    mockup,
                    badge: document.getElementById('proj-badge').value.trim() || 'Project',
                    categories: selectedCats.length ? selectedCats : ['web'],
                    variant: existing?.variant ?? (projects.length % PREVIEW_GRADIENTS.length),
                    description: document.getElementById('proj-desc').value.trim(),
                    tags: tags.length ? tags : ['Web'],
                    url: safeUrl(document.getElementById('proj-url').value)
                };

                if (isEdit) {
                    projects = projects.map((p) => (p.id === existing.id ? payload : p));
                    showToast('Project updated!');
                } else {
                    projects.unshift(payload);
                    showToast('Project added!');
                }

                saveStore(PROJECTS_KEY, projects);
                renderProjects();
                modal._closeModal();
            };

            modal._openModal();
        }

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                activeFilter = btn.getAttribute('data-filter') || 'all';
                updateFilterStyles();
                renderProjects();
            });
        });

        addBtn?.addEventListener('click', () => openProjectForm(null));

        searchInput?.addEventListener('input', (e) => {
            searchQuery = e.target.value || '';
            renderProjects();
        });

        resetBtn?.addEventListener('click', () => {
            if (!window.confirm('Restore default projects list? Any custom changes will be reset.')) return;
            projects = DEFAULT_PROJECTS.map((item) => ({ ...item }));
            saveStore(PROJECTS_KEY, projects);
            activeFilter = 'all';
            searchQuery = '';
            if (searchInput) searchInput.value = '';
            updateFilterStyles();
            renderProjects();
            showToast('Default projects restored.');
        });

        updateFilterStyles();
        renderProjects();
    }

    /* --- REPORTS CRUD (blog.html) --- */
    function initReportsCrud() {
        const feed = document.getElementById('blog-feed');
        if (!feed) return;

        let reports = loadStore(REPORTS_KEY, DEFAULT_REPORTS);
        let searchQuery = '';
        const addBtn = document.getElementById('add-report-btn');
        const searchInput = document.getElementById('report-search');
        const resetBtn = document.getElementById('reset-reports-btn');
        const modal = ensureCrudModal();

        function renderReports() {
            const q = searchQuery.trim().toLowerCase();
            const visible = q
                ? reports.filter((r) => `${r.title} ${r.date} ${(r.tags || []).join(' ')} ${r.body}`.toLowerCase().includes(q))
                : reports;

            if (!visible.length) {
                feed.innerHTML = `
                    <div class="animate-card-in rounded-3xl border border-dashed border-violet-300 bg-white/80 px-8 py-14 text-center shadow-sm">
                        <h3 class="text-xl font-extrabold text-[#1B1330]">${q ? 'No matching reports' : 'No engineering reports yet'}</h3>
                        <p class="mt-2 mb-6 text-sm text-[#5B5275]">${q ? 'Try clearing your search filter or publish a new devlog.' : 'Create your first weekly devlog to document architecture and milestones.'}</p>
                        <button type="button" id="empty-add-report" class="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-violet-600 hover:to-violet-700">+ New Report</button>
                    </div>
                `;
                document.getElementById('empty-add-report')?.addEventListener('click', () => openReportForm(null));
                return;
            }

            feed.innerHTML = visible
                .map((r, idx) => {
                    const tagsHtml = (r.tags || [])
                        .map((t) => `<span class="rounded-full border border-violet-200/70 bg-violet-50 px-3 py-1 font-mono text-xs font-medium text-violet-700">${escapeHtml(t)}</span>`)
                        .join('');
                    const readTime = estimateReadTime(r.body);

                    return `
                        <article class="animate-card-in rounded-3xl border border-violet-200/70 bg-white p-7 shadow-sm shadow-violet-900/5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-violet-400 hover:shadow-xl hover:shadow-violet-500/10 sm:p-10" style="animation-delay: ${Math.min(idx * 80, 300)}ms" data-report-id="${escapeHtml(r.id)}">
                            <header>
                                <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
                                    <div class="flex flex-wrap items-center gap-2">
                                        <span class="rounded-full border border-violet-200/80 bg-violet-50 px-3.5 py-1 font-mono text-xs font-semibold text-violet-600">// ${escapeHtml(r.date)}</span>
                                        <span class="font-mono text-xs font-medium text-[#6E648A]">${readTime}</span>
                                    </div>
                                    <div class="flex flex-wrap gap-1.5">${tagsHtml}</div>
                                </div>
                                <h2 class="mb-6 text-2xl font-extrabold tracking-tight text-[#1B1330] sm:text-3xl">${escapeHtml(r.title)}</h2>
                            </header>

                            <div class="report-prose">
                                ${formatReportBody(r.body)}
                            </div>

                            <footer class="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-violet-100 pt-5">
                                <span class="font-mono text-xs text-[#867CA3]">Weekly Engineering Log</span>
                                <div class="flex items-center gap-2">
                                    <button type="button" data-edit-report="${escapeHtml(r.id)}" class="rounded-full border border-violet-200/80 bg-violet-50 px-3.5 py-1.5 text-xs font-semibold text-violet-700 transition-all duration-200 hover:border-violet-400 hover:bg-violet-100">Edit Report</button>
                                    <button type="button" data-delete-report="${escapeHtml(r.id)}" class="rounded-full border border-violet-200/80 bg-violet-50 px-3.5 py-1.5 text-xs font-semibold text-[#5B5275] transition-all duration-200 hover:border-red-300 hover:bg-red-50 hover:text-red-600">Delete</button>
                                </div>
                            </footer>
                        </article>
                    `;
                })
                .join('');

            feed.querySelectorAll('[data-edit-report]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const target = reports.find((r) => r.id === btn.getAttribute('data-edit-report'));
                    if (target) openReportForm(target);
                });
            });

            feed.querySelectorAll('[data-delete-report]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const id = btn.getAttribute('data-delete-report');
                    const target = reports.find((r) => r.id === id);
                    if (!target) return;
                    if (!window.confirm(`Delete report "${target.title}"?`)) return;

                    const cardEl = btn.closest('article');
                    if (cardEl) cardEl.classList.add('card-deleting');

                    setTimeout(() => {
                        reports = reports.filter((r) => r.id !== id);
                        saveStore(REPORTS_KEY, reports);
                        renderReports();
                        showToast('Report deleted.');
                    }, 220);
                });
            });
        }

        function openReportForm(existing) {
            const isEdit = Boolean(existing);
            const titleEl = document.getElementById('crud-modal-title');
            const formEl = document.getElementById('crud-modal-form');
            const submitEl = document.getElementById('crud-modal-submit');

            titleEl.textContent = isEdit ? 'Edit Report' : 'Create New Report';
            submitEl.textContent = isEdit ? 'Save Changes' : 'Publish Report';

            const todayLabel = new Date()
                .toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                .toUpperCase();

            formEl.innerHTML = `
                <div class="flex flex-col gap-1.5">
                    <label for="rep-title" class="text-xs font-bold text-[#5B5275]">Report Title</label>
                    <input type="text" id="rep-title" required class="${INPUT_CLS}" value="${escapeHtml(existing?.title || '')}" placeholder="e.g. Week 3: Security Audit & Forgot Password Flow" />
                </div>

                <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div class="flex flex-col gap-1.5">
                        <label for="rep-date" class="text-xs font-bold text-[#5B5275]">Date Label</label>
                        <input type="text" id="rep-date" required class="${INPUT_CLS}" value="${escapeHtml(existing?.date || todayLabel)}" placeholder="MAY 11, 2026" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                        <label for="rep-tags" class="text-xs font-bold text-[#5B5275]">Tags (comma-separated)</label>
                        <input type="text" id="rep-tags" class="${INPUT_CLS}" value="${escapeHtml((existing?.tags || []).join(', '))}" placeholder="PHP, MySQL, Security" />
                    </div>
                </div>

                <div class="flex flex-col gap-1.5">
                    <label for="rep-body" class="text-xs font-bold text-[#5B5275]">Report Content</label>
                    <textarea id="rep-body" rows="8" required class="${INPUT_CLS}" placeholder="// System Overview&#10;Write your update here...">${escapeHtml(existing?.body || '')}</textarea>
                    <span class="text-xs text-[#867CA3]">Tip: Start a line with <code class="rounded bg-violet-100 px-1 text-violet-700">// Heading</code> for sections, <code class="rounded bg-violet-100 px-1 text-violet-700">\`code\`</code> for inline code, and <code class="rounded bg-violet-100 px-1 text-violet-700">**bold**</code> for emphasis.</span>
                </div>
            `;

            formEl.onsubmit = (e) => {
                e.preventDefault();
                const tags = document
                    .getElementById('rep-tags')
                    .value.split(',')
                    .map((t) => t.trim())
                    .filter(Boolean);

                const payload = {
                    id: existing?.id || `rep-${Date.now()}`,
                    title: document.getElementById('rep-title').value.trim(),
                    date: document.getElementById('rep-date').value.trim().toUpperCase() || todayLabel,
                    tags: tags.length ? tags : ['Devlog'],
                    body: document.getElementById('rep-body').value.trim()
                };

                if (isEdit) {
                    reports = reports.map((r) => (r.id === existing.id ? payload : r));
                    showToast('Report updated!');
                } else {
                    reports.unshift(payload);
                    showToast('Report published!');
                }

                saveStore(REPORTS_KEY, reports);
                renderReports();
                modal._closeModal();
            };

            modal._openModal();
        }

        addBtn?.addEventListener('click', () => openReportForm(null));

        searchInput?.addEventListener('input', (e) => {
            searchQuery = e.target.value || '';
            renderReports();
        });

        resetBtn?.addEventListener('click', () => {
            if (!window.confirm('Restore default engineering reports? Any custom changes will be reset.')) return;
            reports = DEFAULT_REPORTS.map((item) => ({ ...item }));
            saveStore(REPORTS_KEY, reports);
            searchQuery = '';
            if (searchInput) searchInput.value = '';
            renderReports();
            showToast('Default reports restored.');
        });

        renderReports();
    }

    /* --- Initialize Everything on DOM Ready --- */
    document.addEventListener('DOMContentLoaded', () => {
        initScrollProgress();
        initScrollReveal();
        initNavbar();
        initCopyEmail();
        initProjectsCrud();
        initReportsCrud();
    });
})();
