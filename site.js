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

  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, local = !!A.heroClip;
  const tick = (A.services || []).map(s => `<b>${esc(plain(s.name))}</b>`).join('');
  const clips = local ? [A.heroClip, ...(innerWidth > 860 ? A.heroClipsWide || [] : [])] : [];
  $('#main').innerHTML = `<div class="track" id="top"><div class="hero"><div class="name"><h1 aria-label="${esc(name)}"></h1>
    <div class="card">${local ? clips.map(src => `<video src="${esc(src)}" ${clips.length < 2 ? `poster="${esc(photos[0]?.photo || A.showreelPoster)}"` : ''} ${still ? '' : 'autoplay'} muted loop playsinline preload="auto" aria-hidden="true"></video>`).join('')
      : `<img src="${esc(photos[0]?.photo || A.about.photo)}" alt="">`}</div>
    <canvas class="veil" aria-hidden="true"></canvas><p class="latin" aria-hidden="true">${esc(name)}</p></div>
    <p class="hint" aria-hidden="true">Scroll to open</p><div class="foot"><p>${t(A.tagline)}</p><div class="row"><a class="btn" href="#book">Check a date</a><a class="btn line" href="#reel">Watch reels</a></div>${local ? '<button class="pp" aria-label="Play video"></button>' : ''}</div></div></div>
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

  // Opening: a dark layer covers the video with the Hindi name cut out of it.
  // Palak means eyelid, so the name opens with a blink. Scrolling zooms into a
  // letter until the video fills the screen.
  const hero = $('.hero'), box1 = $('.name'), card = $('.card'), loops = $$('video', card), loop = loops[0];
  const track = $('.track'), veil = $('.veil'), ink = veil.getContext('2d'), foot = $('.foot'), pp = $('.pp'), latin = $('.latin');
  const big = A.nameHindi || name.split(' ')[0].toUpperCase(), night = '21,10,23';
  let W = 0, H = 0, k = 1, at = null, focus = [0, 0], eye = still ? 1 : 0, queued = 0;
  const word = x => { x.save(); x.translate(at.x, at.y); x.scale(at.sx, at.sy); x.font = '700 100px Poppins'; x.fillText(big, 0, 0); x.lineWidth = .9; x.strokeText(big, 0, 0); x.restore(); };
  const measure = () => {
    W = box1.clientWidth; H = box1.clientHeight; k = Math.min(devicePixelRatio || 1, W > 860 ? 2 : 2.5);
    veil.width = W * k; veil.height = H * k;
    ink.setTransform(1, 0, 0, 1, 0, 0); ink.font = '700 100px Poppins';
    const m = ink.measureText(big), w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    const top = H < 500 ? 62 : 84, floor = foot.offsetTop - (W > 860 ? 24 : 58), room = floor - top - latin.offsetHeight - 22;
    let sx = (W - Math.max(32, W * .1)) / w; const sy = Math.min(sx * 1.95, room / h); sx = Math.min(sx, sy * 1.12);
    const y0 = top + (room - h * sy) / 2;
    at = { sx, sy, x: (W - w * sx) / 2 + m.actualBoundingBoxLeft * sx, y: y0 + m.actualBoundingBoxAscent * sy, mid: y0 + h * sy / 2, top: y0 };
    latin.style.top = y0 + h * sy + 22 + 'px';
    // Zoom point: the thickest part of a letter near the middle
    const t = document.createElement('canvas'); t.width = W; t.height = H;
    const tx = t.getContext('2d', { willReadFrequently: true }); word(tx);
    const px = tx.getImageData(0, 0, W, H).data, full = (x, y) => px[((y | 0) * W + (x | 0)) * 4 + 3] > 200;
    const step = W > 860 ? 6 : 3, reach = W > 860 ? 90 : 40; let best = -1e9;
    for (let py = top; py < floor; py += step) for (let qx = 12; qx < W - 12; qx += step) {
      let d = 0; while (d < reach && full(qx + d, py) && full(qx - d, py) && full(qx, py + d) && full(qx, py - d) && full(qx + d * .7, py + d * .7) && full(qx - d * .7, py - d * .7) && full(qx + d * .7, py - d * .7) && full(qx - d * .7, py + d * .7)) d += 2;
      const score = d ? d - Math.hypot(qx - W / 2, py - at.mid) * .04 : -1e9;
      if (score > best) { best = score; focus = [qx, py]; }
    }
  };
  const progress = () => still ? 0 : Math.min(1, Math.max(0, scrollY / Math.max(1, track.offsetHeight - hero.offsetHeight)));
  const draw = () => {
    queued = 0; if (!at) return;
    const p = progress(), z = Math.exp(Math.min(1, p / .92) * Math.log(45)), early = Math.max(0, 1 - p * 4);
    const cut = () => { ink.setTransform(k * z, 0, 0, k * z, k * focus[0] * (1 - z), k * focus[1] * (1 - z)); word(ink); ink.setTransform(k, 0, 0, k, 0, 0); };
    ink.setTransform(k, 0, 0, k, 0, 0); ink.globalCompositeOperation = 'source-over'; ink.clearRect(0, 0, W, H);
    veil.style.opacity = Math.min(1, Math.max(0, (.92 - p) / .22));
    ink.fillStyle = `rgba(${night},.92)`; ink.fillRect(0, 0, W, H);
    const top = Math.max(0, 1 - p / .45);
    if (top) { ink.fillStyle = `rgba(${night},${top})`; ink.fillRect(0, 0, W, at.mid); const g = ink.createLinearGradient(0, at.mid, 0, H * .8); g.addColorStop(0, `rgba(${night},${top})`); g.addColorStop(1, `rgba(${night},0)`); ink.fillStyle = g; ink.fillRect(0, at.mid, W, H - at.mid); }
    ink.globalCompositeOperation = 'destination-out'; ink.fillStyle = '#000'; cut();
    if (early) { ink.globalCompositeOperation = 'destination-over'; ink.fillStyle = `rgba(255,243,234,${.26 * early})`; ink.fillRect(0, 0, W, H); }
    ink.globalCompositeOperation = 'source-over';
    // Eyelids: everything outside the eye shape is closed
    if (eye < 1 && p < .05) {
      const open = eye * H * 1.15, l = -W * .12, rr = W * 1.12, lid = () => { ink.moveTo(l, at.mid); ink.quadraticCurveTo(W / 2, at.mid - open, rr, at.mid); ink.quadraticCurveTo(W / 2, at.mid + open, l, at.mid); };
      ink.beginPath(); ink.rect(-1, -1, W + 2, H + 2); lid(); ink.fillStyle = `rgb(${night})`; ink.fill('evenodd');
      ink.beginPath(); lid(); ink.strokeStyle = `rgba(255,195,74,${Math.min(1, (1 - eye) * 1.6)})`; ink.lineWidth = W > 860 ? 5 : 3; ink.stroke();
    }
    hero.style.setProperty('--early', early);
    // Start on the bright tent, then settle on Palak as the video opens
    loops.forEach(v => { v.style.transform = `translateY(${Math.min(.26 * H, at.top + .03 * H) * (1 - Math.min(1, p / .28)) ** 1.5}px)`; });
  };
  const layout = force => { if (force || box1.clientWidth !== W || box1.clientHeight !== H) measure(); draw(); };
  const ease = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
  // Blink: a list of [time in ms, how open]
  const blink = keys => {
    const t0 = performance.now();
    const step = now => {
      const t = now - t0, i = keys.findIndex(q => q[0] > t);
      if (i < 1) { eye = i ? keys.at(-1)[1] : keys[0][1]; } else { const [a, b] = [keys[i - 1], keys[i]]; eye = a[1] + (b[1] - a[1]) * ease((t - a[0]) / (b[0] - a[0])); }
      draw(); if (t < keys.at(-1)[0]) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  track.classList.toggle('open', !still);
  document.fonts.load('700 100px Poppins', big + 'A').catch(() => {}).then(() => {
    layout(true);
    if (still) return;
    blink([[0, 0], [250, 0], [850, .62], [1080, .02], [1220, .02], [2000, 1]]);
    setInterval(() => { if (scrollY < 10 && !document.hidden) blink([[0, 1], [170, .02], [230, .02], [620, 1]]); }, 7000);
  });
  addEventListener('resize', () => layout());
  addEventListener('scroll', () => { if (!queued) queued = requestAnimationFrame(draw); }, { passive: true });

  // Silent clip in the opening: the crowd part of the reel, on repeat
  if (loop) {
    const btn = pp; let stopped = still;
    loops.forEach(v => { v.muted = true; });
    loop.onplay = () => { btn.classList.add('on'); btn.setAttribute('aria-label', 'Pause video'); }; loop.onpause = () => { btn.classList.remove('on'); btn.setAttribute('aria-label', 'Play video'); };
    // Some phones wait for a first touch before playing
    addEventListener('touchend', () => { if (!stopped && loop.paused && scrollY < track.offsetHeight) loop.play().catch(() => {}); }, { once: true, passive: true });
    btn.onclick = () => { stopped = !loop.paused; loops.forEach(v => stopped ? v.pause() : v.play()); };
    new IntersectionObserver(([e]) => { loops.forEach(v => e.isIntersecting && !stopped ? v.play().catch(() => {}) : v.pause()); }).observe(card);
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
