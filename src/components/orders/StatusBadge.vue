<script setup>
import { STATUS_LABELS } from '@/utils/constants';

defineProps({
  status: { type: String, required: true },
});
</script>

<template>
  <span class="badge" :data-status="status">{{ STATUS_LABELS[status] || status }}</span>
</template>

<style lang="scss" scoped>
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  border: 1px solid transparent;
  background: var(--color-bg-muted);
  color: var(--color-text);

  &[data-status='pending'] {
    background: rgba(245, 158, 11, 0.15);
    color: #b45309;
    border-color: rgba(245, 158, 11, 0.35);
  }
  &[data-status='preparing'] {
    background: rgba(59, 130, 246, 0.15);
    color: #1d4ed8;
    border-color: rgba(59, 130, 246, 0.35);
  }
  &[data-status='in_transit'] {
    background: rgba(139, 92, 246, 0.15);
    color: #6d28d9;
    border-color: rgba(139, 92, 246, 0.35);
  }
  &[data-status='delivered'] {
    background: rgba(16, 185, 129, 0.15);
    color: #047857;
    border-color: rgba(16, 185, 129, 0.35);
  }
}

[data-theme='dark'] .badge {
  &[data-status='pending'] {
    color: #fbbf24;
  }
  &[data-status='preparing'] {
    color: #93c5fd;
  }
  &[data-status='in_transit'] {
    color: #c4b5fd;
  }
  &[data-status='delivered'] {
    color: #6ee7b7;
  }
}
</style>
