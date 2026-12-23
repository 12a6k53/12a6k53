/* ================= ANTIGRAVITY UI EFFECTS =================
   Lớp hiệu ứng giao diện (không đụng tới logic làm bài trong app.js):
   1. Gõ tiêu đề với con trỏ cầu vồng (rainbow cursor)
   2. Hạt bay lơ lửng + đẩy nhẹ theo con trỏ ở hero
   3. Trạng thái header khi cuộn
   4. Nút CTA: vào phòng thi / luyện từng dạng
   ========================================================== */
(function () {
    'use strict';
    const $ = (s, r = document) => r.querySelector(s);
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 1. Rainbow typing cursor ---------- */
    function createTyper(liveEl, opts = {}) {
        if (!liveEl) return null;
        const text = liveEl.dataset.text || liveEl.textContent.trim();
        const base = opts.base ?? 40;
        const jitter = opts.jitter ?? 20;
        let textNode = null;
        let cursor = null;
        let timer = null;
        let index = 0;

        function build() {
            liveEl.innerHTML = '';
            const wrap = liveEl.closest('.type-wrap');
            if (wrap) wrap.classList.add('has-typer');
            textNode = document.createTextNode('');
            cursor = document.createElement('span');
            cursor.className = 'rainbow-cursor';
            liveEl.appendChild(textNode);
            liveEl.appendChild(cursor);
        }

        function finish() {
            textNode.nodeValue = text;
            cursor.classList.remove('is-typing');
            cursor.classList.add('is-breathing');
        }

        function step() {
            if (index >= text.length) {
                finish();
                return;
            }
            const ch = text[index++];
            textNode.nodeValue = text.slice(0, index);
            let d = base + (Math.random() * 2 - 1) * jitter;
            if (ch === ' ') d += 10;
            if ('.!?'.includes(ch)) d += 165;
            else if (',;:'.includes(ch)) d += 85;
            timer = setTimeout(step, Math.max(8, d));
        }

        build();
        if (reduced) {
            finish();
            return null;
        }
        return {
            start(delay = 0) {
                clearTimeout(timer);
                index = 0;
                build();
                cursor.classList.add('is-typing');
                timer = setTimeout(step, delay);
            },
        };
    }

    const heroTyper = createTyper($('#heroLive'), { base: 46, jitter: 22 });
    if (heroTyper) setTimeout(() => heroTyper.start(0), 420);

    /* ---------- 2. Anti-gravity particle canvas ---------- */
    (function initParticles() {
        const canvas = $('#particles');
        if (!canvas) return;
        const ctx = canvas.getContext && canvas.getContext('2d');
        if (!ctx) return;

        const PALETTE = ['#2b82ff', '#537fc4', '#34c476', '#ffd43b', '#ff7684'];
        const DPR = Math.min(window.devicePixelRatio || 1, 2);
        let W = 0, H = 0;
        let particles = [];
        let rafId = null;
        let running = false;
        const mouse = { x: -9999, y: -9999 };

        function makeParticle(fromBottom) {
            return {
                x: Math.random() * W,
                y: fromBottom ? H + Math.random() * 60 : Math.random() * H,
                r: 0.9 + Math.random() * 2.1,
                vy: -(0.08 + Math.random() * 0.36),
                vx: (Math.random() - 0.5) * 0.14,
                color: PALETTE[(Math.random() * PALETTE.length) | 0],
                alpha: 0.16 + Math.random() * 0.42,
                phase: Math.random() * Math.PI * 2,
            };
        }

        function resize() {
            const rect = canvas.getBoundingClientRect();
            W = rect.width;
            H = rect.height;
            canvas.width = Math.max(1, Math.floor(W * DPR));
            canvas.height = Math.max(1, Math.floor(H * DPR));
            ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
            const target = Math.min(96, Math.round((W * H) / 15000));
            particles = Array.from({ length: target }, () => makeParticle(false));
        }

        function frame(t) {
            if (!running) return;
            ctx.clearRect(0, 0, W, H);
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx + Math.sin(t * 0.0008 + p.phase) * 0.15;
                p.y += p.vy;
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist2 = dx * dx + dy * dy;
                const R = 120;
                if (dist2 < R * R) {
                    const dist = Math.sqrt(dist2) || 1;
                    const force = (R - dist) / R;
                    p.x += (dx / dist) * force * 2.4;
                    p.y += (dy / dist) * force * 2.4;
                }
                if (p.y < -24) { p.y = H + 24; p.x = Math.random() * W; }
                if (p.x < -24) p.x = W + 24;
                if (p.x > W + 24) p.x = -24;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.alpha;
                ctx.fill();
            }
            ctx.globalAlpha = 1;
            rafId = requestAnimationFrame(frame);
        }

        function startLoop() {
            if (running || reduced || document.hidden) return;
            running = true;
            rafId = requestAnimationFrame(frame);
        }

        function stopLoop() {
            running = false;
            if (rafId) cancelAnimationFrame(rafId);
            rafId = null;
        }

        window.addEventListener('pointermove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        }, { passive: true });

        window.addEventListener('pointerleave', () => {
            mouse.x = -9999;
            mouse.y = -9999;
        });

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(resize, 180);
        });

        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) startLoop();
                else stopLoop();
            }, { threshold: 0.02 });
            io.observe(canvas);
        }

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) stopLoop();
            else startLoop();
        });

        resize();
        if (reduced) {
            running = true;
            frame(performance.now());
            running = false;
        } else {
            startLoop();
        }
    })();

    /* ---------- 3. Header state on scroll + chiều cao topbar cho tab sticky ---------- */
    const headerBar = $('#headerBar');
    function syncTopbar() {
        const tb = $('#topbar');
        const root = document.documentElement;
        if (tb && tb.offsetHeight && tb.closest('#view-exam') && !$('#view-exam').hidden) {
            root.style.setProperty('--tb-h', tb.offsetHeight + 'px');
        } else {
            root.style.removeProperty('--tb-h');
        }
    }
    let ticking = false;
    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            if (headerBar) headerBar.classList.toggle('scrolled', window.scrollY > 12);
            syncTopbar();
            ticking = false;
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncTopbar, { passive: true });
    onScroll();
    // topbar được app.js dựng lại mỗi lần bắt đầu / nộp bài → đồng bộ lại chiều cao.
    const examRoot = $('#view-exam');
    if (examRoot && 'MutationObserver' in window) {
        new MutationObserver(() => syncTopbar()).observe(examRoot, { childList: true });
    }

    /* ---------- 4. CTA buttons + điều hướng cuộn thông minh ---------- */
    function cssPx(name) {
        return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0;
    }
    function scrollInstant(y) {
        window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: 'instant' });
    }
    // Đỉnh thật của phòng thi trong tài liệu (topbar là con đầu tiên của view và có thể đang dính).
    function examDocTop(v, tb) {
        return v.getBoundingClientRect().top + window.scrollY;
    }
    // Đưa phòng thi lên ngay dưới thanh điều hướng (thay vì cuộn về hero ở đầu trang)
    function scrollToExam() {
        const v = $('#view-exam');
        if (!v || v.hidden) return;
        const tb = $('#topbar');
        const vTop = examDocTop(v, tb);
        if (tb && tb.parentElement === v) {
            const sticky = parseFloat(getComputedStyle(tb).top) || 0;
            scrollInstant(vTop - sticky);
        } else {
            scrollInstant(vTop - (cssPx('--head-space') + cssPx('--nav-h') + 20));
        }
    }
    function scrollToView(v) {
        if (v === 'exam') { scrollToExam(); return; }
        const el = document.querySelector('#view-' + v);
        if (!el) return;
        scrollInstant(el.getBoundingClientRect().top + window.scrollY - (cssPx('--head-space') + cssPx('--nav-h') + 20));
    }

    function startExamCta() {
        const sofia = window.__sofia;
        if (!sofia) return;
        const hadSession = !!sofia.S;
        sofia.goView('exam');
        if (!hadSession) {
            const firstStart = document.querySelector('#view-exam [data-start]');
            if (firstStart) firstStart.click();
        }
        // Dù đang có bài làm dở hay vừa bắt đầu, luôn đưa phòng thi vào tầm mắt.
        scrollToExam();
    }

    const heroStart = $('#heroStart');
    const ctaStart = $('#ctaStart');
    const heroSkill = $('#heroSkill');
    if (heroStart) heroStart.addEventListener('click', startExamCta);
    if (ctaStart) ctaStart.addEventListener('click', startExamCta);
    if (heroSkill) heroSkill.addEventListener('click', () => {
        if (window.__sofia) window.__sofia.goView('skill');
        scrollToView('skill');
    });

    // Tab điều hướng: app.js đổi view rồi cuộn về đầu trang → ta đưa view vừa chọn vào tầm mắt.
    document.querySelectorAll('.pill').forEach((p) => {
        p.addEventListener('click', () => scrollToView(p.dataset.view));
    });

    // Các nút động do app.js sinh ra (bắt đầu làm bài, làm lại, xem lời giải, sổ tay…)
    document.addEventListener('click', (e) => {
        const t = e.target instanceof Element ? e.target : null;
        if (!t) return;
        const sofia = window.__sofia;
        if (t.closest('[data-start]') || t.closest('#btnRetry')) {
            setTimeout(scrollToExam, 0);
        } else if (t.closest('[data-m="retry"]') || t.closest('[data-m="review"]')) {
            setTimeout(scrollToExam, 0);
        } else if (t.closest('#palette .pn')) {
            // Bấm số câu trong bảng câu hỏi: app.js đã cuộn tới câu hỏi, không can thiệp.
        } else if (t.closest('[data-m="notebook"]')) {
            setTimeout(() => scrollToView('grammar'), 0);
        } else if (t.closest('[data-m="exit"]')) {
            setTimeout(() => scrollToView('exam'), 0);
        } else if (t.closest('#btnExit') && sofia && !sofia.S) {
            // Đã nộp bài rồi thoát → quay về danh sách đề
            setTimeout(() => scrollToView('exam'), 0);
        }
    });

    /* Brand: cuộn mượt lên đầu trang */
    const brand = $('#brand');
    if (brand) brand.addEventListener('click', (e) => {
        const top = $('#top');
        if (!top) return;
        e.preventDefault();
        top.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
})();
