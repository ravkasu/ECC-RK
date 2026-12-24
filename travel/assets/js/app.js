// Pages: #home, #trip-<id>, #compare, #planner. Everything is drawn from data/.
{
  const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = u => /^https:\/\//i.test(u || '') ? u : '';
  const photoUrl = u => /^assets\/photos\/[\w.-]+$/.test(u || '') ? u : safeUrl(u);
  const rupee = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { origin, categories, themes, cities, packing } = SITE;
  const view = $('#view'), modal = new bootstrap.Modal('#placeModal');
  let live = null; // the map on screen

  // ---------- saved choices (this browser only) ----------
  const KEY = 'hydtrips.v1';
  const store = { people: 2, hearts: [], start: {}, rates: {}, ticks: {}, days: {}, mine: [], draft: null, compare: ['andaman', 'goa', 'kerala'] };
  try { Object.assign(store, JSON.parse(localStorage.getItem(KEY)) || {}); } catch { /* first visit, or storage is off */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch { /* still works, just not remembered */ } };

  const isAbroad = t => !!t.visa;
  const all = () => [...TRIPS, ...store.mine];
  const find = id => all().find(t => t.id === id);
  const short = t => t.short || t.name;
  const airAt = t => t.paths?.flight || t.paths?.train?.to || [t.stops.at(-1).lat, t.stops.at(-1).lng];
  const distance = t => TripMap.km(origin.air, airAt(t));

  // Trip length. Fewer days drop the days in `shorter`, more days bring in the ones in `longer`.
  const least = t => t.days - (t.shorter?.length || 0), most = t => t.days + (t.longer?.length || 0);
  const span = t => least(t) < most(t) ? `${least(t)} to ${most(t)} days` : plural(t.days, 'day');
  function sized(t, want = store.days[t.id] ?? t.days) {
    const n = Math.min(most(t), Math.max(least(t), want));
    if (n === t.days || t.mine) return t;
    const cut = (t.shorter || []).slice(0, Math.max(0, t.days - n)), add = (t.longer || []).slice(0, Math.max(0, n - t.days)), plan = [], stops = [], added = [];
    const put = (title, list) => { plan.push(title); stops.push(...list.map(s => ({ ...s, day: plan.length }))); };
    t.plan.forEach((title, i) => {
      if (!cut.some(c => c.day === i + 1)) put(title, t.stops.filter(s => +s.day === i + 1));
      add.filter(x => x.after === i + 1).forEach(x => { put(x.title, x.stops); added.push(plan.length); });
    });
    const last = cut.findLast(c => c.last)?.last; if (last) plan[plan.length - 1] = last;
    const extra = add.flatMap(x => x.stops);
    return { ...t, days: n, nights: n - 1, plan, stops, added, route: cut.findLast(c => c.route)?.route || t.route, mode: extra.length ? 'Plus ' + extra.map(s => s.dock).join(', ') : t.mode,
      budget: t.budget.filter(r => !r.stop || stops.some(s => s.id === r.stop)) };
  }

  let toastTimer;
  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 3200); }

  // ---------- shared pieces ----------
  // The illustration shows first. A real photo fades in over it only if it loads.
  const pic = (o, alt = '') => `<span class="pic d-block">${Scenes.svg(o.scene)}${photoUrl(o.photo) ? `<img src="${esc(o.photo)}" alt="${esc(alt)}" loading="lazy" referrerpolicy="no-referrer">` : ''}</span>`;
  document.addEventListener('load', e => { if (e.target.matches?.('.pic img')) { e.target.classList.add('ok'); const tag = e.target.closest('.stage-card')?.querySelector('.tag'); if (tag) tag.textContent = tag.dataset.photo; } }, true);
  document.addEventListener('error', e => { if (e.target.matches?.('.pic img')) e.target.remove(); }, true);

  // ---------- budget ----------
  const units = { person: 'per person', 'room-night': 'per room, per night', day: 'per day, shared', group: 'for the group', 'person-day': 'per person, per day' };
  const rowsOf = t => [{ id: 'fare', label: t.paths?.flight ? 'Flights, return' : 'Travel, return', rate: null, per: 'person' }, { id: 'meals', label: 'Food', rate: null, per: 'person-day' }, ...(t.budget || [])].sort((a, b) => (b.rate != null) - (a.rate != null));
  const rateOf = (t, r) => { const v = store.rates[t.id]?.[r.id]; return v === undefined ? r.rate : v; };
  function times(t, per) {
    const n = store.people, rooms = Math.ceil(n / 2);
    return { person: n, 'room-night': rooms * t.nights, day: t.days, group: 1, 'person-day': n * t.days }[per] || 1;
  }
  function cost(t) {
    let sum = 0; const missing = [];
    rowsOf(t).forEach(r => { const v = rateOf(t, r); v == null ? missing.push(r.label.split(',')[0].split(' (')[0]) : sum += v * times(t, r.per); });
    return { sum, missing };
  }

  // ---------- place window ----------
  let mTrip, mId;
  function openPlace(t, id) {
    const i = t.stops.findIndex(s => s.id === id), s = t.stops[i]; if (!s) return;
    mTrip = t; mId = id;
    const cat = categories[s.cat] || categories.places, q = s.map || `${s.lat},${s.lng}`;
    $('#mDot').style.background = cat.color; $('#mTitle').textContent = s.name; $('#mSub').textContent = `Day ${s.day}${s.sub ? ' · ' + s.sub : ''}`;
    $('#mStage').style.transform = '';
    $('#mStage').innerHTML = pic(s, s.name) + `<div class="cap"><span>${esc(s.caption || s.name)}</span><span class="tag" data-photo="${s.stock ? 'Stock photo' : 'Photo'}">Illustration</span></div>`;
    $('#mActions').innerHTML = `<a class="btnx main" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}"><i class="bi bi-geo-alt-fill"></i> Google Maps</a>` +
      (s.links || []).filter(l => safeUrl(l.url)).map(l => `<a class="btnx" target="_blank" rel="noopener noreferrer" href="${esc(l.url)}"><i class="bi bi-${esc(l.icon || 'link-45deg')}"></i> ${esc(l.label)}</a>`).join('');
    $('#mNotes').innerHTML = (s.notes || []).map(n => `<div><b>${esc(n.h)}</b>${n.badge ? `<em>${esc(n.badge)}</em>` : ''}<p>${esc(n.t)}</p></div>`).join('') || '<p>No notes for this stop yet.</p>';
    [['#mPrev', t.stops[i - 1]], ['#mNext', t.stops[i + 1]]].forEach(([b, x]) => { $(b).disabled = !x; $(b + ' span').textContent = x ? (x.dock || x.name) : ''; $(b).onclick = () => goStop(t, x.id); });
    $('.modal-body').scrollTop = 0;
    modal.show();
  }
  function goStop(t, id) {
    const s = t.stops.find(x => x.id === id);
    $$('.dock button').forEach(b => { const on = b.dataset.id === id; on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); if (on) b.parentNode.scrollTo({ left: b.offsetLeft - 120, behavior: calm ? 'auto' : 'smooth' }); });
    if (live && $('.hero')) live.go([s.lat, s.lng], TripMap.km([s.lat, s.lng], origin.air) < 40 ? 10 : 13);
    openPlace(t, id);
  }
  // Photo tilts with the pointer.
  const stage = $('#mStage');
  stage.addEventListener('pointermove', e => {
    if (calm) return;
    const r = stage.parentNode.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    stage.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 15}deg)`;
  });
  stage.addEventListener('pointerleave', () => stage.style.transform = '');

  // ---------- place search ----------
  async function locate(q) {
    q = q.trim(); if (!q) return null;
    const hit = Object.keys(cities).find(c => c.toLowerCase() === q.toLowerCase());
    if (hit) return { name: hit, at: cities[hit] };
    const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`);
    if (!r.ok) throw new Error('lookup');
    const [d] = await r.json();
    return d ? { name: d.name || d.display_name.split(',')[0], full: d.display_name, at: [+d.lat, +d.lon] } : null;
  }
  const slug = s => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'trip';

  function build(d) {
    return {
      id: d.id, name: d.name || d.city, mine: true, days: d.days, nights: Math.max(0, d.days - 1), scene: 'city', themes: [],
      blurb: `Your own plan from Hyderabad to ${d.city}.`, route: `HYD → ${d.city}`, mode: d.far ? 'Flight or train' : 'Road or train',
      food: ['Not planned yet', 'Add food stops in the planner'], gear: ['Photo ID', 'Offline maps, power bank'], center: d.at,
      paths: { flight: d.at },
      stops: [{ id: 'start', name: 'Hyderabad', sub: 'Start', dock: 'HYD', day: 1, cat: 'transit', emoji: '✈️', lat: origin.air[0], lng: origin.air[1], scene: 'airport', caption: `Hyderabad to ${d.city}`, map: 'Rajiv Gandhi International Airport Hyderabad',
        links: [{ label: 'Search flights', icon: 'airplane-fill', url: `https://www.google.com/travel/flights?q=${encodeURIComponent(`Flights to ${d.city} from HYD`)}` }], notes: [{ h: 'Getting there', t: `About ${TripMap.km(origin.air, d.at).toLocaleString('en-IN')} km from Hyderabad in a straight line.` }] },
      ...(d.stops.length ? d.stops : [{ id: 'dest', name: d.city, sub: 'Destination', day: 1, cat: 'places', lat: d.at[0], lng: d.at[1] }]).map(s => ({
        ...s, dock: s.name.slice(0, 22), scene: { food: 'food', hotels: 'hotel', transit: 'airport', essentials: 'gear' }[s.cat] || 'city', emoji: categories[s.cat]?.emoji, caption: s.name, map: `${s.name} ${d.city}`,
        links: [{ label: 'Things to do', icon: 'compass', url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('best places to visit in ' + d.city)}` }],
        notes: s.note ? [{ h: 'Your note', t: s.note }] : []
      })).sort((a, b) => a.day - b.day)],
      plan: Array.from({ length: d.days }, (_, i) => i === 0 ? `Travel to ${d.city}` : i === d.days - 1 ? 'Travel home' : `${d.city}, day ${i + 1}`),
      budget: [{ id: 'stay', label: 'Hotel', rate: null, per: 'room-night' }, { id: 'local', label: 'Local transport', rate: null, per: 'day' }], pack: [], checks: []
    };
  }
  const blankDraft = () => ({ id: '', name: '', city: '', at: null, days: 3, stops: [] });
  function saveDraft(d) {
    if (!d.id) { let id = 'my-' + slug(d.name || d.city), n = 2; while (find(id)) id = 'my-' + slug(d.name || d.city) + '-' + n++; d.id = id; }
    d.far = TripMap.km(origin.air, d.at) > 400;
    const t = build(d); t.draft = JSON.parse(JSON.stringify(d));
    const i = store.mine.findIndex(x => x.id === d.id); i < 0 ? store.mine.push(t) : store.mine[i] = t; save(); foot(); return t;
  }
  async function quickRoute(q, say) {
    if (!q.trim()) return say('Type a city first.');
    const known = all().find(t => [t.name, short(t)].some(n => n.toLowerCase() === q.trim().toLowerCase()));
    if (known) return location.hash = 'trip-' + known.id;
    say('Finding the place…');
    try {
      const hit = await locate(q);
      if (!hit) return say(`Couldn’t find “${q}”. Check the spelling or add the state.`);
      const t = saveDraft({ ...blankDraft(), city: hit.name, name: hit.name, at: hit.at });
      location.hash = 'trip-' + t.id; toast(`Route to ${hit.name} saved under your trips.`);
    } catch { say('The online place search isn’t reachable here. Choose a city from the list instead.'); }
  }

  // ---------- map with its buttons ----------
  function startMap(el) {
    live = TripMap.create(el, { onTilesBlocked: () => {
      const b = $('#layer'), n = $('.mapnote'); if (b) b.hidden = true; if (n) n.hidden = false;
    } });
    $('#layer')?.addEventListener('click', e => { const sat = live.toggleSatellite(); e.currentTarget.closest('.hero').classList.toggle('sat', sat); e.currentTarget.querySelector('span').textContent = sat ? 'Street map' : 'Satellite'; });
    return live;
  }
  const layerBtn = `<button class="tool" id="layer" type="button" aria-label="Switch map style"><i class="bi bi-layers-fill"></i><span>Satellite</span></button><p class="mapnote" hidden>Outline map. Street and satellite views need the full site with internet.</p>`;
  const wide = () => innerWidth > 640;

  // ---------- home ----------
  const filt = { scope: 'india', theme: 'all', q: '', sort: 'near' };
  const tripCard = t => `<article class="trip">${pic(t)}${isAbroad(t) ? '<span class="vtag"><i class="bi bi-passport-fill"></i>Visa on arrival</span>' : ''}<button class="heart" type="button" data-heart="${esc(t.id)}" aria-pressed="${store.hearts.includes(t.id)}" aria-label="Save ${esc(t.name)}"><i class="bi bi-heart${store.hearts.includes(t.id) ? '-fill' : ''}"></i></button>
        <h3><a href="#trip-${esc(t.id)}">${esc(t.name)}</a></h3><p>${esc(t.blurb)}</p><div class="facts"><span><i class="bi bi-calendar3"></i>${span(t)}</span><span><i class="bi bi-signpost-split-fill"></i>${distance(t).toLocaleString('en-IN')} km</span>${isAbroad(t) ? `<span><i class="bi bi-passport"></i>${esc(t.visa.fee)}</span>` : `<span><i class="bi bi-geo-alt-fill"></i>${plural(t.stops.length, 'stop')}</span>`}</div></article>`;
  const toggleHeart = id => { store.hearts = store.hearts.includes(id) ? store.hearts.filter(x => x !== id) : [...store.hearts, id]; save(); };
  function home() {
    document.title = 'HydTrips';
    const chips = [['all', 'All trips', 'grid-fill'], ['beach', themes.beach, 'umbrella-fill'], ['hills', themes.hills, 'triangle-fill'], ['heritage', themes.heritage, 'bank2'], ['water', themes.water, 'water'], ['short', '4 days or less', 'calendar3'], ['saved', 'Saved', 'heart-fill']];
    view.innerHTML = `
    <section class="hero" aria-label="Map of all trips"><div class="map" id="map"></div>
      <div class="hud"><div class="left">
        <div class="panel hero-title"><h1>Where to from Hyderabad?</h1><p>Pick a trip on the map to see its route, day plan, stops and budget.</p></div>
        <label class="pill"><i class="bi bi-search" aria-hidden="true"></i><span class="visually-hidden">Search trips and places</span><input id="q" type="search" placeholder="Search trips, beaches, forts…" value="${esc(filt.q)}"></label>
        <div class="scope" role="group" aria-label="Where"><button type="button" data-scope="india" aria-pressed="${filt.scope === 'india'}">In India</button><button type="button" data-scope="voa" aria-pressed="${filt.scope === 'voa'}"><i class="bi bi-passport-fill"></i> Visa on arrival</button></div>
        <div class="chips" role="group" aria-label="Filter trips">${chips.map(([k, l, i]) => `<button class="chip" type="button" data-theme="${k}" aria-pressed="${filt.theme === k}"><i class="bi bi-${i}"></i>${l}</button>`).join('')}</div>
      </div><div class="right">${layerBtn}</div></div>
      <nav class="dock" aria-label="Trips"></nav></section>
    <section class="band wide" id="list"><div class="head"><div><h2 id="count"></h2></div>
      <label class="fields"><span class="visually-hidden">Sort trips</span><select id="sort"><option value="near">Nearest first</option><option value="short">Shortest first</option><option value="name">A to Z</option></select></label></div>
      <p class="hint" id="scopeNote"></p><div class="trips"></div></section>
    <section class="blue band"><div class="wide"><div><h2>Going somewhere else?</h2><p>Type a city to get a route from Hyderabad, then add your own stops.</p></div>
      <div><form id="go"><label class="visually-hidden" for="city">City</label><input id="city" list="cityList" placeholder="Udaipur, Ooty, Shillong…" autocomplete="off"><button class="btnx">Build route</button></form><p id="goMsg" role="status"></p></div></div></section>${cityList()}`;
    const m = startMap($('#map')); const marks = {}, paths = {};
    all().forEach(t => {
      const a = airAt(t);
      paths[t.id] = m.line(TripMap.arc(origin.air, a, t.paths?.via), '#1a73e8', { weight: 2.5, dash: '7 8', halo: false });
      marks[t.id] = L.marker(t.center || a, { icon: m.icon(`<div class="tripin${t.labelLeft ? ' flip' : ''}"><b>${Scenes.svg(t.scene)}</b>${esc(short(t))}</div>`, [0, 0], [0, 0]), title: t.name, alt: t.name, riseOnHover: true }).on('click', () => location.hash = 'trip-' + t.id).addTo(m.pins);
    });
    L.marker(origin.air, { icon: m.icon('<div class="pin" style="background:#202124"><span>🏠</span></div>', [36, 36], [18, 40]), title: 'Hyderabad', alt: 'Hyderabad', interactive: false, keyboard: false }).addTo(m.pins);
    let planes = [];
    const fly = () => {
      planes.forEach(stop => stop());
      planes = (filt.scope === 'voa' ? (wide() ? ['bali', 'zanzibar'] : []) : ['andaman', 'jaipur']).map(find).filter(Boolean).map((t, i) => m.vehicle(TripMap.arc(origin.air, airAt(t)), '✈️', '#1a73e8', 11000 + i * 2000));
    };
    fly();
    const inScope = t => isAbroad(t) === (filt.scope === 'voa');
    const frame = move => m.fit(all().filter(inScope).map(t => t.center || airAt(t)).concat([origin.air]), wide() ? { tl: [innerWidth > 1000 ? (filt.scope === 'voa' ? 330 : 470) : 60, innerWidth > 1000 ? 50 : 290], br: [130, 100] } : { tl: [62, 220], br: [80, 100] }, move);
    frame(false);

    const draw = () => {
      const q = filt.q.trim().toLowerCase();
      const list = all().filter(t => (q || filt.theme === 'saved' || inScope(t)) && (filt.theme === 'all' || (filt.theme === 'short' ? least(t) <= 4 : filt.theme === 'saved' ? store.hearts.includes(t.id) : t.themes.includes(filt.theme))) &&
        (!q || [t.name, short(t), t.blurb, ...t.stops.filter(s => s.id !== 'hyd').concat((t.longer || []).flatMap(x => x.stops)).map(s => s.name + ' ' + (s.sub || ''))].join(' ').toLowerCase().includes(q)))
        .sort({ near: (a, b) => distance(a) - distance(b), short: (a, b) => a.days - b.days, name: (a, b) => a.name.localeCompare(b.name) }[filt.sort]);
      $('#count').textContent = list.length ? `${plural(list.length, 'trip')} ${q || filt.theme === 'saved' ? 'found' : filt.scope === 'voa' ? 'with visa on arrival' : 'ready to open'}` : 'No matching trips';
      $('.trips').innerHTML = list.map(tripCard).join('') ||
        `<div class="empty"><p>${filt.theme === 'saved' ? 'Tap the heart on a trip to keep it here.' : 'Nothing matches that search and filter.'}</p><button class="btnx mt-3" type="button" id="reset">Show all trips</button></div>`;
      $('#scopeNote').innerHTML = filt.scope === 'voa' ? `For ordinary Indian passports, checked ${esc(VISA.checked)}. <a href="#visa">See the visa rules</a>` : '';
      $('.dock').innerHTML = list.map(t => `<button type="button" data-go="${esc(t.id)}">${esc(short(t))}<span style="font-weight:400">${plural(t.days, 'day')}</span></button>`).join('') || '<span class="p-2">No matching trips</span>';
      const everywhere = q || filt.theme === 'saved';
      all().forEach(t => {
        const on = list.includes(t), show = on || (!everywhere && inScope(t)), pin = marks[t.id].getElement();
        if (pin) { pin.style.display = show ? '' : 'none'; pin.firstChild.classList.toggle('off', !on); }
        paths[t.id].setStyle({ opacity: show ? 1 : 0 });
      });
    };
    draw(); $('#sort').value = filt.sort;
    $('#q').addEventListener('input', e => { filt.q = e.target.value; draw(); });
    $('#q').addEventListener('keydown', e => { if (e.key === 'Enter') $('#list').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });
    $('#sort').addEventListener('change', e => { filt.sort = e.target.value; draw(); });
    view.onclick = e => {
      const sc = e.target.closest('[data-scope]'), c = e.target.closest('[data-theme]'), h = e.target.closest('[data-heart]'), g = e.target.closest('[data-go]');
      if (sc) { filt.scope = sc.dataset.scope; $$('[data-scope]', view).forEach(b => b.setAttribute('aria-pressed', b === sc)); draw(); fly(); frame(true); }
      else if (c) { filt.theme = c.dataset.theme; $$('[data-theme]', view).forEach(b => b.setAttribute('aria-pressed', b === c)); draw(); }
      else if (h) { const id = h.dataset.heart; toggleHeart(id); draw(); $(`[data-heart="${CSS.escape(id)}"]`)?.focus(); }
      else if (g) location.hash = 'trip-' + g.dataset.go;
      else if (e.target.id === 'reset') { filt.theme = 'all'; filt.q = ''; $('#q').value = ''; $$('[data-theme]', view).forEach(b => b.setAttribute('aria-pressed', b.dataset.theme === 'all')); draw(); }
    };
    $('#go').addEventListener('submit', e => { e.preventDefault(); quickRoute($('#city').value, s => $('#goMsg').textContent = s); });
  }
  const cityList = () => `<datalist id="cityList">${Object.keys(cities).map(c => `<option value="${esc(c)}">`).join('')}</datalist>`;

  // ---------- one trip ----------
  function trip(id, zoomed = false) {
    const base = find(id); if (!base) return location.replace('#home');
    const t = sized(base), next = t.mine ? null : t.days < base.days ? base.shorter[base.days - t.days - 1] : base.longer?.[t.days - base.days];
    const nextStops = next && (next.stops || base.stops.filter(s => +s.day === next.day)).map(s => s.name).join(' and ');
    const stepper = `<span class="step" role="group" aria-label="Trip length"><button type="button" data-step="-1" aria-label="One day less" ${t.days <= least(base) ? 'disabled' : ''}><i class="bi bi-dash-lg"></i></button><b>${plural(t.days, 'day')}</b><button type="button" data-step="1" aria-label="One day more" ${t.days >= most(base) ? 'disabled' : ''}><i class="bi bi-plus-lg"></i></button></span>`;
    document.title = `${t.name} · HydTrips`;
    const cats = Object.keys(categories).filter(c => t.stops.some(s => s.cat === c));
    const stay = (t.budget || []).find(r => r.per === 'room-night' && r.rate);
    const dayOpen = d => { const s = store.start[t.id]; if (!s) return ''; const [y, m, dd] = s.split('-').map(Number); return new Date(y, m - 1, dd + d - 1).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }); };
    const others = TRIPS.filter(x => x.id !== t.id && isAbroad(x) === isAbroad(t) && x.themes.some(k => !t.themes.length || t.themes.includes(k))).sort((a, b) => Math.abs(a.days - t.days) - Math.abs(b.days - t.days)).slice(0, 3);
    let last = 0;
    view.innerHTML = `
    <section class="hero" aria-label="Trip map"><div class="map" id="map"></div>
      <div class="hud"><div class="left">
        <h1 class="visually-hidden">Hyderabad to ${esc(t.name)}</h1>
        <div class="pill"><i class="bi bi-geo-alt-fill" style="color:var(--red)" aria-hidden="true"></i><label class="visually-hidden" for="dest">Destination</label><select id="dest">${[['In India', x => !isAbroad(x) && !x.mine], ['Visa on arrival', isAbroad], ['Your trips', x => x.mine]].map(([g, f]) => { const l = all().filter(f); return l.length ? `<optgroup label="${g}">${l.map(x => `<option value="${esc(x.id)}" ${x.id === t.id ? 'selected' : ''}>Hyderabad → ${esc(short(x))}</option>`).join('')}</optgroup>` : ''; }).join('')}</select>${t.mine ? `<small>${t.days}D / ${t.nights}N</small>` : stepper}</div>
        <div class="chips" role="group" aria-label="Filter map pins"><button class="chip" type="button" data-cat="all" aria-pressed="true"><i class="bi bi-grid-fill"></i>All ${t.stops.length}</button>${cats.map(c => `<button class="chip" type="button" data-cat="${c}" aria-pressed="false"><i class="bi bi-${categories[c].icon}" style="color:${categories[c].color}"></i>${categories[c].label}</button>`).join('')}</div>
      </div><div class="right">
        <form class="pill citybox" id="go"><label class="visually-hidden" for="city">Another city from Hyderabad</label><input id="city" list="cityList" placeholder="Any other city…" style="width:150px" autocomplete="off"><button class="ico" aria-label="Build route"><i class="bi bi-search"></i></button></form>
        <button class="tool" type="button" id="zoomBtn"><i class="bi bi-arrows-angle-contract"></i><span>Zoom to stops</span></button>${layerBtn}</div></div>
      <nav class="dock" aria-label="Stops in order">${t.stops.map(s => { const d = s.day !== last ? `<span class="day" style="background:${TripMap.dayColor(s.day)}">Day ${+s.day}</span>` : ''; last = s.day; return d + `<button type="button" data-id="${esc(s.id)}">${esc(s.emoji || '📍')} ${esc(s.dock || s.name)}</button>`; }).join('')}</nav></section>

    <section class="wide"><div class="stats">
      <div><span>Route</span><b>${esc(t.route)}</b><span>${esc(t.mode)}</span></div>
      <div><span>Stay</span><b>${stay ? `From ${rupee(stay.rate)} a night` : 'No rate added yet'}</b><span>${stay ? 'Sample rate, not a live price' : 'Add yours in the budget'}</span></div>
      <div><span>Food</span><b>${esc(t.food[0])}</b><span>${esc(t.food[1])}</span></div>
      <div><span>Carry</span><b>${esc(t.gear[0])}</b><span>${esc(t.gear[1])}</span></div></div>
      <div class="jump">${[...(t.visa ? [['visaSec', 'Visa']] : []), ['daysSec', 'Day plan'], ['placesSec', 'Places'], ['budgetSec', 'Budget'], ['packSec', 'Packing']].map(([i, l]) => `<button class="chip" type="button" data-jump="${i}">${l}</button>`).join('')}${t.mine ? `<button class="chip" type="button" id="edit"><i class="bi bi-pencil-fill"></i>Edit this trip</button>` : ''}</div></section>

    ${t.visa ? `<section class="band wide" id="visaSec" style="padding-bottom:0">${visaBox(t)}</section>` : ''}
    <section class="band wide" id="daysSec"><div class="head"><div><h2>${plural(t.days, 'day')}, start to finish</h2><p class="lead">${esc(t.blurb)}</p></div>
      <div class="fields">${t.mine ? '' : `<div class="f">Trip length ${stepper}</div>`}<label>Start date <input type="date" id="start" value="${esc(store.start[t.id] || '')}"></label></div></div>
      <div class="days">${t.plan.map((p, i) => `<div class="dayrow" style="--c:${TripMap.dayColor(i + 1)}"><div class="n"><b>Day ${i + 1}</b><span data-day="${i + 1}">${dayOpen(i + 1)}</span></div><div class="t"><h3>${esc(p)}${t.added?.includes(i + 1) ? '<em>Added day</em>' : ''}</h3><div class="legs">${t.stops.filter(s => +s.day === i + 1).map(s => `<button type="button" data-id="${esc(s.id)}">${pic({ scene: s.scene })}<span><b>${esc(s.name)}</b><small>${esc(s.sub || categories[s.cat]?.label)}</small></span></button>`).join('')}</div></div></div>`).join('')}</div>
      ${next ? `<div class="oneMore"><div><b>Have one more day?</b><p>Add ${esc(nextStops)}.</p></div><button class="btnx main" type="button" data-step="1"><i class="bi bi-plus-lg"></i> Make it ${t.days + 1} days</button></div>` : ''}</section>

    <section class="soft band" id="placesSec"><div class="wide"><div class="head"><div><h2>Every stop, up close</h2><p class="lead">Open one for tips, prices and links. The map moves there too.</p></div>
      <label class="pill" style="box-shadow:none;border:1px solid var(--line)"><i class="bi bi-search" aria-hidden="true"></i><span class="visually-hidden">Search stops</span><input id="pq" type="search" placeholder="Search stops"></label></div>
      <div class="places"></div></div></section>

    <section class="band wide two"><div id="budgetSec"><h2>What it could cost</h2><p class="lead">Starting rates are filled in where the plan has them. Type your own over any number. Change the number of travellers at the top of the page.</p><div id="budget"></div></div>
      <div id="packSec"><h2>Before you go</h2><div class="bar"><i></i></div><p class="hint" id="packN"></p><div class="ticks">${[...(t.pack || []), ...packing].map((p, i) => `<label><input type="checkbox" id="tick${i}" data-tick="${esc(p)}" ${store.ticks[t.id]?.includes(p) ? 'checked' : ''}><span>${esc(p)}</span></label>`).join('')}</div>
      ${t.checks?.length ? `<div class="warn"><h3>Check before you book</h3><ul>${t.checks.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>` : ''}</div></section>

    ${others.length ? `<section class="soft band"><div class="wide"><div class="head"><h2>Similar trips</h2></div><div class="nextt">${others.map(o => `<article class="trip">${pic(o)}<h3><a href="#trip-${esc(o.id)}">${esc(o.name)}</a></h3><p>${plural(o.days, 'day')}, ${distance(o).toLocaleString('en-IN')} km from Hyderabad</p></article>`).join('')}</div></div></section>` : ''}${cityList()}`;

    const m = startMap($('#map')), pins = m.trip(t, esc, x => goStop(t, x));
    const local = t.stops.filter(s => TripMap.km([s.lat, s.lng], origin.air) > 60).map(s => [s.lat, s.lng]);
    const full = [origin.air, ...local], pad = wide() ? { tl: [60, 130], br: [90, 110] } : { tl: [40, 130], br: [70, 110] };
    let near = zoomed;
    const zoom = move => { m.fit(near ? local : full, pad, move); $('#zoomBtn span').textContent = near ? 'Full route' : 'Zoom to stops'; $('#zoomBtn i').className = 'bi bi-arrows-angle-' + (near ? 'expand' : 'contract'); };
    zoom(false);
    $('#zoomBtn').addEventListener('click', () => { near = !near; zoom(true); });
    // Changing the length redraws the page in place, with the map on the stops so new pins are easy to see.
    const resize = (by, btn) => {
      const spot = $$('[data-step]').indexOf(btn), top = scrollY, before = t.stops.map(s => s.id);
      store.days[t.id] = t.days + by; save(); live.destroy(); trip(id, true); window.scrollTo(0, top);
      const b = $$('[data-step]')[spot]; (b && !b.disabled ? b : $$('[data-step]').find(x => !x.disabled))?.focus({ preventScroll: true });
      const now = sized(base).stops, fresh = now.filter(s => !before.includes(s.id)), gone = t.stops.filter(s => !now.some(x => x.id === s.id));
      toast(`${plural(t.days + by, 'day')}. ${fresh.length ? 'Added ' + fresh.map(s => s.name).join(' and ') : 'Left out ' + gone.map(s => s.name).join(' and ')}.`);
    };

    let cat = 'all';
    const cards = () => {
      const q = $('#pq').value.trim().toLowerCase();
      const l = t.stops.filter(s => (cat === 'all' || s.cat === cat) && (!q || JSON.stringify([s.name, s.sub, s.notes]).toLowerCase().includes(q)));
      $('.places').innerHTML = l.map(s => `<button class="place" type="button" data-id="${esc(s.id)}">${pic(s)}<span class="b"><small><span class="dot" style="background:${categories[s.cat]?.color}"></span>Day ${+s.day}, ${esc((categories[s.cat]?.label || '').toLowerCase().replace('sim', 'SIM'))}</small><strong>${esc(s.name)}</strong><small>${esc(s.sub || '')}</small></span></button>`).join('') || '<div class="empty" style="background:#fff">No stop matches that.</div>';
      t.stops.forEach(s => cat === 'all' || s.cat === cat ? pins[s.id].addTo(m.pins) : m.pins.removeLayer(pins[s.id]));
    };
    cards(); $('#pq').addEventListener('input', cards);
    drawBudget(t); drawPack(t);

    $('#dest').addEventListener('change', e => location.hash = 'trip-' + e.target.value);
    $('#go').addEventListener('submit', e => { e.preventDefault(); quickRoute($('#city').value, toast); });
    $('#start').addEventListener('change', e => { store.start[t.id] = e.target.value; save(); $$('[data-day]').forEach(s => s.textContent = dayOpen(+s.dataset.day)); });
    $('#edit')?.addEventListener('click', () => { store.draft = JSON.parse(JSON.stringify(t.draft)); save(); location.hash = 'planner'; });
    view.onclick = e => {
      const s = e.target.closest('[data-id]'), c = e.target.closest('[data-cat]'), st = e.target.closest('[data-step]'), j = e.target.closest('[data-jump]');
      if (st) resize(+st.dataset.step, st);
      else if (s) goStop(t, s.dataset.id);
      else if (c) { cat = c.dataset.cat; $$('[data-cat]').forEach(b => b.setAttribute('aria-pressed', b === c)); cards(); }
      else if (j) $('#' + j.dataset.jump).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    };
    view.onchange = e => {
      const k = e.target.dataset.tick; if (!k) return;
      const l = new Set(store.ticks[t.id] || []); e.target.checked ? l.add(k) : l.delete(k); store.ticks[t.id] = [...l]; save(); drawPack(t);
    };
  }
  function drawPack(t) {
    const n = $$('[data-tick]').length, d = $$('[data-tick]:checked').length;
    $('.bar i').style.width = d / n * 100 + '%'; $('#packN').textContent = d === n ? 'All packed.' : `${d} of ${n} packed`;
  }
  function drawBudget(t) {
    $('#budget').innerHTML = rowsOf(t).map(r => { const v = rateOf(t, r); return `<div class="brow"><div><label for="r-${r.id}">${esc(r.label)}</label><small>${units[r.per]}${r.to ? `, up to ${rupee(r.to)}` : ''}${r.note ? `. ${esc(r.note)}` : ''}</small></div><div class="in">₹<input id="r-${r.id}" data-rate="${r.id}" type="number" min="0" inputmode="numeric" placeholder="Add" value="${v ?? ''}"></div><output data-out="${r.id}"></output></div>`; }).join('') + '<div class="total"><span id="who"></span><b id="sum"></b></div><p class="hint" id="miss"></p>';
    const sums = () => {
      rowsOf(t).forEach(r => { const v = rateOf(t, r), o = $(`[data-out="${r.id}"]`); o.textContent = v == null ? 'Not added' : rupee(v * times(t, r.per)); o.classList.toggle('no', v == null); });
      const c = cost(t); $('#sum').textContent = rupee(c.sum);
      $('#who').textContent = `So far, ${plural(store.people, 'traveller')}, ${plural(t.nights, 'night')}, ${plural(Math.ceil(store.people / 2), 'room')}`;
      $('#miss').textContent = c.missing.length ? `Not in this total yet: ${c.missing.map((x, i) => i ? x[0].toLowerCase() + x.slice(1) : x).join(', ')}.` : `That is ${rupee(c.sum / store.people)} each.`;
    };
    sums();
    $('#budget').oninput = e => { const k = e.target.dataset.rate; if (!k) return; (store.rates[t.id] ||= {})[k] = e.target.value === '' ? null : Math.max(0, +e.target.value || 0); save(); sums(); };
  }

  // ---------- visa ----------
  const link = s => `<a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a>`;
  function visaBox(t) {
    const v = t.visa;
    return `<div class="visa"><div><h2>Visa on arrival for Indian passports</h2><div class="vfacts"><div><span>Fee</span><b>${esc(v.fee)}</b></div><div><span>Stay</span><b>${esc(v.stay)}</b></div></div><p>${esc(v.feeNote)}</p>
      <p class="${v.strict ? 'warn' : 'vtip'}">${v.strict ? '<b>Extra checks.</b> ' : ''}${esc(v.tip)}</p></div>
      <div><h3>Have these ready</h3><ul>${v.need.map(n => `<li>${esc(n)}</li>`).join('')}</ul><p class="hint">Checked ${esc(v.checked)}. Rules change, so confirm before you book. Sources: ${v.sources.map(link).join(', ')}</p></div></div>`;
  }
  function visaPage() {
    document.title = 'Visa on arrival · HydTrips';
    const draw = () => {
      view.innerHTML = `<section class="band wide"><h1 style="font-size:clamp(1.6rem,3.4vw,2.5rem)">Visa on arrival, from Hyderabad</h1><p class="lead">For ordinary Indian passports. Checked ${esc(VISA.checked)} against the ${link(VISA.list)}, last updated ${esc(VISA.list.updated)}. Rules change quickly, so confirm with the embassy and your airline before you pay.</p>
        <div class="trips" style="margin-top:26px">${TRIPS.filter(isAbroad).map(tripCard).join('')}</div></section>
      <section class="soft band"><div class="wide"><h2>What each one asks for</h2><div class="vgrid">${TRIPS.filter(isAbroad).map(t => `<article><h3>${esc(t.country)}</h3><p><b>${esc(t.visa.fee)}</b><br>${esc(t.visa.stay)}</p><ul>${t.visa.need.map(n => `<li>${esc(n)}</li>`).join('')}</ul>${t.visa.strict ? '<p class="warn">Indian passports get extra checks. The e-visa is safer.</p>' : ''}<p class="hint">${t.visa.sources.map(link).join(', ')}</p></article>`).join('')}</div></div></section>
      <section class="band wide two"><div><h2>These are not visa on arrival</h2><p class="lead">People often assume they are. Sort these out differently.</p>${VISA.other.map(o => `<div class="vrow"><b>${esc(o.name)}</b><em>${esc(o.kind)}</em><p>${esc(o.t)} ${link(o)}</p></div>`).join('')}</div>
        <div><h2>Also on the MEA list</h2><p class="lead">MEA lists these under visa on arrival too. Their conditions have not been checked here, and some apply only in limited cases.</p><p class="more">${VISA.more.map(esc).join(', ')}.</p></div></section>`;
    };
    draw();
    view.onclick = e => { const h = e.target.closest('[data-heart]'); if (h) { toggleHeart(h.dataset.heart); draw(); $(`[data-heart="${CSS.escape(h.dataset.heart)}"]`)?.focus(); } };
  }

  // ---------- compare ----------
  function compare() {
    document.title = 'Compare trips · HydTrips';
    const draw = () => {
      const list = store.compare.map(find).filter(Boolean).map(t => sized(t)), far = Math.max(...list.map(distance), 1), long = Math.max(...list.map(t => t.days), 1);
      const row = (k, f) => `<div class="k">${k}</div>` + list.map(t => `<div>${f(t)}</div>`).join('');
      view.innerHTML = `<section class="band wide"><h1 style="font-size:clamp(2rem,4vw,2.8rem)">Compare trips</h1><p class="lead">Choose up to three.</p>
        <div class="chips my-3" style="flex-wrap:wrap" role="group" aria-label="Trips to compare">${all().map(t => `<button class="chip" type="button" data-cmp="${esc(t.id)}" aria-pressed="${store.compare.includes(t.id)}">${esc(short(t))}</button>`).join('')}</div>
        ${list.length ? `<div class="scroll"><div class="cmp" style="--n:${list.length}"><div class="k top"></div>${list.map(t => `<div class="top">${pic(t)}<a href="#trip-${esc(t.id)}">${esc(t.name)}</a></div>`).join('')}
        ${row('Length', t => `<b>${plural(t.days, 'day')}</b>${t.mine ? '' : `Can be ${span(find(t.id))}`}<div class="meter"><i style="width:${t.days / long * 100}%"></i></div>`)}
        ${row('Straight line from Hyderabad', t => `<b>${distance(t).toLocaleString('en-IN')} km</b><div class="meter"><i style="width:${distance(t) / far * 100}%"></i></div>`)}
        ${row('Getting there', t => esc(t.mode))}
        ${row(`Cost so far, ${plural(store.people, 'traveller')}`, t => { const c = cost(t); return c.sum ? `<b>${rupee(c.sum)}</b>${c.missing.length ? 'Without ' + esc(c.missing.map(x => x.toLowerCase()).join(', ')) : 'Everything included'}` : 'No prices added yet'; })}
        ${row('Visa, Indian passport', t => t.visa ? `<b>On arrival</b>${esc(t.visa.fee)}. ${esc(t.visa.stay)}` : t.mine ? 'Check before you book' : 'Not needed')}
        ${row('Good for', t => t.themes.map(k => themes[k]).join(', ') || 'Your own plan')}
        ${row('Food', t => esc(t.food.join('. ')))}${row('Main stops', t => t.stops.filter(s => s.cat === 'places').map(s => esc(s.name)).join('<br>'))}</div></div>` : '<div class="empty">Pick a trip above to start.</div>'}</section>`;
    };
    draw();
    view.onclick = e => {
      const b = e.target.closest('[data-cmp]'); if (!b) return; const id = b.dataset.cmp;
      if (store.compare.includes(id)) store.compare = store.compare.filter(x => x !== id);
      else { store.compare = store.compare.filter(find); if (store.compare.length > 2) toast(`${short(find(store.compare.shift()))} swapped out. Three is the most.`); store.compare.push(id); }
      save(); draw(); $(`[data-cmp="${CSS.escape(id)}"]`).focus();
    };
  }

  // ---------- planner ----------
  function planner() {
    document.title = 'Plan your own · HydTrips';
    const d = store.draft ||= blankDraft(); let pick = null, temp = null, first = true;
    view.innerHTML = `<section class="plan"><div class="form">
      <div><h1>${d.id ? 'Edit your trip' : 'Plan your own trip'}</h1><p class="lead">Set the destination, then add stops. It saves as you go, in this browser.</p></div>
      <form class="f" id="destForm"><label for="pcity">Destination</label><div class="withbtn"><input id="pcity" list="cityList" value="${esc(d.city)}" placeholder="Udaipur" autocomplete="off"><button class="btnx">Find</button></div><p class="hint" id="pmsg" role="status">${d.at ? '' : 'Pick from the list or type any place.'}</p></form>
      <div class="row2"><label class="f">Trip name<input id="pname" value="${esc(d.name)}" placeholder="Lakes weekend"></label><label class="f">Days<select id="pdays">${Array.from({ length: 14 }, (_, i) => `<option ${i + 1 === d.days ? 'selected' : ''}>${i + 1}</option>`).join('')}</select></label></div>
      <form id="stopForm"><fieldset id="stopSet"><legend>Add a stop</legend>
        <label class="f">Name<input id="sname" required maxlength="60" placeholder="City Palace"></label>
        <div class="row2"><label class="f">Type<select id="scat">${Object.entries(categories).map(([k, c]) => `<option value="${k}" ${k === 'places' ? 'selected' : ''}>${c.label}</option>`).join('')}</select></label><label class="f">Day<select id="sday"></select></label></div>
        <label class="f">Note<input id="snote" maxlength="240" placeholder="Opening time, booking number…"></label>
        <p class="hint" id="spot" role="status"></p><button class="btnx main">Add stop</button></fieldset></form>
      <div><h2 style="font-size:1.25rem;margin-bottom:10px" id="slab">Stops</h2><ol class="slist"></ol></div>
      <div class="fields"><button class="btnx main" type="button" id="pview"><i class="bi bi-map-fill"></i> Open trip page</button><button class="btnx" type="button" id="pcopy"><i class="bi bi-clipboard"></i> Copy as data file</button><button class="btnx" type="button" id="pnew">${d.id ? 'Start a new one' : 'Clear'}</button>${d.id ? '<button class="btnx" type="button" id="pdel"><i class="bi bi-trash3"></i> Delete trip</button>' : ''}</div>
      <p class="hint">The data file goes in the site’s data/trips folder to make this a permanent trip for everyone.</p>
    </div><div class="mapbox"><div class="map" id="map"></div></div></section>${cityList()}`;
    const m = startMap($('#map')); m.fit([[8, 70], [33, 94]], { tl: [20, 20], br: [20, 20] }, false);
    const spot = () => $('#spot').textContent = pick ? 'Spot chosen on the map.' : d.at ? 'Tap the map to set the exact spot. Otherwise the pin goes near the centre.' : 'Set the destination first.';
    const draw = (refit = true) => {
      save(); $('#stopSet').disabled = !d.at; $('#pview').disabled = $('#pcopy').disabled = !d.at;
      const keep = +$('#sday').value || 1; $('#sday').innerHTML = Array.from({ length: d.days }, (_, i) => `<option ${i + 1 === keep ? 'selected' : ''}>${i + 1}</option>`).join('');
      d.stops.forEach(s => s.day = Math.min(s.day, d.days));
      $('#slab').textContent = d.stops.length ? plural(d.stops.length, 'stop') : 'No stops yet';
      $('.slist').innerHTML = d.stops.map((s, i) => `<li><span class="dot" style="background:${categories[s.cat].color}"></span><div><b>${esc(s.name)}</b><small>Day ${+s.day}${s.note ? ', ' + esc(s.note) : ''}</small></div><button class="ico" type="button" data-up="${i}" ${i ? '' : 'disabled'} aria-label="Move ${esc(s.name)} up"><i class="bi bi-arrow-up"></i></button><button class="ico" type="button" data-rm="${i}" aria-label="Remove ${esc(s.name)}"><i class="bi bi-x-lg"></i></button></li>`).join('');
      if (d.at) {
        m.trip(build(d), esc, () => {});
        if (refit) { const pts = d.stops.length ? d.stops.map(s => [s.lat, s.lng]).concat([d.at]) : [origin.air, d.at]; m.fit(pts, { tl: [60, 60], br: [60, 60] }, !first); }
      }
      if (d.id && d.at) saveDraft(d);
      first = false; spot();
    };
    draw();
    m.map.on('click', e => { if (!d.at) return; pick = [+e.latlng.lat.toFixed(5), +e.latlng.lng.toFixed(5)]; temp?.remove(); temp = L.circleMarker(pick, { radius: 9, color: '#fff', weight: 3, fillColor: '#ea4335', fillOpacity: 1 }).addTo(m.map); spot(); });
    $('#destForm').addEventListener('submit', async e => {
      e.preventDefault(); const say = s => { const n = $('#pmsg'); if (n) n.textContent = s; }; const q = $('#pcity').value; if (!q.trim()) return say('Type a place first.');
      say('Finding the place…');
      try { const h = await locate(q); if (!h) return say('Not found. Check the spelling or add the state.'); if (!d.name || d.name === d.city) { d.name = h.name; $('#pname').value = h.name; } d.city = h.name; d.at = h.at; say(h.full || `${h.name}, ${TripMap.km(origin.air, h.at).toLocaleString('en-IN')} km from Hyderabad.`); draw(); }
      catch { say('The online place search isn’t reachable here. Choose a city from the list.'); }
    });
    $('#pname').addEventListener('input', e => { d.name = e.target.value; save(); if (d.id && d.at) saveDraft(d); });
    $('#pdays').addEventListener('change', e => { d.days = +e.target.value; draw(false); });
    $('#stopForm').addEventListener('submit', e => {
      e.preventDefault(); const name = $('#sname').value.trim(); if (!name) return;
      const n = d.stops.length, at = pick || [d.at[0] + .012 * Math.sin(n * 2.4), d.at[1] + .012 * Math.cos(n * 2.4)];
      d.stops.push({ id: 's' + Date.now().toString(36), name, cat: $('#scat').value, day: +$('#sday').value, note: $('#snote').value.trim(), sub: '', lat: at[0], lng: at[1] });
      d.stops.sort((a, b) => a.day - b.day); pick = null; temp?.remove(); $('#sname').value = $('#snote').value = ''; draw(); $('#sname').focus();
    });
    view.onclick = async e => {
      const up = e.target.closest('[data-up]'), rm = e.target.closest('[data-rm]'), b = e.target.closest('button');
      if (up) { const i = +up.dataset.up, a = d.stops[i], c = d.stops[i - 1]; [a.day, c.day] = [c.day, a.day]; d.stops[i] = c; d.stops[i - 1] = a; draw(false); }
      else if (rm) { d.stops.splice(+rm.dataset.rm, 1); draw(false); }
      else if (b?.id === 'pview') { const t = saveDraft(d); location.hash = 'trip-' + t.id; }
      else if (b?.id === 'pnew') { store.draft = null; save(); route(); }
      else if (b?.id === 'pdel') {
        if (!b.dataset.sure) { b.dataset.sure = 1; b.lastChild.textContent = ' Tap again to delete'; return; }
        store.mine = store.mine.filter(x => x.id !== d.id); store.compare = store.compare.filter(x => x !== d.id); store.draft = null; save(); foot(); toast('Trip deleted.'); route();
      } else if (b?.id === 'pcopy') {
        const t = build({ ...d, id: slug(d.name || d.city), far: TripMap.km(origin.air, d.at) > 400 }); delete t.mine;
        try { await navigator.clipboard.writeText(`TRIPS.push(${JSON.stringify(t, null, 2)});\n`); toast(`Copied. Save it as data/trips/${t.id}.js and add it to index.html.`); } catch { toast('Copying was blocked by the browser.'); }
      }
    };
  }

  // ---------- routing ----------
  function foot() { $('#footTrips').innerHTML = all().map(t => `<a href="#trip-${esc(t.id)}">${esc(t.name)}</a>`).join(''); }
  function route() {
    modal.hide(); live?.destroy(); live = null; view.onclick = view.onchange = null;
    const h = decodeURIComponent(location.hash.slice(1)) || 'home', key = h.startsWith('trip-') ? 'home' : ['compare', 'planner', 'visa'].includes(h) ? h : 'home';
    $$('[data-nav]').forEach(a => a.dataset.nav === key ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    window.scrollTo(0, 0);
    h.startsWith('trip-') ? trip(h.slice(5)) : h === 'compare' ? compare() : h === 'planner' ? planner() : h === 'visa' ? visaPage() : home();
  }
  $('#people').innerHTML = Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">${i + 1} ${i ? 'people' : 'person'}</option>`).join('');
  $('#people').value = store.people;
  $('#people').addEventListener('change', e => { store.people = +e.target.value; save(); const t = find(location.hash.replace('#trip-', '')); if (t) drawBudget(sized(t)); else if (location.hash === '#compare') compare(); });
  addEventListener('hashchange', route);
  foot(); route();
}
