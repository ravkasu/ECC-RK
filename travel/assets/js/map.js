// Map helpers: basemap, pins, routes and moving vehicles.
window.TripMap = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/';
  const dayColors = ['#ea4335', '#0f9d58', '#0284c7', '#c26401', '#7c3aed', '#c2185b', '#00796b'];
  const dayColor = d => dayColors[(d - 1) % dayColors.length];
  // Route colours for satellite view, bright enough to show on dark sea and forest.
  const satColors = { '#1a73e8': '#ffe14d', '#0f9d58': '#4df3ff', '#6b21a8': '#ff9df2' };
  let tilesBlocked = false; // remembered between pages once known

  // A gentle arc between two points, for flights and trains.
  function arc(a, b, via) {
    const m = via || [(a[0] + b[0]) / 2 + Math.abs(b[1] - a[1]) * .16, (a[1] + b[1]) / 2 - (b[0] - a[0]) * .1];
    const c = via ? [2 * m[0] - (a[0] + b[0]) / 2, 2 * m[1] - (a[1] + b[1]) / 2] : m;
    return Array.from({ length: 49 }, (_, i) => {
      const t = i / 48, u = 1 - t;
      return [0, 1].map(k => u * u * a[k] + 2 * u * t * c[k] + t * t * b[k]);
    });
  }

  function km(a, b) {
    const r = Math.PI / 180, x = Math.sin((b[0] - a[0]) * r / 2), y = Math.sin((b[1] - a[1]) * r / 2);
    return Math.round(12742 * Math.asin(Math.sqrt(x * x + Math.cos(a[0] * r) * Math.cos(b[0] * r) * y * y)));
  }

  const icon = (html, size, anchor) => L.divIcon({ html, className: '', iconSize: size, iconAnchor: anchor });

  function create(el, { onTilesBlocked } = {}) {
    const map = L.map(el, { zoomControl: false, center: [17, 82], zoom: 5, minZoom: innerWidth > 640 ? 3 : 2, zoomSnap: tilesBlocked ? .25 : 1, worldCopyJump: true, zoomAnimation: !calm, fadeAnimation: !calm });
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>').addAttribution('Coastline GSHHG');

    // Built-in coastline, always under the tiles. It keeps the map usable with no connection.
    map.createPane('land').style.zIndex = 150;
    const canvas = L.canvas({ pane: 'land', padding: .4 }), land = { renderer: canvas, pane: 'land', stroke: false, fillColor: '#f4f1e9', fillOpacity: 1, interactive: false };
    COAST.far.forEach(p => L.polygon(p, land).addTo(map));
    COAST.near.forEach(n => {
      L.rectangle(n.b, { ...land, fillColor: '#aad3df' }).addTo(map);
      n.p.forEach(p => L.polygon(p, land).addTo(map));
    });
    map.on('zoomend', () => el.classList.toggle('far', map.getZoom() < 3.5)); // town names would pile up
    map.createPane('towns').style.zIndex = 160;
    const towns = L.layerGroup().addTo(map);
    ['Delhi', 'Mumbai', 'Chennai', 'Kolkata', 'Bengaluru', 'Bhopal', 'Nagpur', 'Ahmedabad', 'Lucknow', 'Bhubaneswar', 'Vijayawada', 'Pune', 'Guwahati', 'Colombo', 'Bangkok', 'Singapore', 'Jakarta', 'Nairobi', 'Dubai'].forEach(n => {
      L.marker(SITE.cities[n] || SITE.origin.air, { icon: icon(`<div class="town">${n}</div>`, [0, 0], [3, 9]), pane: 'towns', interactive: false, keyboard: false }).addTo(towns);
    });

    const opt = { maxZoom: 18, attribution: 'Tiles © Esri' };
    const street = L.tileLayer(ESRI + 'World_Street_Map/MapServer/tile/{z}/{y}/{x}', opt);
    const satellite = L.tileLayer(ESRI + 'World_Imagery/MapServer/tile/{z}/{y}/{x}', opt);
    let got = 0, bad = 0, lastFit = null; // whole zoom steps keep street tiles sharp and seamless
    const block = () => { tilesBlocked = true; map.removeLayer(street); map.removeLayer(satellite); towns.addTo(map); map.options.zoomSnap = .25; if (lastFit) api.fit(...lastFit, false); onTilesBlocked?.(); };
    [street, satellite].forEach(t => t.on('tileload', () => { if (!got++) towns.remove(); }).on('tileerror', () => { if (++bad >= 4 && !got && !tilesBlocked) block(); }));
    if (tilesBlocked) setTimeout(() => onTilesBlocked?.()); else street.addTo(map);

    const routes = L.layerGroup().addTo(map), pins = L.layerGroup().addTo(map);
    let lines = [], sat = false, movers = [], raf = 0, dead = false;

    function tick(now) {
      if (dead) return;
      if (!document.hidden) movers.forEach(m => {
        let d = ((now % m.ms) / m.ms) * m.total, i = 0;
        while (i < m.seg.length - 1 && d > m.seg[i]) d -= m.seg[i++];
        const a = m.path[i], b = m.path[i + 1], t = m.seg[i] ? Math.min(1, d / m.seg[i]) : 0;
        m.marker.setLatLng([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      });
      raf = requestAnimationFrame(tick);
    }
    function vehicle(path, emoji, color, ms) {
      const marker = L.marker(path[path.length >> 1], { icon: icon(`<div class="vehicle" style="--c:${color}">${emoji}</div>`, [34, 34], [17, 17]), interactive: false, keyboard: false, zIndexOffset: 500 }).addTo(routes);
      if (calm) return () => marker.remove();
      const seg = path.slice(1).map((p, i) => Math.hypot(p[0] - path[i][0], p[1] - path[i][1]));
      movers.push({ marker, path, seg, ms, total: seg.reduce((a, b) => a + b, 0) });
      if (!raf) raf = requestAnimationFrame(tick);
      return () => { movers = movers.filter(x => x.marker !== marker); marker.remove(); };
    }
    function line(path, color, { weight = 5, dash, halo = true } = {}) {
      const under = halo && L.polyline(path, { weight: weight + 4, interactive: false }).addTo(routes);
      const top = L.polyline(path, { weight, dashArray: dash, interactive: false }).addTo(routes);
      const paint = () => {
        const swap = sat && dash; // only dashed routes change colour
        top.setStyle({ color: swap ? satColors[color] || '#ffe14d' : color });
        if (under) under.setStyle({ color: swap ? '#0b1526' : '#fff', opacity: swap ? .6 : .9 });
      };
      paint(); lines.push(paint);
      return top;
    }

    const api = {
      map, routes, pins, line, vehicle, icon,
      clear() { movers = []; lines = []; routes.clearLayers(); pins.clearLayers(); },
      destroy() { dead = true; cancelAnimationFrame(raf); map.stop(); canvas._redraw = () => {}; map.remove(); },
      go(target, zoom) { lastFit = null; calm ? map.setView(target, zoom) : map.flyTo(target, zoom, { duration: 1.1 }); },
      fit(points, pad = {}, animate = true) {
        lastFit = [points, pad];
        const o = { paddingTopLeft: pad.tl || [40, 150], paddingBottomRight: pad.br || [70, 110], maxZoom: 13 };
        animate && !calm ? map.flyToBounds(L.latLngBounds(points), { ...o, duration: 1.1 }) : map.fitBounds(L.latLngBounds(points), { ...o, animate: false });
      },
      toggleSatellite() {
        const on = map.hasLayer(satellite);
        map.removeLayer(on ? satellite : street); (on ? street : satellite).addTo(map);
        sat = !on; lines.forEach(p => p());
        return sat;
      },
      // Draws everything for one trip from its data and returns the pins by stop id.
      trip(t, esc, onPin) {
        api.clear();
        const p = t.paths || {}, o = SITE.origin;
        if (p.flight) { const a = arc(o.air, p.flight, p.via); line(a, '#1a73e8', { weight: 4, dash: '10 10' }); vehicle(a, '✈️', '#1a73e8', 9000); }
        if (p.train) {
          const a = arc(o.rail, p.train.to, p.train.via); line(a, '#6b21a8', { weight: 3.5, dash: '6 8', halo: false }); vehicle(a, '🚆', '#6b21a8', 12000);
          [[o.rail, o.railName], [p.train.to, p.train.name]].forEach(([at, name]) => L.circleMarker(at, { radius: 7, color: '#fff', weight: 2.5, fillColor: '#6b21a8', fillOpacity: 1 }).bindTooltip(esc(name)).addTo(routes));
        }
        const local = t.stops.filter(s => s.cat !== 'essentials' && km([s.lat, s.lng], o.air) > 60);
        local.slice(1).forEach((s, i) => {
          const from = local[i], c = dayColor(s.day);
          if (s.by === 'ferry' && p.ferry) return;
          line([[from.lat, from.lng], [s.lat, s.lng]], c);
        });
        if (p.ferry) { line(p.ferry, '#0f9d58', { weight: 4.5, dash: '8 8' }); vehicle(p.ferry, '⛴️', '#0f9d58', 16000); }
        const seen = new Set();
        local.forEach(s => {
          if (seen.has(s.day) || s.cat === 'transit') return; seen.add(s.day);
          L.marker([s.lat, s.lng], { icon: icon(`<div class="leg" style="background:${dayColor(s.day)}">Day ${+s.day}</div>`, [0, 0], [0, -11]), interactive: false, keyboard: false, zIndexOffset: 300 }).addTo(routes);
        });
        const out = {};
        t.stops.forEach(s => {
          const cat = SITE.categories[s.cat] || SITE.categories.places;
          out[s.id] = L.marker([s.lat, s.lng], { icon: icon(`<div class="pin" style="background:${cat.color}"><span>${esc(s.emoji || cat.emoji)}</span></div>`, [36, 36], [18, 40]), title: s.name, alt: s.name, riseOnHover: true })
            .bindTooltip(`<b>${esc(s.name)}</b><br>${esc(s.sub || '')}`, { direction: 'top', offset: [0, -36] }).on('click', () => onPin(s.id)).addTo(pins);
        });
        return out;
      }
    };
    return api;
  }
  return { create, arc, km, dayColor };
})();
