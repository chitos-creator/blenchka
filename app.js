/* I'm Blenchka — Your Personal Designer: tienda con personalización de prendas */

// ---------- Datos ----------
const COLORS = [
  { name: 'Blanco', hex: '#f7f7f5' },
  { name: 'Negro', hex: '#1f1f22' },
  { name: 'Gris jaspeado', hex: '#9aa0a6' },
  { name: 'Azul marino', hex: '#23345c' },
  { name: 'Rojo', hex: '#b8322f' },
  { name: 'Verde bosque', hex: '#2f5d46' },
  { name: 'Mostaza', hex: '#d9a21b' },
  { name: 'Rosa', hex: '#e8a5b5' },
  { name: 'Arena', hex: '#d8c7a8' },
];

const PRODUCTS = {
  camiseta: {
    name: 'Camiseta clásica',
    desc: 'Algodón orgánico 180 g/m², corte unisex.',
    price: 19.9,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    area: { x: 140, y: 115, w: 120, h: 190 },
    draw(c, side) {
      const neck = side === 'front'
        ? '<path d="M160 44 Q200 82 240 44" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="3"/>'
        : '<path d="M165 42 Q200 56 235 42" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="3"/>';
      return `
        <path d="M140 40 L96 56 L38 112 L74 162 L110 136 L110 410 Q200 420 290 410 L290 136 L326 162 L362 112 L304 56 L260 40 Q200 ${side === 'front' ? 84 : 58} 140 40 Z"
          fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2" stroke-linejoin="round"/>
        ${neck}
        <path d="M110 136 L110 110 M290 136 L290 110" stroke="rgba(0,0,0,.12)" stroke-width="2"/>`;
    },
  },
  sudadera: {
    name: 'Sudadera con capucha',
    desc: 'Felpa cepillada 300 g/m², bolsillo canguro.',
    price: 39.9,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    area: { x: 145, y: 118, w: 110, h: 120 },
    draw(c, side) {
      const front = side === 'front';
      return `
        <path d="M135 52 L92 70 L36 250 Q40 262 80 266 L114 168 L114 404 Q200 414 286 404 L286 168 L320 266 Q360 262 364 250 L308 70 L265 52 Z"
          fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2" stroke-linejoin="round"/>
        <path d="M138 54 Q200 -14 262 54 ${front ? 'Q232 100 200 100 Q168 100 138 54' : 'Q200 120 138 54'} Z"
          fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2"/>
        ${front ? `<path d="M152 60 Q200 10 248 60 Q226 90 200 90 Q174 90 152 60 Z" fill="rgba(0,0,0,.28)"/>
        <path d="M186 98 L184 150 M214 98 L216 150" stroke="rgba(0,0,0,.35)" stroke-width="2"/>
        <path d="M140 300 L260 300 L278 370 L122 370 Z" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="2"/>` : ''}
        <path d="M114 386 L286 386" stroke="rgba(0,0,0,.15)" stroke-width="2"/>`;
    },
  },
  tote: {
    name: 'Bolsa tote',
    desc: 'Lona de algodón 340 g/m², asas largas.',
    price: 14.9,
    sizes: ['Única'],
    area: { x: 112, y: 182, w: 176, h: 200 },
    draw(c) {
      return `
        <path d="M150 150 Q150 40 200 40 Q250 40 250 150" fill="none" stroke="${c}" stroke-width="16"/>
        <path d="M150 150 Q150 40 200 40 Q250 40 250 150" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="16" stroke-dasharray="0" opacity=".35"/>
        <path d="M86 146 L314 146 L328 418 L72 418 Z" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="2" stroke-linejoin="round"/>
        <path d="M88 162 L312 162" stroke="rgba(0,0,0,.15)" stroke-width="2" stroke-dasharray="4 4"/>`;
    },
  },
};

// ---------- Datos técnicos para la ficha (tech pack) ----------
// cm: centímetros por unidad del dibujo (talla M). ref: punto de referencia vertical para medir posiciones.
// details: anotaciones de confección por cara. spec: medidas de la talla M y escalado por talla (step).
// lines: cotas del plano técnico [letra, x1, y1, x2, y2].
const TECH = {
  camiseta: {
    code: 'CAM', category: 'Top · Camiseta', fabric: '100% algodón orgánico · punto jersey 180 g/m²',
    cm: 52 / 180, ref: { front: 62, back: 49, label: 'bajo la costura del cuello' },
    details: {
      front: [
        { x: 200, y: 60, t: 'Cuello canalé 1×1', d: 'Alto 2 cm · cinta de refuerzo' },
        { x: 344, y: 138, t: 'Manga corta', d: 'Dobladillo 2 cm, doble pespunte' },
        { x: 112, y: 404, t: 'Bajo', d: 'Dobladillo 2,5 cm, doble pespunte' },
      ],
      back: [
        { x: 200, y: 52, t: 'Etiqueta principal', d: 'Centrada en cuello trasero' },
        { x: 112, y: 380, t: 'Etiqueta de cuidado', d: 'Costura lateral izq., 7 cm del bajo' },
      ],
    },
    spec: [
      ['A', 'Largo total', 72, 2], ['B', 'Ancho de pecho', 52, 2.5], ['C', 'Ancho de hombros', 46, 1.5],
      ['D', 'Ancho de bajo', 52, 2.5], ['E', 'Largo de manga', 21, 1], ['F', 'Sisa (recta)', 24, 1],
      ['G', 'Ancho de cuello', 18, 0.5],
    ],
    lines: [
      ['A', 140, 44, 140, 412], ['B', 110, 150, 290, 150], ['C', 96, 22, 304, 22], ['D', 110, 428, 290, 428],
      ['E', 314, 46, 372, 102], ['F', 280, 62, 280, 134], ['G', 140, 34, 260, 34],
    ],
  },
  sudadera: {
    code: 'SUD', category: 'Top · Sudadera', fabric: '80% algodón · 20% poliéster · felpa perchada 300 g/m²',
    cm: 58 / 172, ref: { front: 100, back: 87, label: 'bajo la costura de la capucha' },
    details: {
      front: [
        { x: 200, y: 24, t: 'Capucha forrada', d: 'Doble capa, mismo tejido' },
        { x: 185, y: 140, t: 'Cordón plano', d: 'Con topes metálicos' },
        { x: 200, y: 340, t: 'Bolsillo canguro', d: 'Remate en V en esquinas' },
        { x: 58, y: 258, t: 'Puños rib 2×1', d: 'Alto 7 cm' },
        { x: 250, y: 396, t: 'Bajo rib 2×1', d: 'Alto 7 cm' },
      ],
      back: [
        { x: 200, y: 92, t: 'Etiqueta principal', d: 'Centrada bajo la capucha' },
        { x: 120, y: 370, t: 'Etiqueta de cuidado', d: 'Costura lateral izq., 7 cm del bajo' },
      ],
    },
    spec: [
      ['A', 'Largo total', 70, 2], ['B', 'Ancho de pecho', 58, 3], ['C', 'Ancho de hombros', 50, 1.5],
      ['D', 'Ancho de bajo (rib)', 50, 2.5], ['E', 'Largo de manga', 62, 1], ['F', 'Sisa (recta)', 26, 1],
      ['G', 'Alto de capucha', 36, 0.5], ['H', 'Ancho de capucha', 26, 0.5], ['I', 'Alto de puño', 7, 0],
      ['J', 'Alto de rib del bajo', 7, 0],
    ],
    lines: [
      ['A', 124, 58, 124, 404], ['B', 114, 178, 286, 178], ['C', 92, 62, 308, 62], ['D', 114, 422, 286, 422],
      ['E', 322, 66, 378, 246], ['F', 276, 74, 276, 166], ['G', 276, 20, 276, 98], ['H', 138, 8, 262, 8],
      ['I', 32, 270, 76, 284], ['J', 300, 386, 300, 404],
    ],
  },
  tote: {
    code: 'TOT', category: 'Accesorio · Bolsa', fabric: '100% algodón · lona 340 g/m²',
    cm: 38 / 228, ref: { front: 146, back: 146, label: 'bajo el borde superior' },
    details: {
      front: [
        { x: 200, y: 42, t: 'Asas 2,5 × 66 cm', d: 'Cosidas con refuerzo en X' },
        { x: 300, y: 154, t: 'Dobladillo superior', d: 'Alto 3 cm, doble pespunte' },
      ],
      back: [
        { x: 200, y: 158, t: 'Etiqueta de marca', d: 'Cosida en costura interior' },
      ],
    },
    spec: [['A', 'Alto', 42, 0], ['B', 'Ancho de boca', 38, 0], ['C', 'Ancho de base', 40, 0], ['D', 'Largo de asa', 66, 0]],
    lines: [['A', 344, 146, 344, 418], ['B', 86, 132, 314, 132], ['C', 72, 432, 328, 432], ['D', 150, 26, 250, 26]],
  },
};
const TECHNIQUES = ['Serigrafía', 'Bordado', 'Impresión digital (DTG)', 'Vinilo textil'];

const PRICE_PER_SIDE = 5; // coste de impresión por cara con diseño
const CART_KEY = 'hyt-cart-v1';

// ---------- Estado ----------
const state = {
  product: 'camiseta',
  color: COLORS[0].hex,
  side: 'front',
  size: 'M',
  qty: 1,
  design: { front: [], back: [] },
  selected: null,
  name: 'Mi diseño',
  notes: '',
  refNo: String(Math.floor(Math.random() * 9000) + 1000), // número de referencia de la ficha
};
let cart = loadCart();
let uid = Date.now();

// ---------- Utilidades ----------
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const money = (n) => n.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
const isDark = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 140;
};

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2200);
}

function loadCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; }
}
function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
  catch { toast('No se pudo guardar la cesta en este navegador'); }
}

// ---------- Render de prendas (SVG) ----------
function elementMarkup(el) {
  const rot = `rotate(${el.rot || 0} ${el.x} ${el.y})`;
  if (el.type === 'text') {
    return `<text data-id="${el.id}" x="${el.x}" y="${el.y}" transform="${rot}" text-anchor="middle" dominant-baseline="central"
      font-family="'${esc(el.font)}', sans-serif" font-size="${el.size}" fill="${el.color}">${esc(el.text)}</text>`;
  }
  const w = el.size * 1.6, h = w * el.ratio;
  return `<image data-id="${el.id}" href="${el.src}" x="${el.x - w / 2}" y="${el.y - h / 2}" width="${w}" height="${h}" transform="${rot}" preserveAspectRatio="xMidYMid meet"/>`;
}

function garmentInner({ product, color, side, design }, { editor = false, clipId = 'clip' } = {}) {
  const p = PRODUCTS[product];
  const a = p.area;
  const els = (design[side] || []).map(elementMarkup).join('');
  return `
    <defs><clipPath id="${clipId}"><rect x="${a.x}" y="${a.y}" width="${a.w}" height="${a.h}"/></clipPath></defs>
    ${p.draw(color, side)}
    ${editor ? `<rect x="${a.x}" y="${a.y}" width="${a.w}" height="${a.h}" fill="none"
      stroke="${isDark(color) ? 'rgba(255,255,255,.45)' : 'rgba(0,0,0,.3)'}" stroke-dasharray="6 5" stroke-width="1.5" rx="4"/>` : ''}
    <g clip-path="url(#${clipId})">${els}</g>`;
}

function garmentSVG(cfg, clipId) {
  return `<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg">${garmentInner(cfg, { clipId })}</svg>`;
}

// ---------- Hero y catálogo ----------
function renderHero() {
  $('#heroArt').innerHTML = garmentSVG({
    product: 'camiseta', color: '#1f1f22', side: 'front',
    design: { front: [
      { id: 'h1', type: 'text', text: 'BLENCHKA', font: 'Bodoni Moda', size: 21, color: '#ffffff', x: 200, y: 170, rot: 0 },
      { id: 'h2', type: 'text', text: 'your personal designer', font: 'Space Grotesk', size: 8.5, color: '#bdbdbd', x: 200, y: 194, rot: 0 },
    ] },
  }, 'clip-hero');
}

// Variantes que se muestran en la rejilla «Lo más visto»
const FEATURED = [
  { product: 'camiseta', color: '#f7f7f5', tag: 'Básico', design: [{ text: 'Blenchka', font: 'Bodoni Moda', size: 24 }] },
  { product: 'sudadera', color: '#1f1f22', tag: 'Nuevo', design: [{ text: 'PERSONAL', font: 'Bebas Neue', size: 34 }] },
  { product: 'camiseta', color: '#d8c7a8' },
  { product: 'tote', color: '#f7f7f5', design: [{ text: 'mi bolsa', font: 'Pacifico', size: 30 }] },
  { product: 'sudadera', color: '#9aa0a6', tag: 'Más vendido' },
  { product: 'camiseta', color: '#23345c', design: [{ text: 'DESIGNER', font: 'Bebas Neue', size: 34 }] },
  { product: 'tote', color: '#1f1f22' },
  { product: 'sudadera', color: '#e8a5b5', tag: 'Edición limitada', design: [{ text: 'Hecho por mí', font: 'Permanent Marker', size: 17 }] },
];

function renderCatalog() {
  $('#catalog').innerHTML = FEATURED.map((f, i) => {
    const p = PRODUCTS[f.product], a = p.area;
    const ink = isDark(f.color) ? '#ffffff' : '#111111';
    const design = (f.design || []).map((d, j) => ({
      id: `f${i}-${j}`, type: 'text', color: ink, rot: 0, x: a.x + a.w / 2, y: a.y + Math.min(a.h / 2, 60), ...d,
    }));
    const colorName = COLORS.find((c) => c.hex === f.color).name;
    return `
      <button class="tile" data-customize="${f.product}" data-variant-color="${f.color}" data-variant="${i}">
        <div class="tile-img">
          ${f.tag ? `<span class="tile-tag">${f.tag}</span>` : ''}
          ${garmentSVG({ product: f.product, color: f.color, side: 'front', design: { front: design } }, `clip-cat-${i}`)}
          <span class="tile-cta">Personalizar</span>
        </div>
        <div class="tile-info">
          <span>${p.name}<span class="muted">${colorName}</span></span>
          <span>${money(p.price)}</span>
        </div>
      </button>`;
  }).join('');
}

// ---------- Editor y ficha técnica ----------
const views = { front: $('#stageFront'), back: $('#stageBack') };
const svgOf = (side) => views[side];
const SVGNS = 'http://www.w3.org/2000/svg';
const RED = '#c0392b';
const INK_DARK = '#1a1a1a';
let measures = {}; // medidas en cm de cada elemento, calculadas al dibujar

function currentEls() { return state.design[state.side]; }
function selectedEl() { return currentEls().find((e) => e.id === state.selected); }
const fmt = (n) => (Math.round(n * 10) / 10).toLocaleString('es-ES');
const NB = '\u00a0'; // espacio que no se parte al ajustar líneas
const trunc = (s, n = 14) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const techOf = (el) => el.tech || (el.type === 'image' ? TECHNIQUES[2] : TECHNIQUES[0]);
const allEls = () => [...state.design.front, ...state.design.back];
const colorName = (hex) => (COLORS.find((c) => c.hex === hex) || {}).name || hex.toUpperCase();

function svgEl(tag, attrs, text) {
  const n = document.createElementNS(SVGNS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (text != null) n.textContent = text;
  return n;
}

function posText(m) {
  const ref = TECH[state.product].ref.label.replace('bajo la costura del ', 'bajo ').replace('bajo la costura de la ', 'bajo ').replace('bajo el ', 'bajo ');
  const h = Math.abs(m.dx) < 0.5 ? 'centrado' : `${fmt(Math.abs(m.dx))} cm a la ${m.dx > 0 ? 'dcha.' : 'izq.'}`;
  return `${fmt(Math.max(0, m.top))}${NB}cm ${ref} · ${h}`;
}

function renderStage() {
  measures = {};
  renderView('front');
  renderView('back');
  renderElementsTable();
  renderColors();
}

function renderView(side) {
  const svg = views[side];
  const active = side === state.side;
  const t = TECH[state.product];
  svg.innerHTML = garmentInner({ ...state, side }, { editor: active, clipId: `clip-${side}` });
  svg.closest('.tp-view').classList.toggle('active', active);

  // Medidas reales (cm) de cada elemento a partir de su caja en el dibujo
  state.design[side].forEach((el) => {
    const node = svg.querySelector(`[data-id="${el.id}"]`);
    if (!node) return;
    const b = node.getBBox();
    measures[el.id] = { w: b.width * t.cm, h: b.height * t.cm, top: (b.y - t.ref[side]) * t.cm, dx: (el.x - 200) * t.cm, b };
  });

  // Selección: recuadro y cotas en rojo
  const sel = active && selectedEl();
  if (sel && measures[sel.id]) {
    const { b } = measures[sel.id], m = measures[sel.id];
    svg.appendChild(svgEl('rect', { x: b.x - 4, y: b.y - 4, width: b.width + 8, height: b.height + 8, fill: 'none',
      stroke: isDark(state.color) ? '#ffffff' : INK_DARK, 'stroke-width': 1.2, 'stroke-dasharray': '4 3',
      transform: `rotate(${sel.rot || 0} ${sel.x} ${sel.y})`, 'pointer-events': 'none' }));
    const g = svgEl('g', { class: 'dims', 'pointer-events': 'none' });
    // cota vertical: desde la referencia (cuello o borde) hasta el elemento
    const vx = b.x - 12, y0 = t.ref[side], y1 = b.y;
    if (y1 - y0 > 6) {
      g.appendChild(svgEl('path', { d: `M${vx} ${y0} V${y1} M${vx - 4} ${y0} H${vx + 4} M${vx - 4} ${y1} H${vx + 4}`, stroke: RED, 'stroke-width': 1.2, fill: 'none' }));
      g.appendChild(svgEl('text', { x: vx - 5, y: (y0 + y1) / 2, 'text-anchor': 'end', 'dominant-baseline': 'central', class: 'dim-label' }, `${fmt(m.top)} cm`));
    }
    // cota horizontal: ancho del elemento
    const hy = b.y + b.height + 12;
    g.appendChild(svgEl('path', { d: `M${b.x} ${hy} H${b.x + b.width} M${b.x} ${hy - 4} V${hy + 4} M${b.x + b.width} ${hy - 4} V${hy + 4}`, stroke: RED, 'stroke-width': 1.2, fill: 'none' }));
    g.appendChild(svgEl('text', { x: b.x + b.width / 2, y: hy + 12, 'text-anchor': 'middle', class: 'dim-label' }, `${fmt(m.w)} cm`));
    svg.appendChild(g);
  }
  drawCallouts(svg, side);
}

// Anotaciones laterales: detalles de confección (negro) y elementos del diseño (rojo, numerados)
function drawCallouts(svg, side) {
  const t = TECH[state.product];
  const items = t.details[side].map((d) => ({ x: d.x, y: d.y, lines: [d.t, d.d], color: INK_DARK }));
  const all = allEls();
  state.design[side].forEach((el) => {
    const m = measures[el.id];
    if (!m) return;
    const n = all.indexOf(el) + 1;
    items.push({
      x: el.x, y: m.b.y + m.b.height / 2, color: RED,
      lines: [`${n} · ${el.type === 'text' ? `«${trunc(el.text, 12)}»` : 'Imagen'}`, `${techOf(el).replace('Impresión digital (DTG)', 'DTG digital')} · ${fmt(m.w)}${NB}×${NB}${fmt(m.h)}${NB}cm`, posText(m)],
    });
  });
  const g = svgEl('g', { class: 'callouts', 'pointer-events': 'none' });
  // Parte las líneas largas para que quepan en el margen
  const wrap = (s, max = 20) => s.split(' ').reduce((acc, w) => {
    const last = acc[acc.length - 1];
    if (last && (last + ' ' + w).length <= max) acc[acc.length - 1] = last + ' ' + w; else acc.push(w);
    return acc;
  }, []);
  items.forEach((it) => { const [head, ...rest] = it.lines; it.lines = [head, ...rest.flatMap((l) => wrap(l))]; });
  const place = (list, leftSide) => {
    list.sort((a, b) => a.y - b.y);
    let cursor = 6;
    for (const it of list) {
      const hgt = it.lines.length * 19;
      const top = Math.max(cursor, Math.min(it.y - hgt / 2, 446 - hgt));
      cursor = top + hgt + 10;
      const tx = leftSide ? -16 : 416, ex = leftSide ? -10 : 410, ly = top + 12;
      g.appendChild(svgEl('path', { d: `M${it.x} ${it.y} L${ex} ${ly - 3} H${leftSide ? ex - 2 : ex + 2}`, stroke: it.color, 'stroke-width': .9, fill: 'none', opacity: .85 }));
      g.appendChild(svgEl('circle', { cx: it.x, cy: it.y, r: 2.6, fill: it.color }));
      it.lines.forEach((line, k) => g.appendChild(svgEl('text', {
        x: tx, y: ly + k * 19, 'text-anchor': leftSide ? 'end' : 'start',
        class: k === 0 ? 'co-title' : 'co-detail', fill: it.color,
      }, line)));
    }
  };
  place(items.filter((i) => i.x < 200), true);
  place(items.filter((i) => i.x >= 200), false);
  svg.appendChild(g);
}

function renderElementsTable() {
  const all = allEls();
  if (!all.length) {
    $('#tpElements').innerHTML = '<tbody><tr><td class="muted">Añade un texto o una imagen desde el panel para que aparezca aquí.</td></tr></tbody>';
    return;
  }
  const rows = all.map((el, i) => {
    const side = state.design.front.includes(el) ? 'front' : 'back';
    const m = measures[el.id] || { w: 0, h: 0, top: 0, dx: 0 };
    const color = el.type === 'text'
      ? `<span class="tp-dot" style="background:${el.color}"></span>${el.color.toUpperCase()}`
      : 'Color completo';
    return `<tr${el.id === state.selected ? ' class="sel"' : ''}>
      <td>${i + 1}</td><td>${side === 'front' ? 'Delante' : 'Detrás'}</td>
      <td>${el.type === 'text' ? `Texto «${esc(el.text)}» · ${esc(el.font)}` : 'Imagen / logo'}</td>
      <td>${techOf(el)}</td><td>${fmt(m.w)} × ${fmt(m.h)}</td><td>${posText(m)}</td><td>${color}</td></tr>`;
  }).join('');
  $('#tpElements').innerHTML = `<thead><tr><th>Nº</th><th>Cara</th><th>Elemento</th><th>Técnica</th><th>Tamaño (cm)</th><th>Posición</th><th>Color</th></tr></thead><tbody>${rows}</tbody>`;
}

function renderColors() {
  const inks = [...new Set(allEls().filter((e) => e.type === 'text').map((e) => e.color.toLowerCase()))];
  const hasImg = allEls().some((e) => e.type === 'image');
  const chip = (hex, k, v) => `<div class="tp-chip"><span class="tp-swatch" style="background:${hex}"></span><span><strong>${k}</strong>${v}</span></div>`;
  $('#tpColors').innerHTML =
    chip(state.color, 'Tejido', `${colorName(state.color)} · ${state.color.toUpperCase()}`) +
    inks.map((h, i) => chip(h, `Tinta ${i + 1}`, h.toUpperCase())).join('') +
    (hasImg ? `<div class="tp-chip"><span class="tp-swatch tp-cmyk"></span><span><strong>Imagen</strong>Cuatricromía</span></div>` : '');
}

function seasonCode() { return $('#tpSeason').value.replace(/\s?20(\d\d)/, '$1'); }
function refCode() { return `BL-${TECH[state.product].code}-${seasonCode()}-${state.refNo}`; }

function renderHeader() {
  const p = PRODUCTS[state.product], t = TECH[state.product];
  $('#tpRef').textContent = $('#tpRef2').textContent = refCode();
  $('#tpCat').textContent = t.category;
  $('#tpFabric').textContent = t.fabric;
  $('#tpDate').textContent = new Date().toLocaleDateString('es-ES');
  $('#tpColor').textContent = colorName(state.color);
  $('#tpSizes').textContent = p.sizes.length > 1 ? `${p.sizes[0]}–${p.sizes.at(-1)}` : 'Única';
  $('#tpName2').textContent = state.name || '—';
  $('#tpSize').textContent = state.size;
}

// Plano técnico con cotas y tabla de medidas por talla
function renderSpec() {
  const p = PRODUCTS[state.product], t = TECH[state.product];
  const dims = t.lines.map(([k, x1, y1, x2, y2]) => {
    const len = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / len * 5, ny = (x2 - x1) / len * 5;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return `<path d="M${x1} ${y1} L${x2} ${y2} M${x1 - nx} ${y1 - ny} L${x1 + nx} ${y1 + ny} M${x2 - nx} ${y2 - ny} L${x2 + nx} ${y2 + ny}" stroke="${RED}" stroke-width="1.3" fill="none"/>
      <circle cx="${mx}" cy="${my}" r="9" fill="#fff" stroke="${RED}" stroke-width="1.2"/>
      <text x="${mx}" y="${my}" text-anchor="middle" dominant-baseline="central" class="flat-letter">${k}</text>`;
  }).join('');
  $('#tpFlat').innerHTML = `<svg viewBox="10 -8 390 450" role="img" aria-label="Plano técnico con cotas"><g class="flat-garment">${p.draw('#f6f6f6', 'front')}</g>${dims}</svg>`;

  const mIdx = Math.max(0, p.sizes.indexOf('M'));
  const f = state.fit && p.sizes.length > 1 ? state.fit : null; // medidas de la prenda del cliente
  const head = p.sizes.map((s) => `<th class="${s === state.size ? 'sel' : ''}">${s}</th>`).join('');
  const rows = t.spec.map(([k, name, base, step]) => {
    const cells = p.sizes.map((s, i) => `<td class="${s === state.size ? 'sel' : ''}">${fmt(base + (i - mIdx) * step)}</td>`).join('');
    return `<tr><td class="tp-letter">${k}</td><td>${name}</td>${cells}<td>±${fmt(base >= 30 ? 1 : 0.5)}</td>${f ? `<td class="tp-client">${k === 'A' ? fmt(f.length) : k === 'B' ? fmt(f.chest) : '—'}</td>` : ''}</tr>`;
  }).join('');
  $('#tpSpec').innerHTML = `<thead><tr><th></th><th>Medida</th>${head}<th>Tol.</th>${f ? '<th class="tp-client">Prenda cliente</th>' : ''}</tr></thead><tbody>${rows}</tbody>`;
}

function renderControls() {
  const p = PRODUCTS[state.product];
  $('#productChips').innerHTML = Object.entries(PRODUCTS).map(([k, v]) =>
    `<button class="chip ${k === state.product ? 'active' : ''}" data-product="${k}">${v.name}</button>`).join('');

  $('#swatches').innerHTML = COLORS.map((c) =>
    `<button class="swatch ${c.hex === state.color ? 'active' : ''}" data-color="${c.hex}" style="background:${c.hex}" title="${c.name}" aria-label="${c.name}"></button>`).join('');
  $('#colorName').textContent = '· ' + colorName(state.color);

  if (!p.sizes.includes(state.size)) state.size = p.sizes.includes('M') ? 'M' : p.sizes[0];
  $('#sizeChips').innerHTML = p.sizes.map((s) =>
    `<button class="chip ${s === state.size ? 'active' : ''}" data-size="${s}">${s}</button>`).join('');

  document.querySelectorAll('.side-toggle button').forEach((b) => b.classList.toggle('active', b.dataset.side === state.side));
  $('#qty').textContent = state.qty;
  renderEditBox();
  renderPrice();
  $('#openFit').hidden = p.sizes.length < 2;
  renderFitSummary();
  renderHeader();
  renderSpec();
}

function renderEditBox() {
  const el = selectedEl();
  $('#editBox').hidden = !el;
  if (!el) return;
  const isText = el.type === 'text';
  $('#editTitle').textContent = `${allEls().indexOf(el) + 1} · ${isText ? 'Texto' : 'Imagen'}`;
  $('#textControls').hidden = !isText;
  if (isText) {
    $('#editText').value = el.text;
    $('#editFont').value = el.font;
    $('#editColor').value = el.color;
  }
  $('#editTech').value = techOf(el);
  $('#editSize').value = el.size;
  $('#editRot').value = el.rot || 0;
}

function unitPrice(cfg = state) {
  const sides = ['front', 'back'].filter((s) => cfg.design[s].length).length;
  return PRODUCTS[cfg.product].price + sides * PRICE_PER_SIDE;
}

function renderPrice() {
  const sides = ['front', 'back'].filter((s) => state.design[s].length).length;
  $('#priceDetail').textContent = `Prenda ${money(PRODUCTS[state.product].price)}` +
    (sides ? ` + impresión ${sides}× ${money(PRICE_PER_SIDE)}` : '');
  $('#price').textContent = money(unitPrice() * state.qty);
}

function renderAll() { renderStage(); renderControls(); }

function addElement(el) {
  const a = PRODUCTS[state.product].area;
  el = { id: 'e' + (uid++), x: a.x + a.w / 2, y: a.y + a.h / 2, rot: 0, tech: el.type === 'image' ? TECHNIQUES[2] : TECHNIQUES[0], ...el };
  currentEls().push(el);
  state.selected = el.id;
  renderStage();
  fitToArea(el);
  renderAll();
}

// Reduce el tamaño si el elemento es más ancho o alto que el área de impresión
function fitToArea(el) {
  const node = svgOf(state.side).querySelector(`[data-id="${el.id}"]`);
  if (!node) return;
  const a = PRODUCTS[state.product].area;
  const b = node.getBBox();
  const k = Math.min(1, (a.w * 0.92) / b.width, (a.h * 0.92) / b.height);
  if (k < 1) el.size = Math.max(10, Math.floor(el.size * k));
}

const autoInk = () => (isDark(state.color) ? '#ffffff' : '#1d1b19');

function updateSelected(patch) {
  const el = selectedEl();
  if (!el) return;
  Object.assign(el, patch);
  renderStage();
  renderPrice();
}

function deleteSelected() {
  if (!state.selected) return;
  state.design[state.side] = currentEls().filter((e) => e.id !== state.selected);
  state.selected = null;
  renderAll();
}

// Arrastrar elementos en cualquiera de las dos vistas; tocar una vista la activa
let drag = null;
function svgPoint(evt, svg) {
  const pt = svg.createSVGPoint();
  pt.x = evt.clientX; pt.y = evt.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}
for (const [side, svg] of Object.entries(views)) {
  svg.addEventListener('pointerdown', (e) => {
    const target = e.target.closest('[data-id]');
    if (side !== state.side) { state.side = side; state.selected = null; }
    if (!target) { state.selected = null; renderAll(); return; }
    state.selected = target.dataset.id;
    const el = selectedEl();
    if (!el) { renderAll(); return; }
    const p = svgPoint(e, svg);
    drag = { dx: p.x - el.x, dy: p.y - el.y, svg };
    svg.setPointerCapture(e.pointerId);
    svg.classList.add('dragging');
    renderAll();
  });
  svg.addEventListener('pointermove', (e) => {
    if (!drag || drag.svg !== svg) return;
    const el = selectedEl();
    const a = PRODUCTS[state.product].area;
    const p = svgPoint(e, svg);
    el.x = Math.min(a.x + a.w, Math.max(a.x, p.x - drag.dx));
    el.y = Math.min(a.y + a.h, Math.max(a.y, p.y - drag.dy));
    renderStage();
  });
  const endDrag = () => { drag = null; svg.classList.remove('dragging'); };
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);
}

// Campos propios de la ficha
$('#tpSeason').addEventListener('change', renderHeader);
$('#tpName').addEventListener('input', (e) => { state.name = e.target.value.trim(); renderHeader(); });
$('#tpNotes').addEventListener('input', (e) => { state.notes = e.target.value; });
$('#editTech').addEventListener('change', (e) => updateSelected({ tech: e.target.value }));
$('#printPack').addEventListener('click', () => {
  if (!allEls().length) toast('Consejo: añade algún elemento antes de descargar la ficha');
  window.print();
});

// ---------- Eventos del panel ----------
document.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.customize) {
    setProduct(t.dataset.customize);
    if (t.dataset.variantColor) setColor(t.dataset.variantColor);
    if (t.dataset.variant) loadVariantDesign(+t.dataset.variant);
    $('#disenar').scrollIntoView({ behavior: 'smooth' });
  } else if (t.dataset.product) setProduct(t.dataset.product);
  else if (t.dataset.color) setColor(t.dataset.color);
  else if (t.dataset.size) { state.size = t.dataset.size; renderControls(); }
  else if (t.dataset.side) { state.side = t.dataset.side; state.selected = null; renderAll(); }
  else if (t.dataset.remove) removeFromCart(t.dataset.remove);
});

function setColor(hex) {
  state.color = hex;
  // Los textos con color automático se adaptan para seguir siendo legibles
  ['front', 'back'].forEach((s) => state.design[s].forEach((el) => { if (el.autoColor) el.color = autoInk(); }));
  renderAll();
}

// Al elegir una prenda de la rejilla, su diseño de ejemplo pasa al editor (si el editor está vacío)
function loadVariantDesign(i) {
  const f = FEATURED[i];
  if (state.design.front.length || state.design.back.length) return;
  const a = PRODUCTS[f.product].area;
  state.side = 'front';
  state.design.front = (f.design || []).map((d) => ({
    id: 'e' + (uid++), type: 'text', color: autoInk(), autoColor: true, rot: 0, tech: TECHNIQUES[0],
    x: a.x + a.w / 2, y: a.y + Math.min(a.h / 2, 60), ...d,
  }));
  state.selected = null;
  renderAll();
}

function setProduct(key) {
  if (key === state.product) return;
  const oldA = PRODUCTS[state.product].area, newA = PRODUCTS[key].area;
  // Reubica los elementos en la nueva área de impresión y los reduce solo si no caben
  ['front', 'back'].forEach((s) => state.design[s].forEach((el) => {
    el.x = newA.x + ((el.x - oldA.x) / oldA.w) * newA.w;
    el.y = newA.y + ((el.y - oldA.y) / oldA.h) * newA.h;
  }));
  state.product = key;
  const side = state.side;
  ['front', 'back'].forEach((s) => { state.side = s; renderStage(); currentEls().forEach(fitToArea); });
  state.side = side;
  renderAll();
}

async function addTextFromInput() {
  const text = $('#newText').value.trim();
  if (!text) { $('#newText').focus(); return; }
  $('#newText').value = '';
  // Espera a la fuente para medir bien el ancho del texto
  try { await document.fonts.load('40px "Bebas Neue"'); } catch {}
  addElement({ type: 'text', text, font: 'Bebas Neue', size: 40, color: autoInk(), autoColor: true });
  $('#newText').value = '';
}
$('#addText').addEventListener('click', addTextFromInput);
$('#newText').addEventListener('keydown', (e) => { if (e.key === 'Enter') addTextFromInput(); });

$('#imgUpload').addEventListener('change', (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  if (!file.type.startsWith('image/')) { toast('El archivo debe ser una imagen'); return; }
  if (file.size > 4 * 1024 * 1024) { toast('La imagen supera los 4 MB'); return; }
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      // Reducimos la imagen para que el carrito no ocupe demasiado
      const max = 600, scale = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * scale); cv.height = Math.round(img.height * scale);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      addElement({ type: 'image', src: cv.toDataURL('image/png'), ratio: img.height / img.width, size: 50 });
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});

$('#editText').addEventListener('input', (e) => updateSelected({ text: e.target.value || ' ' }));
$('#editFont').addEventListener('change', (e) => updateSelected({ font: e.target.value }));
$('#editColor').addEventListener('input', (e) => updateSelected({ color: e.target.value, autoColor: false }));
$('#editSize').addEventListener('input', (e) => updateSelected({ size: +e.target.value }));
$('#editRot').addEventListener('input', (e) => updateSelected({ rot: +e.target.value }));
$('#deleteEl').addEventListener('click', deleteSelected);

document.addEventListener('keydown', (e) => {
  const typing = ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName);
  if (!typing && (e.key === 'Delete' || e.key === 'Backspace') && state.selected) {
    e.preventDefault();
    deleteSelected();
  }
});

$('#qtyMinus').addEventListener('click', () => { state.qty = Math.max(1, state.qty - 1); renderControls(); });
$('#qtyPlus').addEventListener('click', () => { state.qty = Math.min(99, state.qty + 1); renderControls(); });

// ---------- Análisis de medidas con una foto ----------
// El cliente marca en la foto el lado largo de un folio A4 (escala), el ancho de pecho y el largo total.
// Con eso calculamos los centímetros y lo comparamos con la tabla de medidas para recomendar talla.
const FIT_STEPS = [
  { key: 'ref', label: 'Folio A4 (lado largo)', hint: 'Toca las dos esquinas del <strong>lado largo del folio</strong>.', color: '#2d6cdf' },
  { key: 'chest', label: 'Ancho de pecho', hint: 'Toca <strong>de axila a axila</strong>, justo bajo las mangas.', color: RED },
  { key: 'length', label: 'Largo total', hint: 'Toca el <strong>punto más alto del hombro</strong>, junto al cuello, y luego <strong>el bajo</strong>.', color: RED },
];
const A4_LONG = 29.7;
const fit = { url: null, w: 0, h: 0, pts: [] };

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function fitMeasures() {
  const p = fit.pts;
  if (p.length < 2) return {};
  const k = A4_LONG / dist(p[0], p[1]); // cm por píxel
  const m = { ref: A4_LONG };
  if (p.length >= 4) m.chest = dist(p[2], p[3]) * k;
  if (p.length >= 6) m.length = dist(p[4], p[5]) * k;
  return m;
}

// Talla cuyo pecho (B) y largo (A) se parecen más; el pecho pesa el doble
function recommendSize(chest, length, product = state.product) {
  const p = PRODUCTS[product], t = TECH[product];
  if (p.sizes.length < 2) return null;
  const mIdx = p.sizes.indexOf('M');
  const [, , aBase, aStep] = t.spec[0], [, , bBase, bStep] = t.spec[1];
  const rows = p.sizes.map((s, i) => {
    const len = aBase + (i - mIdx) * aStep, ch = bBase + (i - mIdx) * bStep;
    return { size: s, len, ch, score: Math.abs(chest - ch) * 2 + Math.abs(length - len) };
  });
  return rows.reduce((a, b) => (b.score < a.score ? b : a));
}

function renderFit() {
  const svg = $('#fitSvg');
  const r = Math.max(fit.w, fit.h) / 110, sw = r / 2.2, fs = r * 3.2;
  let html = `<image href="${fit.url}" width="${fit.w}" height="${fit.h}"/>`;
  const m = fitMeasures();
  FIT_STEPS.forEach((st, i) => {
    const [a, b] = [fit.pts[i * 2], fit.pts[i * 2 + 1]];
    if (a && b) {
      const val = m[st.key];
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      html += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${st.color}" stroke-width="${sw * 1.6}"/>
        <text x="${mx}" y="${my - r * 1.6}" text-anchor="middle" font-size="${fs}" class="fit-label" fill="${st.color}" stroke-width="${sw * 2.5}">${fmt(val)} cm</text>`;
    }
    [a, b].forEach((pt) => {
      if (pt) html += `<circle cx="${pt.x}" cy="${pt.y}" r="${r}" fill="#fff" stroke="${st.color}" stroke-width="${sw * 1.4}"/>`;
    });
  });
  svg.innerHTML = html;

  const step = Math.floor(fit.pts.length / 2);
  const done = fit.pts.length >= FIT_STEPS.length * 2;
  $('#fitStep').innerHTML = done
    ? '<strong>¡Listo!</strong> Estas son las medidas de tu prenda.'
    : `<span class="fit-n">Paso ${step + 1} de ${FIT_STEPS.length}</span>${FIT_STEPS[step].hint}`;
  $('#fitList').innerHTML = FIT_STEPS.map((st, i) => {
    const v = m[st.key];
    const cls = i < step || done ? 'ok' : i === step ? 'now' : '';
    return `<li class="${cls}"><span>${st.label}</span><strong>${v != null && (i < step || done) ? fmt(v) + ' cm' : '—'}</strong></li>`;
  }).join('');
  $('#fitUndo').disabled = !fit.pts.length;

  const res = $('#fitResult');
  res.hidden = !done;
  if (done) {
    const rec = recommendSize(m.chest, m.length);
    if (!rec) {
      res.innerHTML = '<p>La bolsa tote es de talla única. Elige camiseta o sudadera para recomendarte talla.</p>';
      return;
    }
    const diff = m.chest - rec.ch;
    const feel = Math.abs(diff) < 1.5 ? 'te quedará muy parecida a tu prenda'
      : diff > 0 ? `será ${fmt(Math.abs(diff))} cm más ajustada de pecho que tu prenda`
      : `será ${fmt(Math.abs(diff))} cm más holgada de pecho que tu prenda`;
    res.innerHTML = `
      <span class="fit-k">Talla recomendada · ${PRODUCTS[state.product].name}</span>
      <strong class="fit-size">${rec.size}</strong>
      <p>En talla ${rec.size} la prenda mide ${fmt(rec.ch)} cm de pecho y ${fmt(rec.len)} cm de largo: ${feel}.</p>
      <button class="btn btn-block" id="fitApply" type="button">Elegir talla ${rec.size}</button>`;
    $('#fitApply').onclick = () => {
      state.fit = { chest: m.chest, length: m.length };
      state.size = rec.size;
      renderControls();
      $('#fitDialog').close();
      toast(`Talla ${rec.size} seleccionada según tus medidas`);
    };
  }
}

function resetFit() {
  if (fit.url) URL.revokeObjectURL(fit.url);
  Object.assign(fit, { url: null, w: 0, h: 0, pts: [] });
  $('#fitWork').hidden = true;
  $('#fitIntro').hidden = false;
}

function renderFitSummary() {
  const s = $('#fitSummary');
  s.hidden = !state.fit;
  if (!state.fit) return;
  const rec = recommendSize(state.fit.chest, state.fit.length);
  s.innerHTML = `Tu prenda: ${fmt(state.fit.chest)} cm de pecho · ${fmt(state.fit.length)} cm de largo` +
    (rec ? ` → recomendamos <strong>${rec.size}</strong>` : '');
}

$('#openFit').addEventListener('click', () => $('#fitDialog').showModal());
$('#fitClose').addEventListener('click', () => $('#fitDialog').close());
$('#fitDialog').addEventListener('click', (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$('#fitRestart').addEventListener('click', resetFit);
$('#fitUndo').addEventListener('click', () => { fit.pts.pop(); renderFit(); });

$('#fitUpload').addEventListener('change', (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  if (!file.type.startsWith('image/')) { toast('El archivo debe ser una imagen'); return; }
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    resetFit();
    Object.assign(fit, { url, w: img.naturalWidth, h: img.naturalHeight });
    $('#fitSvg').setAttribute('viewBox', `0 0 ${fit.w} ${fit.h}`);
    $('#fitIntro').hidden = true;
    $('#fitWork').hidden = false;
    renderFit();
  };
  img.onerror = () => { URL.revokeObjectURL(url); toast('No se pudo abrir la imagen'); };
  img.src = url;
});

$('#fitSvg').addEventListener('pointerdown', (e) => {
  if (fit.pts.length >= FIT_STEPS.length * 2) return;
  const p = svgPoint(e, $('#fitSvg'));
  fit.pts.push({ x: Math.round(p.x), y: Math.round(p.y) });
  renderFit();
});

// ---------- Carrito ----------
$('#addToCart').addEventListener('click', () => {
  cart.push({
    id: 'c' + (uid++),
    product: state.product,
    color: state.color,
    size: state.size,
    qty: state.qty,
    unit: unitPrice(),
    name: state.name, ref: refCode(), notes: state.notes, fit: state.fit || null,
    design: JSON.parse(JSON.stringify(state.design)),
  });
  saveCart();
  renderCart();
  toast(`${PRODUCTS[state.product].name} añadida a la cesta`);
});

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const count = cart.reduce((n, i) => n + i.qty, 0);
  $('#cartCount').textContent = count;
  $('#cartTotal').textContent = money(cart.reduce((n, i) => n + i.unit * i.qty, 0));
  $('#checkout').disabled = !cart.length;
  if (!cart.length) {
    $('#cartItems').innerHTML = '<p class="empty">Tu cesta está vacía.<br>¡Diseña tu primera prenda!</p>';
    return;
  }
  $('#cartItems').innerHTML = cart.map((i) => {
    const side = i.design.front.length || !i.design.back.length ? 'front' : 'back';
    const colorName = (COLORS.find((c) => c.hex === i.color) || {}).name || '';
    const sides = ['front', 'back'].filter((s) => i.design[s].length)
      .map((s) => (s === 'front' ? 'delante' : 'detrás')).join(' + ') || 'sin diseño';
    return `
      <div class="cart-item">
        <div class="thumb">${garmentSVG({ ...i, side }, `clip-${i.id}`)}</div>
        <div>
          <h4>${PRODUCTS[i.product].name}</h4>
          <p>${colorName} · Talla ${i.size} · ${i.qty} ud.</p>
          <p>Impresión: ${sides}</p>
        </div>
        <div class="right">
          <strong>${money(i.unit * i.qty)}</strong>
          <button class="link danger" data-remove="${i.id}">Quitar</button>
        </div>
      </div>`;
  }).join('');
}

function openCart(open) {
  $('#drawer').classList.toggle('open', open);
  $('#drawer').setAttribute('aria-hidden', String(!open));
  $('#overlay').hidden = !open;
}
$('#openCart').addEventListener('click', () => openCart(true));
$('#closeCart').addEventListener('click', () => openCart(false));
$('#overlay').addEventListener('click', () => openCart(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openCart(false); });

$('#checkout').addEventListener('click', () => {
  if (!cart.length) return;
  // Demo: aquí se conectaría una pasarela de pago real (p. ej. Stripe)
  cart = [];
  saveCart();
  renderCart();
  openCart(false);
  toast('¡Pedido simulado realizado! (demo sin pago real)');
});

// ---------- Menú móvil y newsletter ----------
$('#menuBtn').addEventListener('click', () => {
  const open = $('#menuPanel').hidden;
  $('#menuPanel').hidden = !open;
  $('#menuBtn').setAttribute('aria-expanded', String(open));
});
$('#menuPanel').addEventListener('click', (e) => {
  if (e.target.closest('a')) { $('#menuPanel').hidden = true; $('#menuBtn').setAttribute('aria-expanded', 'false'); }
});
$('#newsletter').addEventListener('submit', (e) => {
  e.preventDefault();
  // Demo: aquí se conectaría el servicio de newsletter
  e.target.reset();
  toast('¡Gracias! Te avisaremos de las novedades (demo)');
});

// ---------- Inicio ----------
renderHero();
renderCatalog();
renderAll();
renderCart();
// Las fuentes web cambian el tamaño del texto: redibujamos al cargarlas
if (document.fonts) document.fonts.ready.then(renderStage);
