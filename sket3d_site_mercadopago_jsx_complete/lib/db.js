// Banco em memória para exemplo. Em produção, troque por DB real.
const paid = new Set();

export function markPaid(id) {
  if (id) paid.add(String(id));
}

export function isPaid(id) {
  return paid.has(String(id));
}