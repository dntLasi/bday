const $ = id => document.getElementById(id);
let lang = 'uz';
function language(l) { lang = l; document.documentElement.lang = l === 'kr' ? 'ko' : 'uz'; document.querySelectorAll('[data-uz]').forEach(e => e.textContent = e.dataset[l]); $('uz').setAttribute('aria-pressed', l === 'uz'); $('kr').setAttribute('aria-pressed', l === 'kr'); $('env').setAttribute('aria-label', l === 'uz' ? 'Maktubni ochish' : '편지 열기'); }
$('uz').onclick = () => language('uz');
$('kr').onclick = () => language('kr');
const photos = ['0762', '0771', '0794', '0814', '0823', '0835', '0841', '0851', '0864'];
const directions = [[-250, 0], [0, -200], [250, 0], [-200, 120], [0, 200], [200, -120]];
photos.forEach((n, i) => { let b = document.createElement('button'); b.className = 'photo'; let [x, y] = directions[i % 6]; b.style.cssText = `--x:${x}px;--y:${y}px;--r:${i % 2 ? 3 : -3}deg;--delay:${i * .16}s`; let im = document.createElement('img'); im.src = `photos/IMG_${n}.webp`; im.alt = `추억 ${i + 1}`; let s = document.createElement('span'); s.textContent = `겨울 · ${String(i + 1).padStart(2, '0')}`; b.append(im, s); b.onclick = () => { $('large').src = im.src; $('large').alt = im.alt; $('viewer').showModal(); }; $('gallery').append(b); });
$('close').onclick = () => $('viewer').close();
$('viewer').onclick = e => { if (e.target === $('viewer'))
    $('viewer').close(); };
const wishes = [["Nafisa", "Aziz ustoz, tug‘ilgan kuningiz muborak! Har bir darsingiz bizga ilhom beradi. Barcha ezgu orzularingiz amalga oshsin!", "선생님, 생신을 축하드립니다! 매 수업에서 많은 영감을 얻습니다. 모든 소망이 이루어지시길 바랍니다!"], ["Alisher", "Ustoz, tavallud ayyomingiz muborak! Bizga koreys tili orqali yangi imkoniyatlar eshigini ochganingiz uchun rahmat. Sizga sog‘liq va ulkan muvaffaqiyatlar tilayman!", "선생님, 생신을 진심으로 축하드립니다! 한국어를 통해 새로운 기회의 문을 열어 주셔서 감사합니다. 건강과 큰 성공을 기원합니다!"], ["Seyhan", "Tug‘ilgan kuningiz bilan, ustoz! Sabringiz va mehringiz uchun rahmat. Har kuningiz quvonch va tabassumga to‘lsin!", "선생님, 생신을 축하드립니다! 인내심과 따뜻한 마음에 감사드립니다. 매일 기쁨과 웃음이 가득하시길 바랍니다!"], ["Ruxshona", "Aziz ustoz, tug‘ilgan kuningiz muborak! Siz bilan o‘tgan darslarimiz doimo go‘zal xotira bo‘lib qoladi. Baxtingiz ziyoda bo‘lsin!", "선생님, 생신을 축하드립니다! 함께한 수업은 언제나 아름다운 추억으로 남을 것입니다. 늘 행복하시길 바랍니다!"], ["Nigina", "Tavallud kuningiz muborak! Bilimlaringizni biz bilan baham ko‘rganingiz uchun rahmat. Hayotingiz go‘zal lahzalarga boy bo‘lsin!", "생신을 축하드립니다! 소중한 지식을 나누어 주셔서 감사합니다. 삶에 아름다운 순간들이 가득하시길 바랍니다!"], ["Iroda", "Ustoz, tug‘ilgan kuningiz bilan! Bizni qo‘llab-quvvatlaganingiz uchun rahmat. Oilangizga tinchlik, ishlaringizga omad tilayman!", "선생님, 생신을 축하드립니다! 늘 응원해 주셔서 감사합니다. 가정에 평안이 가득하고 하시는 일마다 행운이 따르길 바랍니다!"], ["Ramiziddin", "Hurmatli ustoz, tug‘ilgan kuningiz muborak! Har bir mehnatingiz uchun rahmat. Kelgusi yillaringiz yutuqlarga boy bo‘lsin!", "존경하는 선생님, 생신을 축하드립니다! 모든 노력에 감사드립니다. 앞으로도 많은 성취가 함께하시길 바랍니다!"], ["Mehruza", "Aziz ustoz, tavallud ayyomingiz muborak! Samimiyligingiz va e’tiboringiz uchun rahmat. Qalbingiz doimo quvonchga to‘lsin!", "선생님, 생신을 축하드립니다! 진심 어린 배려에 감사드립니다. 마음속에 늘 기쁨이 가득하시길 바랍니다!"], ["Dilafruz", "Tug‘ilgan kuningiz muborak, ustoz! Koreys tilini sevib o‘rganishni o‘rgatganingiz uchun rahmat. Sizga uzoq umr va cheksiz baxt tilayman!", "선생님, 생신을 축하드립니다! 한국어를 즐겁게 배우는 법을 알려 주셔서 감사합니다. 오래도록 건강하고 행복하시길 바랍니다!"]];
wishes.forEach(([name, u, k], i) => { let b = document.createElement('button'); b.textContent = name; b.style.setProperty('--i', i); b.setAttribute('aria-pressed', 'false'); b.onclick = () => { document.querySelectorAll('.names button').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', x === b); }); $('person').textContent = name; delete $('uzmsg').dataset.uz; delete $('uzmsg').dataset.kr; $('uzmsg').textContent = u; $('krmsg').textContent = k; $('krmsg').hidden = false; $('message').classList.remove('reveal'); void $('message').offsetWidth; $('message').classList.add('reveal'); }; $('names').append(b); });
function show(id) { let e = $(id); e.hidden = false; e.classList.add('reveal'); e.scrollIntoView({ behavior: 'smooth' }); }
let opened = false;
function openLetter() { if (opened) {
    show('letter');
    return;
} opened = true; $('env').classList.add('opened'); setTimeout(() => show('letter'), 800); }
$('env').onclick = $('open').onclick = openLetter;
function animate() { let g = $('gallery'); g.classList.remove('show'); void g.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => g.classList.add('show'))); }
$('mem').onclick = () => { show('memories'); setTimeout(animate, 350); };
$('replay').onclick = animate;
$('congrats').onclick = () => show('final');
$('finish').onclick = () => { show('greetings'); $('names').classList.remove('burst'); void $('names').offsetWidth; $('names').classList.add('burst'); };
$('restart').onclick = () => location.reload();
language('uz');
const canvas = $('snowCanvas'), ctx = canvas.getContext('2d'), reduced = matchMedia('(prefers-reduced-motion: reduce)');
let W, H, flakes = [], piles = new Map(), ledges = [], last = 0, scan = 0;
function resize() { W = innerWidth; H = innerHeight; const d = Math.min(devicePixelRatio || 1, 2); canvas.width = W * d; canvas.height = H * d; canvas.style.width = W + 'px'; canvas.style.height = H + 'px'; ctx.setTransform(d, 0, 0, d, 0, 0); flakes = []; piles.clear(); }
function spawn(initial = false) { return { x: Math.random() * W, y: initial ? Math.random() * H : -8, r: 1 + Math.random() * 2.5, v: 30 + Math.random() * 65, dx: Math.random() * 24 - 12 }; }
function surfaces() { ledges = []; document.querySelectorAll('.hero,.paper,.photo, .photo img,.names button,.envelope,.next,#finish,header').forEach(el => { if (!el.getClientRects().length)
    return; const r = el.getBoundingClientRect(); if (r.width < 10 || r.bottom < 0 || r.top > H || getComputedStyle(el).opacity === '0')
    return; let y = el.classList.contains('hero') ? r.top + 75 : el.tagName === 'HEADER' ? r.bottom : r.top; let x = r.left + (el.classList.contains('hero') ? 18 : 0), w = r.width - (el.classList.contains('hero') ? 36 : 0); if (y < 0 || y > H)
    return; let p = piles.get(el); if (!p) {
    p = new Float32Array(80);
    piles.set(el, p);
} ledges.push({ x, y, w, p }); }); ledges.sort((a, b) => a.y - b.y); }
function tick(t) { requestAnimationFrame(tick); if (reduced.matches) {
    ctx.clearRect(0, 0, W, H);
    return;
} let dt = Math.min((t - last) / 1000 || .016, .04); last = t; if (t - scan > 80) {
    surfaces();
    scan = t;
} ctx.clearRect(0, 0, W, H); while (flakes.length < Math.min(150, Math.floor(W / 5) + 40))
    flakes.push(spawn(true)); for (let i = 0; i < flakes.length; i++) {
    let f = flakes[i], old = f.y;
    f.y += f.v * dt;
    f.x += f.dx * dt + Math.sin(t / 800 + i) * dt * 12;
    let hit = false;
    for (const l of ledges) {
        if (f.x < l.x || f.x >= l.x + l.w)
            continue;
        let j = Math.min(79, Math.floor((f.x - l.x) / l.w * 80)), top = l.y - l.p[j];
        if (old <= top && f.y + f.r >= top) {
            for (let k = Math.max(0, j - 1); k <= Math.min(79, j + 1); k++)
                l.p[k] = Math.min(14, l.p[k] + (k === j ? 1.4 : .65));
            hit = true;
            break;
        }
    }
    if (hit || f.y > H + 10 || f.x < -10 || f.x > W + 10) {
        flakes[i] = spawn();
        continue;
    }
    ctx.fillStyle = 'rgba(255,250,245,.8)';
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
} for (const l of ledges) {
    ctx.fillStyle = 'rgba(255,250,245,.92)';
    ctx.beginPath();
    ctx.moveTo(l.x, l.y);
    for (let j = 0; j < 80; j++)
        ctx.lineTo(l.x + j * l.w / 79, l.y - l.p[j]);
    ctx.lineTo(l.x + l.w, l.y);
    ctx.closePath();
    ctx.fill();
} }
resize();
addEventListener('resize', resize);
requestAnimationFrame(tick);
