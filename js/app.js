/* =============================== APP =============================== */
(function () {
    'use strict';
    const L = ['A', 'B', 'C', 'D'];
    const esc = s => String(s).replace(/[&<>"]/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;'
    }[c]));
    const $ = (s, r = document) => r.querySelector(s)
        , $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
    const h = html => {
        const t = document.createElement('template');
        t.innerHTML = html.trim();
        return t.content.firstElementChild;
    }
        ;
    const rnd = a => a[Math.floor(Math.random() * a.length)];
    const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const store = {
        get(k, d) {
            try {
                const v = localStorage.getItem('sofia12.' + k);
                return v == null ? d : JSON.parse(v);
            } catch (e) {
                return d;
            }
        },
        set(k, v) {
            try {
                localStorage.setItem('sofia12.' + k, JSON.stringify(v));
            } catch (e) { }
        }
    };
    const SKILLS = {
        order: 'Sắp xếp hội thoại & đoạn văn',
        grammar: 'Ngữ pháp & Collocations',
        reading: 'Đọc điền & Đọc hiểu'
    };

    /* ---------- index dữ liệu ---------- */
    EXAM_DATA.forEach(ex => {
        ex.qmap = {};
        ex.groups.forEach(g => g.questions.forEach(q => {
            q.g = g;
            q.ex = ex;
            ex.qmap[q.n] = q;
        }
        ));
        ex.total = Object.keys(ex.qmap).length;
    }
    );
    const getQ = key => {
        const [id, n] = key.split(':');
        const ex = EXAM_DATA.find(e => e.id === id);
        return ex && ex.qmap[+n];
    }
        ;
    const keyOf = q => q.ex.id + ':' + q.n;

    // Một số khối ảnh (QR, logo) có thể đã được lược khỏi HTML → chỉ gán khi phần tử tồn tại.
    [['#qrImg', QR_IMG], ['#logoHead', HOCMAI_LOGO], ['#logoFoot', HOCMAI_LOGO]].forEach(([sel, src]) => {
        const el = $(sel);
        if (el)
            el.src = src;
    }
    );
    /* ---------- âm thanh, nhãn dán, pháo giấy ---------- */
    let sfxOn = store.get('sfx', true)
        , AC = null
        , sosLock = 0;
    function ac() {
        if (!sfxOn)
            return null;
        try {
            AC = AC || new (window.AudioContext || window.webkitAudioContext)();
            if (AC.state === 'suspended')
                AC.resume();
            return AC;
        } catch (e) {
            return null;
        }
    }
    function tone(freq, t0, dur, type, vol, slideTo) {
        const c = ac();
        if (!c)
            return;
        try {
            const o = c.createOscillator()
                , g = c.createGain()
                , t = c.currentTime + t0;
            o.type = type || 'sine';
            o.frequency.setValueAtTime(freq, t);
            if (slideTo)
                o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(vol || .12, t + .012);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(g);
            g.connect(c.destination);
            o.start(t);
            o.stop(t + dur + .03);
        } catch (e) {
            window.__sfxErr = (window.__sfxErr || 0) + 1;
        }
    }
    const sfx = {
        ok(n) {
            const k = 1 + Math.min(n || 0, 8) * .035;
            tone(880 * k, 0, .13, 'triangle', .13);
            tone(1318 * k, .09, .22, 'triangle', .13);
        },
        combo() {
            [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .05 + i * .07, .18, 'triangle', .12));
        },
        fanfare() {
            [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .12, .22, 'square', .07));
            tone(1047, .5, .6, 'triangle', .13);
            tone(1319, .5, .6, 'triangle', .1);
        },
        pop() {
            tone(500, 0, .08, 'sine', .1, 900);
        },
        blip() {
            tone(300, 0, .12, 'sine', .09, 220);
        },
        sos() {
            const now = Date.now();
            if (now < sosLock)
                return;
            sosLock = now + 1600;
            // ét - o - ét: ba ngắn, ba dài, ba ngắn (mã Morse SOS)
            const u = .075
                , g = .055
                , pat = [1, 1, 1, 3, 3, 3, 1, 1, 1];
            let t = 0;
            pat.forEach(p => {
                tone(880, t, p * u, 'square', .07);
                t += p * u + g;
            }
            );
        }
    };
    function setSfx(on, quiet) {
        sfxOn = on;
        store.set('sfx', on);
        const b = $('#sfxBtn');
        b.setAttribute('aria-pressed', on);
        $('#sfxIco').textContent = on ? '🔊' : '🔇';
        $('#sfxTxt').textContent = on ? 'Âm thanh' : 'Đã tắt tiếng';
        if (on && !quiet)
            sfx.pop();
    }
    $('#sfxBtn').addEventListener('click', () => setSfx(!sfxOn));
    setSfx(sfxOn, true);

    const OK_ST = ['🎉', '⭐', '💯', '🥳', '👏', '🌟', '🔥', '😎', '🦄', '🍀', '🐱', '🧋'];
    const BAD_ST = ['🆘', '😵‍💫', '🥲', '💔', '🙈', '🐣'];
    const OK_LB = ['Đỉnh nóc!', 'Chuẩn bài!', 'Xịn xò!', 'Quá đỉnh!', 'Cháy quá!'];
    const BAD_LB = ['SOS!', 'Ét o ét!', 'Suýt trúng!', 'Cố lên nè!'];
    function popSticker(x, y, ok, label) {
        const s = document.createElement('div');
        s.className = 'sticker ' + (ok ? 'ok' : 'bad');
        s.style.left = x + 'px';
        s.style.top = y + 'px';
        s.style.setProperty('--rot', (Math.random() * 24 - 12).toFixed(1) + 'deg');
        s.setAttribute('aria-hidden', 'true');
        s.innerHTML = `<span>${rnd(ok ? OK_ST : BAD_ST)}</span>${label ? `<b>${esc(label)}</b>` : ''}`;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 1600);
    }
    function sosFlash() {
        if (reduced)
            return;
        const d = document.createElement('div');
        d.className = 'sos-flash';
        d.setAttribute('aria-hidden', 'true');
        document.body.appendChild(d);
        setTimeout(() => d.remove(), 1600);
    }
    function feedback(ok, el, streak) {
        const r = el.getBoundingClientRect();
        const x = Math.min(Math.max(r.right - 80, 80), innerWidth - 80)
            , y = Math.min(Math.max(r.top + r.height / 2, 60), innerHeight - 60);
        if (ok) {
            const combo = streak >= 3 && streak % 3 === 0;
            sfx.ok(streak);
            if (combo)
                sfx.combo();
            popSticker(x, y, true, combo ? 'COMBO x' + streak : rnd(OK_LB));
            burst(x, y, combo ? 130 : 60, combo ? 1.2 : .8);
        } else {
            sfx.sos();
            popSticker(x, y, false, rnd(BAD_LB));
            sosFlash();
        }
    }
    function resultFx(score) {
        if (score >= 8) {
            sfx.fanfare();
            confetti();
            popSticker(innerWidth / 2, innerHeight * .3, true, 'Out trình đề thi!');
        } else if (score >= 5) {
            sfx.ok(4);
            popSticker(innerWidth / 2, innerHeight * .3, true, 'Ổn áp rồi!');
        } else {
            sfx.sos();
            sosFlash();
            popSticker(innerWidth / 2, innerHeight * .3, false, 'SOS! Cày lại nào');
        }
    }
    /* ---------- toast / modal / confetti ---------- */
    let toastT;
    function toast(msg) {
        const t = $('#toast');
        t.textContent = msg;
        t.classList.add('show');
        clearTimeout(toastT);
        toastT = setTimeout(() => t.classList.remove('show'), 2600);
    }
    function showModal(html) {
        const m = $('#modal');
        m.innerHTML = html;
        $('#overlay').hidden = false;
        const b = $('button', m);
        if (b)
            b.focus();
    }
    function closeModal() {
        $('#overlay').hidden = true;
    }
    $('#overlay').addEventListener('click', e => {
        if (e.target.id === 'overlay' && !e.target.dataset.lock)
            closeModal();
    }
    );
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !$('#overlay').hidden)
            closeModal();
    }
    );
    const PARTS = [];
    let parRun = false;
    const PCOLS = ['#2b82ff', '#537fc4', '#34c476', '#ffd43b', '#ff7684', '#121317', '#ffffff'];
    function burst(x, y, n, power) {
        if (reduced)
            return;
        const c = $('#confetti');
        c.width = innerWidth;
        c.height = innerHeight;
        for (let i = 0; i < n; i++)
            PARTS.push({
                x,
                y,
                vx: (Math.random() - .5) * 18 * power,
                vy: (Math.random() * -15 - 3) * power,
                s: 5 + Math.random() * 8,
                r: Math.random() * 6,
                vr: (Math.random() - .5) * .4,
                c: PCOLS[Math.random() * PCOLS.length | 0],
                life: 0
            });
        if (!parRun) {
            parRun = true;
            requestAnimationFrame(stepPar);
        }
    }
    function stepPar() {
        const c = $('#confetti')
            , x = c.getContext('2d');
        x.clearRect(0, 0, c.width, c.height);
        for (let i = PARTS.length - 1; i >= 0; i--) {
            const p = PARTS[i];
            p.vy += .32;
            p.x += p.vx;
            p.y += p.vy;
            p.r += p.vr;
            p.life++;
            if (p.y > c.height + 30 || p.life > 170) {
                PARTS.splice(i, 1);
                continue;
            }
            x.save();
            x.translate(p.x, p.y);
            x.rotate(p.r);
            x.fillStyle = p.c;
            x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6);
            x.restore();
        }
        if (PARTS.length)
            requestAnimationFrame(stepPar);
        else {
            parRun = false;
            x.clearRect(0, 0, c.width, c.height);
        }
    }
    function confetti() {
        burst(innerWidth / 2, innerHeight * .4, 170, 1.3);
    }

    /* ---------- theme ---------- */
    function setTheme(t) {
        document.documentElement.dataset.theme = t;
        $('#themeBtn').setAttribute('aria-pressed', t === 'dark');
        $('#themeIco').textContent = t === 'dark' ? '☀️' : '🌙';
        $('#themeTxt').textContent = t === 'dark' ? 'Tắt Cày Đêm' : 'Chế độ Cày Đêm';
        store.set('theme', t);
    }
    $('#themeBtn').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
    setTheme(store.get('theme', (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'));

    /* ---------- Độ cháy của 2K9 (thống kê) ---------- */
    let stats = Object.assign({
        done: 0,
        right: 0,
        streak: 0,
        best: 0
    }, store.get('stats', {}));
    const LEVELS = [[0, 'Chưa nhóm lửa'], [1, 'Bén lửa'], [3, 'Đang cháy'], [6, 'Cháy rực'], [10, 'Cháy hết cỡ, 2K9 không ai cản!']];
    function renderBurn(bumpKey) {
        $('#stDone').textContent = stats.done;
        $('#stAcc').textContent = (stats.done ? Math.round(stats.right / stats.done * 100) : 0) + '%';
        $('#stStreak').textContent = stats.streak;
        $('#stBest').textContent = stats.best;
        const f = Math.min(stats.streak, 10) / 10;
        $('#burnFill').style.width = f * 100 + '%';
        $('#burnBar').setAttribute('aria-valuenow', Math.min(stats.streak, 10));
        $('#flame').classList.toggle('hot', stats.streak >= 3);
        $('#burnLv').textContent = LEVELS.filter(l => stats.streak >= l[0]).pop()[1];
        if (bumpKey) {
            const t = $('#' + bumpKey);
            t.classList.remove('bump');
            void t.offsetWidth;
            t.classList.add('bump');
        }
    }
    function recordAnswer(ok) {
        stats.done++;
        if (ok) {
            stats.right++;
            stats.streak++;
            if (stats.streak > stats.best)
                stats.best = stats.streak;
        } else
            stats.streak = 0;
        store.set('stats', stats);
        renderBurn(ok ? 'tStreak' : 'tDone');
        return stats.streak;
    }
    $('#stReset').addEventListener('click', () => {
        stats = {
            done: 0,
            right: 0,
            streak: 0,
            best: 0
        };
        store.set('stats', stats);
        renderBurn();
        toast('Đã đặt lại Độ cháy. Chinh phục lại từ đầu nào!');
    }
    );
    renderBurn();

    /* ---------- sổ tay lỗi sai ---------- */
    let wrong = store.get('wrong', []).filter(k => getQ(k));
    function saveWrong() {
        store.set('wrong', wrong);
        const c = $('#wrongCnt');
        c.textContent = wrong.length;
        c.hidden = !wrong.length;
    }
    function addWrong(q) {
        const k = keyOf(q);
        if (!wrong.includes(k)) {
            wrong.push(k);
            saveWrong();
        }
    }
    function removeWrong(q) {
        wrong = wrong.filter(k => k !== keyOf(q));
        saveWrong();
    }
    saveWrong();

    /* ---------- cỡ chữ bài đọc ---------- */
    let readSize = store.get('fs', 17);
    function applyFs() {
        document.documentElement.style.setProperty('--read-size', readSize + 'px');
        $$('.fs-val').forEach(e => e.textContent = readSize);
    }
    applyFs();
    document.addEventListener('click', e => {
        const b = e.target.closest('[data-fs]');
        if (!b)
            return;
        readSize = Math.max(14, Math.min(24, readSize + (+b.dataset.fs)));
        store.set('fs', readSize);
        applyFs();
    }
    );

    /* ---------- định dạng bài đọc ---------- */
    function fmt(t) {
        return esc(t).replace(/\[\[(\d+)\]\]/g, (m, n) => `<span class="blank" data-q="${n}"><i>${n}</i><em>______</em></span>`).replace(/\{\{u(\d+)\|([^}]*)\}\}/g, (m, n, x) => `<u class="q39" data-q="${n}">${x}</u>`).replace(/\{\{(\d+)\|([^}]*)\}\}/g, (m, n, x) => {
            if (x.length > 30)
                return `<mark class="hl cite" data-q="${n}">${x}</mark>`;
            const ref = /^(they|these|their|this paradigm)$/i.test(x) ? ' ref' : '';
            return `<mark class="hl${ref}" data-q="${n}">${x}<sup>${n}</sup></mark>`;
        }
        );
    }
    function passageHTML(p, title = true) {
        return (title && p.title ? `<h3>${esc(p.title)}</h3>` : '') + p.text.split(/\n\s*\n/).map(t => `<p>${fmt(t)}</p>`).join('');
    }

    /* ---------- thẻ câu hỏi ---------- */
    const TEACHER_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5"/><path d="M22 9v6"/></svg>';
    function fillExp(card, q, chosen, label) {
        const ok = chosen === q.ans;
        const verdict = label || (chosen ? (ok ? rnd(CHEER_OK) : rnd(CHEER_NO)) : 'Câu này bạn chưa chọn đáp án.');
        const e = $('.exp', card);
        e.innerHTML = `<div class="exp-head"><span class="exp-ico">${TEACHER_ICON}</span><div><h5>Hướng dẫn giải của Ms Ngọc Sofia</h5><p class="verdict ${label || ok ? 'ok' : 'bad'}">${esc(verdict)}</p></div></div>
<div class="exp-ans">Đáp án đúng: ${q.ans}. ${esc(q.opts[L.indexOf(q.ans)])}</div>
${q.tr ? `<section><h6>Tạm dịch</h6><p>${esc(q.tr)}</p></section>` : ''}
<section><h6>Cấu trúc / Từ vựng ăn điểm</h6><p><span class="pt">${esc(q.tag)}</span></p></section>
<section><h6>Lý do chọn đáp án</h6><p>${esc(q.exp)}</p></section>`;
        e.hidden = false;
    }
    function blankText(q, l) {
        const t = q.opts[L.indexOf(l)];
        return t.length > 28 ? l : t;
    }
    function setBlank(sec, q, l, state) {
        const b = $(`.blank[data-q="${q.n}"]`, sec);
        if (!b)
            return;
        b.classList.remove('ok', 'bad');
        b.classList.add('filled');
        if (state)
            b.classList.add(state);
        $('em', b).textContent = blankText(q, l);
    }
    function showCite(sec, q) {
        $$(`.hl.cite[data-q="${q.n}"]`, sec).forEach(m => m.classList.add('show'));
    }
    function activate(sec, n) {
        if (!sec)
            return;
        $$('.flash', sec).forEach(x => x.classList.remove('flash'));
        const t = $(`.passage [data-q="${n}"]`, sec);
        if (!t)
            return;
        const pane = $('.passage', sec);
        if (pane && pane.offsetParent !== null && pane.scrollHeight > pane.clientHeight) {
            pane.scrollTop += t.getBoundingClientRect().top - pane.getBoundingClientRect().top - 80;
        }
        void t.offsetWidth;
        t.classList.add('flash');
    }
    let activeCard = null;
    function setActiveCard(card) {
        if (activeCard)
            activeCard.classList.remove('active');
        activeCard = card;
        if (card) {
            card.classList.add('active');
            if (S && card.id.startsWith('q-exam')) {
                S.cur = +card.dataset.n;
                updatePalette();
            }
        }
    }
    function buildQ(q, ctx) {
        const hasBlank = q.g.passage && q.g.passage.text.includes(`[[${q.n}]]`);
        const stem = q.stem ? `<p class="stem">${esc(q.stem)}</p>` : (hasBlank ? `<p class="stem">Chọn đáp án cho chỗ trống <b>(${q.n})</b></p>` : '');
        const card = h(`<article class="q card" data-n="${q.n}" data-ex="${q.ex.id}" id="q-${ctx.mode}-${q.ex.id}-${q.n}">
<div class="q-head"><span class="qn">Câu ${q.n}</span><span class="qtag">${esc(q.tag)}</span></div>${stem}
${q.lines ? `<div class="lines">${q.lines.map(l => `<div>${esc(l)}</div>`).join('')}</div>` : ''}
<ul class="opts">${q.opts.map((o, i) => `<li><button class="opt" data-l="${L[i]}"><b>${L[i]}</b><span>${esc(o)}</span><kbd aria-hidden="true">${i + 1}</kbd></button></li>`).join('')}</ul>
<div class="q-foot"></div><div class="exp" hidden></div></article>`);
        if (ctx.mode === 'notebook') {
            const f = $('.q-foot', card);
            f.innerHTML = '<button class="btn sm lemon" data-act="peek">Xem lời giải</button>';
        }
        card.addEventListener('click', e => {
            const sec = card.closest('.grp');
            setActiveCard(card);
            const peek = e.target.closest('[data-act="peek"]');
            if (peek) {
                const ex = $('.exp', card);
                if (ex.hidden) {
                    fillExp(card, q, null, 'Lời giải tham khảo của cô Sofia.');
                } else
                    ex.hidden = true;
                return;
            }
            const b = e.target.closest('.opt');
            if (sec)
                activate(sec, q.n);
            if (b && !b.disabled)
                onPick(card, q, b.dataset.l, ctx, sec, b);
        }
        );
        return card;
    }
    function finalize(card, q, chosen, sec) {
        $$('.opt', card).forEach(b => {
            b.disabled = true;
            b.classList.remove('sel');
            if (b.dataset.l === q.ans)
                b.classList.add('ok');
            else if (b.dataset.l === chosen)
                b.classList.add('bad');
        }
        );
        fillExp(card, q, chosen);
        if (sec) {
            setBlank(sec, q, q.ans, 'ok');
            showCite(sec, q);
        }
    }
    function onPick(card, q, l, ctx, sec, btn) {
        if (ctx.mode === 'exam') {
            if (S.submitted)
                return;
            S.ans[q.n] = l;
            $$('.opt', card).forEach(b => b.classList.toggle('sel', b.dataset.l === l));
            if (sec)
                setBlank(sec, q, l, null);
            updateProgress();
            return;
        }
        if (card.dataset.done)
            return;
        const ok = l === q.ans;
        if (ok) {
            card.dataset.done = '1';
            finalize(card, q, l, sec);
            const s = recordAnswer(true);
            toast(s >= 3 && s % 3 === 0 ? `Combo x${s}! 🔥 ${rnd(CHEER_OK)}` : rnd(CHEER_OK));
            feedback(true, btn || card, s);
            if (ctx.mode === 'notebook') {
                removeWrong(q);
                refreshNotebookHead();
            }
        } else {
            addWrong(q);
            recordAnswer(false);
            toast(rnd(CHEER_NO));
            feedback(false, btn || card, 0);
            if (ctx.mode === 'practice') {
                card.dataset.done = '1';
                finalize(card, q, l, sec);
            } else {
                btn.disabled = true;
                btn.classList.add('bad', 'shake');
            }
        }
    }
    function buildGroup(g, ctx, label) {
        const sec = h(`<section class="grp${g.passage ? ' split' : ''}" data-gid="${g.id}" data-view="passage"></section>`);
        if (g.passage) {
            sec.appendChild(h(`<div class="mtabs"><button data-v="passage" aria-pressed="true">Bài đọc</button><button data-v="qs" aria-pressed="false">Câu hỏi</button></div>`));
            sec.appendChild(h(`<div class="pane passage card" tabindex="0" aria-label="Bài đọc"><div class="pass-tools"><span>Bài đọc</span><span class="fs"><button type="button" data-fs="-1" aria-label="Giảm cỡ chữ">A−</button><span class="fs-val">${readSize}</span><button type="button" data-fs="1" aria-label="Tăng cỡ chữ">A+</button></span></div>${passageHTML(g.passage)}</div>`));
        }
        const qs = h(`<div class="pane qs">${label ? `<p class="src-tag">${esc(label)}</p>` : ''}<p class="instr">${esc(g.instruction)}</p></div>`);
        g.questions.forEach(q => qs.appendChild(buildQ(q, ctx)));
        sec.appendChild(qs);
        sec.addEventListener('click', e => {
            const mt = e.target.closest('.mtabs button');
            if (mt) {
                sec.dataset.view = mt.dataset.v;
                $$('.mtabs button', sec).forEach(b => b.setAttribute('aria-pressed', b === mt));
                return;
            }
            const t = e.target.closest('.passage [data-q]');
            if (t) {
                const c = $(`.q[data-n="${t.dataset.q}"]`, sec);
                if (c) {
                    if (sec.dataset.view === 'passage' && g.passage) {
                        sec.dataset.view = 'qs';
                        $$('.mtabs button', sec).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === 'qs'));
                    }
                    c.scrollIntoView({
                        behavior: reduced ? 'auto' : 'smooth',
                        block: 'center'
                    });
                }
            }
        }
        );
        return sec;
    }

    /* ================= 1) PHÒNG LUYỆN ĐỀ ================= */
    const vExam = $('#view-exam');
    let S = null;
    function renderExamHome() {
        if (S && S.timer) {
            clearInterval(S.timer);
        }
        S = null;
        const best = store.get('best', {});
        const cards = EXAM_DATA.map(ex => `<article class="card exam-card"><h3>${esc(ex.title)}</h3><p>${esc(ex.subtitle)} · nguồn ${esc(ex.source)}</p>
<div class="facts"><span class="fact">${ex.total} câu</span><span class="fact">${ex.duration} phút</span><span class="fact">Tự chấm điểm</span></div>
<ul class="parts-list">${ex.parts.map(p => `<li><b>${esc(p.name)}</b> · Câu ${p.range}</li>`).join('')}</ul>
<p class="best">${best[ex.id] != null ? `Điểm cao nhất của bạn: ${best[ex.id]}/10` : 'Bạn chưa làm đề này.'}</p>
<button class="btn primary" data-start="${ex.id}">Vào phòng thi ${ex.duration} phút</button></article>`);
        if (!EXAM_DATA.some(e => e.id === 'de02'))
            cards.push(`<article class="card exam-card pending"><h3>Đề số 02</h3><p>Cô Sofia đang chuẩn bị đề này, sẽ có mặt ở lượt cập nhật tiếp theo.</p><button class="btn" disabled>Sắp ra mắt</button></article>`);
        vExam.innerHTML = `<h2 class="vt">Phòng Luyện Đề</h2><p class="lead">Mock test ${EXAM_DATA[0].duration} phút giống đề thật: 4 phần, bài đọc cố định bên trái, câu hỏi cuộn bên phải. Nộp bài là có điểm và lời giải chi tiết của cô Sofia ngay.</p><div class="picker">${cards.join('')}</div>`;
    }
    vExam.addEventListener('click', e => {
        const s = e.target.closest('[data-start]');
        if (s) {
            startExam(EXAM_DATA.find(x => x.id === s.dataset.start));
        }
    }
    );
    function fmtTime(sec) {
        return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0');
    }
    function startExam(ex) {
        S = {
            ex,
            ans: {},
            submitted: false,
            part: 0,
            cur: null,
            remaining: ex.duration * 60,
            timer: null
        };
        activeCard = null;
        vExam.innerHTML = `<div class="topbar glass" id="topbar">
<div class="tb-row"><span class="tb-title">${esc(ex.title)} · ${ex.total} câu</span>
<span class="timer" id="timer" role="timer" aria-label="Thời gian còn lại">${fmtTime(S.remaining)}</span>
<span class="score-bar" id="scoreBar"><span class="score-big" id="scoreBig"></span><button class="btn sm" id="btnRetry">Làm lại đề</button></span>
<span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm primary" id="btnSubmit">Nộp bài</button><button class="btn sm" id="btnExit">Thoát</button></span></div>
<div class="prog"><div class="prog-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="progBar"><div class="prog-fill" id="progFill"></div></div>
<div class="prog-labels"><span id="pl0">0% Khởi động</span><span id="pl1">50% Đang vào guồng</span><span id="pl2">100% Out trình đề thi!</span></div></div></div>
<div class="part-tabs card" role="tablist" id="partTabs">${ex.parts.map((p, i) => `<button class="ptab" role="tab" data-p="${i}">${esc(p.name)}<small>Câu ${p.range}</small></button>`).join('')}</div>
<p class="kbd-hint"><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd><kbd>4</kbd> hoặc <kbd>A</kbd><kbd>B</kbd><kbd>C</kbd><kbd>D</kbd> để chọn đáp án, chọn xong tự nhảy sang câu kế tiếp.</p>
<div id="groups"></div><div class="pager"><button class="btn" id="btnPrev">← Phần trước</button><button class="btn" id="btnNext">Phần sau →</button></div>
<button class="fab glass" id="btnPal" aria-expanded="false" aria-controls="palette"><span>Bảng câu hỏi</span><b id="palCnt">0/${ex.total}</b></button>
<div class="pal-panel glass" id="palette" hidden><div class="pal-grid">${Array.from({
            length: ex.total
        }, (_, i) => `<button class="pn" data-n="${i + 1}" aria-label="Câu ${i + 1}">${i + 1}</button>`).join('')}</div>
<div class="pal-legend"><span><i></i>Chưa làm</span><span><i class="c"></i>Đang chọn</span><span><i class="d"></i>Đã làm</span><span><i class="ok"></i>Đúng</span><span><i class="bad"></i>Sai</span></div></div>`;
        S.timer = setInterval(tick, 1000);
        renderPart();
        updateProgress();
        window.scrollTo({
            top: 0
        });
    }
    function tick() {
        if (!S || S.submitted)
            return;
        S.remaining--;
        const t = $('#timer');
        if (t) {
            t.textContent = fmtTime(Math.max(0, S.remaining));
            t.classList.toggle('low', S.remaining <= 300);
        }
        if (S.remaining <= 0)
            submitExam(true);
    }
    function renderPart() {
        const box = $('#groups');
        box.innerHTML = '';
        S.ex.groups.filter(g => g.part === S.part).forEach(g => {
            const sec = buildGroup(g, {
                mode: 'exam'
            });
            box.appendChild(sec);
            g.questions.forEach(q => {
                const card = $(`.q[data-n="${q.n}"]`, sec)
                    , a = S.ans[q.n];
                if (S.submitted)
                    finalizeExam(card, q, a, sec);
                else if (a) {
                    $$('.opt', card).forEach(b => b.classList.toggle('sel', b.dataset.l === a));
                    setBlank(sec, q, a, null);
                }
            }
            );
        }
        );
        $$('#partTabs .ptab').forEach((b, i) => b.setAttribute('aria-selected', i === S.part));
        $('#btnPrev').disabled = S.part === 0;
        $('#btnNext').disabled = S.part === S.ex.parts.length - 1;
    }
    function finalizeExam(card, q, a, sec) {
        $$('.opt', card).forEach(b => {
            b.disabled = true;
            if (b.dataset.l === q.ans)
                b.classList.add('ok');
            else if (b.dataset.l === a)
                b.classList.add('bad');
        }
        );
        fillExp(card, q, a);
        setBlank(sec, q, q.ans, a === q.ans ? 'ok' : 'bad');
        showCite(sec, q);
    }
    function updateProgress() {
        if (!S)
            return;
        const n = Object.keys(S.ans).length
            , tot = S.ex.total
            , pct = Math.round(n / tot * 100);
        $('#progFill').style.width = pct + '%';
        $('#progBar').setAttribute('aria-valuenow', pct);
        $('#palCnt').textContent = n + '/' + tot;
        const st = pct >= 100 ? 2 : pct >= 20 ? 1 : 0;
        [0, 1, 2].forEach(i => $('#pl' + i).classList.toggle('on', i === st));
        updatePalette();
    }
    function updatePalette() {
        $$('#palette .pn').forEach(b => {
            const n = +b.dataset.n
                , q = S.ex.qmap[n];
            b.classList.remove('done', 'ok', 'bad', 'cur');
            if (S.submitted)
                b.classList.add(S.ans[n] === q.ans ? 'ok' : 'bad');
            else if (S.ans[n])
                b.classList.add('done');
            if (S.cur === n)
                b.classList.add('cur');
        }
        );
    }
    vExam.addEventListener('click', e => {
        if (!S)
            return;
        const t = e.target;
        const pt = t.closest('.ptab');
        if (pt) {
            S.part = +pt.dataset.p;
            renderPart();
            window.scrollTo({
                top: $('#partTabs').offsetTop - 180,
                behavior: 'auto'
            });
            return;
        }
        if (t.closest('#btnPrev')) {
            S.part--;
            renderPart();
            window.scrollTo({
                top: 0
            });
            return;
        }
        if (t.closest('#btnNext')) {
            S.part++;
            renderPart();
            window.scrollTo({
                top: 0
            });
            return;
        }
        if (t.closest('#btnPal')) {
            const p = $('#palette');
            p.hidden = !p.hidden;
            $('#btnPal').setAttribute('aria-expanded', !p.hidden);
            return;
        }
        const pn = t.closest('.pn');
        if (pn) {
            const q = S.ex.qmap[+pn.dataset.n];
            S.part = q.g.part;
            renderPart();
            const c = $(`#groups .q[data-n="${q.n}"]`);
            if (c) {
                const sec = c.closest('.grp');
                if (sec.dataset.view === 'passage' && q.g.passage) {
                    sec.dataset.view = 'qs';
                    $$('.mtabs button', sec).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === 'qs'));
                }
                c.scrollIntoView({
                    block: 'center'
                });
                activate(sec, q.n);
                setActiveCard(c);
            }
            $('#palette').hidden = true;
            $('#btnPal').setAttribute('aria-expanded', 'false');
            return;
        }
        if (t.closest('#btnSubmit')) {
            if (S.submitted) {
                showResult();
                return;
            }
            const left = S.ex.total - Object.keys(S.ans).length;
            showModal(`<h3>Nộp bài luôn nhé?</h3><p>${left ? `Bạn còn <b>${left}</b> câu chưa làm. Câu bỏ trống tính là sai.` : 'Bạn đã làm hết các câu. Kiểm tra lại lần nữa chưa?'}</p><div class="btns"><button class="btn" data-m="close">Làm tiếp</button><button class="btn primary" data-m="submit">Nộp bài</button></div>`);
            return;
        }
        if (t.closest('#btnExit')) {
            if (S.submitted) {
                renderExamHome();
                return;
            }
            showModal(`<h3>Thoát phòng thi?</h3><p>Bài làm hiện tại sẽ không được lưu.</p><div class="btns"><button class="btn" data-m="close">Ở lại làm tiếp</button><button class="btn coral" data-m="exit">Thoát</button></div>`);
            return;
        }
        if (t.closest('#btnRetry')) {
            startExam(S.ex);
        }
    }
    );
    $('#modal').addEventListener('click', e => {
        const m = e.target.closest('[data-m]');
        if (!m)
            return;
        const a = m.dataset.m;
        if (a === 'close') {
            closeModal();
        } else if (a === 'submit') {
            closeModal();
            submitExam(false);
        } else if (a === 'exit') {
            closeModal();
            renderExamHome();
        } else if (a === 'review') {
            closeModal();
            window.scrollTo({
                top: 0
            });
        } else if (a === 'retry') {
            closeModal();
            startExam(S.ex);
        } else if (a === 'notebook') {
            closeModal();
            goView('grammar');
            setGrammarSub('notebook');
        }
    }
    );
    function scoreOf() {
        const ex = S.ex;
        let c = 0;
        const per = ex.parts.map(() => ({
            c: 0,
            t: 0
        }));
        Object.values(ex.qmap).forEach(q => {
            per[q.g.part].t++;
            const ok = S.ans[q.n] === q.ans;
            if (ok) {
                c++;
                per[q.g.part].c++;
            } else
                addWrong(q);
            recordAnswer(ok);
        }
        );
        return {
            c,
            per,
            score: Math.round(c / ex.total * 1000) / 100
        };
    }
    function submitExam(timeUp) {
        if (S.submitted)
            return;
        S.submitted = true;
        clearInterval(S.timer);
        S.res = scoreOf();
        const best = store.get('best', {});
        if (best[S.ex.id] == null || S.res.score > best[S.ex.id]) {
            best[S.ex.id] = S.res.score;
            store.set('best', best);
        }
        $('#timer').hidden = true;
        $('#scoreBar').classList.add('show');
        $('#scoreBig').textContent = S.res.score + '/10';
        $('#btnSubmit').textContent = 'Xem kết quả';
        updatePalette();
        renderPart();
        showResult(timeUp);
        resultFx(S.res.score);
    }
    function showResult(timeUp) {
        const r = S.res
            , s = r.score;
        const msg = s >= 9 ? 'Đỉnh nóc kịch trần! Cô Sofia chấm bạn điểm 10 về độ chiến luôn!' : s >= 8 ? 'Quá đỉnh! Chỉ còn vài cái bẫy nhỏ nữa là out trình đề thi.' : s >= 6.5 ? 'Ổn áp rồi! Vào Sổ tay lỗi sai xử nốt mấy câu còn lại là lên level.' : s >= 5 ? 'Suýt trúng rồi, check lại bẫy ngữ pháp cùng cô Sofia nhé!' : 'Chưa sao đâu, mình cày lại cùng cô Sofia: đọc lời giải từng câu rồi ôn flashcard nha!';
        showModal(`<h3 id="mTitle">${timeUp ? 'Hết giờ! Bài đã được nộp tự động' : 'Kết quả của bạn'}</h3><div class="big-score">${s}<small>/10</small></div><p><b>${r.c}/${S.ex.total}</b> câu đúng</p><p>${esc(msg)}</p>
<div class="breakdown">${S.ex.parts.map((p, i) => `<div class="bd"><span>${esc(p.name)} (câu ${p.range})</span><span>${r.per[i].c}/${r.per[i].t}</span></div>`).join('')}</div>
<div class="btns"><button class="btn primary" data-m="review">Xem lời giải chi tiết</button>${wrong.length ? `<button class="btn lemon" data-m="notebook">Sổ tay lỗi sai (${wrong.length})</button>` : ''}<button class="btn" data-m="retry">Làm lại đề</button></div>`);
    }

    /* ================= 2) LUYỆN TỪNG DẠNG ================= */
    const vSkill = $('#view-skill');
    let skillSel = 'order';
    function renderSkill() {
        vSkill.innerHTML = `<h2 class="vt">Luyện Từng Dạng Bài</h2><p class="lead">Chọn đúng dạng em đang "cá đuối". Bấm đáp án là biết đúng sai liền, lời giải của cô Ngọc Sofia hiện ngay bên dưới. Câu sai "tự giác" chui vào Sổ tay lỗi sai.</p>
<div class="chips" role="group" aria-label="Lọc dạng bài">${['all', ...Object.keys(SKILLS)].map(k => `<button class="chip" data-sk="${k}" aria-pressed="${k === skillSel}">${k === 'all' ? 'Tất cả các dạng' : SKILLS[k]}</button>`).join('')}</div>
<p class="kbd-hint"><kbd>1</kbd><kbd>2</kbd><kbd>3</kbd><kbd>4</kbd> hoặc <kbd>A</kbd><kbd>B</kbd><kbd>C</kbd><kbd>D</kbd> để chọn đáp án nhanh.</p><div id="skillList"></div>`;
        const box = $('#skillList');
        let n = 0;
        EXAM_DATA.forEach(ex => ex.groups.filter(g => skillSel === 'all' || g.skill === skillSel).forEach(g => {
            const a = g.questions[0].n
                , b = g.questions[g.questions.length - 1].n;
            box.appendChild(buildGroup(g, {
                mode: 'practice'
            }, `${ex.title} · Câu ${a}–${b} · ${SKILLS[g.skill]}`));
            n += g.questions.length;
        }
        ));
        if (!n)
            box.innerHTML = '<div class="card empty"><h3>Chưa có câu nào</h3><p>Dạng này chưa có dữ liệu.</p></div>';
    }
    vSkill.addEventListener('click', e => {
        const c = e.target.closest('.chip');
        if (c) {
            skillSel = c.dataset.sk;
            renderSkill();
        }
    }
    );

    /* ================= 3) FLASHCARD ================= */
    const vCards = $('#view-cards');
    let cardState = store.get('cards', {})
        , fcFilter = 'all'
        , fcIdx = 0
        , fcFlip = false
        , fcOrder = VOCAB.map((_, i) => i);
    function fcDeck() {
        return fcOrder.map(i => VOCAB[i]).filter(v => fcFilter === 'all' || (fcFilter === 'new' ? !cardState[v.w] : cardState[v.w] === fcFilter));
    }
    function renderCards() {
        const known = VOCAB.filter(v => cardState[v.w] === 'known').length
            , again = VOCAB.filter(v => cardState[v.w] === 'again').length;
        const deck = fcDeck();
        if (fcIdx >= deck.length)
            fcIdx = Math.max(0, deck.length - 1);
        const v = deck[fcIdx];
        const F = [['all', 'Tất cả'], ['new', 'Chưa đánh dấu'], ['known', 'Đã thuộc'], ['again', 'Cần cày lại']];
        vCards.innerHTML = `<h2 class="vt">Flashcard Từ Vựng "Ăn Điểm"</h2><p class="lead">${VOCAB.length} từ, cụm và thành ngữ rút từ Đề 01 và Đề 02. Bấm thẻ (hoặc phím Space) để lật, phím mũi tên để chuyển thẻ.</p>
<div class="fc-wrap"><div class="fc-stats"><span>Đã thuộc: ${known}</span><span>Cần cày lại: ${again}</span><span>Chưa đánh dấu: ${VOCAB.length - known - again}</span></div>
<div class="chips" role="group" aria-label="Lọc thẻ">${F.map(([k, t]) => `<button class="chip" data-f="${k}" aria-pressed="${k === fcFilter}">${t}</button>`).join('')}</div>
${v ? `<p class="src-tag">Thẻ ${fcIdx + 1}/${deck.length} · ${esc(v.src)} ${cardState[v.w] ? `<span class="mark ${cardState[v.w]}">${cardState[v.w] === 'known' ? 'Đã thuộc' : 'Cần cày lại'}</span>` : ''}</p>
<div class="flip${fcFlip ? ' flipped' : ''}" id="flip"><button class="flip-in" id="flipBtn" aria-label="Lật thẻ: ${esc(v.w)}">
<div class="face front"><span class="pos">${esc(v.p)}</span><span class="word">${esc(v.w)}</span><span class="hint">Bấm để xem nghĩa</span></div>
<div class="face back"><span class="mean">${esc(v.m)}</span><span class="exs">"${esc(v.ex)}"</span><span class="hint">${esc(v.w)} · ${esc(v.p)}</span></div></button></div>
<div class="fc-btns"><button class="btn coral" data-mark="again">Cần cày lại</button><button class="btn mint" data-mark="known">Đã thuộc</button></div>
<div class="fc-nav"><button class="btn" data-nav="-1" ${deck.length < 2 ? 'disabled' : ''}>← Thẻ trước</button><button class="btn sm" data-nav="shuffle">Xáo trộn</button><button class="btn" data-nav="1" ${deck.length < 2 ? 'disabled' : ''}>Thẻ sau →</button></div>` : `<div class="card empty"><h3>Bộ thẻ này đang trống</h3><p>Chọn bộ lọc khác để tiếp tục cày nhé.</p></div>`}</div>`;
    }
    vCards.addEventListener('click', e => {
        const f = e.target.closest('[data-f]');
        if (f) {
            fcFilter = f.dataset.f;
            fcIdx = 0;
            fcFlip = false;
            renderCards();
            return;
        }
        if (e.target.closest('#flipBtn')) {
            fcFlip = !fcFlip;
            $('#flip').classList.toggle('flipped', fcFlip);
            return;
        }
        const m = e.target.closest('[data-mark]');
        if (m) {
            const deck = fcDeck()
                , v = deck[fcIdx];
            if (!v)
                return;
            cardState[v.w] = m.dataset.mark;
            store.set('cards', cardState);
            toast(m.dataset.mark === 'known' ? 'Đã thuộc! Đỉnh nóc kịch trần!' : 'Ok, thẻ này sẽ quay lại để cày tiếp.');
            {
                const r = m.getBoundingClientRect();
                if (m.dataset.mark === 'known') {
                    sfx.ok(2);
                    popSticker(r.left + r.width / 2, r.top, true, 'Đã thuộc!');
                    burst(r.left + r.width / 2, r.top, 50, .8);
                } else {
                    sfx.blip();
                    popSticker(r.left + r.width / 2, r.top, false, 'Cày lại nha');
                }
            }
            fcFlip = false;
            if (fcFilter === 'all' || fcFilter === 'new' && false) {
                fcIdx = (fcIdx + 1) % Math.max(1, deck.length);
            }
            renderCards();
            return;
        }
        const n = e.target.closest('[data-nav]');
        if (n) {
            const deck = fcDeck();
            fcFlip = false;
            if (n.dataset.nav === 'shuffle') {
                fcOrder = fcOrder.map(i => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
                fcIdx = 0;
            } else
                fcIdx = (fcIdx + +n.dataset.nav + deck.length) % deck.length;
            renderCards();
        }
    }
    );
    document.addEventListener('keydown', e => {
        if (vCards.hidden || !$('#flip') || ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName))
            return;
        if (e.key === 'ArrowRight') {
            const b = $('[data-nav="1"]', vCards);
            if (b && !b.disabled)
                b.click();
        } else if (e.key === 'ArrowLeft') {
            const b = $('[data-nav="-1"]', vCards);
            if (b && !b.disabled)
                b.click();
        } else if (e.key === ' ' && document.activeElement.tagName !== 'BUTTON') {
            e.preventDefault();
            $('#flipBtn').click();
        }
    }
    );

    /* ================= 4) NGỮ PHÁP & SỔ TAY ================= */
    const vGr = $('#view-grammar');
    let gSub = 'grammar';
    function setGrammarSub(s) {
        gSub = s;
        renderGrammar();
    }
    function renderGrammar() {
        vGr.innerHTML = `<h2 class="vt">Bí Kíp Ngữ Pháp &amp; Sổ Tay Lỗi Sai</h2><p class="lead">Công thức trọng tâm xuất hiện trong cả hai đề, kèm bẫy hay gặp. Câu làm sai được lưu tự động trong máy của bạn.</p>
<div class="subtabs"><button class="chip" data-sub="grammar" aria-pressed="${gSub === 'grammar'}">Bí kíp ngữ pháp</button><button class="chip" data-sub="notebook" aria-pressed="${gSub === 'notebook'}">Sổ tay lỗi sai (${wrong.length})</button></div><div id="grBody"></div>`;
        const body = $('#grBody');
        if (gSub === 'grammar') {
            body.className = 'gr-grid';
            body.innerHTML = GRAMMAR.map(g => `<article class="card gcard ${g.c}"><h3>${esc(g.t)}</h3><div class="formula">${g.f.map(x => `<span>${esc(x)}</span>`).join('')}</div>
<ul>${g.n.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${g.ex.map(x => `<p class="ex">${esc(x)}</p>`).join('')}<p class="trap"><b>Bẫy cần tránh:</b> ${esc(g.trap)}</p></article>`).join('');
        } else
            renderNotebook(body);
    }
    function refreshNotebookHead() {
        const e = $('#nbHead');
        if (e)
            e.textContent = wrong.length ? `Còn ${wrong.length} câu cần làm lại. Đúng là câu tự rời khỏi sổ.` : 'Sổ tay sạch bong!';
        const s = $('[data-sub="notebook"]');
        if (s)
            s.textContent = `Sổ tay lỗi sai (${wrong.length})`;
    }
    function renderNotebook(body) {
        body.className = 'nbq';
        const qs = wrong.map(getQ).filter(Boolean);
        if (!qs.length) {
            body.innerHTML = '<div class="card empty"><h3>Sổ tay đang trống</h3><p>Làm đề hoặc luyện từng dạng đi, câu sai sẽ tự chui vào đây để bạn làm lại cho tới khi đúng.</p></div>';
            return;
        }
        body.innerHTML = '<p class="src-tag" id="nbHead"></p><div id="nbList"></div>';
        const list = $('#nbList');
        qs.forEach(q => {
            const wrapEl = h('<div></div>');
            if (q.g.passage) {
                wrapEl.appendChild(h(`<details><summary>Xem lại bài đọc · ${esc(q.ex.title)} (câu ${q.n})</summary><div class="ctx">${passageHTML(q.g.passage)}</div></details>`));
            }
            const sec = h('<section class="grp"></section>');
            sec.appendChild(buildQ(q, {
                mode: 'notebook'
            }));
            wrapEl.appendChild(sec);
            const card = $('.q', wrapEl);
            card.dataset.missed = '1';
            list.appendChild(wrapEl);
        }
        );
        refreshNotebookHead();
    }
    vGr.addEventListener('click', e => {
        const s = e.target.closest('[data-sub]');
        if (s)
            setGrammarSub(s.dataset.sub);
    }
    );

    /* ================= phím tắt 1-4 / A-D ================= */
    function openCardIn(root) {
        const cards = $$('.q', root).filter(c => !c.dataset.done && !(S && S.submitted && root === vExam) && !$$('.opt', c).every(b => b.disabled));
        return cards.find(c => {
            const r = c.getBoundingClientRect();
            return r.bottom > 140 && r.top < innerHeight && !$('.opt.sel', c);
        }
        ) || cards.find(c => {
            const r = c.getBoundingClientRect();
            return r.bottom > 140 && r.top < innerHeight;
        }
        ) || cards[0] || null;
    }
    document.addEventListener('keydown', e => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1 || !$('#overlay').hidden)
            return;
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName))
            return;
        const k = e.key.toUpperCase();
        let i = '1234'.indexOf(k);
        if (i < 0)
            i = 'ABCD'.indexOf(k);
        if (i < 0)
            return;
        const root = [vExam, vSkill, vGr].find(v => !v.hidden);
        if (!root)
            return;
        let card = activeCard && root.contains(activeCard) && !$$('.opt', activeCard).every(b => b.disabled) ? activeCard : null;
        if (!card)
            card = openCardIn(root);
        if (!card)
            return;
        const btn = $$('.opt', card)[i];
        if (!btn || btn.disabled)
            return;
        e.preventDefault();
        btn.click();
        if (root === vExam && S && !S.submitted) {
            const nx = card.nextElementSibling;
            if (nx && nx.classList.contains('q')) {
                setActiveCard(nx);
                nx.scrollIntoView({
                    behavior: reduced ? 'auto' : 'smooth',
                    block: 'center'
                });
                const sec = nx.closest('.grp');
                activate(sec, +nx.dataset.n);
            }
        }
    }
    );

    /* ================= 5) LUYỆN SPEAKING FLASHCARD ================= */
    const vSpk = $('#view-speaking');
    let spkTab = 'intro'
        , spkMode = 'topics'
        , spkIdx = 0
        , spkFlip = false
        , spkShowVi = true
        , spkState = store.get('spkCards', {});

    function spkSpeak(text) {
        if (!('speechSynthesis' in window)) {
            toast('Trình duyệt của bạn chưa hỗ trợ đọc giọng nói.');
            return;
        }
        try {
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'en-US';
            u.rate = 0.92;
            window.speechSynthesis.speak(u);
        } catch (e) {
            toast('Không phát được âm thanh lúc này.');
        }
    }

    function spkDeckOf() {
        if (typeof SPEAKING_DATA === 'undefined')
            return [];
        if (spkTab === 'intro')
            return [SPEAKING_DATA.intro];
        if (spkTab === 'phrases')
            return SPEAKING_DATA.phrases;
        if (spkTab === 'summary')
            return SPEAKING_DATA.summary;
        const unit = SPEAKING_DATA.units.find(u => u.id === spkTab);
        if (!unit)
            return [];
        if (spkMode === 'topics')
            return unit.topics;
        if (spkMode === 'vocab')
            return unit.vocab;
        if (spkMode === 'followup') {
            const list = [];
            unit.topics.forEach(t => t.followups.forEach(fu => list.push({
                q: fu.q,
                a: fu.a,
                vi: fu.vi,
                topic: t.question
            })));
            return list;
        }
        return [];
    }

    function spkMarkKey() {
        const deck = spkDeckOf();
        const item = deck[spkIdx];
        if (!item)
            return '';
        if (spkTab === 'intro')
            return 'intro';
        if (spkTab === 'phrases')
            return 'ph:' + item.en;
        if (spkTab === 'summary')
            return 'sum:' + item.title;
        if (spkMode === 'topics')
            return 'top:' + item.id;
        if (spkMode === 'vocab')
            return 'voc:' + spkTab + ':' + item.w;
        return 'fu:' + spkTab + ':' + item.q;
    }

    function spkFullText(item) {
        if (!item || !item.speech)
            return '';
        return [item.speech.introduction, item.speech.main, item.speech.conclusion].filter(Boolean).join(' ');
    }

    function spkSpeechBackHTML(item, badgeLabel) {
        const viLine = txt => (spkShowVi && txt) ? `<p class="spk-vi-line">${esc(txt)}</p>` : '';
        const sec = (cls, lbl, en, vi) => en ? `<div class="spk-sec"><span class="spk-sec-lbl${cls}">${lbl}</span><p>${esc(en)}</p>${viLine(vi)}</div>` : '';
        return `<div class="spk-back-head">
<h4>${esc(badgeLabel)}</h4>
<div class="spk-tools">
<button type="button" class="btn sm" data-spk-vi="1">${spkShowVi ? 'Ẩn dịch VI' : 'Hiện dịch VI'}</button>
<button type="button" class="btn sm" data-spk-say="speech">🔊 Nghe mẫu</button>
</div>
</div>
${sec('', 'Introduction · Mở bài', item.speech.introduction, item.vi && item.vi.introduction)}
${sec(' main', 'Main ideas · Ý chính &amp; ví dụ', item.speech.main, item.vi && item.vi.main)}
${sec(' end', 'Conclusion · Kết bài', item.speech.conclusion, item.vi && item.vi.conclusion)}
${item.tips ? `<ul class="spk-tips">${item.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}`;
    }

    function spkFollowupsHTML(followups, title) {
        if (!followups || !followups.length)
            return '';
        return `<div class="spk-fu-wrap">
<h4>${esc(title)}</h4>
<div class="spk-fu-grid">
${followups.map((fu, i) => `<div class="spk-mini-flip" data-mini="${i}" role="button" tabindex="0" aria-label="Lật câu hỏi thêm ${i + 1}">
<div class="spk-mini-in">
<div class="spk-mini-face front"><small>CÂU HỎI GIÁM KHẢO #${i + 1}</small><b>${esc(fu.q)}</b><small>Bấm để xem câu trả lời mẫu</small></div>
<div class="spk-mini-face back"><div><b>Gợi ý:</b> ${esc(fu.a)}</div><div class="spk-mini-vi">${esc(fu.vi)}</div></div>
</div>
</div>`).join('')}
</div>
</div>`;
    }

    function renderSpeaking() {
        if (typeof SPEAKING_DATA === 'undefined') {
            vSpk.innerHTML = '<div class="card empty"><h3>Chưa tải được dữ liệu Speaking</h3><p>Hãy kiểm tra tệp js/speaking-data.js.</p></div>';
            return;
        }
        const D = SPEAKING_DATA;
        const unit = D.units.find(u => u.id === spkTab);
        const deck = spkDeckOf();
        if (spkIdx >= deck.length)
            spkIdx = Math.max(0, deck.length - 1);
        const item = deck[spkIdx];
        const mk = spkMarkKey();
        const st = mk ? spkState[mk] : null;
        const tabs = [
            ['intro', 'Giới thiệu bản thân'],
            ...D.units.map(u => [u.id, `Unit ${u.num}`]),
            ['phrases', 'Mẫu câu đa năng'],
            ['summary', 'Tổng hợp HK1']
        ];

        const knownCnt = Object.values(spkState).filter(x => x === 'known').length;
        const againCnt = Object.values(spkState).filter(x => x === 'again').length;

        let unitHeadHTML = '';
        if (unit) {
            unitHeadHTML = `<div class="spk-unit-head">
<div><h3>${esc(unit.name)}</h3><p>${esc(unit.viName)} · ${unit.topics.length} chủ đề · ${unit.vocab.length} từ vựng</p></div>
<div class="spk-modes" role="group" aria-label="Chế độ luyện Speaking">
<button type="button" class="chip" data-spk-mode="topics" aria-pressed="${spkMode === 'topics'}">Bài nói mẫu</button>
<button type="button" class="chip" data-spk-mode="vocab" aria-pressed="${spkMode === 'vocab'}">Từ vựng (${unit.vocab.length})</button>
<button type="button" class="chip" data-spk-mode="followup" aria-pressed="${spkMode === 'followup'}">Câu hỏi thêm</button>
</div>
</div>`;
        }

        let cardHTML = '';
        let extraHTML = '';
        if (item) {
            if (spkTab === 'intro') {
                cardHTML = `<div class="spk-flip${spkFlip ? ' flipped' : ''}" id="spkFlip">
<div class="spk-flip-in" data-spk-fliparea="1">
<div class="spk-face front">
<span class="spk-badge">${esc(item.badge)} · ${esc(item.wordCount)}</span>
<h3 class="spk-q">${esc(item.titleEn)}</h3>
<p class="spk-q-vi">${esc(item.title)}</p>
<div class="spk-meta-row"><button type="button" class="btn sm" data-spk-say="q">🔊 Nghe câu hỏi</button></div>
<span class="spk-hint">Bấm thẻ (hoặc phím Space) để lật xem bài giới thiệu mẫu</span>
</div>
<div class="spk-face back">${spkSpeechBackHTML(item, 'Bài giới thiệu bản thân mẫu (A2–B1)')}</div>
</div>
</div>`;
                extraHTML = spkFollowupsHTML(item.followups, 'Câu hỏi mở đầu giám khảo hay hỏi thêm (bấm để lật)');
            } else if (unit && spkMode === 'topics') {
                cardHTML = `<div class="spk-flip${spkFlip ? ' flipped' : ''}" id="spkFlip">
<div class="spk-flip-in" data-spk-fliparea="1">
<div class="spk-face front">
<span class="spk-badge">Unit ${unit.num} · Chủ đề ${spkIdx + 1}/${deck.length} · ${esc(item.wordCount)}</span>
<h3 class="spk-q">${esc(item.question)}</h3>
<p class="spk-q-vi">${esc(item.viQuestion)}</p>
<div class="spk-meta-row"><button type="button" class="btn sm" data-spk-say="q">🔊 Nghe câu hỏi</button></div>
<span class="spk-hint">Bấm thẻ (hoặc phím Space) để lật xem bài nói mẫu</span>
</div>
<div class="spk-face back">${spkSpeechBackHTML(item, `Bài nói mẫu · Chủ đề ${spkIdx + 1}`)}</div>
</div>
</div>`;
                extraHTML = spkFollowupsHTML(item.followups, 'Câu hỏi giám khảo hỏi thêm sau bài nói này (bấm để lật)');
            } else if (unit && spkMode === 'vocab') {
                cardHTML = `<div class="flip${spkFlip ? ' flipped' : ''}" id="spkFlip">
<button class="flip-in" data-spk-fliparea="1" type="button" aria-label="Lật thẻ từ vựng: ${esc(item.w)}">
<div class="face front">
<span class="pos">Unit ${unit.num} · ${esc(item.p)}</span>
<span class="word">${esc(item.w)}</span>
<span class="hint">Bấm để xem nghĩa &amp; ví dụ</span>
</div>
<div class="face back">
<span class="mean">${esc(item.m)}</span>
<span class="exs">"${esc(item.ex)}"</span>
<span class="hint">${esc(item.w)} · ${esc(item.p)}</span>
</div>
</button>
</div>`;
            } else if (unit && spkMode === 'followup') {
                cardHTML = `<div class="spk-flip${spkFlip ? ' flipped' : ''}" id="spkFlip">
<div class="spk-flip-in" data-spk-fliparea="1">
<div class="spk-face front">
<span class="spk-badge">Unit ${unit.num} · Follow-up #${spkIdx + 1}/${deck.length}</span>
<h3 class="spk-q">${esc(item.q)}</h3>
<p class="spk-q-vi">Thuộc chủ đề: ${esc(item.topic)}</p>
<div class="spk-meta-row"><button type="button" class="btn sm" data-spk-say="fuq">🔊 Nghe câu hỏi</button></div>
<span class="spk-hint">Bấm thẻ (hoặc phím Space) để xem câu trả lời mẫu</span>
</div>
<div class="spk-face back">
<div class="spk-back-head"><h4>Câu trả lời mẫu (A2–B1)</h4><div class="spk-tools"><button type="button" class="btn sm" data-spk-say="fua">🔊 Nghe trả lời</button></div></div>
<div class="spk-sec"><span class="spk-sec-lbl main">Sample Answer</span><p>${esc(item.a)}</p><p class="spk-vi-line">${esc(item.vi)}</p></div>
</div>
</div>
</div>`;
            } else if (spkTab === 'phrases') {
                cardHTML = `<div class="spk-flip${spkFlip ? ' flipped' : ''}" id="spkFlip">
<div class="spk-flip-in" data-spk-fliparea="1">
<div class="spk-face front">
<span class="spk-badge">${esc(item.cat)}</span>
<h3 class="spk-q">${esc(item.en)}</h3>
<div class="spk-meta-row"><button type="button" class="btn sm" data-spk-say="ph">🔊 Nghe phát âm</button></div>
<span class="spk-hint">Bấm thẻ (hoặc phím Space) để xem nghĩa &amp; cách dùng</span>
</div>
<div class="spk-face back">
<div class="spk-back-head"><h4>${esc(item.cat)}</h4><button type="button" class="btn sm" data-spk-say="ph">🔊 Nghe lại</button></div>
<div class="spk-sec"><span class="spk-sec-lbl">Nghĩa tiếng Việt</span><p>${esc(item.vi)}</p></div>
<div class="spk-sec"><span class="spk-sec-lbl main">Mẹo dùng</span><p>${esc(item.note)}</p></div>
</div>
</div>
</div>`;
            } else if (spkTab === 'summary') {
                cardHTML = `<div class="spk-flip${spkFlip ? ' flipped' : ''}" id="spkFlip">
<div class="spk-flip-in" data-spk-fliparea="1">
<div class="spk-face front">
<span class="spk-badge">${esc(item.tag)} · ${spkIdx + 1}/${deck.length}</span>
<h3 class="spk-q">${esc(item.front)}</h3>
<p class="spk-q-vi">${esc(item.title)}</p>
<span class="spk-hint">Bấm thẻ (hoặc phím Space) để lật xem tổng hợp</span>
</div>
<div class="spk-face back">
<div class="spk-back-head"><h4>${esc(item.title)}</h4><span class="spk-sec-lbl end">${esc(item.tag)}</span></div>
<div class="spk-sec"><p class="spk-pre">${esc(item.back)}</p></div>
</div>
</div>
</div>`;
            }
        }

        const tabIds = tabs.map(t => t[0]);
        const curTabPos = tabIds.indexOf(spkTab);
        const prevTab = tabs[(curTabPos - 1 + tabs.length) % tabs.length];
        const nextTab = tabs[(curTabPos + 1) % tabs.length];
        const prevLabel = spkIdx === 0 ? `← ${prevTab[1]}` : '← Thẻ trước';
        const nextLabel = spkIdx >= deck.length - 1 ? `${nextTab[1]} →` : 'Thẻ sau →';

        vSpk.innerHTML = `<h2 class="vt">Luyện Speaking · Global Success 12</h2>
<p class="lead">Ôn thi Speaking Unit 1–5 dạng flashcard (trình độ A2–B1, 100–130 từ/bài). Bấm thẻ (hoặc phím Space) để lật, phím mũi tên ←/→ để chuyển thẻ hoặc chuyển Unit.</p>
<div class="spk-wrap">
<div class="fc-stats"><span>Thẻ đã thuộc: ${knownCnt}</span><span>Cần luyện lại: ${againCnt}</span><span>Phạm vi: Unit 1–5</span></div>
<div class="spk-units" role="group" aria-label="Chọn phần luyện Speaking">${tabs.map(([id, label]) => `<button type="button" class="chip" data-spk-tab="${id}" aria-pressed="${spkTab === id}">${esc(label)}</button>`).join('')}</div>
${unitHeadHTML}
${item ? `<div class="spk-card-bar">
<p class="src-tag">Thẻ ${spkIdx + 1}/${deck.length}${st ? ` <span class="mark ${st}">${st === 'known' ? 'Đã thuộc' : 'Cần luyện lại'}</span>` : ''}</p>
<div class="spk-tools"><button type="button" class="btn sm" data-spk-flipbtn="1">${spkFlip ? 'Xem mặt trước' : 'Lật thẻ'}</button></div>
</div>
${cardHTML}
<div class="fc-btns">
<button type="button" class="btn coral" data-spk-mark="again">Cần luyện lại</button>
<button type="button" class="btn mint" data-spk-mark="known">Đã thuộc</button>
</div>
<div class="fc-nav">
<button type="button" class="btn" data-spk-nav="-1">${esc(prevLabel)}</button>
<button type="button" class="btn" data-spk-nav="1">${esc(nextLabel)}</button>
</div>
${extraHTML}` : `<div class="card empty"><h3>Chưa có thẻ nào</h3><p>Hãy chọn mục khác nhé.</p></div>`}
</div>`;
    }

    vSpk.addEventListener('click', e => {
        const tabBtn = e.target.closest('[data-spk-tab]');
        if (tabBtn) {
            spkTab = tabBtn.dataset.spkTab;
            spkMode = 'topics';
            spkIdx = 0;
            spkFlip = false;
            renderSpeaking();
            return;
        }
        const modeBtn = e.target.closest('[data-spk-mode]');
        if (modeBtn) {
            spkMode = modeBtn.dataset.spkMode;
            spkIdx = 0;
            spkFlip = false;
            renderSpeaking();
            return;
        }
        const viBtn = e.target.closest('[data-spk-vi]');
        if (viBtn) {
            e.stopPropagation();
            spkShowVi = !spkShowVi;
            renderSpeaking();
            return;
        }
        const sayBtn = e.target.closest('[data-spk-say]');
        if (sayBtn) {
            e.stopPropagation();
            const deck = spkDeckOf(), item = deck[spkIdx];
            if (!item)
                return;
            const kind = sayBtn.dataset.spkSay;
            if (kind === 'speech')
                spkSpeak(spkFullText(item));
            else if (kind === 'q')
                spkSpeak(item.titleEn || item.question);
            else if (kind === 'fuq')
                spkSpeak(item.q);
            else if (kind === 'fua')
                spkSpeak(item.a);
            else if (kind === 'ph')
                spkSpeak(item.en);
            return;
        }
        const flipBtn = e.target.closest('[data-spk-flipbtn]');
        if (flipBtn) {
            spkFlip = !spkFlip;
            const el = $('#spkFlip');
            if (el)
                el.classList.toggle('flipped', spkFlip);
            flipBtn.textContent = spkFlip ? 'Xem mặt trước' : 'Lật thẻ';
            return;
        }
        const mini = e.target.closest('.spk-mini-flip');
        if (mini) {
            mini.classList.toggle('flipped');
            return;
        }
        const flipArea = e.target.closest('[data-spk-fliparea]');
        if (flipArea && !e.target.closest('button:not(.flip-in)')) {
            spkFlip = !spkFlip;
            const el = $('#spkFlip');
            if (el)
                el.classList.toggle('flipped', spkFlip);
            const fb = $('[data-spk-flipbtn]', vSpk);
            if (fb)
                fb.textContent = spkFlip ? 'Xem mặt trước' : 'Lật thẻ';
            return;
        }
        const markBtn = e.target.closest('[data-spk-mark]');
        if (markBtn) {
            const mk = spkMarkKey();
            if (!mk)
                return;
            spkState[mk] = markBtn.dataset.spkMark;
            store.set('spkCards', spkState);
            const r = markBtn.getBoundingClientRect();
            if (markBtn.dataset.spkMark === 'known') {
                sfx.ok(2);
                popSticker(r.left + r.width / 2, r.top, true, 'Đã thuộc!');
                burst(r.left + r.width / 2, r.top, 45, .8);
                toast('Tuyệt vời! Bạn đã nhớ thêm 1 thẻ Speaking.');
            } else {
                sfx.blip();
                popSticker(r.left + r.width / 2, r.top, false, 'Luyện lại nha');
                toast('Đã đánh dấu để luyện lại sau.');
            }
            const deck = spkDeckOf();
            if (deck.length > 1) {
                spkIdx = (spkIdx + 1) % deck.length;
                spkFlip = false;
            }
            renderSpeaking();
            return;
        }
        const navBtn = e.target.closest('[data-spk-nav]');
        if (navBtn) {
            const dir = +navBtn.dataset.spkNav;
            const deck = spkDeckOf();
            const targetIdx = spkIdx + dir;
            if (targetIdx >= 0 && targetIdx < deck.length) {
                spkIdx = targetIdx;
            } else {
                const D = SPEAKING_DATA;
                const tabIds = ['intro', ...D.units.map(u => u.id), 'phrases', 'summary'];
                const curPos = tabIds.indexOf(spkTab);
                const nextId = tabIds[(curPos + dir + tabIds.length) % tabIds.length];
                const isUnit = id => D.units.some(u => u.id === id);
                if (!(isUnit(spkTab) && isUnit(nextId)))
                    spkMode = 'topics';
                spkTab = nextId;
                const nextDeck = spkDeckOf();
                spkIdx = dir > 0 ? 0 : Math.max(0, nextDeck.length - 1);
            }
            spkFlip = false;
            renderSpeaking();
        }
    });

    document.addEventListener('keydown', e => {
        if (vSpk.hidden || !$('#spkFlip') || ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName))
            return;
        if (e.key === 'ArrowRight') {
            const b = $('[data-spk-nav="1"]', vSpk);
            if (b && !b.disabled)
                b.click();
        } else if (e.key === 'ArrowLeft') {
            const b = $('[data-spk-nav="-1"]', vSpk);
            if (b && !b.disabled)
                b.click();
        } else if (e.key === ' ' && document.activeElement.tagName !== 'BUTTON') {
            e.preventDefault();
            const fb = $('[data-spk-flipbtn]', vSpk);
            if (fb)
                fb.click();
        }
    });

    /* ================= điều hướng ================= */
    const views = {
        exam: vExam,
        skill: vSkill,
        cards: vCards,
        grammar: vGr,
        speaking: vSpk
    };
    const rendered = {};
    function goView(v) {
        $$('.pill').forEach(p => p.setAttribute('aria-selected', p.dataset.view === v));
        Object.entries(views).forEach(([k, el]) => el.hidden = k !== v);
        if (v === 'skill')
            renderSkill();
        if (v === 'cards')
            renderCards();
        if (v === 'grammar')
            renderGrammar();
        if (v === 'speaking')
            renderSpeaking();
        if (v === 'exam' && !S)
            renderExamHome();
        window.scrollTo({
            top: 0
        });
    }
    $$('.pill').forEach(p => p.addEventListener('click', () => goView(p.dataset.view)));
    renderExamHome();
    window.__sofia = {
        get AC() {
            return AC;
        },
        goView,
        get S() {
            return S;
        }
    };
}
)();
