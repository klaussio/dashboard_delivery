/**
 * API REST simulada para o dashboard de delivery.
 * Latência artificial + evolução automática de status (simulação operacional).
 */
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, '..', 'db.json');

const PORT = Number(process.env.PORT) || 3001;

const STATUS_FLOW = ['pending', 'preparing', 'in_transit', 'delivered'];

function nextStatus(current) {
  const i = STATUS_FLOW.indexOf(current);
  if (i === -1 || i >= STATUS_FLOW.length - 1) return current;
  return STATUS_FLOW[i + 1];
}

async function loadDb() {
  const raw = await fs.readFile(DB_PATH, 'utf8');
  return JSON.parse(raw);
}

async function saveDb(data) {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

let db = await loadDb();

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        req.destroy();
        reject(new Error('payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(body);
}

function randomLatency() {
  return 180 + Math.floor(Math.random() * 420);
}

function simulateOperationalTick() {
  const orders = db.orders;
  const notDelivered = orders.filter((o) => o.status !== 'delivered');
  if (notDelivered.length === 0) return;
  const pick = notDelivered[Math.floor(Math.random() * notDelivered.length)];
  const prev = pick.status;
  pick.status = nextStatus(pick.status);
  if (pick.status === 'delivered') {
    pick.estimatedMinutes = 0;
  } else {
    pick.estimatedMinutes = Math.max(10, pick.estimatedMinutes - 5 + Math.floor(Math.random() * 8));
  }
  console.log(`[ops] ${pick.id}: ${prev} → ${pick.status}`);
  saveDb(db).catch((e) => console.error('persist failed', e));
}

setInterval(simulateOperationalTick, 12000);

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    return res.end();
  }

  const url = new URL(req.url || '/', `http://localhost:${PORT}`);
  const pathname = url.pathname.replace(/\/$/, '') || '/';

  await new Promise((r) => setTimeout(r, randomLatency()));

  if (pathname === '/orders' && req.method === 'GET') {
    return sendJson(res, 200, db.orders);
  }

  const orderMatch = pathname.match(/^\/orders\/([^/]+)$/);
  if (orderMatch && req.method === 'GET') {
    const id = orderMatch[1];
    const order = db.orders.find((o) => o.id === id);
    if (!order) return sendJson(res, 404, { message: 'Pedido não encontrado' });
    return sendJson(res, 200, order);
  }

  if (orderMatch && req.method === 'PATCH') {
    const id = orderMatch[1];
    const idx = db.orders.findIndex((o) => o.id === id);
    if (idx === -1) return sendJson(res, 404, { message: 'Pedido não encontrado' });
    try {
      const patch = await parseBody(req);
      const allowed = ['status', 'estimatedMinutes', 'amount'];
      const updated = { ...db.orders[idx] };
      for (const key of allowed) {
        if (patch[key] !== undefined) updated[key] = patch[key];
      }
      if (updated.status === 'delivered') updated.estimatedMinutes = 0;
      db.orders[idx] = updated;
      await saveDb(db);
      return sendJson(res, 200, updated);
    } catch {
      return sendJson(res, 400, { message: 'Corpo inválido' });
    }
  }

  sendJson(res, 404, { message: 'Not found' });
});

server.listen(PORT, () => {
  console.log(`API mock em http://localhost:${PORT}`);
  console.log('  GET    /orders');
  console.log('  GET    /orders/:id');
  console.log('  PATCH  /orders/:id');
});
