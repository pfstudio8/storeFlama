import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { Script, runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const data = runInNewContext(
  read('src/js/catalog.js') + '\n' + read('src/js/orders.js') + '\n({products,looks,bagLink})',
);

test('Los scripts compilan y los enlaces a recursos locales existen', () => {
  const html = read('index.html');
  for (const [, file] of html.matchAll(/(?:src|href)="((?:src|assets)\/[^"]+)"/g)) {
    assert.ok(existsSync(new URL(file, root)), file);
    if (file.endsWith('.js')) new Script(read(file));
  }
  const cssFile = 'src/css/styles.css';
  for (const [, file] of read(cssFile).matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    assert.ok(existsSync(new URL(file, new URL(cssFile, root))), file);
  }
  for (let i = 0; i < 6; i++)
    assert.ok(existsSync(new URL('assets/images/instagram/' + i + '.webp', root)));
});
test('El catálogo y los conjuntos tienen imágenes y referencias válidas', () => {
  assert.ok(data.products.length >= 4);
  for (const p of data.products) {
    assert.ok(p.name && p.cat && p.color && Array.isArray(p.sizes));
    assert.ok(existsSync(new URL(p.image, root)), p.name);
  }
  for (const [, ids] of data.looks) for (const id of ids) assert.ok(data.products[id]);
});
test('WhatsApp recibe las prendas, cantidades, talles y forma de entrega', () => {
  const lines = [
    { id: 2, qty: 2, size: 'L' },
    { id: 1, qty: 1, size: '40' },
  ];
  for (const delivery of ['Retiro en Clorinda', 'Envío a domicilio', 'Envío a sucursal']) {
    const url = new URL(data.bagLink(lines, delivery));
    assert.equal(url.origin, 'https://wa.me');
    assert.match(url.pathname, /^\/[0-9]+$/);
    const msg = url.searchParams.get('text');
    assert.ok(
      msg.includes('2 × ' + data.products[2].name + ' (' + data.products[2].color + ') · Talle: L'),
    );
    assert.ok(
      msg.includes(
        '1 × ' + data.products[1].name + ' (' + data.products[1].color + ') · Talle: 40',
      ),
    );
    assert.ok(msg.includes('Entrega: ' + delivery));
  }
});
