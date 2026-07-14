console.log('Portfolio carregado');

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Ano no rodapé ---------- */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Menu mobile ---------- */
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            navToggle.classList.toggle('active', isOpen);
        });

        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ---------- Reveal ao rolar a página ---------- */
    const revealTargets = document.querySelectorAll(
        '.sobre, .skills, .projects, .contact, .skill-card, .project-card'
    );
    revealTargets.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealTargets.forEach(el => revealObserver.observe(el));

    /* ---------- Barras de habilidade animadas ---------- */
    const skillFills = document.querySelectorAll('.skill-fill');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target;
                const value = fill.getAttribute('data-fill') || '0';
                requestAnimationFrame(() => {
                    fill.style.width = value + '%';
                });
                skillObserver.unobserve(fill);
            }
        });
    }, { threshold: 0.4 });

    skillFills.forEach(fill => skillObserver.observe(fill));

    /* ---------- Efeito de "digitação" no editor do hero ---------- */
    const typedEl = document.getElementById('typedCode');

    if (typedEl) {
        // Cada token carrega seu texto e a classe de cor (sintaxe) usada.
        const tokens = [
            { text: 'const ', cls: 'tok-kw' },
            { text: 'guilherme', cls: '' },
            { text: ' = {\n  ', cls: 'tok-punc' },
            { text: 'nome', cls: 'tok-key' },
            { text: ': ', cls: 'tok-punc' },
            { text: '"Guilherme Rabelini"', cls: 'tok-str' },
            { text: ',\n  ', cls: 'tok-punc' },
            { text: 'area', cls: 'tok-key' },
            { text: ': ', cls: 'tok-punc' },
            { text: '"Desenvolvimento de Sistemas"', cls: 'tok-str' },
            { text: ',\n  ', cls: 'tok-punc' },
            { text: 'stack', cls: 'tok-key' },
            { text: ': ', cls: 'tok-punc' },
            { text: '["HTML", "CSS", "JS", "Java", "MySQL"]', cls: 'tok-str' },
            { text: ',\n  ', cls: 'tok-punc' },
            { text: 'disponivel', cls: 'tok-key' },
            { text: ': ', cls: 'tok-punc' },
            { text: 'true', cls: 'tok-kw' },
            { text: '\n};', cls: 'tok-punc' },
        ];

        // "Achata" tudo em uma lista de caracteres, cada um com sua classe.
        const chars = [];
        tokens.forEach(token => {
            for (const char of token.text) {
                chars.push({ char, cls: token.cls });
            }
        });

        let i = 0;

        function escapeHtml(char) {
            if (char === '<') return '&lt;';
            if (char === '>') return '&gt;';
            if (char === '&') return '&amp;';
            return char;
        }

        function render() {
            let html = '';
            let openCls = null;

            chars.slice(0, i).forEach(({ char, cls }) => {
                if (cls !== openCls) {
                    if (openCls) html += '</span>';
                    if (cls) html += `<span class="${cls}">`;
                    openCls = cls;
                }
                html += char === '\n' ? '\n' : escapeHtml(char);
            });
            if (openCls) html += '</span>';

            typedEl.innerHTML = html;
        }

        function typeNext() {
            if (i >= chars.length) return;
            i++;
            render();
            const isNewline = chars[i - 1] && chars[i - 1].char === '\n';
            setTimeout(typeNext, isNewline ? 60 : 16);
        }

        setTimeout(typeNext, 500);
    }

    /* ---------- Destaca o link ativo no menu conforme rola ---------- */
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('#navMenu a[href^="#"]');

    if (sections.length && navLinks.length) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const id = entry.target.getAttribute('id');
                const link = document.querySelector(`#navMenu a[href="#${id}"]`);
                if (!link) return;
                if (entry.isIntersecting) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px' });

        sections.forEach(sec => navObserver.observe(sec));
    }
});
