<script setup>
import { computed, defineAsyncComponent, onMounted, onUnmounted } from 'vue';
import { useOrdersStore } from '@/stores/orders';
import { useUiStore } from '@/stores/ui';
import { aggregateOrdersByDay } from '@/utils/format';
import StatCards from '@/components/dashboard/StatCards.vue';
import OrderFilters from '@/components/orders/OrderFilters.vue';
import OrdersSection from '@/components/orders/OrdersSection.vue';
import ChartSkeleton from '@/components/dashboard/ChartSkeleton.vue';

const ordersStore = useOrdersStore();
const ui = useUiStore();

const OrdersLineChart = defineAsyncComponent({
  loader: () => import('@/components/dashboard/OrdersLineChart.vue'),
  loadingComponent: ChartSkeleton,
  delay: 120,
  timeout: 20000,
});

const RevenueChart = defineAsyncComponent({
  loader: () => import('@/components/dashboard/RevenueChart.vue'),
  loadingComponent: ChartSkeleton,
  delay: 120,
  timeout: 20000,
});

const chartSeries = computed(() => {
  const rows = aggregateOrdersByDay(ordersStore.orders, 7);
  return {
    labels: rows.map((r) => {
      const d = new Date(`${r.date}T12:00:00`);
      return d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit' });
    }),
    counts: rows.map((r) => r.count),
    revenue: rows.map((r) => r.revenue),
  };
});

const emptyStats = {
  total: 0,
  byStatus: { pending: 0, preparing: 0, in_transit: 0, delivered: 0 },
  revenueToday: 0,
};

const statsForCards = computed(() =>
  ordersStore.loading && ordersStore.orders.length === 0 ? emptyStats : ordersStore.stats,
);

const SIMULATED_TIPS = [
  'Dica: use filtros para priorizar pedidos em rota.',
  'Sincronização automática a cada poucos segundos.',
  'Modo escuro persiste neste dispositivo.',
  'Avanço manual de status dispara confirmação visual.',
  'ETA é estimado com base na operação simulada.',
];

let tipsIndex = 0;
let tipsTimer = null;

onMounted(async () => {
  await ordersStore.load();
  ordersStore.startPolling();
  tipsTimer = window.setInterval(() => {
    tipsIndex = (tipsIndex + 1) % SIMULATED_TIPS.length;
    ui.pushToast({ message: SIMULATED_TIPS[tipsIndex], type: 'info', duration: 3800 });
  }, 52000);
});

onUnmounted(() => {
  ordersStore.stopPolling();
  if (tipsTimer) clearInterval(tipsTimer);
});
</script>

<template>
  <div class="dash">
    <section class="dash__intro" aria-label="Resumo">
      <p class="dash__lead">
        Monitoramento operacional com métricas, gráficos e lista de pedidos sincronizada com a API
        simulada (latência + atualização periódica).
      </p>
    </section>

    <StatCards :stats="statsForCards" :loading="ordersStore.loading" />

    <section class="dash__charts" aria-label="Gráficos">
      <article class="panel">
        <header class="panel__head">
          <h2 class="panel__title">Pedidos por dia</h2>
          <p class="panel__sub">Últimos 7 dias (agregado dos pedidos carregados)</p>
        </header>
        <OrdersLineChart :labels="chartSeries.labels" :values="chartSeries.counts" />
      </article>
      <article class="panel">
        <header class="panel__head">
          <h2 class="panel__title">Faturamento por dia</h2>
          <p class="panel__sub">Soma dos valores por data de criação</p>
        </header>
        <RevenueChart :labels="chartSeries.labels" :values="chartSeries.revenue" />
      </article>
    </section>

    <div class="dash__filters-block">
      <OrderFilters
        :status="ordersStore.filterStatus"
        :search="ordersStore.searchName"
        @update:status="ordersStore.setFilterStatus"
        @update:search="ordersStore.setSearchName"
      />
      <p v-if="ordersStore.error" class="dash__error" role="alert">{{ ordersStore.error }}</p>
    </div>

    <OrdersSection
      :orders="ordersStore.visibleOrders"
      :loading="ordersStore.loading"
      :has-more="ordersStore.hasMore"
      @load-more="ordersStore.loadMore"
      @advance="ordersStore.advanceStatus"
    />
  </div>
</template>

<style lang="scss" scoped>
.dash {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.dash__intro {
  margin-bottom: -8px;
}

.dash__lead {
  margin: 0;
  max-width: 72ch;
  color: var(--color-text-muted);
  font-size: 0.9375rem;
  line-height: 1.55;
}

.dash__charts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-md);

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
}

.panel {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-bg-elevated);
  padding: var(--space-md);
  box-shadow: var(--shadow-sm);
}

.panel__head {
  margin-bottom: var(--space-sm);
}

.panel__title {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
}

.panel__sub {
  margin: 4px 0 0;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.dash__filters-block {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.dash__error {
  margin: 0;
  color: var(--color-danger);
  font-size: 0.875rem;
  font-weight: 600;
}
</style>
