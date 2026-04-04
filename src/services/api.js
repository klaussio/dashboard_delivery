/**
 * Cliente HTTP para API simulada (proxy /api no Vite).
 * Latência extra opcional para feedback de rede.
 */
const BASE = '/api';

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function fetchOrders() {
  await sleep(40 + Math.floor(Math.random() * 80));
  const res = await fetch(`${BASE}/orders`, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`Falha ao carregar pedidos (${res.status})`);
  return res.json();
}

export async function fetchOrderById(id) {
  await sleep(30 + Math.floor(Math.random() * 60));
  const res = await fetch(`${BASE}/orders/${encodeURIComponent(id)}`, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error('Pedido não encontrado');
  return res.json();
}

export async function patchOrder(id, body) {
  await sleep(50 + Math.floor(Math.random() * 100));
  const res = await fetch(`${BASE}/orders/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Falha ao atualizar pedido');
  }
  return res.json();
}
