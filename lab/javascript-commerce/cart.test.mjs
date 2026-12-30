import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewCart, orderText } from './cart.mjs';
const catalog = [{ id: 'p01', name: 'Produto fictício', cents: 1590 }, { id: 'p02', name: 'Acessório fictício', cents: 350 }];

test('calculates cents and consolidates repeated items', () => {
  const result = reviewCart(catalog, [{ id: 'p01', quantity: 1 }, { id: 'p01', quantity: 2 }, { id: 'p02', quantity: 2 }]);
  assert.equal(result.items.length, 2);
  assert.equal(result.totalCents, 5470);
  assert.equal(result.items[0].quantity, 3);
});
test('rejects unknown product', () => assert.throws(() => reviewCart(catalog, [{ id: 'x', quantity: 1 }])));
test('rejects invalid quantity and excessive aggregate', () => {
  assert.throws(() => reviewCart(catalog, [{ id: 'p01', quantity: 1.2 }]));
  assert.throws(() => reviewCart(catalog, [{ id: 'p01', quantity: 0 }]));
  assert.throws(() => reviewCart(catalog, [{ id: 'p01', quantity: 999 }, { id: 'p01', quantity: 1 }]));
});
test('rejects duplicate catalog ids and invalid price', () => {
  assert.throws(() => reviewCart([...catalog, catalog[0]], []));
  assert.throws(() => reviewCart([{ id: 'p', name: 'X', cents: -1 }], []));
});
test('rejects overflow', () => assert.throws(() => reviewCart([{ id: 'x', name: 'X', cents: Number.MAX_SAFE_INTEGER }], [{ id: 'x', quantity: 2 }])));
test('formats order and refuses empty checkout', () => {
  const reviewed = reviewCart(catalog, [{ id: 'p01', quantity: 2 }]);
  assert.match(orderText(reviewed), /31,80/);
  assert.throws(() => orderText(reviewCart(catalog, [])));
});
