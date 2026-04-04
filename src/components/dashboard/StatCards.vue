<script setup>
import { computed } from 'vue';
import { formatCurrency } from '@/utils/format';
import { STATUS_LABELS } from '@/utils/constants';
import SkeletonBlock from '@/components/ui/SkeletonBlock.vue';

const props = defineProps({
  stats: { type: Object, required: true },
  loading: Boolean,
});

const cards = computed(() => [
  { key: 'total', label: 'Total de pedidos', value: String(props.stats.total), tone: 'neutral' },
  {
    key: 'pending',
    label: STATUS_LABELS.pending,
    value: String(props.stats.byStatus?.pending ?? 0),
    tone: 'pending',
  },
  {
    key: 'preparing',
    label: STATUS_LABELS.preparing,
    value: String(props.stats.byStatus?.preparing ?? 0),
    tone: 'preparing',
  },
  {
    key: 'in_transit',
    label: STATUS_LABELS.in_transit,
    value: String(props.stats.byStatus?.in_transit ?? 0),
    tone: 'in_transit',
  },
  {
    key: 'delivered',
    label: STATUS_LABELS.delivered,
    value: String(props.stats.byStatus?.delivered ?? 0),
    tone: 'delivered',
  },
  {
    key: 'revenue',
    label: 'Faturamento hoje',
    value: formatCurrency(props.stats.revenueToday ?? 0),
    tone: 'accent',
  },
]);
</script>

<template>
  <section class="stat-grid" aria-label="Indicadores">
    <template v-if="loading">
      <div v-for="i in 6" :key="i" class="stat-card stat-card--sk">
        <SkeletonBlock height="12px" width="40%" class="stat-card__sk-line" />
        <SkeletonBlock height="28px" width="55%" rounded="10px" />
      </div>
    </template>
    <article
      v-for="c in cards"
      v-else
      :key="c.key"
      class="stat-card"
      :data-tone="c.tone"
    >
      <p class="stat-card__label">{{ c.label }}</p>
      <p class="stat-card__value">{{ c.value }}</p>
    </article>
  </section>
</template>

<style lang="scss" scoped>
.stat-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: var(--space-md);

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  @media (max-width: 720px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.stat-card {
  padding: var(--space-md);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-bg-elevated);
  box-shadow: var(--shadow-sm);
  min-height: 96px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-xs);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0 auto 0 0;
    width: 3px;
    background: var(--card-accent, var(--color-border));
  }

  &[data-tone='pending'] {
    --card-accent: var(--status-pending);
  }
  &[data-tone='preparing'] {
    --card-accent: var(--status-preparing);
  }
  &[data-tone='in_transit'] {
    --card-accent: var(--status-in_transit);
  }
  &[data-tone='delivered'] {
    --card-accent: var(--status-delivered);
  }
  &[data-tone='accent'] {
    --card-accent: var(--color-accent);
  }
}

.stat-card--sk {
  justify-content: flex-start;
}

.stat-card__sk-line {
  margin-bottom: var(--space-sm);
}

.stat-card__label {
  margin: 0;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  font-weight: 500;
}

.stat-card__value {
  margin: 0;
  font-size: 1.375rem;
  font-weight: 700;
  letter-spacing: -0.03em;
}
</style>
