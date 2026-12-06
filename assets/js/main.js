const portfolioData = {
    FULL_NAME: { kk: 'Болатова Ақниет', ru: 'Болатова Акниет', en: 'Bolatova Akniyet' },
    UNIVERSITY_NAME: { kk: 'ҚБТУ', ru: 'КБТУ', en: 'KBTU' },
    MAJOR: { kk: 'Aқпараттық жүйе', ru: 'Информационные системы', en: 'Information Systems' },
    HIGH_SCHOOL: { kk: ' Алматы қаласы Білім басқармасының «М. Базарбаев атындағы №138 гимназия» КММ', ru: 'КГУ «Гимназия №138 имени М. Базарбаева» Управления образования города Алматы.', en: 'MSI "Gymnasium No. 138 named after M. Bazarbayev' },
    EMAIL: 'bolatovakniyet07@gmail.com',
    PROFILE_URL: '',
    SUBJECT_1: { kk: '', ru: '', en: '' },
    SUBJECT_2: { kk: '', ru: '', en: '' },
    INTEREST_1: { kk: '', ru: '', en: '' },
    ACHIEVEMENT_1: { kk: '', ru: '', en: '' },
    ACTIVITY_1: { kk: '', ru: '', en: '' },
    PROJECT_1_TITLE: { kk: '', ru: '', en: '' },
    PROJECT_1_DESCRIPTION: { kk: '', ru: '', en: '' },
    PROJECT_1_URL: 'https://github.com/ak1bolatova/University-System',
    PROJECT_2_URL: 'https://github.com/wdev913-commits/GOtel',
    PROJECT_3_URL: 'https://github.com/theernar/Aza-Market',
    PLAN_1: { kk: '', ru: '', en: '' },
    PLAN_2: { kk: '', ru: '', en: '' }   ,
    STUDY_YEAR: 3,
    GITHUB_URL: ' https://github.com/ak1bolatova',
    LINKEDIN_URL: 'https://www.linkedin.com/in/akniyet-bolatova-9493bb325/',
    TELEGRAM_QR_URL: '../assets/img/telegram-qr-cropped.png',
};

document.documentElement.classList.add('js');

function replacePlaceholders(root) {
    const language = document.documentElement.lang || 'en';

    function resolveValue(token) {
        const value = portfolioData[token];
        if (token === 'STUDY_YEAR') {
            const year = Number(value);
            if (!Number.isInteger(year) || year < 1) return '';
            if (language === 'kk') return `${year}-курс`;
            if (language === 'ru') return `${year} курс`;

            const lastTwoDigits = year % 100;
            const suffix = lastTwoDigits >= 11 && lastTwoDigits <= 13
                ? 'th'
                : ({ 1: 'st', 2: 'nd', 3: 'rd' }[year % 10] || 'th');
            return `${year}${suffix} year`;
        }
        if (typeof value === 'string') return value;
        if (value && typeof value === 'object') return value[language] || '';
        return '';
    }

    function replaceInString(value) {
        return value.replace(/\[\[([A-Z0-9_]+)\]\]/g, (match, token) => {
            const replacement = resolveValue(token);
            return replacement || match;
        });
    }

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach(node => {
        node.nodeValue = replaceInString(node.nodeValue);
    });

    root.querySelectorAll('*').forEach(element => {
        Array.from(element.attributes).forEach(attribute => {
            attribute.value = replaceInString(attribute.value);
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    replacePlaceholders(document);

    const telegramTrigger = document.querySelector('[data-telegram-trigger]');
    if (telegramTrigger) {
        const telegramCopy = {
            en: {
                title: 'Telegram QR code',
                description: 'Scan this QR code to find me on Telegram.',
                image: 'Telegram QR code',
                close: 'Close',
            },
            ru: {
                title: 'QR-код Telegram',
                description: 'Отсканируйте этот QR-код, чтобы найти меня в Telegram.',
                image: 'QR-код Telegram',
                close: 'Закрыть',
            },
            kk: {
                title: 'Telegram QR-коды',
                description: 'Мені Telegram-нан табу үшін осы QR-кодты сканерлеңіз.',
                image: 'Telegram QR-коды',
                close: 'Жабу',
            },
        };
        const copy = telegramCopy[document.documentElement.lang] || telegramCopy.en;
        const dialog = document.createElement('dialog');
        dialog.id = 'telegram-qr-dialog';
        dialog.className = 'telegram-dialog';
        dialog.setAttribute('aria-labelledby', 'telegram-qr-title');
        dialog.setAttribute('aria-describedby', 'telegram-qr-description');

        const title = document.createElement('h2');
        title.id = 'telegram-qr-title';
        title.textContent = copy.title;

        const image = document.createElement('img');
        image.src = portfolioData.TELEGRAM_QR_URL;
        image.alt = copy.image;

        const description = document.createElement('p');
        description.id = 'telegram-qr-description';
        description.textContent = copy.description;

        const close = document.createElement('button');
        close.className = 'button';
        close.type = 'button';
        close.textContent = copy.close;

        dialog.append(title, image, description, close);

        if (typeof dialog.showModal === 'function') {
            document.body.append(dialog);
            telegramTrigger.setAttribute('aria-controls', dialog.id);
            telegramTrigger.addEventListener('click', event => {
                event.preventDefault();
                dialog.showModal();
                close.focus();
            });
            close.addEventListener('click', () => dialog.close());
            dialog.addEventListener('click', event => {
                if (event.target === dialog) dialog.close();
            });
            dialog.addEventListener('keydown', event => {
                if (event.key === 'Escape') {
                    event.preventDefault();
                    dialog.close();
                }
            });
            dialog.addEventListener('close', () => telegramTrigger.focus());
        } else {
            telegramTrigger.removeAttribute('aria-haspopup');
        }
    }

    const copyEmailButton = document.querySelector('[data-copy-email]');
    if (copyEmailButton) {
        const emailLink = document.querySelector('.contact-email');
        const copyStatus = document.querySelector('#email-copy-status');
        if (!emailLink || !copyStatus) {
            throw new Error('The email copy control requires its address and status message.');
        }

        const copyFallback = text => {
            const field = document.createElement('textarea');
            field.className = 'copy-fallback-input';
            field.value = text;
            field.setAttribute('readonly', '');
            document.body.append(field);
            field.select();
            try {
                return document.execCommand('copy');
            } catch (error) {
                return false;
            } finally {
                field.remove();
            }
        };

        copyEmailButton.addEventListener('click', async () => {
            const email = emailLink.textContent.trim();
            let copied = false;
            if (navigator.clipboard && window.isSecureContext) {
                try {
                    await navigator.clipboard.writeText(email);
                    copied = true;
                } catch (error) {
                    copied = copyFallback(email);
                }
            } else {
                copied = copyFallback(email);
            }
            copyStatus.textContent = copied
                ? copyEmailButton.dataset.copySuccess
                : copyEmailButton.dataset.copyFailure;
        });
    }

    document.querySelectorAll('.languages a').forEach(link => {
        link.addEventListener('click', () => {
            try {
                localStorage.setItem('lang', link.textContent.trim().toLowerCase());
            } catch (error) {}
        });
    });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const plansRoadmap = document.querySelector('.plans-roadmap');
    if (plansRoadmap && !reducedMotion) {
        let progressFrame = 0;
        const updateRoadmapDot = () => {
            const bounds = plansRoadmap.getBoundingClientRect();
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const progress = maxScroll > 0
                ? Math.max(0, Math.min(1, window.scrollY / maxScroll))
                : 1;
            const travel = Math.max(0, bounds.height - 28);
            plansRoadmap.style.setProperty('--roadmap-dot-y', `${Math.round(travel * progress)}px`);
            progressFrame = 0;
        };
        const scheduleRoadmapDot = () => {
            if (progressFrame) return;
            progressFrame = window.requestAnimationFrame(updateRoadmapDot);
        };
        window.addEventListener('scroll', scheduleRoadmapDot, { passive: true });
        window.addEventListener('resize', scheduleRoadmapDot);
        scheduleRoadmapDot();

        if (!('IntersectionObserver' in window)) {
            plansRoadmap.classList.add('is-drawn');
        }
    }

    const hero = document.querySelector('.hero');
    if (hero) {
        const heading = hero.querySelector('h1');
        if (heading) {
            const name = heading.textContent.trim();
            if (heading.classList.contains('hero-name')) {
                heading.setAttribute('aria-label', name);
            } else {
            const parts = typeof Intl.Segmenter === 'function'
                ? Array.from(new Intl.Segmenter(document.documentElement.lang, { granularity: 'grapheme' }).segment(name), part => part.segment)
                : Array.from(name);
            heading.setAttribute('aria-label', name);
            heading.replaceChildren(...parts.map((character, index) => {
                const letter = document.createElement('span');
                letter.className = `hero-letter stagger-${index}`;
                letter.setAttribute('aria-hidden', 'true');
                letter.textContent = character === ' ' ? '\u00a0' : character;
                return letter;
            }));
            }
        }

        const steps = [
            ['.kicker', 'hero-kicker-step'],
            ['.hero-intro', 'hero-intro-step'],
            ['.button[href="education.html"]', 'hero-education-step'],
            ['.button-secondary', 'hero-contact-step'],
            ['.hero-scroll', 'hero-arrow-step'],
        ];
        steps.forEach(([selector, className]) => {
            hero.querySelector(selector)?.classList.add('hero-step', className);
        });
    }

    const educationTimeline = document.querySelector('.education-feature .education-timeline');
    if (educationTimeline) {
        if (reducedMotion) {
            educationTimeline.style.setProperty('--timeline-progress', '1');
        } else {
            let progressFrame = 0;
            const updateTimelineProgress = () => {
                const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                const progress = maxScroll > 0
                    ? Math.max(0, Math.min(1, window.scrollY / maxScroll))
                    : 1;
                educationTimeline.style.setProperty('--timeline-progress', String(progress));
                progressFrame = 0;
            };
            const scheduleTimelineProgress = () => {
                if (progressFrame) return;
                progressFrame = window.requestAnimationFrame(updateTimelineProgress);
            };
            window.addEventListener('scroll', scheduleTimelineProgress, { passive: true });
            window.addEventListener('resize', scheduleTimelineProgress);
            scheduleTimelineProgress();
        }
    }

    if (!reducedMotion && 'IntersectionObserver' in window) {
        const timedPanels = new WeakSet();
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.target.matches('.plans-roadmap > .plan-card')) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-in-view');
                        if (!timedPanels.has(entry.target)) {
                            timedPanels.add(entry.target);
                            window.setTimeout(() => entry.target.classList.add('motion-ended'), 15000);
                        }
                    } else {
                        entry.target.classList.remove('is-in-view');
                    }
                    return;
                }
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                if (entry.target === plansRoadmap) {
                    entry.target.classList.add('is-drawn');
                }
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });
        plansRoadmap?.querySelectorAll('.plan-card').forEach(panel => observer.observe(panel));
        const groups = document.querySelectorAll('.section-card-grid, .subjects-list, .interest-grid, .achievement-grid, .tag-list, .education-feature .education-timeline, .plans-roadmap');
        groups.forEach(group => {
            group.classList.add('reveal');
            const items = group.matches('.plans-roadmap')
                ? Array.from(group.children).filter(item => item.classList.contains('plan-card'))
                : Array.from(group.children);
            items.forEach((item, index) => {
                item.classList.add('reveal-item', `stagger-${index}`);
            });
            observer.observe(group);
        });
        document.querySelectorAll('.page-banner, .content-block, .list-card').forEach(panel => {
            if (panel.matches('.education-banner')) return;
            if (panel.closest('.section-card-grid, .subjects-list, .plans-roadmap')) return;
            panel.classList.add('reveal');
            observer.observe(panel);
        });
    }

    const desktopNav = document.querySelector('.desktop-nav');
    if (desktopNav && !reducedMotion) {
        const indicator = desktopNav.querySelector('.nav-indicator');
        const current = desktopNav.querySelector('a[aria-current="page"]');
        const moveIndicator = link => {
            if (!indicator || !link) return;
            indicator.style.width = `${link.offsetWidth}px`;
            indicator.style.transform = `translateX(${link.offsetLeft}px)`;
        };
        if (indicator && current) {
            moveIndicator(current);
            desktopNav.classList.add('indicator-ready');
            desktopNav.addEventListener('pointerover', event => {
                const link = event.target.closest('a');
                if (link && desktopNav.contains(link)) moveIndicator(link);
            });
            desktopNav.addEventListener('pointerleave', () => {
                moveIndicator(desktopNav.querySelector(':focus') || current);
            });
            desktopNav.addEventListener('focusin', event => {
                const link = event.target.closest('a');
                if (link) moveIndicator(link);
            });
            desktopNav.addEventListener('focusout', event => {
                if (!desktopNav.contains(event.relatedTarget)) moveIndicator(current);
            });
            window.addEventListener('resize', () => moveIndicator(desktopNav.querySelector(':focus') || current));
            document.fonts?.ready.then(() => moveIndicator(current));
        }
    }

    const opener = document.querySelector('.menu-toggle');
    const menu = document.querySelector('#mobile-menu');
    const closer = document.querySelector('.menu-close');
    menu?.querySelectorAll(':scope > a').forEach((link, index) => {
        link.classList.add(`stagger-${index}`);
    });
    if (opener && menu) {
        const close = () => {
            menu.hidden = true;
            opener.classList.remove('is-open');
            opener.setAttribute('aria-expanded', 'false');
            opener.focus();
        };

        opener.addEventListener('click', () => {
            menu.hidden = false;
            opener.classList.add('is-open');
            opener.setAttribute('aria-expanded', 'true');
            closer?.focus();
        });

        closer?.addEventListener('click', close);
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !menu.hidden) close();
        });
    }
});
