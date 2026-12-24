'use strict';
const $ = (q) => document.querySelector(q),
  $$ = (q) => [...document.querySelectorAll(q)];
$$('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
$$('.whatsapp').forEach(
  (el, i) =>
    (el.href = wa(
      i
        ? '¡Hola, Store Flama! Quería hacerles una consulta.'
        : '¡Hola, Store Flama! ¿Me ayudan a elegir mi talle?',
    )),
);
const read = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem('flama.' + key));
    return Array.isArray(data) ? data : [];
  } catch {
    return null;
  }
};
const save = (key, data) => {
  try {
    localStorage.setItem('flama.' + key, JSON.stringify(data));
  } catch {}
};
let favorites = new Set((read('likes') || []).filter((id) => Number.isInteger(id) && products[id]));
let bag = (read('bag') || []).filter(
  (b) =>
    b &&
    Number.isInteger(b.id) &&
    products[b.id] &&
    Number.isInteger(b.qty) &&
    b.qty > 0 &&
    (products[b.id].sizes.includes(b.size) || ['A consultar', 'Único'].includes(b.size)),
);
let delivery = 'Envío a domicilio',
  expanded = false,
  category = 'Todo',
  slide = 0;
const modal = $('dialog'),
  panel = $('#panel');
const close = () => {
  modal.close();
  hideMenu();
};
const hideMenu = () => {
  $('#storeMenu').hidden = true;
  $('#storeBtn').setAttribute('aria-expanded', 'false');
};
function go(id) {
  close();
  $('#' + id).scrollIntoView({ block: 'start' });
}
function shop(cat = 'Todo') {
  expanded = true;
  category = cat;
  catalog();
  go('tienda');
}
const catButtons = (cls) =>
  cats
    .map(
      (c) =>
        '<button class="' +
        cls +
        '" data-category="' +
        c +
        '">' +
        (c === 'Todo' ? 'Ver todo' : c) +
        '</button>',
    )
    .join('');
$('#storeMenu').innerHTML = catButtons('');
$('#storeBtn').onclick = () => {
  const menu = $('#storeMenu');
  menu.hidden = !menu.hidden;
  $('#storeBtn').setAttribute('aria-expanded', String(!menu.hidden));
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') hideMenu();
});
const slides = [
  [
    'Primavera / Verano 2027',
    'Nuevo drop',
    'Ver colección',
    'Camisa tejida color crudo y jean lavado al sol',
    () => shop(),
  ],
  [
    'Selección Flama',
    'Denim',
    'Ver pantalones',
    'Jean azul lavado con cinturón negro',
    () => shop('Pantalones'),
  ],
  [
    'Inspiración',
    'Lookbook',
    'Ver looks',
    'Chomba deportiva cruda con detalles en rojo',
    () => go('lookbook'),
  ],
];
// Portada y controles táctiles
function showSlide(i) {
  slide = (i + slides.length) % slides.length;
  const [tag, title, cta, alt] = slides[slide];
  $('#season').textContent = tag;
  $('#headline').textContent = title;
  $('#discover').textContent = cta;
  $('#visual').className = 'visual ' + ['', 'alt', 'alt last'][slide];
  $('#visual').setAttribute('aria-label', alt);
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
    $('#visual').animate([{ opacity: 0.65 }, { opacity: 1 }], { duration: 370 });
  $$('.pagination button').forEach((b, j) => b.setAttribute('aria-current', String(j === slide)));
}
$('#discover').onclick = () => slides[slide][4]();
$$('.pagination button').forEach((b, j) => (b.onclick = () => showSlide(j)));
$$('.skip button').forEach((b, j) => (b.onclick = () => showSlide(slide + (j ? 1 : -1))));
let start;
$('.hero').addEventListener('touchstart', (e) => (start = e.touches[0]), { passive: true });
$('.hero').addEventListener(
  'touchend',
  (e) => {
    const d = e.changedTouches[0].clientX - start.clientX;
    if (Math.abs(d) > 55 && Math.abs(d) > Math.abs(e.changedTouches[0].clientY - start.clientY))
      showSlide(slide + (d < 0 ? 1 : -1));
  },
  { passive: true },
);
// Catálogo y lookbook
function picture(id) {
  const style = 'background-image:url(' + products[id].image + ')';
  return (
    '<span class="cut"><span class="pic" role="img" aria-label="' +
    products[id].name +
    ', ' +
    products[id].color +
    '" style="' +
    style +
    '"></span></span>'
  );
}
function lookPic(n) {
  return '<span class="pic lookimg" style="background-position:' + n * 50 + '% center"></span>';
}
const like = (id) =>
  '<button data-like="' +
  id +
  '" aria-pressed="' +
  favorites.has(id) +
  '" aria-label="Favorito: ' +
  products[id].name +
  '" class="like ' +
  (favorites.has(id) ? 'liked' : '') +
  '">' +
  icon('heart') +
  '</button>';
function catalog() {
  $('#catalogTitle').textContent = expanded ? 'Colección' : 'Últimos ingresos';
  $('#all').textContent = expanded ? 'Ver menos' : 'Ver todo';
  $('.filters').hidden = !expanded;
  $('.filters').innerHTML = cats
    .map(
      (c) =>
        '<button class="' +
        (c === category ? 'chosen' : '') +
        '" aria-pressed="' +
        (c === category) +
        '" data-category="' +
        c +
        '">' +
        c +
        '</button>',
    )
    .join('');
  const list = expanded
    ? products.filter((p) => category === 'Todo' || p.cat === category)
    : products.slice(0, 4);
  $('.cards').innerHTML = list
    .map(
      (p) =>
        '<article class="item"><button class="product" data-product="' +
        p.id +
        '">' +
        picture(p.id) +
        '<strong>' +
        p.name +
        '</strong><small>' +
        p.color +
        '</small></button>' +
        like(p.id) +
        '</article>',
    )
    .join('');
}
$('#all').onclick = () => {
  expanded = !expanded;
  category = 'Todo';
  catalog();
};
$('.looks').innerHTML = looks
  .map(
    ([name], i) =>
      '<button class="look" data-look="' +
      i +
      '" aria-label="Ver prendas del look ' +
      name +
      '">' +
      lookPic(i) +
      '<span class="label">' +
      name +
      icon('plus') +
      '</span></button>',
  )
  .join('');
// Se incluyen únicamente las seis fotos visibles del perfil.
$('.feed').innerHTML = Array.from(
  { length: 6 },
  (_, i) => '<span style="background-image:url(assets/images/instagram/' + i + '.webp)"></span>',
).join('');
function counts() {
  const n = bag.reduce((a, b) => a + b.qty, 0);
  $('#count').textContent = n;
  $('.actions [data-action=bag]').setAttribute('aria-label', 'Bolsa, ' + n + ' artículos');
  $('.fav-nav').classList.toggle('has-faves', favorites.size > 0);
  save('likes', [...favorites]);
  save('bag', bag);
}
let backTo = null,
  view = '',
  searchText = '';
// Diálogos de búsqueda, favoritos, ficha de producto y bolsa
function openPanel(title, html, back = null, key = '') {
  view = key;
  backTo = back;
  panel.innerHTML =
    '<div class="panel-top">' +
    (back
      ? '<button class="icon" data-action="back" aria-label="Volver">' + icon('prev') + '</button>'
      : '') +
    '<h2 id="panel-title">' +
    title +
    '</h2><button class="icon" data-action="close" aria-label="Cerrar">' +
    icon('close') +
    '</button></div><div class="panel-body">' +
    html +
    '</div>';
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $('.panel-top button').focus({ preventScroll: true });
}
modal.onclick = (e) => {
  if (e.target === modal && e.clientX < modal.getBoundingClientRect().left) close();
};
const shopLink = '<button class="btn" data-category="Todo">Ver colección</button>';
function list(ids, removable = false) {
  return ids
    .map((id) => {
      const p = products[id];
      return (
        '<div class="flex"><button class="row" data-product="' +
        id +
        '">' +
        picture(id) +
        '<span class="info"><strong>' +
        p.name +
        '</strong><small>' +
        p.color +
        '</small></span>' +
        (!removable ? icon('next') : '') +
        '</button>' +
        (removable
          ? '<button class="icon" aria-label="Quitar de favoritos" data-like="' +
            id +
            '">' +
            icon('close') +
            '</button>'
          : '') +
        '</div>'
      );
    })
    .join('');
}
function favPanel() {
  openPanel(
    'Favoritos',
    favorites.size
      ? list([...favorites], true)
      : '<p>Guardá las prendas que te gustan tocando el corazón.</p>' + shopLink,
    null,
    'favorites',
  );
}
function searchPanel(value = '') {
  searchText = value;
  openPanel(
    'Buscar',
    '<input type="search" id="query" aria-label="Buscar prendas" placeholder="Buscá por prenda o color…"><div id="results" aria-live="polite"></div>',
    null,
    'search',
  );
  const input = $('#query');
  input.value = value;
  input.focus();
  const clean = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  input.oninput = () => {
    searchText = input.value;
    const matches = products.filter((p) =>
      clean(searchText.trim())
        .split(/\s+/)
        .every(
          (word) =>
            clean([p.name, p.color, p.desc].join(' ')).includes(word) ||
            clean(p.cat).split(' ').includes(word),
        ),
    );
    $('#results').innerHTML =
      list(matches.map((p) => p.id)) ||
      '<p>No encontramos esa prenda. Probá con otra palabra o color.</p>' + shopLink;
  };
  input.oninput();
}
function lookPanel(n) {
  openPanel(
    looks[n][0],
    '<div class="outlook">' + lookPic(n) + '</div><h3>Prendas del look</h3>' + list(looks[n][1]),
    null,
    'look' + n,
  );
}
function counter(n, idx) {
  return (
    '<div class="amount"><button aria-label="Restar unidad" data-qty="' +
    idx +
    '" data-step="-1" ' +
    (n === 1 ? 'disabled' : '') +
    '>' +
    icon('minus') +
    '</button><output>' +
    n +
    '</output><button aria-label="Sumar unidad" data-qty="' +
    idx +
    '" data-step="1" ' +
    (n === 99 ? 'disabled' : '') +
    '>' +
    icon('plus') +
    '</button></div>'
  );
}
let selection;
function product(id, back) {
  const p = products[id];
  selection = { id, size: p.sizes.length ? 'A consultar' : 'Único', qty: 1 };
  openPanel(
    'Detalle',
    '<div class="item">' +
      picture(id) +
      like(id) +
      '</div><h3>' +
      p.name +
      '</h3><p>' +
      p.color +
      ' · ' +
      p.desc +
      '</p>' +
      (p.sizes.length
        ? '<strong>Talle que buscás</strong><div class="sizes">' +
          [...p.sizes, 'A consultar']
            .map(
              (s) =>
                '<button data-size="' +
                s +
                '" aria-pressed="' +
                (s === selection.size) +
                '">' +
                s +
                '</button>',
            )
            .join('') +
          '</div>'
        : '') +
      '<div class="flex"><strong>Cantidad</strong>' +
      counter(1, 'new') +
      '</div><button class="btn" data-action="add">' +
      icon('bag') +
      'Agregar a la bolsa</button><p class="small">Imagen de referencia. Confirmá precio y disponibilidad por WhatsApp antes de comprar.</p>',
    back,
    'product',
  );
}
function add() {
  const old = bag.find((b) => b.id === selection.id && b.size === selection.size);
  if (old) old.qty = Math.min(99, old.qty + selection.qty);
  else bag.push({ ...selection });
  counts();
  bagPanel();
}
function bagPanel() {
  const html = bag
    .map(
      (b, i) =>
        '<div class="row">' +
        picture(b.id) +
        '<div class="info"><strong>' +
        products[b.id].name +
        '</strong><small>' +
        products[b.id].color +
        ' · Talle: ' +
        b.size +
        '</small>' +
        counter(b.qty, i) +
        '</div><button class="icon" data-remove="' +
        i +
        '" aria-label="Quitar ' +
        products[b.id].name +
        '">' +
        icon('trash') +
        '</button></div>',
    )
    .join('');
  openPanel(
    'Tu bolsa',
    !bag.length
      ? '<p>Tu bolsa está vacía.</p>' + shopLink
      : html +
          '<label>Forma de entrega<span class="select"><select id="delivery"><option>Envío a domicilio</option><option>Envío a sucursal</option><option>Retiro en Clorinda</option></select><span>' +
          icon('down') +
          '</span></span></label><p class="small">Coordiná stock, precio, pago y entrega por WhatsApp. Vas a poder revisar el mensaje antes de enviarlo.</p><a class="btn" id="order" href="' +
          bagLink(bag, delivery) +
          '" target="_blank" rel="noopener">' +
          icon('wa') +
          'Pedir por WhatsApp</a><button class="under" data-action="close">Seguir mirando</button>',
    null,
    'bag',
  );
  if (bag.length) {
    $('#delivery').value = delivery;
    $('#delivery').onchange = (e) => {
      delivery = e.target.value;
      $('#order').href = bagLink(bag, delivery);
    };
  }
}
function menuPanel() {
  openPanel(
    'Menú',
    '<a class="menulink" href="#inicio">Inicio</a><button class="menulink" data-category="Todo">Tienda</button>' +
      catButtons('menulink sub').replace(/<button[^>]+>Ver todo<\/button>/, '') +
      '<a class="menulink" href="#lookbook">Lookbook</a><button class="menulink" data-action="favorites">Favoritos</button><a class="menulink" href="#contacto">Contacto</a>',
  );
}
const help = {
  delivery: [
    'Envíos a todo el país',
    'Hacemos envíos desde Clorinda a toda Argentina. Elegí entrega a domicilio o a sucursal en tu bolsa. Para conocer el costo y el plazo de entrega, mandanos tu localidad y código postal.',
    '¡Hola! Quería consultar el costo y el plazo de envío a mi localidad.',
  ],
  pickup: [
    'Retiro en Clorinda',
    'Elegí “Retiro en Clorinda” en tu bolsa. Cuando confirmemos las prendas por WhatsApp, coordinamos el horario y te pasamos la ubicación del local.',
    '¡Hola! ¿Me pasan la dirección del local y los horarios para retirar en Clorinda?',
  ],
  how: [
    'Cómo comprar',
    'Elegí las prendas y agregalas a la bolsa con el talle y la cantidad que buscás. Si tenés dudas sobre el talle, dejalo en “A consultar”.</p><p>Seleccioná cómo querés recibir tu pedido y tocá “Pedir por WhatsApp”. Enviá el mensaje para que podamos confirmar stock, precio, pago y entrega. Agregar una prenda a la bolsa no reserva stock.',
    '¡Hola! Quisiera saber cómo hacer un pedido.',
  ],
};
function info(action) {
  const [title, msg, contact] = help[action];
  openPanel(
    title,
    '<p>' +
      msg +
      '</p><a class="btn" target="_blank" rel="noopener" href="' +
      wa(contact) +
      '">' +
      icon('wa') +
      'Consultar por WhatsApp</a>',
  );
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('button,a');
  if (!e.target.closest('#storeBtn')) hideMenu();
  if (!el) return;
  if (el.getAttribute('href')?.startsWith('#')) close();
  const d = el.dataset;
  if (d.category) {
    shop(d.category);
  } else if (d.like) {
    const id = Number(d.like);
    if (favorites.has(id)) favorites.delete(id);
    else favorites.add(id);
    counts();
    if (modal.open && view === 'favorites') favPanel();
    $$('[data-like="' + id + '"]').forEach((b) => {
      b.classList.toggle('liked', favorites.has(id));
      b.setAttribute('aria-pressed', String(favorites.has(id)));
    });
  } else if (d.product) {
    const from = view;
    const back = !modal.open
      ? null
      : from === 'search'
        ? () => searchPanel(searchText)
        : from === 'favorites'
          ? favPanel
          : () => lookPanel(Number(from.slice(-1)));
    product(Number(d.product), back);
  } else if (d.look) lookPanel(Number(d.look));
  else if (d.size) {
    selection.size = d.size;
    $$('[data-size]').forEach((b) => b.setAttribute('aria-pressed', String(b === el)));
  } else if (d.qty) {
    const b = d.qty === 'new' ? selection : bag[Number(d.qty)];
    b.qty = Math.max(1, Math.min(99, b.qty + Number(d.step)));
    const ctrl = el.closest('.amount');
    ctrl.querySelector('output').textContent = b.qty;
    ctrl.firstElementChild.disabled = b.qty === 1;
    ctrl.lastElementChild.disabled = b.qty === 99;
    if (d.qty !== 'new') {
      counts();
      $('#order').href = bagLink(bag, delivery);
    }
  } else if (d.remove) {
    bag.splice(Number(d.remove), 1);
    counts();
    bagPanel();
  } else if (d.action) {
    if (help[d.action]) info(d.action);
    else
      ({
        back: backTo,
        menu: menuPanel,
        close,
        search: searchPanel,
        bag: bagPanel,
        favorites: favPanel,
        add,
      })[d.action]();
  }
});
function active() {
  const y = window.scrollY + window.innerHeight * 0.3;
  const which =
    window.scrollY + window.innerHeight >= document.body.scrollHeight - 3
      ? 3
      : y >= $('#lookbook').offsetTop
        ? 2
        : y >= $('#tienda').offsetTop
          ? 1
          : 0;
  $$('nav>*').forEach((n, i) => n.classList.toggle('active', i === which));
}
window.addEventListener('scroll', active, { passive: true });
catalog();
counts();
active();
