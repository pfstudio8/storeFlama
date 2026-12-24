'use strict';
const wa = (message) => 'https://wa.me/5493718330933?text=' + encodeURIComponent(message);
function bagLink(bag, delivery) {
  const lines = bag.map(
    (b) =>
      b.qty + ' × ' + products[b.id].name + ' (' + products[b.id].color + ') · Talle: ' + b.size,
  );
  return wa(
    [
      '¡Hola, Store Flama! Quiero consultar por este pedido:',
      '',
      ...lines,
      '',
      'Entrega: ' + delivery,
      '¿Me confirman disponibilidad y precio total?',
    ].join('\n'),
  );
}
