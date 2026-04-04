export function formatCurrency(value, locale = 'pt-BR', currency = 'BRL') {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
}

export function formatDate(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

export function isToday(isoString) {
  const d = new Date(isoString);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

/**
 * Agrega pedidos por dia (últimos N dias) para gráficos.
 */
export function aggregateOrdersByDay(orders, daysBack = 7) {
  const map = new Map();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = daysBack - 1; i >= 0; i--) {
    const day = new Date(today);
    day.setDate(day.getDate() - i);
    const key = day.toISOString().slice(0, 10);
    map.set(key, { date: key, count: 0, revenue: 0 });
  }

  for (const o of orders) {
    const key = o.createdAt?.slice(0, 10);
    if (!key || !map.has(key)) continue;
    const row = map.get(key);
    row.count += 1;
    row.revenue += Number(o.amount) || 0;
  }

  return Array.from(map.values());
}

export function debounce(fn, ms) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}
