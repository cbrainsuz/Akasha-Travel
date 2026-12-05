// Akasha Travel – site interactions (vanilla JS)
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // Translated strings rendered by the layout (<script type="application/json" id="i18n-strings">)
  let T = {};
  try { T = JSON.parse(($('#i18n-strings') || {}).textContent || '{}'); } catch (e) { /* keep English fallbacks */ }
  const tr = (key, fallback) => (typeof T[key] === 'string' ? T[key] : fallback);

  // Language switcher: keep ?query and #hash when moving to the same page in another language
  $$('[data-lang-link]').forEach(a => a.addEventListener('click', () => {
    if (location.search || location.hash) a.href = a.href.split(/[?#]/)[0] + location.search + location.hash;
  }));

  // Mobile menu
  const btn = $('#menuBtn'), menu = $('#mobileMenu');
  if (btn && menu) btn.addEventListener('click', () => menu.classList.toggle('hidden'));

  // Accordions: only one open at a time per group
  // (tour itinerary: the "View all / Hide all" button can open every stop at once)
  let itinAll = false;
  ['.faq', '.itin'].forEach(sel => {
    const items = $$(sel);
    items.forEach(d => d.addEventListener('toggle', () => {
      if (d.open && !(sel === '.itin' && itinAll)) items.forEach(o => { if (o !== d) o.open = false; });
    }));
  });
  const itinBtn = $('#itinToggle');
  if (itinBtn) {
    const stops = $$('.itin'), label = $('span', itinBtn);
    const sync = () => {
      const all = stops.every(d => d.open);
      label.textContent = all ? itinBtn.dataset.hide : itinBtn.dataset.view;
      itinBtn.setAttribute('aria-pressed', all ? 'true' : 'false');
    };
    stops.forEach(d => {
      $('summary', d).addEventListener('click', () => { itinAll = false; });
      d.addEventListener('toggle', sync);
    });
    itinBtn.addEventListener('click', () => {
      const open = !stops.every(d => d.open);
      itinAll = open;
      stops.forEach(d => { d.open = open; });
      sync();
    });
    sync();
  }

  // Demo forms (no backend): show a confirmation
  $$('.js-fake-form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    let msg = f.querySelector('.form-msg');
    if (!msg) { msg = document.createElement('p'); msg.className = 'form-msg mt-5 text-brand text-[15px]'; f.appendChild(msg); }
    msg.textContent = f.dataset.success || tr('thanks', 'Thank you!');
    f.reset();
  }));
  $$('.js-file').forEach(inp => inp.addEventListener('change', () => {
    const out = inp.closest('form').querySelector('.js-file-names');
    if (out) out.textContent = Array.from(inp.files).map(f => f.name).join('; ') || tr('noPhoto', 'No photo selected');
  }));

  // Booking form total
  const bf = $('#bookForm');
  if (bf) {
    const price = +bf.dataset.price, g = $('#bkGuests'), x = $('#bkExtra'), out = $('#bkTotal');
    const calc = () => {
      const [a, k] = g.value.split(',').map(Number);
      const total = price * a + Math.round(price * 0.5) * k + +x.value;
      out.textContent = '$ ' + total.toLocaleString('en-US');
    };
    g.addEventListener('change', calc); x.addEventListener('change', calc); calc();
    bf.addEventListener('submit', e => { e.preventDefault(); $('#bkMsg').classList.remove('hidden'); });
  }

  // Tours filter
  const grid = $('#tourGrid');
  if (grid) {
    const cards = $$('.tour-card', grid);
    const params = new URLSearchParams(location.search);
    const apply = () => {
      const r = $('#fRegion').value, c = $('#fCategory').value, m = $('#fMonth').value;
      let shown = 0;
      cards.forEach(card => {
        const ok = (!r || card.dataset.region === r) && (!c || card.dataset.category === c) && (!m || card.dataset.months.split(' ').includes(m));
        card.style.display = ok ? '' : 'none'; if (ok) shown++;
      });
      $('#noTours').classList.toggle('hidden', shown > 0);
    };
    $('#fSearch').addEventListener('click', apply);
    // Pre-filter from homepage search (destination=City, Country)
    const dest = (params.get('destination') || '').split(',')[0].trim().toLowerCase();
    if (dest && $('#fRegion').querySelector(`option[value="${dest}"]`)) { $('#fRegion').value = dest; apply(); }
    const date = params.get('date');
    if (date) { const mm = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ')[new Date(date).getMonth()]; if (mm) { $('#fMonth').value = mm; apply(); } }
  }

  // Destination hero slider
  const hero = $('#destHero');
  if (hero) {
    const slides = $$('.dest-slide', hero), crumb = $('[data-crumb-last]', hero);
    $('.hero-bg', hero).style.display = 'none';
    let i = 0, timer;
    const show = n => {
      slides[i].classList.replace('opacity-100', 'opacity-0');
      i = (n + slides.length) % slides.length;
      slides[i].classList.replace('opacity-0', 'opacity-100');
      if (crumb) crumb.textContent = slides[i].dataset.city;
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 6000); };
    $('.dest-prev', hero).addEventListener('click', () => { show(i - 1); auto(); });
    $('.dest-next', hero).addEventListener('click', () => { show(i + 1); auto(); });
    auto();
  }

  // Blog: category + search filtering
  const pg = $('#postGrid');
  if (pg) {
    const posts = [$('#postFeatured .post-card'), ...$$('.post-card', pg)];
    const chips = $$('.cat-chip');
    const params = new URLSearchParams(location.search);
    const slug = s => s.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
    let cat = params.get('cat') || '', q = (params.get('q') || '').toLowerCase();
    const search = $('#blogSearch'); if (search) search.value = q;
    const run = () => {
      let shown = 0;
      posts.forEach(p => {
        const ok = (!cat || slug(p.dataset.cat) === cat) && (!q || p.dataset.text.includes(q));
        p.style.display = ok ? '' : 'none'; if (ok) shown++;
      });
      chips.forEach(c => {
        const on = cat ? slug(c.dataset.cat) === cat : c.dataset.cat === 'Travel';
        c.classList.toggle('bg-brand', on); c.classList.toggle('text-white', on); c.classList.toggle('bg-soft', !on);
      });
      // data-cat holds the English category key; the visible label comes from the translated map
      const recent = tr('recent', 'Recent Articles'), chip = cat && chips.find(c => slug(c.dataset.cat) === cat);
      $('#recentTitle').textContent = cat ? (chip ? (T.cats || {})[chip.dataset.cat] || chip.dataset.cat : recent)
        : q ? tr('resultsFor', 'Results for “{q}”').replace('{q}', q) : recent;
      $('#noPosts').classList.toggle('hidden', shown > 0);
    };
    chips.forEach(c => c.addEventListener('click', e => {
      e.preventDefault(); const s = slug(c.dataset.cat); cat = cat === s ? '' : s;
      history.replaceState(null, '', cat ? `?cat=${cat}` : location.pathname); run();
    }));
    if (search) search.addEventListener('input', () => { q = search.value.trim().toLowerCase(); run(); });
    if (search) search.form.addEventListener('submit', e => e.preventDefault());
    if (cat || q) run();
  }

  // Contact: prefill destination request
  const cm = $('#contactMsg'), dq = new URLSearchParams(location.search).get('destination');
  if (cm && dq) cm.value = tr('prefill', "Hi! I'm interested in a trip to {dest}. ").replace('{dest}', (T.dests || {})[dq] || dq);

  // Lightbox for tour gallery
  const links = $$('.js-lightbox');
  if (links.length) {
    const lb = document.createElement('div'); lb.id = 'lightbox';
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<button type="button" class="lb-btn lb-close" aria-label="' + tr('lbClose', 'Close') + '">&times;</button>'
      + '<button type="button" class="lb-btn lb-prev" aria-label="' + tr('lbPrev', 'Previous') + '">&#8249;</button>'
      + '<img alt="">'
      + '<button type="button" class="lb-btn lb-next" aria-label="' + tr('lbNext', 'Next') + '">&#8250;</button>'
      + '<span class="lb-count"></span>';
    document.body.appendChild(lb);
    const img = $('img', lb), prev = $('.lb-prev', lb), next = $('.lb-next', lb), count = $('.lb-count', lb);
    let list = [], cur = 0;
    const render = () => {
      img.src = list[cur];
      const multi = list.length > 1;
      prev.style.display = next.style.display = count.style.display = multi ? '' : 'none';
      count.textContent = (cur + 1) + ' / ' + list.length;
    };
    const go = d => { if (list.length > 1) { cur = (cur + d + list.length) % list.length; render(); } };
    const close = () => lb.classList.remove('open');
    links.forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      // all photos of the same group (gallery or itinerary), each photo once, in page order
      list = [];
      links.filter(l => l.dataset.lb === a.dataset.lb).forEach(l => { if (!list.includes(l.href)) list.push(l.href); });
      cur = Math.max(0, list.indexOf(a.href));
      render(); lb.classList.add('open');
    }));
    prev.addEventListener('click', e => { e.stopPropagation(); go(-1); });
    next.addEventListener('click', e => { e.stopPropagation(); go(1); });
    $('.lb-close', lb).addEventListener('click', e => { e.stopPropagation(); close(); });
    lb.addEventListener('click', e => { if (e.target !== img) close(); });
    img.addEventListener('click', e => { e.stopPropagation(); go(1); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
    });
    let sx = null;
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    });
  }
})();
