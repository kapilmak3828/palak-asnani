(() => {
  const A = window.ANCHOR, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  // [placeholder] text gets a dotted underline so it is easy to spot
  const t = s => esc(s).replace(/\[([^\]]+)\]/g, '<span class="todo">$1</span>');
  const plain = s => String(s ?? '').replace(/[\[\]]/g, '');
  const has = a => Array.isArray(a) && a.length > 0;
  const web = u => /^https?:\/\//i.test(u || '');
  const c = A.contact, wa = (c.whatsapp || '').replace(/\D/g, ''), name = plain(A.name);

  // Placeholders are hidden from visitors. Add ?draft to the address to see them.
  const draft = new URLSearchParams(location.search).has('draft');
  const ready = x => draft || !/\[[^\]]+\]/.test(typeof x === 'string' ? x : Object.values(x).join(' '));
  const events = (A.events || []).filter(ready), quotes = (A.testimonials || []).filter(ready), faqs = (A.faqs || []).filter(ready);
  const photos = (A.gallery || []).filter(g => g.photo), bio = A.about.paragraphs.filter(ready), facts = A.about.facts.filter(ready);
  const types = [...new Set(events.map(e => e.type))], tall = A.showreelShape === 'tall';
  const canForm = !!(wa || c.email);
  const labels = { instagram: 'Instagram', youtube: 'YouTube', facebook: 'Facebook', linkedin: 'LinkedIn' };
  const socials = Object.keys(labels).filter(k => web(c[k])).map(k =>
    `<a ${!canForm && k === 'instagram' ? 'class="btn"' : ''} href="${esc(c[k])}" target="_blank" rel="noopener">${!canForm && k === 'instagram' ? 'Message on Instagram' : labels[k]}</a>`);

  const sections = [
    ['reel', 'Reels', !!A.showreel, () => `<div><h2>Watch the room</h2>${ready(A.showreelNote) ? `<p class="sub">${t(A.showreelNote)}</p>` : ''}</div><div class="screens"><div class="screen"></div></div>`],
    ['say', '', !!A.statement, () => `<p lang="hi-Latn">${t(A.statement)}</p>`],
    ['about', 'About', true, () => `${A.about.photo ? `<div class="shot"><img src="${esc(A.about.photo)}" alt="Portrait of ${esc(name)}" loading="lazy"></div>` : ''}<div>
      <h2>Meet ${esc(name.split(' ')[0])}</h2><div class="bio">${bio.map(p => `<p>${t(p)}</p>`).join('')}</div>
      <dl>${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${t(v)}</dd></div>`).join('')}</dl></div>`],
    ['services', 'Hosting', has(A.services), () => `<h2>What I host</h2><ul>${A.services.map(s => `<li><h3>${t(s.name)}</h3><p>${t(s.text)}</p></li>`).join('')}</ul>`],
    ['events', 'Past events', has(events), () => `<h2>Past events</h2>
      <div class="filters row" role="group" aria-label="Filter by event type">${['All', ...types].map((x, i) => `<button aria-pressed="${!i}" data-type="${i ? esc(x) : ''}">${esc(x)}</button>`).join('')}</div>
      <table><thead><tr><th>Year</th><th>Event</th><th>Type</th><th>Venue</th><th>Client</th></tr></thead><tbody>${events.map(e =>
        `<tr data-type="${esc(e.type)}"><td>${t(e.year)}</td><td>${t(e.name)}</td><td>${t(e.type)}</td><td>${t(e.place)}</td><td>${t(e.client)}</td></tr>`).join('')}</tbody></table>`],
    ['gallery', 'Gallery', has(photos), () => `<h2>In the crowd</h2><div class="strip" tabindex="0" role="region" aria-label="Photos, scroll sideways">${photos.map(g =>
      `<figure><button class="shot" data-src="${esc(g.photo)}" data-cap="${esc(plain(g.caption))}"><img src="${esc(g.photo)}" alt="${esc(plain(g.caption))}" loading="lazy"></button><figcaption>${t(g.caption)}</figcaption></figure>`).join('')}</div>`],
    ['quotes', 'Reviews', has(quotes), () => `<h2>What clients say</h2><div class="list">${quotes.map(q =>
      `<figure><blockquote>${t(q.quote)}</blockquote><figcaption><b>${t(q.name)}</b>${t(q.event)}</figcaption></figure>`).join('')}</div>`],
    ['faq', '', has(faqs), () => `<h2>Before you book</h2><div>${faqs.map(f => `<details><summary>${t(f.q)}</summary><p>${t(f.a)}</p></details>`).join('')}</div>`],
    ['book', 'Book', true, () => `<h2>Book ${esc(name.split(' ')[0])}</h2><div class="lower"><div>
      <p class="lead">${canForm ? 'Share the date, the city and the kind of event. Your message opens ready to send.' : 'Send the date, the city and the kind of event, and check if it is free.'}</p>
      <div class="direct">${c.phone ? `<a href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${esc(c.phone)}</a>` : ''}${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : ''}${socials.join('')}</div></div>
      ${canForm ? `<form><label>Your name<input name="name" autocomplete="name" required></label>
      <label>Event type<select name="type">${[...(A.services || []).map(s => plain(s.name)), 'Something else'].map(x => `<option>${esc(x)}</option>`).join('')}</select></label>
      <label>Event date<input type="date" name="date" required></label>
      <label>City<input name="city" required></label>
      <label class="wide">Anything else<textarea name="note" rows="4" placeholder="Venue, number of guests, languages, timings"></textarea></label>
      <div class="row wide">${wa ? '<button class="btn" value="whatsapp">Send on WhatsApp</button>' : ''}${c.email ? '<button class="btn line" value="email">Send by email</button>' : ''}</div>
      <p class="wide" role="status"></p></form>` : ''}</div>`]
  ].filter(s => s[2]);

  const words = name.split(' ').map(w => `<span>${esc(w)}</span>`).join('');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, local = !!A.heroClip;
  const tick = (A.services || []).map(s => `<b>${esc(plain(s.name))}</b>`).join('');
  $('#main').innerHTML = `<div class="track" id="top"><div class="hero"><div class="name"><h1 aria-label="${esc(name)}">${words}</h1>
    <div class="card">${local ? `<video src="${esc(A.heroClip)}" poster="${esc(photos[0]?.photo || A.showreelPoster)}" ${still ? '' : 'autoplay'} muted loop playsinline preload="auto" aria-label="${esc(name)} hosting a wedding"></video><button class="pp" aria-label="Play video"></button>`
      : `<img src="${esc(photos[0]?.photo || A.about.photo)}" alt="">`}</div>
    <div class="ghost" aria-hidden="true">${words}</div><canvas class="veil" aria-hidden="true"></canvas></div>
    <p class="hint" aria-hidden="true">Scroll to open</p><div class="foot"><p>${t(A.tagline)}</p><div class="row"><a class="btn" href="#book">Check a date</a><a class="btn line" href="#reel">Watch reels</a></div></div></div></div>
    ${tick ? `<div class="ticker" aria-hidden="true"><div>${tick.repeat(4)}</div></div>` : ''}`
    + sections.map(([id, , , html]) => `<section id="${id}" class="${id}">${html()}</section>`).join('');

  document.title = `${name} | ${plain(A.role)}`;
  $('[data-name]').textContent = name;
  $('#links').innerHTML = sections.filter(s => s[1]).map(s => `<a href="#${s[0]}">${s[1]}</a>`).join('');
  $('#footer').innerHTML = `<span>© ${new Date().getFullYear()} ${esc(name)}</span><a href="#top">Back to top</a>`;

  // Phone booking bar: shows after the opening screen, hides at the booking section
  const chat = wa ? [`https://wa.me/${wa}?text=${encodeURIComponent(`Hello ${name}, I would like to check your availability.`)}`, 'WhatsApp'] : web(c.instagram) ? [c.instagram, 'Instagram'] : null;
  const call = c.phone || (wa && '+' + wa);
  document.body.insertAdjacentHTML('beforeend', `<div class="bar" inert>${call ? `<a class="btn line" href="tel:${esc(call.replace(/[^\d+]/g, ''))}">Call</a>` : ''}${chat ? `<a class="btn" href="${esc(chat[0])}" target="_blank" rel="noopener">Book on ${chat[1]}</a>` : '<a class="btn" href="#book">Check a date</a>'}</div>`);
  const bar = $('.bar'), seen = new Set([$('.hero')]);
  const barWatch = new IntersectionObserver(es => { es.forEach(e => seen[e.isIntersecting ? 'add' : 'delete'](e.target)); bar.classList.toggle('on', !seen.size); bar.inert = !!seen.size; });
  [$('.hero'), $('#book'), $('#footer')].forEach(x => barWatch.observe(x));

  // Menu
  const nav = $('.nav'), menu = $('.menu');
  const setMenu = o => { nav.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); };
  menu.onclick = () => setMenu(!nav.classList.contains('open'));
  $('#links').onclick = () => setMenu(false);
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
  const solid = () => nav.classList.toggle('solid', scrollY > ($('.track.open') ? $('.track').offsetHeight - 90 : 40));
  addEventListener('scroll', solid, { passive: true }); solid();

  // Name fills the width of the screen
  const hero = $('.hero'), box1 = $('.name'), card = $('.card'), loop = $('video', card);
  // Palak's lettering: every A is a stage-light beam and every I is a microphone.
  // The other letters are Poppins Bold. Units: 100 = font size, baseline at 0.
  const pen = document.createElement('canvas').getContext('2d');
  const drawnLetters = {
    A: h => ({ w: 74, d: `M0 0L28 ${-h}H46L74 0H52A15 15 0 0 0 22 0Z` }),
    I: h => ({ w: 32, d: `M0 ${-h + 15}A16 16 0 0 1 32 ${-h + 15}V${-h + 17}H0ZM0 ${-h + 21}H32A16 16 0 0 1 0 ${-h + 21}ZM5 ${-h + 41}H27L23 0H9Z` })
  };
  const tuck = { PA: -13, LA: 3, AL: 3, AK: 3, AS: -1, NA: 2, AN: 2 };
  const letter = word => {
    pen.font = '700 100px Poppins';
    const h = pen.measureText('H').actualBoundingBoxAscent; let x = 0;
    const list = [...word].map((ch, i) => {
      if (i) x += tuck[word[i - 1] + ch] ?? 6;
      const own = drawnLetters[ch]?.(h), m = pen.measureText(ch), left = own ? 0 : -m.actualBoundingBoxLeft;
      const g = { ch, d: own?.d, x: x - left };
      x += own ? own.w : m.actualBoundingBoxRight - left;
      return g;
    });
    return { list, w: x, h };
  };
  const words2 = name.toUpperCase().split(' ');
  const svg = word => {
    const o = letter(word);
    return `<svg viewBox="-1 ${-o.h - 2} ${o.w + 2} ${o.h + 4}" style="width:calc(var(--fs)*${(o.w + 2) / 100})">${o.list.map(g => g.d ? `<path transform="translate(${g.x})" d="${g.d}"/>` : `<text x="${g.x}">${esc(g.ch)}</text>`).join('')}</svg>`;
  };
  const fit = () => {
    const widest = Math.max(...words2.map(w => letter(w).w + 2));
    box1.style.setProperty('--fs', Math.min(box1.clientWidth / widest * 100, innerHeight * .46) + 'px');
    [$('h1'), $('.ghost')].forEach(box => [...box.children].forEach((span, i) => { span.innerHTML = svg(words2[i]); }));
  };

  // Phones: a dark layer covers the video with the name cut out of it.
  // Scrolling zooms into a letter until the video fills the screen.
  const phone = matchMedia('(max-width:860px) and (min-height:501px)'), track = $('.track'), veil = $('.veil'), ink = veil.getContext('2d');
  const pp = $('.pp'), foot = $('.foot'), lines = name.toUpperCase().split(' ');
  let glyphs = [], focus = [0, 0], W = 0, H = 0, k = 1, queued = 0;
  const letters = (x, how) => {
    const line = x.lineWidth;
    glyphs.forEach(g => {
      x.save(); x.translate(g.x, g.y); x.scale(g.f, g.f); x.lineWidth = line / g.f; x.font = '700 100px Poppins';
      g.path ? x[how](g.path) : x[how + 'Text'](g.ch, 0, 0);
      x.restore();
    });
  };
  const measure = () => {
    W = box1.clientWidth; H = box1.clientHeight; k = Math.min(devicePixelRatio || 1, 2.5);
    veil.width = W * k; veil.height = H * k; glyphs = [];
    const side = 16, gap = 14, rows = lines.map(word => {
      const o = letter(word), f = (W - side * 2) / o.w;
      return { o, f, tall: o.h * f };
    });
    const total = rows.reduce((n, o) => n + o.tall, gap * (rows.length - 1)), room = H - foot.offsetHeight - 34;
    let y = 76 + Math.max(0, (room - 76 - total) / 2);
    rows.forEach(({ o, f, tall }) => { y += tall; o.list.forEach(g => glyphs.push({ ch: g.ch, path: g.d && new Path2D(g.d), f, x: side + g.x * f, y })); y += gap; });
    // Zoom point: the thickest part of a letter near the middle
    const t = document.createElement('canvas'); t.width = W; t.height = H;
    const tx = t.getContext('2d', { willReadFrequently: true }); letters(tx, 'fill');
    const px = tx.getImageData(0, 0, W, H).data, full = (x, y) => px[((y | 0) * W + (x | 0)) * 4 + 3] > 200;
    let best = -1e9;
    for (let py = 80; py < room; py += 3) for (let qx = side; qx < W - side; qx += 3) {
      let d = 0; while (d < 40 && full(qx + d, py) && full(qx - d, py) && full(qx, py + d) && full(qx, py - d) && full(qx + d * .7, py + d * .7) && full(qx - d * .7, py - d * .7) && full(qx + d * .7, py - d * .7) && full(qx - d * .7, py + d * .7)) d++;
      const score = d ? d - Math.hypot(qx - W / 2, py - room / 2) * .04 : -1e9;
      if (score > best) { best = score; focus = [qx, py]; }
    }
  };
  const draw = () => {
    queued = 0;
    if (!box1.classList.contains('film')) return;
    const p = still ? 0 : Math.min(1, Math.max(0, scrollY / Math.max(1, track.offsetHeight - hero.offsetHeight)));
    const z = Math.exp(Math.min(1, p / .92) * Math.log(45)), early = Math.max(0, 1 - p * 4);
    const cut = how => { ink.setTransform(k * z, 0, 0, k * z, k * focus[0] * (1 - z), k * focus[1] * (1 - z)); letters(ink, how); };
    ink.setTransform(k, 0, 0, k, 0, 0); ink.clearRect(0, 0, W, H);
    veil.style.opacity = Math.min(1, Math.max(0, (.92 - p) / .22));
    ink.globalCompositeOperation = 'source-over'; ink.fillStyle = 'rgba(21,10,23,.9)'; ink.fillRect(0, 0, W, H);
    const top = Math.max(0, 1 - p / .45);
    if (top) { const g = ink.createLinearGradient(0, 0, 0, H * .5); g.addColorStop(0, `rgba(21,10,23,${top})`); g.addColorStop(.6, `rgba(21,10,23,${top})`); g.addColorStop(1, 'rgba(21,10,23,0)'); ink.fillStyle = g; ink.fillRect(0, 0, W, H * .5); }
    ink.globalCompositeOperation = 'destination-out'; ink.fillStyle = '#000'; cut('fill');
    ink.globalCompositeOperation = 'source-over';
    if (early) { ink.fillStyle = `rgba(255,243,234,${.34 * early})`; cut('fill'); ink.lineWidth = 1.5 / z; ink.strokeStyle = `rgba(255,243,234,${early})`; cut('stroke'); }
    hero.style.setProperty('--early', early);
    // Start on the bright tent, then settle on Palak as the video opens
    loop.style.transform = `translateY(${.26 * H * (1 - Math.min(1, p / .7)) ** 1.5}px)`;
  };
  const film = () => {
    const on = phone.matches && !!loop;
    box1.classList.toggle('film', on); track.classList.toggle('open', on && !still);
    if (pp) (on ? foot : card).append(pp);
    if (!on && loop) loop.style.transform = '';
    if (on && (box1.clientWidth !== W || box1.clientHeight !== H)) measure();
    draw();
  };
  addEventListener('scroll', () => { if (!queued) queued = requestAnimationFrame(draw); }, { passive: true });
  const layout = () => { fit(); film(); };
  layout(); addEventListener('resize', layout);
  document.fonts.load('700 100px Poppins').then(() => { W = 0; layout(); });

  // Light and card follow the pointer
  if (!still) hero.addEventListener('pointermove', e => {
    const x = e.clientX / hero.clientWidth, y = e.clientY / hero.clientHeight;
    hero.style.setProperty('--x', x * 100 + '%'); hero.style.setProperty('--y', y * 100 + '%');
    card.style.setProperty('--ry', (x - .5) * 16 + 'deg'); card.style.setProperty('--rx', (.5 - y) * 12 + 'deg');
  });

  // Silent clip in the opening: the crowd part of the reel, on repeat
  if (loop) {
    const btn = pp; let stopped = still;
    loop.muted = true;
    loop.onplay = () => { btn.classList.add('on'); btn.setAttribute('aria-label', 'Pause video'); }; loop.onpause = () => { btn.classList.remove('on'); btn.setAttribute('aria-label', 'Play video'); };
    // Some phones wait for a first touch before playing
    addEventListener('touchend', () => { if (!stopped && loop.paused && scrollY < track.offsetHeight) loop.play().catch(() => {}); }, { once: true, passive: true });
    btn.onclick = () => { stopped = !loop.paused; stopped ? loop.pause() : loop.play(); };
    new IntersectionObserver(([e]) => { e.isIntersecting && !stopped ? loop.play().catch(() => {}) : loop.pause(); }).observe(card);
  }

  // Showreel
  const screen = $('.screen'), v = A.showreel || '';
  if (screen) {
    $('#reel').classList.toggle('wide', !tall);
    const film = (src, poster) => `<video src="${esc(src)}" poster="${esc(poster)}" controls playsinline preload="${matchMedia('(max-width:860px)').matches ? 'none' : 'metadata'}"></video>`;
    const yt = v.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/);
    if (yt) {
      screen.innerHTML = '<button class="btn play">Play showreel</button>';
      $('.play').onclick = () => { screen.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1" title="Showreel" allow="autoplay; fullscreen; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`; };
    } else screen.innerHTML = film(v, A.showreelPoster);
    if (tall && A.secondReel) screen.insertAdjacentHTML('afterend', `<div class="screen">${film(A.secondReel, A.secondReelPoster)}</div>`);
    const films = $$('.screen video');
    films.forEach(p => p.addEventListener('play', () => films.forEach(o => o !== p && o.pause())));
  }

  // Past events filter
  $$('.filters button').forEach(b => b.onclick = () => {
    $$('.filters button').forEach(o => o.setAttribute('aria-pressed', o === b));
    $$('tbody tr').forEach(r => r.hidden = !!b.dataset.type && r.dataset.type !== b.dataset.type);
  });

  // Gallery
  const box = $('#lightbox');
  $$('button.shot').forEach(b => b.onclick = () => { const i = $('img', box); i.src = b.dataset.src; i.alt = b.dataset.cap; $('p', box).textContent = b.dataset.cap; box.showModal(); });
  box.onclick = e => { if (e.target === box || e.target.matches('.close')) box.close(); };

  // Booking: prepares a message, nothing is stored or sent by the site
  const form = $('form'), now = new Date();
  if (form) form.elements.date.min = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
  if (form) form.onsubmit = e => {
    e.preventDefault();
    const f = new FormData(form), email = e.submitter?.value === 'email', say = $('[role=status]', form);
    if (email ? !c.email : !wa) { say.textContent = `The ${email ? 'email address' : 'WhatsApp number'} has not been added to this website yet.`; return; }
    const msg = `Hello ${name}, I would like to check your availability.\n\nName: ${f.get('name')}\nEvent: ${f.get('type')}\nDate: ${f.get('date')}\nCity: ${f.get('city')}${f.get('note') ? `\nDetails: ${f.get('note')}` : ''}`;
    say.textContent = `Your message is ready in ${email ? 'your email app' : 'WhatsApp'}. Press send there to finish.`;
    if (email) location.href = `mailto:${c.email}?subject=${encodeURIComponent('Event enquiry: ' + f.get('type') + ', ' + f.get('date'))}&body=${encodeURIComponent(msg)}`;
    else open(`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  // Checklist label, only in the ?draft view
  if (draft) {
    const left = (JSON.stringify(A).match(/\[[^\[\]"{}]+\]/g) || []).length + [c.whatsapp, c.email].filter(s => !s).length;
    document.body.insertAdjacentHTML('beforeend', `<div class="draft">Draft view: ${left} details to add</div>`);
  }
})();
