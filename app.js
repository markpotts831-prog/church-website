{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const toDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const longDate = s => toDate(s).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  // ---------- Events: weekly schedule filled in automatically, plus one-off events ----------
  function upcomingEvents(weeks) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const list = SPECIAL_EVENTS.filter(e => toDate(e.date) >= today).map(e => ({ ...e }));
    for (let i = 0; i < weeks * 7; i++) {
      const day = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
      const weekly = WEEKLY[day.getDay()];
      if (weekly) list.push({ date: key(day), ...weekly, ...(WEEKLY_CHANGES[key(day)] || {}) });
    }
    return list.sort((a, b) => a.date.localeCompare(b.date));
  }
  const eventRow = e => {
    const d = toDate(e.date);
    return `<li><time datetime="${e.date}">${d.toLocaleDateString('en-US', { weekday: 'short' })}<b>${d.getDate()}</b>${d.toLocaleDateString('en-US', { month: 'short' })}</time>
      <div><h3>${esc(e.title)}</h3><p>${esc(e.time)}</p>${e.note ? `<p>${esc(e.note)}</p>` : ''}</div></li>`;
  };
  const events = upcomingEvents(6);
  $('home-events').innerHTML = events.slice(0, 4).map(eventRow).join('');
  $('all-events').innerHTML = events.map(eventRow).join('');

  // ---------- Sermons ----------
  const sermonCard = s => `<a class="video" href="https://www.youtube.com/watch?v=${s.video}" target="_blank" rel="noopener" aria-label="Watch ${esc(s.title)} on YouTube"><img src="https://i.ytimg.com/vi/${s.video}/mqdefault.jpg" alt="" loading="lazy"></a>
    <h3>${esc(s.title)}</h3><p>${longDate(s.date)}</p>${s.detail ? `<p>${esc(s.detail)}</p>` : ''}`;
  function showSermons() {
    const q = $('sermon-search').value.trim().toLowerCase();
    const found = SERMONS.filter(s => `${s.title} ${s.detail || ''} ${longDate(s.date)}`.toLowerCase().includes(q));
    $('sermon-count').textContent = found.length ? `${found.length} ${found.length === 1 ? 'video' : 'videos'}` : 'No sermons match. Try a shorter word.';
    const direction = $('sermon-order').value === 'oldest' ? 1 : -1;
    found.sort((a, b) => direction * a.date.localeCompare(b.date));
    $('all-sermons').innerHTML = found.map(s => `<li><time datetime="${s.date}">${longDate(s.date)}</time>
      <div><a href="https://www.youtube.com/watch?v=${s.video}" target="_blank" rel="noopener">${esc(s.title)}</a>${s.detail ? `<p>${esc(s.detail)}</p>` : ''}</div></li>`).join('');
  }
  $('sermon-order').addEventListener('change', showSermons);
  $('home-sermon').innerHTML = sermonCard(SERMONS[0]);
  $('sermon-search').addEventListener('input', showSermons);
  showSermons();

  // ---------- Programs and registration ----------
  const programCard = p => `<article><h3>${esc(p.name)}</h3><p class="when">${esc(p.when)}</p><p>${esc(p.about)}</p><button class="button" data-signup="${p.id}" aria-label="Register for ${esc(p.name)}">Register</button></article>`;
  const groups = ['Everyone', ...new Set(PROGRAMS.map(p => p.group))];
  function showPrograms(group) {
    $('program-filters').innerHTML = groups.map(g => `<button type="button" aria-pressed="${g === group}" data-group="${g}">${g}</button>`).join('');
    $('all-programs').innerHTML = PROGRAMS.filter(p => group === 'Everyone' || p.group === group).map(programCard).join('');
  }
  showPrograms('Everyone');
  $('home-programs').innerHTML = PROGRAMS.filter(p => p.featured).map(programCard).join('');
  $('program-filters').addEventListener('click', e => {
    const g = e.target.dataset.group; if (!g) return;
    showPrograms(g);
    document.querySelector(`[data-group="${g}"]`).focus();
  });

  document.addEventListener('click', e => {
    const id = e.target.dataset && e.target.dataset.signup; if (!id) return;
    const p = PROGRAMS.find(x => x.id === id);
    $('signup-form').reset();
    $('signup-title').textContent = p.name;
    $('signup-when').textContent = p.when;
    $('signup-child').hidden = p.group !== 'Children and youth';
    $('signup-child-name').required = p.group === 'Children and youth';
    $('signup-result').textContent = '';
    $('signup-send').hidden = false;
    $('signup').showModal();
  });
  $('signup-close').addEventListener('click', () => $('signup').close());
  $('signup-form').addEventListener('submit', e => {
    e.preventDefault();
    $('signup-result').textContent = 'This is a preview, so nothing was sent. On the finished site you would get a confirmation email and the church office would see your registration.';
    $('signup-send').hidden = true;
  });

  // ---------- Giving ----------
  $('give-amounts').innerHTML = [25, 50, 100, 250].map((n, i) => `<label><input type="radio" name="amount" value="${n}" ${i === 1 ? 'checked' : ''}> $${n}</label>`).join('');
  $('give-other').addEventListener('input', () => {
    if ($('give-other').value) document.querySelectorAll('[name=amount]').forEach(r => { r.checked = false; });
  });
  $('give-amounts').addEventListener('change', () => { $('give-other').value = ''; });
  $('give-form').addEventListener('submit', e => {
    e.preventDefault();
    const picked = document.querySelector('[name=amount]:checked');
    const amount = Number($('give-other').value || (picked && picked.value));
    $('give-result').textContent = amount
      ? `Preview only, nothing was charged. Next you would enter payment details for $${amount.toFixed(2)}${$('give-often').value} to ${$('give-fund').value}.`
      : 'Choose an amount or enter your own.';
  });

  // ---------- Contact ----------
  $('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    $('contact-result').textContent = 'This is a preview, so your message was not sent. To reach us today, call 440-992-9836.';
  });

  // ---------- News and the posting demonstration ----------
  $('all-news').innerHTML = NEWS.map(n => `<article><h2>${esc(n.title)}</h2><p>${esc(n.body)}</p></article>`).join('');
  const networks = [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['x', 'X']];
  function previewPost() {
    const text = `${$('post-title').value}\n${$('post-body').value}`;
    const photo = $('post-photo').checked;
    $('post-previews').innerHTML = networks.filter(([id]) => $(`to-${id}`).checked).map(([id, name]) => {
      let body = text, warn = '';
      if (id === 'x' && text.length > 250) { body = `${text.slice(0, 247)}...`; warn = 'Shortened to fit X, with a link to the full post.'; }
      if (id === 'instagram' && !photo) warn = 'Instagram needs a photo, so this will be skipped.';
      return `<div class="post"><h3>${name}</h3><p>${esc(body)}</p>${warn ? `<p class="warn">${warn}</p>` : ''}</div>`;
    }).join('') || '<p>This will appear on the website only.</p>';
  }
  $('post-form').addEventListener('input', () => { $('post-result').textContent = ''; previewPost(); });
  $('post-form').addEventListener('submit', e => {
    e.preventDefault();
    const sent = networks.filter(([id]) => $(`to-${id}`).checked && (id !== 'instagram' || $('post-photo').checked)).map(n => n[1]);
    $('post-result').textContent = `Preview only, nothing was posted. This would go to: ${['the website', ...sent].join(', ')}.`;
  });
  previewPost();

  // ---------- Page switching ----------
  const menu = $('menu'), menuButton = $('menu-button');
  const setMenu = open => { menu.classList.toggle('open', open); menuButton.setAttribute('aria-expanded', open); };
  menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  const pages = [...document.querySelectorAll('[data-page]')];
  function route(first) {
    if (location.hash && !location.hash.startsWith('#/')) return; // e.g. the skip link
    const wanted = location.hash.slice(2);
    const page = pages.find(p => p.dataset.page === wanted) || pages[0];
    pages.forEach(p => { p.hidden = p !== page; });
    menu.querySelectorAll('a').forEach(a => {
      if (a.getAttribute('href') === `#/${page.dataset.page}`) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    setMenu(false);
    const name = 'First Baptist Church of Ashtabula';
    document.title = page.dataset.page ? `${page.querySelector('h1').textContent} | ${name}` : name;
    if (first !== true) { window.scrollTo(0, 0); $('main').focus({ preventScroll: true }); }
  }
  window.addEventListener('hashchange', route);
  route(true);
}
