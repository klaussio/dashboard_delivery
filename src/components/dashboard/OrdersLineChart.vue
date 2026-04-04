<script setup>
import { ref, watch, onMounted, onBeforeUnmount, shallowRef } from 'vue';
import Chart from 'chart.js/auto';
import { useUiStore } from '@/stores/ui';

const props = defineProps({
  labels: { type: Array, default: () => [] },
  values: { type: Array, default: () => [] },
});

const ui = useUiStore();
const canvasRef = ref(null);
const chart = shallowRef(null);

function isDark() {
  return ui.theme === 'dark';
}

function buildChart() {
  if (!canvasRef.value) return;
  chart.value?.destroy();

  const tick = isDark() ? '#94a3b8' : '#64748b';
  const grid = isDark() ? 'rgba(148, 163, 184, 0.15)' : 'rgba(100, 116, 139, 0.15)';

  chart.value = new Chart(canvasRef.value, {
    type: 'line',
    data: {
      labels: props.labels,
      datasets: [
        {
          label: 'Pedidos',
          data: props.values,
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37, 99, 235, 0.12)',
          fill: true,
          tension: 0.35,
          pointRadius: 3,
          pointHoverRadius: 5,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 520 },
      plugins: {
        legend: { display: false },
        tooltip: {
          mode: 'index',
          intersect: false,
        },
      },
      scales: {
        x: {
          ticks: { color: tick, maxRotation: 0 },
          grid: { color: grid },
        },
        y: {
          beginAtZero: true,
          ticks: { color: tick, precision: 0 },
          grid: { color: grid },
        },
      },
    },
  });
}

watch(
  () => [props.labels, props.values, ui.theme],
  () => buildChart(),
  { deep: true },
);

onMounted(() => buildChart());
onBeforeUnmount(() => {
  chart.value?.destroy();
  chart.value = null;
});
</script>

<template>
  <div class="chart-wrap">
    <canvas ref="canvasRef" role="img" aria-label="Gráfico de pedidos por dia" />
  </div>
</template>

<style lang="scss" scoped>
.chart-wrap {
  position: relative;
  height: 280px;
  width: 100%;
}
</style>
