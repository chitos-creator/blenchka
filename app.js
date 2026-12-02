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
  catch { toast('No se pudo guardar el carrito en este navegador'); }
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
    product: 'camiseta', color: '#c4553a', side: 'front',
    design: { front: [
      { id: 'h1', type: 'text', text: 'HECHO', font: 'Bebas Neue', size: 46, color: '#faf7f2', x: 200, y: 175, rot: 0 },
      { id: 'h2', type: 'text', text: 'por ti', font: 'Pacifico', size: 30, color: '#1d1b19', x: 200, y: 220, rot: -6 },
    ] },
  }, 'clip-hero');
}

function renderCatalog() {
  const samples = { camiseta: '#f7f7f5', sudadera: '#23345c', tote: '#d8c7a8' };
  $('#catalog').innerHTML = Object.entries(PRODUCTS).map(([key, p]) => `
    <article class="card">
      <div class="card-img">${garmentSVG({ product: key, color: samples[key], side: 'front', design: { front: [] } }, `clip-cat-${key}`)}</div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <p>${COLORS.length} colores · ${p.sizes.length > 1 ? `Tallas ${p.sizes[0]}–${p.sizes.at(-1)}` : 'Talla única'}</p>
        <div class="card-foot">
          <strong>desde ${money(p.price)}</strong>
          <button class="btn btn-small" data-customize="${key}">Personalizar</button>
        </div>
      </div>
    </article>`).join('');
}

// ---------- Editor ----------
const stage = $('#stage');

function currentEls() { return state.design[state.side]; }
function selectedEl() { return currentEls().find((e) => e.id === state.selected); }

function renderStage() {
  stage.innerHTML = garmentInner(state, { editor: true, clipId: 'clip-stage' });
  const sel = state.selected && stage.querySelector(`[data-id="${state.selected}"]`);
  if (sel) {
    const b = sel.getBBox();
    const el = selectedEl();
    const box = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    Object.entries({ x: b.x - 4, y: b.y - 4, width: b.width + 8, height: b.height + 8, fill: 'none',
      stroke: '#c4553a', 'stroke-width': 1.5, 'stroke-dasharray': '4 3', transform: `rotate(${el.rot || 0} ${el.x} ${el.y})`, 'pointer-events': 'none' })
      .forEach(([k, v]) => box.setAttribute(k, v));
    stage.appendChild(box);
  }
}

function renderControls() {
  const p = PRODUCTS[state.product];
  $('#productChips').innerHTML = Object.entries(PRODUCTS).map(([k, v]) =>
    `<button class="chip ${k === state.product ? 'active' : ''}" data-product="${k}">${v.name}</button>`).join('');

  $('#swatches').innerHTML = COLORS.map((c) =>
    `<button class="swatch ${c.hex === state.color ? 'active' : ''}" data-color="${c.hex}" style="background:${c.hex}" title="${c.name}" aria-label="${c.name}"></button>`).join('');
  $('#colorName').textContent = '· ' + COLORS.find((c) => c.hex === state.color).name;

  if (!p.sizes.includes(state.size)) state.size = p.sizes.includes('M') ? 'M' : p.sizes[0];
  $('#sizeChips').innerHTML = p.sizes.map((s) =>
    `<button class="chip ${s === state.size ? 'active' : ''}" data-size="${s}">${s}</button>`).join('');

  document.querySelectorAll('.side-toggle button').forEach((b) => b.classList.toggle('active', b.dataset.side === state.side));
  $('#qty').textContent = state.qty;
  renderEditBox();
  renderPrice();
}

function renderEditBox() {
  const el = selectedEl();
  $('#editBox').hidden = !el;
  if (!el) return;
  const isText = el.type === 'text';
  $('#editTitle').textContent = isText ? 'Texto seleccionado' : 'Imagen seleccionada';
  $('#textControls').hidden = !isText;
  if (isText) {
    $('#editText').value = el.text;
    $('#editFont').value = el.font;
    $('#editColor').value = el.color;
  }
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
  el = { id: 'e' + (uid++), x: a.x + a.w / 2, y: a.y + a.h / 2, rot: 0, ...el };
  currentEls().push(el);
  state.selected = el.id;
  renderStage();
  fitToArea(el);
  renderAll();
}

// Reduce el tamaño si el elemento es más ancho o alto que el área de impresión
function fitToArea(el) {
  const node = stage.querySelector(`[data-id="${el.id}"]`);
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

// Arrastrar elementos
let drag = null;
function svgPoint(evt) {
  const pt = stage.createSVGPoint();
  pt.x = evt.clientX; pt.y = evt.clientY;
  return pt.matrixTransform(stage.getScreenCTM().inverse());
}
stage.addEventListener('pointerdown', (e) => {
  const target = e.target.closest('[data-id]');
  if (!target) {
    if (state.selected) { state.selected = null; renderAll(); }
    return;
  }
  state.selected = target.dataset.id;
  const el = selectedEl();
  const p = svgPoint(e);
  drag = { dx: p.x - el.x, dy: p.y - el.y };
  stage.setPointerCapture(e.pointerId);
  stage.classList.add('dragging');
  renderAll();
});
stage.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const el = selectedEl();
  const a = PRODUCTS[state.product].area;
  const p = svgPoint(e);
  el.x = Math.min(a.x + a.w, Math.max(a.x, p.x - drag.dx));
  el.y = Math.min(a.y + a.h, Math.max(a.y, p.y - drag.dy));
  renderStage();
});
const endDrag = () => { drag = null; stage.classList.remove('dragging'); };
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);

// ---------- Eventos del panel ----------
document.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  if (t.dataset.customize) {
    setProduct(t.dataset.customize);
    $('#disenar').scrollIntoView({ behavior: 'smooth' });
  } else if (t.dataset.product) setProduct(t.dataset.product);
  else if (t.dataset.color) {
    state.color = t.dataset.color;
    // Los textos con color automático se adaptan para seguir siendo legibles
    ['front', 'back'].forEach((s) => state.design[s].forEach((el) => { if (el.autoColor) el.color = autoInk(); }));
    renderAll();
  }
  else if (t.dataset.size) { state.size = t.dataset.size; renderControls(); }
  else if (t.dataset.side) { state.side = t.dataset.side; state.selected = null; renderAll(); }
  else if (t.dataset.remove) removeFromCart(t.dataset.remove);
});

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

// ---------- Carrito ----------
$('#addToCart').addEventListener('click', () => {
  cart.push({
    id: 'c' + (uid++),
    product: state.product,
    color: state.color,
    size: state.size,
    qty: state.qty,
    unit: unitPrice(),
    design: JSON.parse(JSON.stringify(state.design)),
  });
  saveCart();
  renderCart();
  toast(`${PRODUCTS[state.product].name} añadida al carrito`);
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
    $('#cartItems').innerHTML = '<p class="empty">Tu carrito está vacío.<br>¡Diseña tu primera prenda!</p>';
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

// ---------- Inicio ----------
renderHero();
renderCatalog();
renderAll();
renderCart();
// Las fuentes web cambian el tamaño del texto: redibujamos al cargarlas
if (document.fonts) document.fonts.ready.then(renderStage);
