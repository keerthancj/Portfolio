(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EMAIL = 'cjkeerthan@gmail.com';

  // Remote images, with drawn fallbacks if they cannot load
  $$('img[data-src]').forEach(img => {
    img.onload = () => img.closest('.photo')?.classList.add('loaded');
    img.onerror = () => img.classList.add('failed');
    img.src = CONFIG[img.dataset.src];
  });

  // Local time (India)
  const clock = () => $('#clock').textContent = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
  clock(); setInterval(clock, 15000);

  // Count up
  function count(el) {
    if (still) return;
    const end = +el.dataset.count, dec = el.dataset.count.includes('.') ? 1 : 0, t0 = performance.now();
    (function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 1400));
      el.textContent = (end * (1 - (1 - k) ** 3)).toFixed(dec);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  // Entrance
  function enter() {
    $('#loader').classList.add('done');
    $$('.stats [data-count]').forEach(count);
    if (still) return;
    const ease = 'cubic-bezier(.2,.8,.2,1)';
    $$('.title b').forEach((el, i) => el.animate([{ transform: 'translateY(105%)' }, { transform: 'none' }], { duration: 1000, delay: i * 110, easing: ease, fill: 'backwards' }));
    $('#heroPhoto').animate([{ opacity: 0, translate: '0 40px' }, { opacity: 1, translate: '0 0' }], { duration: 1300, easing: ease, fill: 'backwards' });
    $('.pill').animate([{ opacity: 0, translate: '0 -20px' }, { opacity: 1, translate: '0 0' }], { duration: 700, easing: ease });
    $$('.hero .in').forEach((el, i) => el.animate([{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: 700, delay: 200 + i * 55, easing: ease, fill: 'backwards' }));
  }
  setTimeout(enter, still ? 0 : 850);

  // Scroll reveals and trust counters
  const reveal = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); reveal.unobserve(e.target); }
  }), { threshold: .08 });
  $$('.reveal').forEach(el => reveal.observe(el));
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    $$('.trust [data-count]').forEach(count);
    if (!still) $$('.avatars li').forEach((el, i) => el.animate([{ scale: .4, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 500, delay: i * 70, easing: 'cubic-bezier(.2,1.5,.4,1)', fill: 'backwards' }));
  }, { threshold: .35 }).observe($('.trust'));

  // Statement: words fill grey to white, 3-word soft edge
  const fill = $('.fill');
  fill.innerHTML = fill.textContent.trim().split(/\s+/).map(w => `<span class="word">${w}</span>`).join(' ');
  const words = $$('.word');

  // Navigation state
  const pill = $$('.pill a'), slider = $('.slider');
  let active = pill[0];
  const slide = a => {
    slider.style.width = a.offsetWidth + 'px';
    slider.style.transform = `translateX(${a.offsetLeft}px)`;
    pill.forEach(x => x.classList.toggle('on', x === a));
  };
  pill.forEach(a => { a.onmouseenter = a.onfocus = () => slide(a); });
  $('.pill').onmouseleave = () => slide(active);

  function onScroll() {
    let id = 'home';
    $$('section[id]').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) id = s.id; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = 'contact';
    const near = { statement: 'home', skills: 'projects', experience: 'projects' }[id] || id;
    active = pill.find(a => a.hash === '#' + near) || pill[0];
    slide(active);
    const r = fill.getBoundingClientRect();
    const p = still ? 1 : Math.min(1, Math.max(0, (innerHeight * .85 - r.top) / (innerHeight * .35 + r.height)));
    const head = p * (words.length + 3);
    words.forEach((w, i) => {
      const k = Math.min(1, Math.max(0, (head - i) / 3)), v = Math.round(111 + 133 * k);
      w.style.color = `rgb(${v},${v},${v})`;
    });
    if (!still && innerWidth > 760) $('#heroPhoto').style.transform = `translateY(${Math.min(scrollY, 1200) * .12}px)`;
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  document.fonts.ready.then(onScroll);

  // Project details
  const features = {
    cyber: ['Secure authentication', 'Role-based access control', 'Complaint management workflows', 'Supabase-powered database operations', 'Interactive dashboards featuring cybercrime analytics', 'Scam awareness modules', 'Blacklist management', 'Complaint status tracking', 'Real-time data visualization', 'Responsive UI components', 'Cybersecurity awareness content and reporting mechanisms'],
    society: ['RESTful APIs', 'Database schema design', 'Responsive React frontend components', 'Cloud platform deployment', 'Real-time data synchronization', 'User authentication'],
    tpp: ['Backend development', 'Database design for violation records', 'Intuitive UI integration for field officers', 'Violation tracking system', 'Financial reporting dashboards']
  };
  const descriptions = {
    cyber: 'Developed a full-stack cybercrime reporting and awareness platform enabling users to report cyber incidents, track complaints, and access cybersecurity educational resources.',
    society: 'Full-stack web application for residential society management including complaints, billing, and announcements.',
    tpp: 'Digital platform to streamline traffic violation reporting and fine management for traffic police personnel.'
  };
  const modal = $('#modal');
  function open(id) {
    const card = $(`.project[data-id="${id}"]`), links = CONFIG.projects[id];
    const link = (url, text) => url ? `<a class="btn light" href="${url}" target="_blank" rel="noopener">${text} ↗</a>` : '';
    $('#m-body').innerHTML = `<p class="label">${card.querySelector('.label').textContent}</p>
      <h3 id="m-title">${card.querySelector('h3').innerHTML}</h3><p>${descriptions[id]}</p>
      <ul class="tags">${card.querySelector('.tags').innerHTML}</ul>
      <p class="label">Key features</p><ul class="features">${features[id].map(f => `<li>${f}</li>`).join('')}</ul>
      ${link(links.github, 'GitHub')}${link(links.demo, 'Live Demo')}`;
    modal.showModal(); modal.scrollTop = 0;
  }
  $$('[data-open]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); open(el.dataset.open); }));
  $('.close').onclick = () => modal.close();
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
  Object.entries(CONFIG.projects).forEach(([id, p]) => {
    if (p.image) $(`.project[data-id="${id}"] .p-visual svg`).outerHTML = `<img src="${p.image}" alt="Screenshot of the project" loading="lazy">`;
  });

  // Contact form
  const form = $('#form'), status = $('#status');
  const check = f => {
    const v = f.value.trim();
    const msg = !v ? `Please enter your ${f.name}.` : f.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Please enter a valid email address.' : '';
    f.nextElementSibling.textContent = msg; f.setAttribute('aria-invalid', !!msg);
    return !msg;
  };
  const fields = $$('#form input, #form textarea');
  fields.forEach(f => f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); }));
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = fields.filter(f => !check(f));
    if (bad.length) { status.textContent = ''; bad[0].focus(); return; }
    const d = Object.fromEntries(new FormData(form));
    if (CONFIG.formEndpoint) {
      status.textContent = 'Sending…';
      try {
        const res = await fetch(CONFIG.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        if (!res.ok) throw new Error();
        form.reset(); status.textContent = 'Message sent. Thank you.';
      } catch { status.textContent = `Sending failed. Please email ${EMAIL} directly.`; }
    } else {
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\n— ${d.name} (${d.email})`)}`;
      status.textContent = `Your email app should open with the message ready. Press send there, or write to ${EMAIL}.`;
    }
  });

  // About particle portrait
  const aboutPortrait = $('#aboutPortrait');
  if (aboutPortrait && window.ParticlePortrait) {
    ParticlePortrait.mountPortrait(aboutPortrait).catch(console.warn);
  }

  // Custom cursor (mouse only)
  if (matchMedia('(pointer: fine)').matches && !still) {
    const c = $('#cursor');
    addEventListener('pointermove', e => { c.style.opacity = 1; c.style.translate = `${e.clientX}px ${e.clientY}px`; });
    addEventListener('pointerover', e => c.classList.toggle('big', !!e.target.closest('a,button')));
  }
})();
