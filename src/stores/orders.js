import { defineStore } from 'pinia';
import { computed, ref, shallowRef } from 'vue';
import { fetchOrders, patchOrder } from '@/services/api';
import { ORDER_STATUS, POLL_INTERVAL_MS, PAGE_SIZE } from '@/utils/constants';
import { isToday } from '@/utils/format';
import { useUiStore } from '@/stores/ui';

export const useOrdersStore = defineStore('orders', () => {
  const orders = shallowRef([]);
  const loading = ref(true);
  const error = ref(null);
  const filterStatus = ref('all');
  const searchName = ref('');
  const visibleCount = ref(PAGE_SIZE);

  let pollTimer = null;

  const filteredOrders = computed(() => {
    let list = orders.value;
    const q = searchName.value.trim().toLowerCase();
    if (q) {
      list = list.filter((o) => o.customerName.toLowerCase().includes(q));
    }
    if (filterStatus.value !== 'all') {
      list = list.filter((o) => o.status === filterStatus.value);
    }
    return list;
  });

  const visibleOrders = computed(() => filteredOrders.value.slice(0, visibleCount.value));
  const hasMore = computed(() => visibleOrders.value.length < filteredOrders.value.length);

  const stats = computed(() => {
    const list = orders.value;
    const byStatus = {
      [ORDER_STATUS.pending]: 0,
      [ORDER_STATUS.preparing]: 0,
      [ORDER_STATUS.in_transit]: 0,
      [ORDER_STATUS.delivered]: 0,
    };
    let revenueToday = 0;
    for (const o of list) {
      if (byStatus[o.status] !== undefined) byStatus[o.status] += 1;
      if (isToday(o.createdAt)) revenueToday += Number(o.amount) || 0;
    }
    return {
      total: list.length,
      byStatus,
      revenueToday,
    };
  });

  function replaceOrders(data) {
    orders.value = data;
  }

  function upsertOrder(updated) {
    const idx = orders.value.findIndex((o) => o.id === updated.id);
    if (idx === -1) return;
    const next = orders.value.slice();
    next[idx] = updated;
    orders.value = next;
  }

  async function load() {
    loading.value = true;
    error.value = null;
    try {
      const data = await fetchOrders();
      replaceOrders(data);
    } catch (e) {
      error.value = e.message || 'Erro ao carregar';
    } finally {
      loading.value = false;
    }
  }

  function startPolling() {
    stopPolling();
    pollTimer = window.setInterval(async () => {
      try {
        const data = await fetchOrders();
        replaceOrders(data);
      } catch {
        /* mantém último estado */
      }
    }, POLL_INTERVAL_MS);
  }

  function stopPolling() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  function setFilterStatus(v) {
    filterStatus.value = v;
    visibleCount.value = PAGE_SIZE;
  }

  function setSearchName(v) {
    searchName.value = v;
    visibleCount.value = PAGE_SIZE;
  }

  function loadMore() {
    visibleCount.value += PAGE_SIZE;
  }

  async function advanceStatus(orderId) {
    const ui = useUiStore();
    const current = orders.value.find((o) => o.id === orderId);
    if (!current) return;
    const flow = ['pending', 'preparing', 'in_transit', 'delivered'];
    const i = flow.indexOf(current.status);
    if (i === -1 || i >= flow.length - 1) return;
    const next = flow[i + 1];
    try {
      const updated = await patchOrder(orderId, {
        status: next,
        estimatedMinutes: next === 'delivered' ? 0 : current.estimatedMinutes,
      });
      upsertOrder(updated);
      ui.pushToast({
        message: `Pedido ${orderId}: ${next === 'delivered' ? 'entregue' : 'atualizado'}`,
        type: 'success',
      });
    } catch (e) {
      ui.pushToast({ message: e.message || 'Falha ao atualizar', type: 'error' });
    }
  }

  return {
    orders,
    loading,
    error,
    filterStatus,
    searchName,
    visibleCount,
    filteredOrders,
    visibleOrders,
    hasMore,
    stats,
    load,
    startPolling,
    stopPolling,
    setFilterStatus,
    setSearchName,
    loadMore,
    advanceStatus,
  };
});
