<script setup>
import { ref, watch } from 'vue';
import { ORDER_STATUS, STATUS_LABELS } from '@/utils/constants';
import { debounce } from '@/utils/format';

const props = defineProps({
  status: { type: String, default: 'all' },
  search: { type: String, default: '' },
});

const emit = defineEmits(['update:status', 'update:search']);

const localSearch = ref(props.search);

const debouncedEmit = debounce((v) => emit('update:search', v), 280);

watch(localSearch, (v) => debouncedEmit(v));

watch(
  () => props.search,
  (v) => {
    if (v !== localSearch.value) localSearch.value = v;
  },
);

const options = [
  { value: 'all', label: 'Todos os status' },
  { value: ORDER_STATUS.pending, label: STATUS_LABELS[ORDER_STATUS.pending] },
  { value: ORDER_STATUS.preparing, label: STATUS_LABELS[ORDER_STATUS.preparing] },
  { value: ORDER_STATUS.in_transit, label: STATUS_LABELS[ORDER_STATUS.in_transit] },
  { value: ORDER_STATUS.delivered, label: STATUS_LABELS[ORDER_STATUS.delivered] },
];
</script>

<template>
  <div class="filters" role="search">
    <label class="filters__field">
      <span class="filters__label">Buscar cliente</span>
      <input
        v-model="localSearch"
        type="search"
        class="filters__input"
        placeholder="Nome do cliente..."
        autocomplete="off"
      />
    </label>
    <label class="filters__field">
      <span class="filters__label">Status</span>
      <select
        class="filters__select"
        :value="status"
        @change="emit('update:status', $event.target.value)"
      >
        <option v-for="o in options" :key="o.value" :value="o.value">
          {{ o.label }}
        </option>
      </select>
    </label>
  </div>
</template>

<style lang="scss" scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  align-items: flex-end;
}

.filters__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: min(100%, 240px);
  flex: 1;
}

.filters__label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.filters__input,
.filters__select {
  width: 100%;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-bg-elevated);
  color: var(--color-text);

  &:focus {
    outline: 2px solid var(--color-accent);
    outline-offset: 1px;
  }
}
</style>
