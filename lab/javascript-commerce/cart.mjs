const MAX_QUANTITY = 999;

export function reviewCart(catalog, requested) {
  if (!Array.isArray(catalog) || !Array.isArray(requested)) throw new TypeError('Expected arrays');
  const products = new Map();
  for (const p of catalog) {
    if (!p || typeof p.id !== 'string' || !p.id || typeof p.name !== 'string' || !p.name.trim() ||
      !Number.isSafeInteger(p.cents) || p.cents < 0 || products.has(p.id)) throw new Error('Invalid catalog');
    products.set(p.id, p);
  }
  const quantities = new Map();
  for (const row of requested) {
    if (!row || !products.has(row.id) || !Number.isSafeInteger(row.quantity) || row.quantity < 1)
      throw new Error('Invalid item');
    const q = (quantities.get(row.id) ?? 0) + row.quantity;
    if (q > MAX_QUANTITY) throw new Error('Quantity exceeds limit');
    quantities.set(row.id, q);
  }
  let totalCents = 0;
  const items = [...quantities].map(([id, quantity]) => {
    const p = products.get(id);
    const subtotalCents = p.cents * quantity;
    const nextTotal = totalCents + subtotalCents;
    if (!Number.isSafeInteger(subtotalCents) || !Number.isSafeInteger(nextTotal)) throw new Error('Total out of range');
    totalCents = nextTotal;
    return { id, name: p.name, quantity, unitCents: p.cents, subtotalCents };
  });
  return { items, totalCents };
}

export function orderText(review) {
  if (!review.items.length) throw new Error('Cart is empty');
  const money = cents => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);
  return ['Pedido para revisão', ...review.items.map(i => `${i.quantity} × ${i.name}: ${money(i.subtotalCents)}`), `Total: ${money(review.totalCents)}`].join('\n');
}
