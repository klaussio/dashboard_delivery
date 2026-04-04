<script setup>
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { formatCurrency, formatDate, debounce } from '@/utils/format';
import StatusBadge from '@/components/orders/StatusBadge.vue';
import SkeletonBlock from '@/components/ui/SkeletonBlock.vue';

const props = defineProps({
  orders: { type: Array, default: () => [] },
  loading: Boolean,
  hasMore: Boolean,
});

const emit = defineEmits(['load-more', 'advance']);

const sentinel = ref(null);
let observer;

const emitLoadMore = debounce(() => emit('load-more'), 320);

async function setupObserver() {
  observer?.disconnect();
  await nextTick();
  if (!sentinel.value || !props.hasMore) return;
  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) emitLoadMore();
    },
    { root: null, rootMargin: '120px', threshold: 0 },
  );
  observer.observe(sentinel.value);
}

watch(
  () => [props.hasMore, props.orders.length, props.loading],
  () => setupObserver(),
);

onMounted(() => setupObserver());
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <section id="pedidos" class="orders" aria-labelledby="orders-title">
    <div class="orders__head">
      <div>
        <h2 id="orders-title" class="orders__title">Pedidos</h2>
        <p class="orders__sub">Lista ao vivo com scroll infinito</p>
      </div>
    </div>

    <div v-if="loading" class="orders__sk">
      <div v-for="i in 5" :key="i" class="orders__sk-row">
        <SkeletonBlock height="14px" width="30%" />
        <SkeletonBlock height="14px" width="70%" />
        <SkeletonBlock height="14px" width="20%" />
      </div>
    </div>

    <template v-else>
      <div class="orders__table-wrap" role="region" aria-label="Tabela de pedidos">
        <table class="orders__table">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Endereço</th>
              <th>Status</th>
              <th>Valor</th>
              <th>ETA</th>
              <th>Criado</th>
              <th />
            </tr>
          </thead>
          <tbody>
            <tr v-for="o in orders" :key="o.id" class="orders__row">
              <td data-label="Cliente">
                <span class="orders__name">{{ o.customerName }}</span>
              </td>
              <td data-label="Endereço" class="orders__addr">{{ o.address }}</td>
              <td data-label="Status">
                <StatusBadge :status="o.status" />
              </td>
              <td data-label="Valor">{{ formatCurrency(o.amount) }}</td>
              <td data-label="ETA">
                {{ o.status === 'delivered' ? '—' : `${o.estimatedMinutes} min` }}
              </td>
              <td data-label="Criado">{{ formatDate(o.createdAt) }}</td>
              <td class="orders__actions">
                <button
                  v-if="o.status !== 'delivered'"
                  type="button"
                  class="btn"
                  @click="emit('advance', o.id)"
                >
                  Avançar status
                </button>
                <span v-else class="orders__done">Concluído</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="orders__cards">
        <article v-for="o in orders" :key="`m-${o.id}`" class="order-card">
          <div class="order-card__top">
            <div>
              <p class="order-card__name">{{ o.customerName }}</p>
              <p class="order-card__addr">{{ o.address }}</p>
            </div>
            <StatusBadge :status="o.status" />
          </div>
          <dl class="order-card__meta">
            <div>
              <dt>Valor</dt>
              <dd>{{ formatCurrency(o.amount) }}</dd>
            </div>
            <div>
              <dt>ETA</dt>
              <dd>{{ o.status === 'delivered' ? '—' : `${o.estimatedMinutes} min` }}</dd>
            </div>
            <div>
              <dt>Criado</dt>
              <dd>{{ formatDate(o.createdAt) }}</dd>
            </div>
          </dl>
          <button
            v-if="o.status !== 'delivered'"
            type="button"
            class="btn btn--block"
            @click="emit('advance', o.id)"
          >
            Avançar status
          </button>
        </article>
      </div>

      <div ref="sentinel" class="orders__sentinel" aria-hidden="true" />

      <p v-if="!orders.length" class="orders__empty">Nenhum pedido encontrado com os filtros atuais.</p>
    </template>
  </section>
</template>

<style lang="scss" scoped>
.orders {
  margin-top: var(--space-xl);
}

.orders__head {
  margin-bottom: var(--space-md);
}

.orders__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.orders__sub {
  margin: 4px 0 0;
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.orders__sk {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.orders__sk-row {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: var(--space-md);
  padding: var(--space-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-elevated);
}

.orders__table-wrap {
  overflow-x: auto;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-elevated);
  display: block;

  @media (max-width: 900px) {
    display: none;
  }
}

.orders__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

.orders__table th,
.orders__table td {
  padding: 12px 14px;
  text-align: left;
  border-bottom: 1px solid var(--color-border);
  vertical-align: middle;
}

.orders__table th {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
  background: var(--color-bg-muted);
}

.orders__row:hover td {
  background: rgba(37, 99, 235, 0.04);
}

.orders__name {
  font-weight: 600;
}

.orders__addr {
  color: var(--color-text-muted);
  max-width: 320px;
}

.orders__actions {
  white-space: nowrap;
}

.orders__done {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.btn {
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-bg-muted);
  color: var(--color-text);
  cursor: pointer;
  font-size: 0.8125rem;
  font-weight: 600;
  transition: background 0.15s ease, border-color 0.15s ease;

  &:hover {
    border-color: var(--color-accent);
    background: var(--color-accent-soft);
  }

  &--block {
    width: 100%;
    margin-top: var(--space-sm);
  }
}

.orders__cards {
  display: none;
  flex-direction: column;
  gap: var(--space-md);

  @media (max-width: 900px) {
    display: flex;
  }
}

.order-card {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: var(--space-md);
  background: var(--color-bg-elevated);
}

.order-card__top {
  display: flex;
  justify-content: space-between;
  gap: var(--space-sm);
  align-items: flex-start;
  margin-bottom: var(--space-sm);
}

.order-card__name {
  margin: 0;
  font-weight: 700;
}

.order-card__addr {
  margin: 4px 0 0;
  font-size: 0.875rem;
  color: var(--color-text-muted);
}

.order-card__meta {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-sm);
  margin: 0;

  dt {
    margin: 0;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--color-text-muted);
  }
  dd {
    margin: 2px 0 0;
    font-weight: 600;
    font-size: 0.875rem;
  }
}

.orders__sentinel {
  height: 1px;
}

.orders__empty {
  margin: var(--space-lg) 0 0;
  color: var(--color-text-muted);
  font-size: 0.9375rem;
}
</style>
